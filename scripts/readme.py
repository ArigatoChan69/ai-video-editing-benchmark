from pathlib import Path
import json
videos=json.loads(Path('data/videos.json').read_text())
base='http://127.0.0.1:4173/'
with open('README.md','w') as f:
 print("""![AI Video Benchmark — private screening](public/assets/banner.svg)

# AI Video Benchmark

**Private · v1.0.0**  &nbsp; / &nbsp;  [Local showcase](http://127.0.0.1:4173/#/showcase)  &nbsp; / &nbsp;  [Compare](http://127.0.0.1:4173/#/compare)  &nbsp; / &nbsp;  [Local downloads](http://127.0.0.1:4173/#/downloads)  &nbsp; / &nbsp;  [Releases](https://github.com/ArigatoChan69/ai-video-editing-benchmark/releases)

Explore how coding agents select, pace and caption short stories from the same Malay documentary. The initial collection covers work culture, digital privacy, geopolitical history and infrastructure. Gemini results are pending.

> **Access** · Start the local screening server before following any watch or download link. The links point to your own computer. All videos, screenshots and stills remain outside Git. The private release contains code and measured metadata only. Pages is disabled.

| Collection | Delivery | Local playback |
| --- | --- | --- |
| 10 Codex stories, 3 hook variations, 10 clean versions | 1080 × 1920 · H.264 High · 60 fps · AAC · 48 kHz | 720 × 1280 · 60 fps · optional WebVTT |

## Screening room

For a packaged copy, extract the private archive on the machine holding it and run `python3 serve.py`. The browser opens on loopback. Use Ctrl+C to stop. The screenshots folder in that package shows the gallery, player, comparison and mobile views.

The gallery supports filtering, sorting and muted hover playback. In the player, press Space to toggle playback, left and right to seek, up and down for adjacent edits, M for mute, F for fullscreen or Escape to return. Local links reopen the same clip.

## Codex and Gemini

The right pane stays pending until a second collection is imported. Compare available variants to try synchronized seeking, side switching, independent playback, active audio and randomized blind review. A single project cannot establish which model is better. Scores stay in one browser. Export the scorecard before resetting it.

[Read the protocol](docs/methodology.md) · [Add Gemini edits](docs/adding-new-videos.md) · [Production workflow](docs/production-workflow.md)

## Local catalog

| Edit | Agent | Version | Length | Original |
| --- | --- | --- | ---: | ---: |""",file=f)
 for v in videos:
  n=v['id']; print(f"| [{v['number']:02} · {v['title']}]({base}#/watch/{n}) | {v['agent']} | {v['kind']} | {v['duration']:.2f}s | [{v['bytes']/1e6:.1f} MB]({base}media/{n}/{n}.mp4) |",file=f)
 print("""
## Development

Use Node 22.12+, Python 3.10+, Chromium, FFprobe and FFmpeg with libx264 and libwebp. The studio directory stays outside this repository. Without a local media import, the checkout supplies source and catalog only.

```sh
npm ci
npm run media:import -- ../ShortFormStudio Codex
npm run media:validate
npm run dev
```

After development, stop Vite. The following commands build, test and launch the local production site. The browser tests use port 4288 and default to /usr/bin/chromium. Set CHROME to your browser executable if necessary.

```sh
npm run build
npm test
npm run package:local
python3 scripts/serve.py
```

The package command writes an ignored archive for private viewing. **Never attach this archive to a release.** Rebuild the catalog with `python3 scripts/readme.py` after adding new metadata.

| Path | Purpose |
| --- | --- |
| src | React and TypeScript interface, playback, scoring and styles |
| data | Technical measurements, provenance and verified comparison intervals |
| public/assets | Original project mark and banner |
| scripts | Local FFmpeg import, validation, smoke tests and offline packaging |
| docs | Method, production notes and intake guide |
| public/media, public/screenshots, dist, .local | Local-only material excluded from version control |

## Credits and scope

Original documentary by APHD · [80 Minit Rahsia Gelap Dunia](https://www.youtube.com/watch?v=gx3YOl0n2TU). Editing with OpenAI Codex, Remotion and FFmpeg. Interface built with React, Vite, Inter and Lucide. No association with the original publisher or endorsement by either AI provider is implied.

[Media rights](MEDIA-RIGHTS.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
""",file=f,end="")
