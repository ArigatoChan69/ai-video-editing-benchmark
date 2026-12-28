![AI Video Benchmark — private screening](public/assets/banner.svg)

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
| --- | --- | --- | ---: | ---: |
| [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn) | Codex | final | 36.03s | [9.4 MB](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn/codex-01-pelarian-carlos-ghosn.mp4) |
| [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn-alt) | Codex | alt | 36.03s | [9.4 MB](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn-alt/codex-01-pelarian-carlos-ghosn-alt.mp4) |
| [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn-clean) | Codex | clean | 36.03s | [8.6 MB](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn-clean/codex-01-pelarian-carlos-ghosn-clean.mp4) |
| [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050) | Codex | final | 23.37s | [5.8 MB](http://127.0.0.1:4173/media/codex-02-masalah-8050/codex-02-masalah-8050.mp4) |
| [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050-alt) | Codex | alt | 23.37s | [5.8 MB](http://127.0.0.1:4173/media/codex-02-masalah-8050-alt/codex-02-masalah-8050-alt.mp4) |
| [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050-clean) | Codex | clean | 23.37s | [5.3 MB](http://127.0.0.1:4173/media/codex-02-masalah-8050-clean/codex-02-masalah-8050-clean.mp4) |
| [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian) | Codex | final | 16.48s | [4.7 MB](http://127.0.0.1:4173/media/codex-03-deep-web-harian/codex-03-deep-web-harian.mp4) |
| [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian-alt) | Codex | alt | 16.48s | [4.7 MB](http://127.0.0.1:4173/media/codex-03-deep-web-harian-alt/codex-03-deep-web-harian-alt.mp4) |
| [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian-clean) | Codex | clean | 16.48s | [4.3 MB](http://127.0.0.1:4173/media/codex-03-deep-web-harian-clean/codex-03-deep-web-harian-clean.mp4) |
| [04 · Kenapa ada pekerja takut balik awal di Jepun?](http://127.0.0.1:4173/#/watch/codex-04-takut-pulang-awal) | Codex | final | 16.83s | [7.7 MB](http://127.0.0.1:4173/media/codex-04-takut-pulang-awal/codex-04-takut-pulang-awal.mp4) |
| [04 · Kenapa ada pekerja takut balik awal di Jepun?](http://127.0.0.1:4173/#/watch/codex-04-takut-pulang-awal-clean) | Codex | clean | 16.83s | [7.3 MB](http://127.0.0.1:4173/media/codex-04-takut-pulang-awal-clean/codex-04-takut-pulang-awal-clean.mp4) |
| [05 · Tawaran gaji dolar yang memerangkap rakyat Malaysia](http://127.0.0.1:4173/#/watch/codex-05-jerat-kerja-kemboja) | Codex | final | 23.05s | [6.7 MB](http://127.0.0.1:4173/media/codex-05-jerat-kerja-kemboja/codex-05-jerat-kerja-kemboja.mp4) |
| [05 · Tawaran gaji dolar yang memerangkap rakyat Malaysia](http://127.0.0.1:4173/#/watch/codex-05-jerat-kerja-kemboja-clean) | Codex | clean | 23.05s | [6.2 MB](http://127.0.0.1:4173/media/codex-05-jerat-kerja-kemboja-clean/codex-05-jerat-kerja-kemboja-clean.mp4) |
| [06 · Pindah rumah di Korea Utara, potret dulu?](http://127.0.0.1:4173/#/watch/codex-06-potret-korea-utara) | Codex | final | 20.32s | [5.0 MB](http://127.0.0.1:4173/media/codex-06-potret-korea-utara/codex-06-potret-korea-utara.mp4) |
| [06 · Pindah rumah di Korea Utara, potret dulu?](http://127.0.0.1:4173/#/watch/codex-06-potret-korea-utara-clean) | Codex | clean | 20.32s | [4.6 MB](http://127.0.0.1:4173/media/codex-06-potret-korea-utara-clean/codex-06-potret-korea-utara-clean.mp4) |
| [07 · Counterstrike dan serangan awal, apa bezanya?](http://127.0.0.1:4173/#/watch/codex-07-counterstrike-jepun) | Codex | final | 20.68s | [5.2 MB](http://127.0.0.1:4173/media/codex-07-counterstrike-jepun/codex-07-counterstrike-jepun.mp4) |
| [07 · Counterstrike dan serangan awal, apa bezanya?](http://127.0.0.1:4173/#/watch/codex-07-counterstrike-jepun-clean) | Codex | clean | 20.68s | [4.7 MB](http://127.0.0.1:4173/media/codex-07-counterstrike-jepun-clean/codex-07-counterstrike-jepun-clean.mp4) |
| [08 · Kalau internet terputus, macam mana stok kedai sampai?](http://127.0.0.1:4173/#/watch/codex-08-internet-dan-bekalan) | Codex | final | 26.83s | [10.3 MB](http://127.0.0.1:4173/media/codex-08-internet-dan-bekalan/codex-08-internet-dan-bekalan.mp4) |
| [08 · Kalau internet terputus, macam mana stok kedai sampai?](http://127.0.0.1:4173/#/watch/codex-08-internet-dan-bekalan-clean) | Codex | clean | 26.83s | [9.6 MB](http://127.0.0.1:4173/media/codex-08-internet-dan-bekalan-clean/codex-08-internet-dan-bekalan-clean.mp4) |
| [09 · Aurora sampai ke Mexico pada 1859?](http://127.0.0.1:4173/#/watch/codex-09-aurora-mexico) | Codex | final | 23.95s | [5.6 MB](http://127.0.0.1:4173/media/codex-09-aurora-mexico/codex-09-aurora-mexico.mp4) |
| [09 · Aurora sampai ke Mexico pada 1859?](http://127.0.0.1:4173/#/watch/codex-09-aurora-mexico-clean) | Codex | clean | 23.95s | [5.0 MB](http://127.0.0.1:4173/media/codex-09-aurora-mexico-clean/codex-09-aurora-mexico-clean.mp4) |
| [10 · Bagaimana krisis makanan Korea Utara bermula?](http://127.0.0.1:4173/#/watch/codex-10-krisis-makanan) | Codex | final | 18.12s | [10.4 MB](http://127.0.0.1:4173/media/codex-10-krisis-makanan/codex-10-krisis-makanan.mp4) |
| [10 · Bagaimana krisis makanan Korea Utara bermula?](http://127.0.0.1:4173/#/watch/codex-10-krisis-makanan-clean) | Codex | clean | 18.12s | [10.0 MB](http://127.0.0.1:4173/media/codex-10-krisis-makanan-clean/codex-10-krisis-makanan-clean.mp4) |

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
