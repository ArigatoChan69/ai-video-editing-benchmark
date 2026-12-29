from pathlib import Path
import json

videos = json.loads(Path("data/videos.json").read_text())
pairs = json.loads(Path("data/comparisons.json").read_text())
info = json.loads(Path("data/benchmark.json").read_text())
by_id = {v["id"]: v for v in videos}
base = "https://arigatochan69.github.io/ai-video-editing-benchmark/"
rel = "https://github.com/ArigatoChan69/ai-video-editing-benchmark/releases/download/v1.1.0/"

codex_v = [v for v in videos if v["agent"] == "Codex"]
gemini_v = [v for v in videos if v["agent"] == "Gemini"]
codex_f = [v for v in codex_v if v["kind"] == "final"]
gemini_f = [v for v in gemini_v if v["kind"] == "final"]

cross = [
    p for p in pairs
    if by_id.get(p["ids"][0], {}).get("agent") != by_id.get(p["ids"][1], {}).get("agent")
]

with open("README.md", "w", encoding="utf-8") as f:
    print(f"""![AI Video Benchmark](public/assets/banner.svg)

# AI Video Benchmark — OpenAI Codex vs Google Gemini

**Public · v{info['version']}**  &nbsp; / &nbsp;  [Live Website]({base})  &nbsp; / &nbsp;  [Video Gallery]({base}#/showcase)  &nbsp; / &nbsp;  [Side-by-Side Compare]({base}#/compare)  &nbsp; / &nbsp;  [Methodology]({base}#/methodology)  &nbsp; / &nbsp;  [Downloads]({base}#/downloads)  &nbsp; / &nbsp;  [Releases](https://github.com/ArigatoChan69/ai-video-editing-benchmark/releases)

Explore how **OpenAI Codex** and **Google Gemini** independently select, pace, design motion graphics and caption short vertical stories from the same 81-minute Malay documentary (*80 Minit Rahsia Gelap Dunia* by APHD). All 23 Google Gemini videos play directly on the live GitHub Pages site with full 1080 × 1920 originals available on [Release v1.1.0](https://github.com/ArigatoChan69/ai-video-editing-benchmark/releases/tag/v1.1.0).

## Technical Summary

| Metric | OpenAI Codex (v1.0.0) | Google Gemini (v1.1.0) |
| --- | --- | --- |
| Completed files | {len(codex_f)} final, {len([v for v in codex_v if v['kind']=='alt'])} alt, {len([v for v in codex_v if v['kind']=='clean'])} clean ({len(codex_v)} total) | {len(gemini_f)} final, {len([v for v in gemini_v if v['kind']=='alt'])} alt, {len([v for v in gemini_v if v['kind']=='clean'])} clean ({len(gemini_v)} total) |
| Total final runtime | {sum(v['duration'] for v in codex_f):.1f}s (avg {sum(v['duration'] for v in codex_f)/len(codex_f):.1f}s) | {sum(v['duration'] for v in gemini_f):.1f}s (avg {sum(v['duration'] for v in gemini_f)/len(gemini_f):.1f}s) |
| Original delivery | 1080 × 1920 · H.264 High · 60 fps · AAC 48 kHz | 1080 × 1920 · H.264 High · 60 fps · AAC 48 kHz |
| Web playback preview | 720 × 1280 · H.264 CRF 20 · 60 fps · AAC 160k | 720 × 1280 · H.264 CRF 20 · 60 fps · AAC 160k |
| Total original size | {sum(v['bytes'] for v in codex_v)/1e6:.1f} MB (avg {sum(v['bytes'] for v in codex_v)/len(codex_v)/1e6:.1f} MB) | {sum(v['bytes'] for v in gemini_v)/1e6:.1f} MB (avg {sum(v['bytes'] for v in gemini_v)/len(gemini_v)/1e6:.1f} MB) |
| Measured loudness | −14.0 LUFS | −13.2 to −13.0 LUFS |
| Verified model | Not recorded in Codex studio files | `gemini-4-neon` (Antigravity harness, medium reasoning) |

## Google Gemini — Live Playable Gallery (10 Final Edits)

Click any thumbnail to watch directly on GitHub Pages, or download the full 1080 × 1920 60 fps original from Release `v1.1.0`.

| Preview | Clip | Duration | Watch Live | Original 1080p |
| --- | --- | ---: | --- | ---: |""", file=f)
    for v in gemini_f:
        n = v["id"]
        print(
            f"| [<img src=\"public/media/{n}/poster.webp\" width=\"110\" alt=\"{v['title']}\">]({base}#/watch/{n}) | "
            f"**{v['number']:02} · {v['title']}** | {v['duration']:.1f}s | "
            f"[▶ Watch]({base}#/watch/{n}) | [{v['bytes']/1e6:.1f} MB]({rel}{n}.mp4) |",
            file=f,
        )

    print(f"""
## Side-by-Side Comparison Pairs

Both agents selected highlights independently. Pairs below are matched by actual source timestamps and topics (`data/comparisons.json`).

| Match | Shared topic | OpenAI Codex | Google Gemini | Compare |
| --- | --- | --- | --- | --- |""", file=f)
    for p in cross:
        c = by_id[p["ids"][0]]
        g = by_id[p["ids"][1]]
        badge = "Cat A · Same segment" if p["match"] == "Same source segment" else "Cat B · Same topic"
        print(
            f"| {badge} | {p.get('topic', '')} | "
            f"[{c['number']:02} · {c['title']}]({base}#/watch/{c['id']}) | "
            f"[{g['number']:02} · {g['title']}]({base}#/watch/{g['id']}) ([DL]({rel}{g['id']}.mp4)) | "
            f"[Side-by-side]({base}#/compare/{c['id']}/{g['id']}) |",
            file=f,
        )

    print(f"""
## Complete Catalog ({len(videos)} Exports)

| Edit | Agent | Version | Length | Original |
| --- | --- | --- | ---: | ---: |""", file=f)
    for v in videos:
        n = v["id"]
        dl = f"{rel}{n}.mp4" if v["agent"] == "Gemini" else f"{base}media/{n}/{n}.mp4"
        print(
            f"| [{v['number']:02} · {v['title']}]({base}#/watch/{n}) | {v['agent']} | {v['kind']} | {v['duration']:.2f}s | [{v['bytes']/1e6:.1f} MB]({dl}) |",
            file=f,
        )

    print("""
## Local Development

```sh
npm ci
npm run media:import -- ../ShortFormStudio Codex
npm run media:import -- ../GeminiStudio Gemini
npm run media:validate
npm run build
npm test
python3 scripts/serve.py
```

[Methodology](docs/methodology.md) · [Add videos](docs/adding-new-videos.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
""", file=f, end="")
