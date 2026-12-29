import rows from "../data/videos.json";
export type Film = Omit<(typeof rows)[number], "lufs" | "source"> & {
  lufs: number | null;
  source: number[] | null;
};
export const films: Film[] = rows;
export const base = import.meta.env.BASE_URL;
export const repo =
  "https://github.com/ArigatoChan69/ai-video-editing-benchmark";
export const isPages =
  typeof location !== "undefined" && location.hostname.endsWith("github.io");
export const isHosted = (v: Film) => !isPages || v.agent === "Gemini";
export const releaseBase = repo + "/releases/download/v1.1.0/";
export const file = (v: Film, s = "preview.mp4") =>
  base + "media/" + v.id + "/" + s;
export const original = (v: Film) =>
  isPages && v.agent === "Gemini"
    ? releaseBase + v.id + ".mp4"
    : file(v, v.id + ".mp4");
export const time = (n: number) =>
  [Math.floor(n / 60), Math.floor(n % 60)]
    .map((p) => String(p).padStart(2, "0"))
    .join(":");
export const mb = (v: Film) => (v.bytes / 1e6).toFixed(1) + " MB";
export const num = (v: Film) => String(v.number).padStart(2, "0");
export const kind = (v: Film) =>
  ({ final: "Final edit", alt: "Alt hook", clean: "Clean" })[v.kind];
export const finals = films.filter((v) => v.kind === "final");
export const agents = [...new Set(films.map((v) => v.agent))];
export const watch = (v: Film) => "#/watch/" + v.id;
export const play = (el: HTMLVideoElement) => el.play().catch(() => {});
