import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDownToLine,
  Play,
  Columns2,
  LockKeyhole,
  ChevronLeft,
  ChevronRight,
  Copy,
  Menu,
  X,
  SlidersHorizontal,
  PictureInPicture2,
  Check,
  Clapperboard,
  Clock3,
  Scan,
  Layers,
  ExternalLink,
} from "lucide-react";
import {
  films,
  finals,
  agents,
  base,
  file,
  original,
  watch,
  mb,
  num,
  time,
  kind,
  repo,
  isPages,
  releaseBase,
  play,
  type Film,
} from "./lib";
import Compare from "./Compare";
import info from "../data/benchmark.json";
import "@fontsource-variable/inter";
import "./style.css";

const links = ["Showcase", "Compare", "Methodology", "Downloads"];
function Header({ page }: { page: string }) {
  const [open, set] = useState(false);
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#/" onClick={() => set(false)}>
          <img src={base + "assets/mark.svg"} width="32" alt="" />
          AI Video Benchmark
        </a>
        <button
          aria-expanded={open}
          aria-label="Navigation"
          className="menu"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""} onClick={() => set(false)}>
          {links.map((s, i) => (
            <a
              key={s}
              className={
                (page || "showcase") === s.toLowerCase() ||
                (!i && page === "watch")
                  ? "active"
                  : ""
              }
              href={"#/" + s.toLowerCase()}
            >
              {s}
            </a>
          ))}
          <a className="git" href={repo} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
