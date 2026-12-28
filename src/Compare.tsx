import { useEffect, useRef, useState } from "react";
import {
  Maximize,
  ArrowLeftRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  EyeOff,
  StepForward,
  StepBack,
} from "lucide-react";
import { films, file, kind, num, time, play, type Film } from "./lib";
import pairs from "../data/comparisons.json";

const categories = [
  "Opening hook",
  "Editing rhythm",
  "Subtitle quality",
  "Motion graphics",
  "Storytelling",
  "Audio quality",
  "Visual clarity",
  "Overall preference",
];
type Rating = {
  ids: string[];
  values: number[][];
  pick: string;
  revealed: boolean;
};
type Pair = {
  ids: string[];
  match: string;
  starts?: number[];
  length?: number;
};
const key = "edit-review-v1";
function load(): Rating | null {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}
const describe = (v: Film) =>
  v.agent + " · " + num(v) + " · " + kind(v) + " · " + v.title;
function exportFile(r: Rating, csv: boolean) {
  const text = csv
    ? [
        "criterion,A,B",
        ...categories.map((n, i) =>
          [n, r.values[0][i], r.values[1][i]].join(","),
        ),
        "Preference," + r.pick + ",",
        ...(r.revealed ? ["Editors," + r.ids.join(",")] : []),
      ].join("\r\n")
    : JSON.stringify(r.revealed ? r : { ...r, ids: ["A", "B"] }, null, 2);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([text], { type: csv ? "text/csv" : "application/json" }),
  );
  a.download = "my-review." + (csv ? "csv" : "json");
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export default function Compare({ initial }: { initial?: Film }) {
  const [review, setReview] = useState<Rating | null>(() => {
    const r = load();
    return r && r.ids.every((id) => films.some((v) => v.id === id)) ? r : null;
  });
  const first = initial || films[0];
  const [ids, setIds] = useState<string[]>(
    review?.ids || [
      first.id,
      films.find((v) => v.agent !== first.agent && v.kind === first.kind)?.id ||
        "",
    ],
  );
  const [mode, Mode] = useState("elapsed"),
    [audio, Audio] = useState(0),
    [rate, Rate] = useState(1),
    [active, Active] = useState(-1),
    [pos, Pos] = useState(0),
    [err, Err] = useState("");
  const root = useRef<HTMLDivElement>(null),
    refs = useRef<(HTMLVideoElement | null)[]>([]);
  const vs = ids.map((id) => films.find((v) => v.id === id)),
    ready = vs.every(Boolean);
  const pair = (pairs as Pair[]).find((p) =>
    ids.every((id) => p.ids.includes(id)),
  );
  const aligned = !!(pair?.starts && pair.length);
  const offsets = ids.map((id) =>
    mode === "source" && pair?.starts ? pair.starts[pair.ids.indexOf(id)] : 0,
  );
  const limit =
    mode === "source" && pair?.length
      ? pair.length
      : Math.min(...vs.filter(Boolean).map((v) => v!.duration));
  const blind = review && !review.revealed;
  const pause = () => refs.current.forEach((v) => v?.pause());
  function seek(t: number) {
    t = Math.max(0, Math.min(t, limit));
    refs.current.forEach((el, i) => {
      if (el) el.currentTime = offsets[i] + t;
    });
    Pos(t);
  }
  function change(x: string[]) {
    pause();
    setIds(x);
    Mode("elapsed");
    Pos(0);
    Audio(0);
    Err("");
    Active(-1);
  }
  function save(r: Rating | null) {
    setReview(r);
    try {
      if (r) localStorage.setItem(key, JSON.stringify(r));
      else localStorage.removeItem(key);
    } catch {
      Err("Browser storage unavailable. Export your scores before leaving.");
    }
  }
  function start() {
    const list =
      crypto.getRandomValues(new Uint8Array(1))[0] % 2
        ? [...ids].reverse()
        : [...ids];
    change(list);
    save({
      ids: list,
      values: [Array(8).fill(0), Array(8).fill(0)],
      pick: "",
      revealed: false,
    });
  }
  useEffect(() => {
    refs.current.forEach((el, i) => {
      if (el) {
        el.muted = audio !== i;
        el.playbackRate = rate;
      }
    });
  }, [audio, rate, ids, mode]);
  useEffect(() => {
    pause();
    seek(0);
  }, [mode, ids]);
  useEffect(() => {
    const timer = setInterval(() => {
      const [a, b] = refs.current;
      if (!a || !b || mode === "independent") return;
      const t = a.currentTime - offsets[0];
      Pos(t);
      if (t >= limit - 0.015 || a.ended || b.ended) {
        pause();
        return;
      }
      if (!a.paused && b.paused && !b.ended) play(b);
      if (!a.paused && Math.abs(b.currentTime - offsets[1] - t) > 0.085)
        b.currentTime = Math.max(0, t + offsets[1]);
    }, 90);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    if (root.current) observer.observe(root.current.querySelector(".duo")!);
    const hide = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [ids, mode, limit]);
  const both = () => {
    if (mode !== "independent" && pos >= limit - 0.1) seek(0);
    refs.current.forEach((el) => {
      if (el) play(el);
    });
  };
  const done =
    review?.pick && review.values.flat().every((n) => n >= 1 && n <= 10);
  return (
    <section className="wrap block compare" ref={root}>
      <div className="row">
        <h2>{blind ? "Blind review" : "Compare edits"}</h2>
        {ready && !review && (
          <button onClick={start}>
            <EyeOff />
            Blind review
          </button>
        )}
      </div>
      <p>
        {ready
          ? (pair?.match || "Unmatched") +
            " · " +
            (mode === "source"
              ? "Verified shared interval"
              : mode === "elapsed"
                ? "Elapsed sync stops at the shorter edit."
                : "Independent playback")
          : "Pick a second edit to compare timing, captions and sound."}
      </p>
      {!ready && (
        <button
          onClick={() =>
            change([
              ids[0],
              films.find((v) => v.number === vs[0]?.number && v.id !== ids[0])!
                .id,
            ])
          }
        >
          Compare two Codex versions <ArrowLeftRight />
        </button>
      )}
      {ready && (
        <div className="switches">
          {["Both", "A", "B"].map((s, i) => (
            <button
              key={s}
              aria-pressed={active === i - 1}
              onClick={() => {
                Active(i - 1);
                if (i) Audio(i - 1);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <div className={"duo " + (active !== -1 ? "single" : "")}>
        {vs.map((v, i) => (
          <div className="side" key={i} hidden={active !== -1 && active !== i}>
            <div className="row">
              <strong
                className={
                  blind
                    ? ""
                    : (v?.agent || "Gemini") === "Gemini"
                      ? "violet"
                      : "mint"
                }
              >
                {blind
                  ? "Editor " + (i ? "B" : "A")
                  : (v?.agent || "Gemini") === "Codex"
                    ? "OpenAI Codex"
                    : "Google Gemini"}
              </strong>
              {v && (
                <button
                  aria-label={"Audio " + (i ? "B" : "A")}
                  aria-pressed={i === audio}
                  onClick={() => Audio(i === audio ? -1 : i)}
                >
                  {audio === i ? <Volume2 /> : <VolumeX />}
                </button>
              )}
            </div>
            {!review ? (
              <select
                value={ids[i]}
                aria-label={"Edit " + (i ? "B" : "A")}
                onChange={(e) =>
                  change(ids.map((x, j) => (i === j ? e.target.value : x)))
                }
              >
                {!v && <option value="">Select another edit</option>}
                {films
                  .filter((f) => f.id !== ids[1 - i])
                  .map((f) => (
                    <option key={f.id} value={f.id}>
                      {describe(f)}
                    </option>
                  ))}
              </select>
            ) : !blind ? (
              <p>{v && describe(v)}</p>
            ) : null}
            {v ? (
              <>
                <video
                  key={v.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  preload="metadata"
                  playsInline
                  poster={file(v, "poster.webp")}
                  src={file(v)}
                  onError={() =>
                    Err("Preview unavailable. Check your local media import.")
                  }
                  onLoadedMetadata={(e) => {
                    e.currentTarget.muted = i !== audio;
                    e.currentTarget.playbackRate = rate;
                    e.currentTarget.currentTime = offsets[i];
                  }}
                  onClick={() => {
                    const el = refs.current[i]!;
                    if (mode !== "independent" && ready) {
                      el.paused ? both() : pause();
                    } else el.paused ? play(el) : el.pause();
                  }}
                />
                {(!ready || mode === "independent") && (
                  <div className="actions">
                    <button
                      onClick={() => {
                        const el = refs.current[i]!;
                        el.paused ? play(el) : el.pause();
                      }}
                    >
                      Play / pause
                    </button>
                    <input
                      type="range"
                      aria-label={"Seek " + i}
                      min="0"
                      max={v.duration}
                      step=".01"
                      defaultValue={0}
                      ref={(el) => {
                        const vid = refs.current[i];
                        if (vid && el)
                          vid.ontimeupdate = () =>
                            (el.value = String(vid.currentTime));
                      }}
                      onChange={(e) =>
                        (refs.current[i]!.currentTime = +e.target.value)
                      }
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="pending">
                <span className="violet">✧</span>
                <h3>Coming soon</h3>
                <p>Gemini edits haven’t been added yet.</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {ready && (
        <div className="transport">
          {mode !== "independent" && (
            <div className="row">
              <small>{time(pos)}</small>
              <input
                aria-label="Synchronized seek"
                type="range"
                step=".001"
                min={0}
                max={limit}
                value={pos}
                onChange={(e) => seek(+e.target.value)}
              />
              <small>{time(limit)}</small>
            </div>
          )}
          <div className="actions">
            <button aria-label="Play both" onClick={both}>
              <Play />
            </button>
            <button aria-label="Pause both" onClick={pause}>
              <Pause />
            </button>
            <button
              aria-label="Restart both"
              onClick={() => {
                seek(0);
                both();
              }}
            >
              <RotateCcw />
            </button>
            {mode !== "independent" &&
              [-1, 1].map((n) => (
                <button
                  key={n}
                  aria-label={n < 0 ? "Previous frame" : "Next frame"}
                  onClick={() => {
                    pause();
                    seek(pos + n / vs[0]!.fps);
                  }}
                >
                  {n < 0 ? <StepBack /> : <StepForward />}
                </button>
              ))}
            <select
              aria-label="Sync mode"
              value={mode}
              onChange={(e) => Mode(e.target.value)}
            >
              <option value="elapsed">Elapsed time</option>
              <option value="independent">Independent</option>
              <option disabled={!aligned} value="source">
                Source time
              </option>
            </select>
            <select
              aria-label="Speed"
              value={rate}
              onChange={(e) => Rate(+e.target.value)}
            >
              {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((r) => (
                <option key={r} value={r}>
                  {r}×
                </option>
              ))}
            </select>
            <button aria-label="Mute both" onClick={() => Audio(-1)}>
              <VolumeX />
            </button>
            {!review && (
              <button
                aria-label="Swap sides"
                onClick={() => change([...ids].reverse())}
              >
                <ArrowLeftRight />
              </button>
            )}
            <button
              aria-label="Fullscreen"
              onClick={() =>
                document.fullscreenElement
                  ? document.exitFullscreen()
                  : root.current?.requestFullscreen()
              }
            >
              <Maximize />
            </button>
          </div>
        </div>
      )}
      {err && <p role="alert">{err}</p>}
      {review && (
        <div className="ratings">
          <h3>Your scorecard</h3>
          <p>
            1 to 10 · Saved only in this browser. Video content may offer clues
            to identity.
          </p>
          {categories.map((c, j) => (
            <div className="score" key={c}>
              <span>{c}</span>
              {["A", "B"].map((s, i) => (
                <label key={s}>
                  {s}
                  <select
                    disabled={review.revealed}
                    aria-label={s + " " + c}
                    value={review.values[i][j]}
                    onChange={(e) => {
                      const next = structuredClone(review);
                      next.values[i][j] = +e.target.value;
                      save(next);
                    }}
                  >
                    <option value="0">–</option>
                    {Array.from({ length: 10 }, (_, k) => (
                      <option key={k}>{k + 1}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          ))}
          <div className="actions">
            My pick{" "}
            {["A", "B"].map((s) => (
              <button
                key={s}
                disabled={review.revealed}
                aria-pressed={review.pick === s}
                onClick={() => save({ ...review, pick: s })}
              >
                {s}
              </button>
            ))}
            {!review.revealed && (
              <button
                disabled={!done}
                onClick={() => save({ ...review, revealed: true })}
              >
                Reveal editors
              </button>
            )}
          </div>
          {done && (
            <p>
              {review.values
                .map(
                  (r, i) =>
                    (i ? "B" : "A") +
                    " average " +
                    (r.reduce((a, b) => a + b, 0) / 8).toFixed(2),
                )
                .join(" · ")}{" "}
              · Preferred {review.pick}
            </p>
          )}
          <div className="actions">
            <button onClick={() => exportFile(review, false)}>
              Export JSON
            </button>
            <button onClick={() => exportFile(review, true)}>Export CSV</button>
            <button
              onClick={() => {
                save(null);
                change([first.id, ""]);
              }}
            >
              Reset ratings
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
