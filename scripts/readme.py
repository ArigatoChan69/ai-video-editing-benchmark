from pathlib import Path
import json

videos = json.loads(Path("data/videos.json").read_text())
pairs = json.loads(Path("data/comparisons.json").read_text())
info = json.loads(Path("data/benchmark.json").read_text())
by_id = {v["id"]: v for v in videos}
base = "https://arigatochan69.github.io/ai-video-editing-benchmark/"

codex_v = [v for v in videos if v["agent"] == "Codex"]
gemini_v = [v for v in videos if v["agent"] == "Gemini"]
codex_f = [v for v in codex_v if v["kind"] == "final"]
gemini_f = [v for v in gemini_v if v["kind"] == "final"]

cross = [
    p for p in pairs
    if by_id.get(p["ids"][0], {}).get("agent") != by_id.get(p["ids"][1], {}).get("agent")
]

with open("README.md", "w", encoding="utf-8") as f:
    print(f"""![AI Video Benchmark — private screening](public/assets/banner.svg)

# AI Video Benchmark

**Public · v{info['version']}**  &nbsp; / &nbsp;  [Live website]({base})  &nbsp; / &nbsp;  [Showcase]({base}#/showcase)  &nbsp; / &nbsp;  [Compare]({base}#/compare)  &nbsp; / &nbsp;  [Methodology]({base}#/methodology)  &nbsp; / &nbsp;  [Downloads]({base}#/downloads)  &nbsp; / &nbsp;  [Releases](https://github.com/ArigatoChan69/ai-video-editing-benchmark/releases)

Explore how OpenAI Codex and Google Gemini independently select, pace, design motion graphics and caption short vertical stories from the same 81-minute Malay documentary. Both collections are now integrated for side-by-side and randomized blind comparison.

> **Live Website** · Published on GitHub Pages at [{base}]({base}). Per `MEDIA-RIGHTS.md`, third-party source video binaries remain outside Git; run `npm run media:import` + `python3 scripts/serve.py` locally to stream full video files side-by-side.

## Technical summary

| Metric | OpenAI Codex (v1.0.0) | Google Gemini (v1.1.0) |
| --- | --- | --- |
| Completed files | {len(codex_f)} final, {len([v for v in codex_v if v['kind']=='alt'])} alt, {len([v for v in codex_v if v['kind']=='clean'])} clean ({len(codex_v)} total) | {len(gemini_f)} final, {len([v for v in gemini_v if v['kind']=='alt'])} alt, {len([v for v in gemini_v if v['kind']=='clean'])} clean ({len(gemini_v)} total) |
| Total final runtime | {sum(v['duration'] for v in codex_f):.1f}s (avg {sum(v['duration'] for v in codex_f)/len(codex_f):.1f}s) | {sum(v['duration'] for v in gemini_f):.1f}s (avg {sum(v['duration'] for v in gemini_f)/len(gemini_f):.1f}s) |
| Original delivery | 1080 × 1920 · H.264 High · 60 fps · AAC 48 kHz | 1080 × 1920 · H.264 High · 60 fps · AAC 48 kHz |
| Local preview parity | 720 × 1280 · H.264 CRF 20 · 60 fps · AAC 160k | 720 × 1280 · H.264 CRF 20 · 60 fps · AAC 160k |
| Total original size | {sum(v['bytes'] for v in codex_v)/1e6:.1f} MB (avg {sum(v['bytes'] for v in codex_v)/len(codex_v)/1e6:.1f} MB) | {sum(v['bytes'] for v in gemini_v)/1e6:.1f} MB (avg {sum(v['bytes'] for v in gemini_v)/len(gemini_v)/1e6:.1f} MB) |
| Measured loudness | −14.0 LUFS | −13.2 to −13.0 LUFS |
| Verified model | Not recorded in Codex studio files | `gemini-4-neon` (Antigravity harness, medium reasoning) |

## Side-by-side comparison pairs

Both agents selected highlights independently. Pairs below are matched by actual source timestamps and topics (`data/comparisons.json`).

| Match | Shared topic | OpenAI Codex | Google Gemini | Compare |
| --- | --- | --- | --- | --- |""", file=f)
    for p in cross:
        c = by_id[p["ids"][0]]
        g = by_id[p["ids"][1]]
        badge = "Cat A · Same segment" if p["match"] == "Same source segment" else "Cat B · Same topic"
        print(
            f"| {badge} | {p.get('topic', '')} | "
            f"[{c['number']:02} · {c['title']}]({base}#/watch/{c['id']}) ([DL]({base}media/{c['id']}/{c['id']}.mp4)) | "
            f"[{g['number']:02} · {g['title']}]({base}#/watch/{g['id']}) ([DL]({base}media/{g['id']}/{g['id']}.mp4)) | "
            f"[Side-by-side]({base}#/compare/{c['id']}/{g['id']}) |",
            file=f,
        )

    print(f"""
## Screening room

For a packaged copy, extract the private archive on the machine holding it and run `python3 serve.py`. The browser opens on loopback. Use Ctrl+C to stop.

The gallery supports filtering (`All videos`, `Codex`, `Gemini`, `Final edits`, `Alternative hooks`, `Clean versions`), sorting and muted hover playback. In the player, press Space to toggle playback, left and right to seek, up and down for adjacent edits, M for mute, F for fullscreen or Escape to return.

## Codex and Gemini

Compare any matched or custom pair with synchronized seeking, verified source-time alignment (Category A pairs), side switching, independent playback, active audio toggling and randomized blind review with A / Tie / B scoring and JSON/CSV export. A single project cannot establish which model is universally superior. Scores stay in one browser.

[Read the protocol](docs/methodology.md) · [Add videos](docs/adding-new-videos.md) · [Production workflow](docs/production-workflow.md)

## Local catalog ({len(videos)} exports)

| Edit | Agent | Version | Length | Original |
| --- | --- | --- | ---: | ---: |""", file=f)
    for v in videos:
        n = v["id"]
        print(
            f"| [{v['number']:02} · {v['title']}]({base}#/watch/{n}) | {v['agent']} | {v['kind']} | {v['duration']:.2f}s | [{v['bytes']/1e6:.1f} MB]({base}media/{n}/{n}.mp4) |",
            file=f,
        )

    print("""
## Development

Use Node 22.12+, Python 3.10+, Chromium, FFprobe and FFmpeg with libx264 and libwebp. Studio directories stay outside this repository.

```sh
npm ci
npm run media:import -- ../ShortFormStudio Codex
npm run media:import -- ../GeminiStudio Gemini
npm run media:validate
npm run build
npm test
python3 scripts/serve.py
```

The package command (`npm run package:local`) writes an ignored archive for private viewing. **Never attach this archive to a release.** Rebuild this catalog with `python3 scripts/readme.py` after updating metadata.

| Path | Purpose |
| --- | --- |
| src | React and TypeScript interface, playback, side-by-side comparison, blind scoring and styles |
| data | Technical measurements, provenance and verified comparison intervals |
| public/assets | Original project mark and banner |
| scripts | Local FFmpeg import, validation, smoke tests, README generator and offline packaging |
| docs | Protocol, production notes and intake guide |
| public/media, public/screenshots, dist, .local | Local-only material excluded from version control |

## Credits and scope

Original documentary by APHD · [80 Minit Rahsia Gelap Dunia](https://www.youtube.com/watch?v=gx3YOl0n2TU). Edited independently by OpenAI Codex and Google Gemini using Remotion, React, TypeScript, Python and FFmpeg. Interface built with React, Vite, Inter and Lucide. No association with the original publisher or endorsement by either AI provider is implied.

[Media rights](MEDIA-RIGHTS.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
""", file=f, end="")