function Hover({ v, hero = false }: { v: Film; hero?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <a
      className={hero ? "feature" : "poster"}
      href={watch(v)}
      aria-label={"Preview " + v.title + " " + kind(v)}
      onMouseEnter={() => {
        if (
          matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)")
            .matches
        ) {
          const el = ref.current!;
          el.src = file(v);
          play(el);
        }
      }}
      onMouseLeave={() => {
        const el = ref.current!;
        el.pause();
        el.removeAttribute("src");
        el.load();
      }}
    >
      <img
        loading={hero ? "eager" : "lazy"}
        src={file(v, hero && v.cover ? "cover.png" : "poster.webp")}
        alt=""
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.dataset.fallback) {
            img.dataset.fallback = "1";
            img.src = base + "assets/banner.svg";
          }
        }}
      />
      <video
        muted
        playsInline
        loop
        preload="none"
        ref={ref}
        aria-hidden="true"
        onPlaying={(e) => e.currentTarget.classList.add("playing")}
        onEmptied={(e) => e.currentTarget.classList.remove("playing")}
      />
      <span className="circle">
        <Play fill="currentColor" size={hero ? 23 : 18} />
      </span>
      <span className="stamp">{time(v.duration)}</span>
      {!hero && (
        <span className="code">
          {num(v)} / {kind(v)}
        </span>
      )}
    </a>
  );
}
function Home() {
  const picks = [
    finals.find((v) => v.agent === "Gemini" && v.number === 1),
    finals.find((v) => v.agent === "Gemini" && v.number === 2),
    finals.find((v) => v.agent === "Gemini" && v.number === 3),
  ].filter((v): v is Film => !!v);
  return (
    <>
      <section className="hero">
        <div className="wrap intro">
          <div className="copy">
            <div className="eyebrow">
              <span className="dot" /> EDITING BENCHMARK <b>/</b> VOL. 01
            </div>
            <h1>
              Two AI agents.
              <br />
              <em>
                One creative
                <br />
                challenge.
              </em>
            </h1>
            <p>
              How do AI coding agents turn the same long-form footage into short
              visual stories?
            </p>
            <div className="actions">
              <a className="btn main" href="#/showcase">
                <Play size={16} fill="currentColor" />
                Explore videos
              </a>
              <a className="btn" href="#/compare">
                <Columns2 size={17} />
                Compare edits
              </a>
            </div>
          </div>
          <div className="stage">
            {picks.map((v) => (
              <Hover key={v.id} v={v} hero />
            ))}
            <div className="legend">
              <span>●</span> {agents.join(" + ")}{" "}
              {agents.length === 1 && (
                <>
                  <i /> <span className="violet">✧</span> Gemini pending
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <div className="wrap metrics">
        {[
          [Clapperboard, films.length, "Video files"],
          [
            Clock3,
            time(finals.reduce((n, v) => n + v.duration, 0)),
            "Final runtime",
          ],
          [
            Scan,
            [...new Set(films.map((v) => v.width + " × " + v.height))].join(
              ", ",
            ),
            "Original resolution",
          ],
          [
            Layers,
            [...new Set(films.map((v) => v.fps))].join(", ") + " fps",
            "Frame rate",
          ],
        ].map(([Icon, n, l]: any) => (
          <div key={l}>
            <Icon size={21} />
            <div>
              <strong>{n}</strong>
              <small>{l}</small>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
function Gallery() {
  const [agent, A] = useState("All"),
    [mode, M] = useState("all"),
    [sort, S] = useState("Collection");
  const list = films
    .filter(
      (v) =>
        (agent === "All" || v.agent === agent) &&
        (mode === "all" || mode === v.kind),
    )
    .sort((a, b) =>
      sort === "Collection"
        ? (a.agent === "Gemini" ? 0 : 1) - (b.agent === "Gemini" ? 0 : 1) ||
          ["final", "alt", "clean"].indexOf(a.kind) -
            ["final", "alt", "clean"].indexOf(b.kind) ||
          a.number - b.number
        : sort === "Title"
          ? a.title.localeCompare(b.title)
          : sort === "Duration"
            ? b.duration - a.duration
            : sort === "Recently added"
              ? b.added - a.added
              : a.number - b.number,
    );
  return (
    <section className="wrap block">
      <div className="row">
        <h2>
          Showcase <sup>{list.length}</sup>
        </h2>
        <label>
          <SlidersHorizontal size={15} />
          <select
            aria-label="Sort videos"
            value={sort}
            onChange={(e) => S(e.target.value)}
          >
            {[
              "Collection",
              "Clip number",
              "Duration",
              "Title",
              "Recently added",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="filters">
        {["All", "Codex", "Gemini"].map((x) => (
          <button
            key={x}
            aria-pressed={agent === x}
            onClick={() => {
              A(x);
              if (x === "All") M("all");
            }}
          >
            {x === "All" ? "All videos" : x}
          </button>
        ))}
        <i />
        {["final", "alt", "clean"].map((x, i) => (
          <button
            key={x}
            aria-pressed={mode === x}
            onClick={() => M(mode === x ? "all" : x)}
          >
            {["Final edits", "Alternative hooks", "Clean versions"][i]}
          </button>
        ))}
      </div>
      <div className="grid">
        {list.map((v) => (
          <article key={v.id}>
            <Hover v={v} />
            <div className="row meta">
              <span className={v.agent === "Gemini" ? "violet" : "mint"}>
                {v.agent}
              </span>{" "}
              {v.width}×{v.height} · {v.fps} fps
              <a
                className="icon"
                aria-label={"Download " + v.id}
                download
                href={original(v)}
              >
                <ArrowDownToLine size={17} />
              </a>
            </div>
            <a className="title" lang="ms" href={watch(v)}>
              {v.title}
            </a>
          </article>
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <h3>{agent} edits coming soon</h3>
          <p>No matching files in this collection.</p>
        </div>
      )}
    </section>
  );
}
function Player({ v }: { v: Film }) {
  const ref = useRef<HTMLVideoElement>(null),
    start = useRef(0);
  const [copied, C] = useState(false),
    [error, E] = useState(false);
  const i = films.indexOf(v),
    go = (d: number) =>
      (location.hash = watch(films[(i + d + films.length) % films.length]));
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
    });
    io.observe(el);
    const key = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLElement &&
        e.target.closest(
          "input,select,textarea,button,a,[contenteditable=true]",
        ) &&
        e.key !== "Escape"
      )
        return;
      const actions: Record<string, () => void> = {
        " ": () => (el.paused ? play(el) : el.pause()),
        ArrowLeft: () => (el.currentTime = Math.max(0, el.currentTime - 5)),
        ArrowRight: () => (el.currentTime += 5),
        ArrowUp: () => go(-1),
        ArrowDown: () => go(1),
        m: () => (el.muted = !el.muted),
        f: () =>
          document.fullscreenElement
            ? document.exitFullscreen()
            : el.requestFullscreen(),
        Escape: () => {
          if (!document.fullscreenElement) location.hash = "/showcase";
        },
      };
      if (actions[e.key]) {
        e.preventDefault();
        actions[e.key]();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", key);
    };
  }, [v]);
  return (
    <section className="wrap player">
      <div
        className="screen"
        onTouchStart={(e) => (start.current = e.touches[0].clientY)}
        onTouchEnd={(e) => {
          const d = start.current - e.changedTouches[0].clientY;
          if (Math.abs(d) > 80) go(d > 0 ? 1 : -1);
        }}
      >
        <video
          ref={ref}
          controls
          playsInline
          autoPlay
          poster={file(v, "poster.webp")}
          src={file(v)}
          onError={() => E(true)}
        >
          {v.captions && (
            <track
              kind="subtitles"
              label="Malay"
              srcLang="ms"
              src={file(v, "captions.vtt")}
              default={v.kind === "clean"}
            />
          )}
        </video>
        {error && (
          <p role="alert">
            Preview unavailable. Import media locally or try the original.
          </p>
        )}
      </div>
      <div className="details">
        <a href="#/showcase">
          <ChevronLeft size={16} /> Showcase
        </a>
        <div className="eyebrow">
          {v.agent} / {num(v)} / {kind(v)}
        </div>
        <h2 lang="ms">{v.title}</h2>
        <p>
          {time(v.duration)} · {v.width} × {v.height} · {v.fps} fps · {mb(v)}
        </p>
        <p>
          720p preview ·{" "}
          {v.kind === "clean"
            ? "Optional Malay captions"
            : "Burned-in Malay captions"}
        </p>
        <div className="actions">
          <a className="btn main" download href={original(v)}>
            <ArrowDownToLine />
            Original
          </a>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                C(true);
              } catch {
                prompt("Local link", location.href);
              }
            }}
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy local link"}
          </button>
          {document.pictureInPictureEnabled && (
            <button
              aria-label="Picture in picture"
              onClick={() => ref.current?.requestPictureInPicture()}
            >
              <PictureInPicture2 />
            </button>
          )}
        </div>
        <div className="actions">
          <button onClick={() => go(-1)}>
            <ChevronLeft />
            Previous
          </button>
          <button onClick={() => go(1)}>
            Next
            <ChevronRight />
          </button>
          <a className="btn" href={"#/compare/" + v.id}>
            Compare
          </a>
        </div>
        <small>
          Space to play · ← → seek · ↑ ↓ change edit · M mute · F fullscreen ·
          Esc close
        </small>
      </div>
    </section>
  );
}
function Downloads() {
  return (
    <section className="wrap block">
      <div className="eyebrow">LOCAL LIBRARY</div>
      <h2>Downloads</h2>
      <p>
        Original exports ·{" "}
        {(films.reduce((n, v) => n + v.bytes, 0) / 1e6).toFixed(1)} MB total
      </p>
      <div className="actions">
        <a
          className="btn"
          download
          href={isPages ? releaseBase + "SHA256SUMS" : base + "media/SHA256SUMS"}
        >
          SHA-256 checksums
        </a>
        <a
          className="btn"
          download
          href={
            isPages ? releaseBase + "subtitles.zip" : base + "media/subtitles.zip"
          }
        >
          All subtitles
        </a>
      </div>
      {films.map((v) => (
        <div className="line" key={v.id}>
          <a href={watch(v)}>
            {num(v)} · {v.title}
            <small>
              {v.agent} / {kind(v)} · {time(v.duration)}
            </small>
          </a>
          {v.cover && (
            <a download href={file(v, "cover.png")}>
              Cover
            </a>
          )}
          {v.captions && (
            <a download href={file(v, "captions.srt")}>
              SRT
            </a>
          )}
          <a download href={original(v)}>
            {mb(v)} <ArrowDownToLine size={15} />
          </a>
        </div>
      ))}
    </section>
  );
}
function Method() {
  return (
    <section className="wrap block prose">
      <div className="eyebrow">STUDY 01</div>
      <h2>Methodology</h2>
      <p>
        One source, independent editorial choices. This study asks what each
        agent selects, how it frames a story and how well a viewer can follow
        the result.
      </p>
      <h3>Source and brief</h3>
      <a className="mint" href={info.url}>
        {info.author} · {info.source} <ExternalLink size={15} />
      </a>
      <p>
        01:21:08.50 of Malay documentary narration across seven chapters. Select
        ten distinct short stories, preserve the speaker’s meaning and
        code-switching, design kinetic captions, then provide clean edits and
        three additional openings.
      </p>
      <h3>Measured output</h3>
      {agents.map((ag) => {
        const all = films.filter((v) => v.agent === ag);
        const f = all.filter((v) => v.kind === "final");
        const totDur = f.reduce((n, v) => n + v.duration, 0);
        const avgDur = f.length ? totDur / f.length : 0;
        const totBytes = all.reduce((n, v) => n + v.bytes, 0);
        const avgBytes = all.length ? totBytes / all.length : 0;
        const lufsVals = all
          .map((v) => v.lufs)
          .filter((x): x is number => x != null);
        const lufsStr = lufsVals.length
          ? `${Math.min(...lufsVals).toFixed(1)} to ${Math.max(...lufsVals).toFixed(1)} LUFS`
          : "Not recorded";
        return (
          <p key={ag}>
            <strong className={ag === "Gemini" ? "violet" : "mint"}>
              {ag === "Codex" ? "OpenAI Codex" : "Google Gemini"}
            </strong>{" "}
            — {f.length} final edits ({all.length} total files) · Total final
            runtime {time(totDur)} (avg {avgDur.toFixed(1)}s) · 1080 × 1920 @ 60
            fps H.264 / AAC 48 kHz · Total {(totBytes / 1e6).toFixed(1)} MB (avg{" "}
            {(avgBytes / 1e6).toFixed(1)} MB) · Loudness {lufsStr}.
          </p>
        );
      })}
      <p>
        Both agents ran on 4 CPU cores and 7.8 GiB RAM. Codex used React,
        TypeScript, Remotion, Python, OpenCV and FFmpeg (exact model not
        recorded). Gemini (gemini-4-neon, medium reasoning) authored a
        Remotion + React + TypeScript system and rendered via a Pillow + libass
        + FFmpeg 60 fps pipeline.
      </p>
      <h3>How to compare</h3>
      <p>
        Both agents use the same preview recipe at 720 × 1280, H.264 CRF 20 and
        AAC 160 kbps. Download originals to inspect fine details. Elapsed sync
        starts both cuts together. Source sync requires a verified continuous
        common interval. A topic match alone cannot establish alignment.
      </p>
      <p>
        Rate opening, rhythm, subtitles, graphics, story, audio, clarity and
        preference separately. Personal ratings stay in this browser. The
        exercise measures one project and cannot establish overall model
        superiority.
      </p>
      <h3>Coverage and limits</h3>
      <p>
        Codex used a full-duration automated scan, sampled visuals and listening
        checks of selected passages. The original documentary soundtrack remains
        embedded.{" "}
        {agents.includes("Gemini")
          ? "Check the second run’s production notes for differences."
          : "Gemini results, prompt and resource conditions are pending. No cross-agent findings are available."}
      </p>
      <a className="btn" href="#/compare">
        Open comparison <ArrowRight />
      </a>
    </section>
  );
}
function App() {
  const [route, R] = useState(location.hash);
  useEffect(() => {
    const h = () => {
      R(location.hash);
      scrollTo(0, 0);
    };
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  const [, page, id, id2] = route.split("/"),
    v = films.find((v) => v.id === id),
    v2 = films.find((v) => v.id === id2);
  return (
    <>
      <Header page={page} />
      <main>
        {page === "compare" ? (
          <Compare key={(id || "") + "|" + (id2 || "")} initial={v} second={v2} />
        ) : page === "methodology" ? (
          <Method />
        ) : page === "downloads" ? (
          <Downloads />
        ) : page === "watch" && v ? (
          <Player key={v.id} v={v} />
        ) : page === "showcase" ? (
          <Gallery />
        ) : (
          <>
            <Home />
            <Gallery />
          </>
        )}
      </main>
      <footer className="wrap row">
        <span>
          <LockKeyhole size={14} /> AI Video Benchmark · OpenAI Codex vs Google Gemini
        </span>
        <a href="#/methodology">Methodology ↗</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
