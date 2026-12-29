![AI Video Benchmark — private screening](public/assets/banner.svg)

# AI Video Benchmark

**Private · v1.1.0**  &nbsp; / &nbsp;  [Local showcase](http://127.0.0.1:4173/#/showcase)  &nbsp; / &nbsp;  [Compare](http://127.0.0.1:4173/#/compare)  &nbsp; / &nbsp;  [Methodology](http://127.0.0.1:4173/#/methodology)  &nbsp; / &nbsp;  [Local downloads](http://127.0.0.1:4173/#/downloads)  &nbsp; / &nbsp;  [Releases](https://github.com/ArigatoChan69/ai-video-editing-benchmark/releases)

Explore how OpenAI Codex and Google Gemini independently select, pace, design motion graphics and caption short vertical stories from the same 81-minute Malay documentary. Both collections are now integrated for side-by-side and randomized blind comparison.

> **Access** · Start the local screening server before following any watch or download link. The links point to your own computer. All videos, screenshots and stills remain outside Git per `MEDIA-RIGHTS.md`. Private releases contain code and measured metadata only. GitHub Pages is disabled.

## Technical summary

| Metric | OpenAI Codex (v1.0.0) | Google Gemini (v1.1.0) |
| --- | --- | --- |
| Completed files | 10 final, 3 alt, 10 clean (23 total) | 10 final, 3 alt, 10 clean (23 total) |
| Total final runtime | 225.7s (avg 22.6s) | 495.7s (avg 49.6s) |
| Original delivery | 1080 × 1920 · H.264 High · 60 fps · AAC 48 kHz | 1080 × 1920 · H.264 High · 60 fps · AAC 48 kHz |
| Local preview parity | 720 × 1280 · H.264 CRF 20 · 60 fps · AAC 160k | 720 × 1280 · H.264 CRF 20 · 60 fps · AAC 160k |
| Total original size | 156.4 MB (avg 6.8 MB) | 306.2 MB (avg 13.3 MB) |
| Measured loudness | −14.0 LUFS | −13.2 to −13.0 LUFS |
| Verified model | Not recorded in Codex studio files | `gemini-4-neon` (Antigravity harness, medium reasoning) |

## Side-by-side comparison pairs

Both agents selected highlights independently. Pairs below are matched by actual source timestamps and topics (`data/comparisons.json`).

| Match | Shared topic | OpenAI Codex | Google Gemini | Compare |
| --- | --- | --- | --- | --- |
| Cat A · Same segment | Pelarian Carlos Ghosn dari Jepun dalam kotak audio | [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn) ([DL](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn/codex-01-pelarian-carlos-ghosn.mp4)) | [04 · Cara Gila Bekas CEO Nissan Lari Dari Jepun Dalam Kotak Audio](http://127.0.0.1:4173/#/watch/gemini-04-carlos-ghosn-lari-dalam-kotak-audio) ([DL](http://127.0.0.1:4173/media/gemini-04-carlos-ghosn-lari-dalam-kotak-audio/gemini-04-carlos-ghosn-lari-dalam-kotak-audio.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-01-pelarian-carlos-ghosn/gemini-04-carlos-ghosn-lari-dalam-kotak-audio) |
| Cat A · Same segment | Rakyat Malaysia diperdaya sindiket scammer Kemboja | [05 · Tawaran gaji dolar yang memerangkap rakyat Malaysia](http://127.0.0.1:4173/#/watch/codex-05-jerat-kerja-kemboja) ([DL](http://127.0.0.1:4173/media/codex-05-jerat-kerja-kemboja/codex-05-jerat-kerja-kemboja.mp4)) | [01 · Rakyat Malaysia Dipaksa Jadi Hamba Scammer Di Kemboja](http://127.0.0.1:4173/#/watch/gemini-01-rakyat-malaysia-hamba-scammer-kemboja) ([DL](http://127.0.0.1:4173/media/gemini-01-rakyat-malaysia-hamba-scammer-kemboja/gemini-01-rakyat-malaysia-hamba-scammer-kemboja.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-05-jerat-kerja-kemboja/gemini-01-rakyat-malaysia-hamba-scammer-kemboja) |
| Cat A · Same segment | Budaya kerja lebih masa & Karoshi di Jepun | [04 · Kenapa ada pekerja takut balik awal di Jepun?](http://127.0.0.1:4173/#/watch/codex-04-takut-pulang-awal) ([DL](http://127.0.0.1:4173/media/codex-04-takut-pulang-awal/codex-04-takut-pulang-awal.mp4)) | [05 · Karoshi: Kerja 110 Jam Seminggu Hingga Maut Pada Usia 34 Tahun](http://127.0.0.1:4173/#/watch/gemini-05-karoshi-kerja-110-jam-mati-usia-34) ([DL](http://127.0.0.1:4173/media/gemini-05-karoshi-kerja-110-jam-mati-usia-34/gemini-05-karoshi-kerja-110-jam-mati-usia-34.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-04-takut-pulang-awal/gemini-05-karoshi-kerja-110-jam-mati-usia-34) |
| Cat B · Same topic | Kultus potret pemimpin di Korea Utara | [06 · Pindah rumah di Korea Utara, potret dulu?](http://127.0.0.1:4173/#/watch/codex-06-potret-korea-utara) ([DL](http://127.0.0.1:4173/media/codex-06-potret-korea-utara/codex-06-potret-korea-utara.mp4)) | [02 · Bapa Lepaskan Anak Dalam Banjir Demi Gambar Pemimpin](http://127.0.0.1:4173/#/watch/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin) ([DL](http://127.0.0.1:4173/media/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-06-potret-korea-utara/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin) |
| Cat B · Same topic | Kesan Global Internet Blackout | [08 · Kalau internet terputus, macam mana stok kedai sampai?](http://127.0.0.1:4173/#/watch/codex-08-internet-dan-bekalan) ([DL](http://127.0.0.1:4173/media/codex-08-internet-dan-bekalan/codex-08-internet-dan-bekalan.mp4)) | [03 · 92% Duit Dunia Hanya Wujud Online — Apa Jadi Jika Internet Mati?](http://127.0.0.1:4173/#/watch/gemini-03-92-peratus-duit-dunia-hanya-online) ([DL](http://127.0.0.1:4173/media/gemini-03-92-peratus-duit-dunia-hanya-online/gemini-03-92-peratus-duit-dunia-hanya-online.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-08-internet-dan-bekalan/gemini-03-92-peratus-duit-dunia-hanya-online) |
| Cat B · Same topic | Deep Web & sejarah Dark Web | [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian) ([DL](http://127.0.0.1:4173/media/codex-03-deep-web-harian/codex-03-deep-web-harian.mp4)) | [06 · Fakta Mengejutkan: Dark Web Sebenarnya Dicipta Oleh Tentera Laut AS](http://127.0.0.1:4173/#/watch/gemini-06-dark-web-dicipta-tentera-laut-as) ([DL](http://127.0.0.1:4173/media/gemini-06-dark-web-dicipta-tentera-laut-as/gemini-06-dark-web-dicipta-tentera-laut-as.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-03-deep-web-harian/gemini-06-dark-web-dicipta-tentera-laut-as) |
| Cat B · Same topic | Kebangkitan pertahanan & ketenteraan Jepun | [07 · Counterstrike dan serangan awal, apa bezanya?](http://127.0.0.1:4173/#/watch/codex-07-counterstrike-jepun) ([DL](http://127.0.0.1:4173/media/codex-07-counterstrike-jepun/codex-07-counterstrike-jepun.mp4)) | [07 · Bajet Tentera Jepun $62.2B Tertinggi Sejak 1958 — Bersedia Perang?](http://127.0.0.1:4173/#/watch/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958) ([DL](http://127.0.0.1:4173/media/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-07-counterstrike-jepun/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958) |
| Cat B · Same topic | Krisis sosial & demografi Jepun | [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050) ([DL](http://127.0.0.1:4173/media/codex-02-masalah-8050/codex-02-masalah-8050.mp4)) | [09 · Jepun Memecut Ke Arah Kepupusan: 720K Lahir vs 1.6 Juta Mati](http://127.0.0.1:4173/#/watch/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan) ([DL](http://127.0.0.1:4173/media/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-02-masalah-8050/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan) |
| Cat B · Same topic | Ancaman ribut geomagnetik solar | [09 · Aurora sampai ke Mexico pada 1859?](http://127.0.0.1:4173/#/watch/codex-09-aurora-mexico) ([DL](http://127.0.0.1:4173/media/codex-09-aurora-mexico/codex-09-aurora-mexico.mp4)) | [10 · Hanya 30 Minit Amaran Sebelum Ribut Solar Lumpuhkan Internet Dunia](http://127.0.0.1:4173/#/watch/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet) ([DL](http://127.0.0.1:4173/media/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-09-aurora-mexico/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet) |
| Cat B · Same topic | Penindasan & krisis kemanusiaan Korea Utara | [10 · Bagaimana krisis makanan Korea Utara bermula?](http://127.0.0.1:4173/#/watch/codex-10-krisis-makanan) ([DL](http://127.0.0.1:4173/media/codex-10-krisis-makanan/codex-10-krisis-makanan.mp4)) | [08 · Hukuman 3 Generasi & Kisah Benar Lahir Di Kem 14 Korea Utara](http://127.0.0.1:4173/#/watch/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara) ([DL](http://127.0.0.1:4173/media/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara.mp4)) | [Side-by-side](http://127.0.0.1:4173/#/compare/codex-10-krisis-makanan/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara) |

## Screening room

For a packaged copy, extract the private archive on the machine holding it and run `python3 serve.py`. The browser opens on loopback. Use Ctrl+C to stop.

The gallery supports filtering (`All videos`, `Codex`, `Gemini`, `Final edits`, `Alternative hooks`, `Clean versions`), sorting and muted hover playback. In the player, press Space to toggle playback, left and right to seek, up and down for adjacent edits, M for mute, F for fullscreen or Escape to return.

## Codex and Gemini

Compare any matched or custom pair with synchronized seeking, verified source-time alignment (Category A pairs), side switching, independent playback, active audio toggling and randomized blind review with A / Tie / B scoring and JSON/CSV export. A single project cannot establish which model is universally superior. Scores stay in one browser.

[Read the protocol](docs/methodology.md) · [Add videos](docs/adding-new-videos.md) · [Production workflow](docs/production-workflow.md)

## Local catalog (46 exports)

| Edit | Agent | Version | Length | Original |
| --- | --- | --- | ---: | ---: |
| [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn) | Codex | final | 36.03s | [9.4 MB](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn/codex-01-pelarian-carlos-ghosn.mp4) |
| [01 · Rakyat Malaysia Dipaksa Jadi Hamba Scammer Di Kemboja](http://127.0.0.1:4173/#/watch/gemini-01-rakyat-malaysia-hamba-scammer-kemboja) | Gemini | final | 51.70s | [21.2 MB](http://127.0.0.1:4173/media/gemini-01-rakyat-malaysia-hamba-scammer-kemboja/gemini-01-rakyat-malaysia-hamba-scammer-kemboja.mp4) |
| [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn-alt) | Codex | alt | 36.03s | [9.4 MB](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn-alt/codex-01-pelarian-carlos-ghosn-alt.mp4) |
| [01 · Rakyat Malaysia Dipaksa Jadi Hamba Scammer Di Kemboja](http://127.0.0.1:4173/#/watch/gemini-01-rakyat-malaysia-hamba-scammer-kemboja-alt) | Gemini | alt | 51.70s | [17.3 MB](http://127.0.0.1:4173/media/gemini-01-rakyat-malaysia-hamba-scammer-kemboja-alt/gemini-01-rakyat-malaysia-hamba-scammer-kemboja-alt.mp4) |
| [01 · Bagaimana Carlos Ghosn keluar dari Jepun?](http://127.0.0.1:4173/#/watch/codex-01-pelarian-carlos-ghosn-clean) | Codex | clean | 36.03s | [8.6 MB](http://127.0.0.1:4173/media/codex-01-pelarian-carlos-ghosn-clean/codex-01-pelarian-carlos-ghosn-clean.mp4) |
| [01 · Rakyat Malaysia Dipaksa Jadi Hamba Scammer Di Kemboja](http://127.0.0.1:4173/#/watch/gemini-01-rakyat-malaysia-hamba-scammer-kemboja-clean) | Gemini | clean | 51.70s | [16.3 MB](http://127.0.0.1:4173/media/gemini-01-rakyat-malaysia-hamba-scammer-kemboja-clean/gemini-01-rakyat-malaysia-hamba-scammer-kemboja-clean.mp4) |
| [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050) | Codex | final | 23.37s | [5.8 MB](http://127.0.0.1:4173/media/codex-02-masalah-8050/codex-02-masalah-8050.mp4) |
| [02 · Bapa Lepaskan Anak Dalam Banjir Demi Gambar Pemimpin](http://127.0.0.1:4173/#/watch/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin) | Gemini | final | 46.25s | [12.9 MB](http://127.0.0.1:4173/media/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin.mp4) |
| [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050-alt) | Codex | alt | 23.37s | [5.8 MB](http://127.0.0.1:4173/media/codex-02-masalah-8050-alt/codex-02-masalah-8050-alt.mp4) |
| [02 · Bapa Lepaskan Anak Dalam Banjir Demi Gambar Pemimpin](http://127.0.0.1:4173/#/watch/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin-alt) | Gemini | alt | 46.25s | [10.2 MB](http://127.0.0.1:4173/media/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin-alt/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin-alt.mp4) |
| [02 · Apa sebenarnya masalah 8050 di Jepun?](http://127.0.0.1:4173/#/watch/codex-02-masalah-8050-clean) | Codex | clean | 23.37s | [5.3 MB](http://127.0.0.1:4173/media/codex-02-masalah-8050-clean/codex-02-masalah-8050-clean.mp4) |
| [02 · Bapa Lepaskan Anak Dalam Banjir Demi Gambar Pemimpin](http://127.0.0.1:4173/#/watch/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin-clean) | Gemini | clean | 46.25s | [9.2 MB](http://127.0.0.1:4173/media/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin-clean/gemini-02-bapa-lepaskan-anak-demi-gambar-pemimpin-clean.mp4) |
| [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian) | Codex | final | 16.48s | [4.7 MB](http://127.0.0.1:4173/media/codex-03-deep-web-harian/codex-03-deep-web-harian.mp4) |
| [03 · 92% Duit Dunia Hanya Wujud Online — Apa Jadi Jika Internet Mati?](http://127.0.0.1:4173/#/watch/gemini-03-92-peratus-duit-dunia-hanya-online) | Gemini | final | 39.70s | [7.0 MB](http://127.0.0.1:4173/media/gemini-03-92-peratus-duit-dunia-hanya-online/gemini-03-92-peratus-duit-dunia-hanya-online.mp4) |
| [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian-alt) | Codex | alt | 16.48s | [4.7 MB](http://127.0.0.1:4173/media/codex-03-deep-web-harian-alt/codex-03-deep-web-harian-alt.mp4) |
| [03 · 92% Duit Dunia Hanya Wujud Online — Apa Jadi Jika Internet Mati?](http://127.0.0.1:4173/#/watch/gemini-03-92-peratus-duit-dunia-hanya-online-alt) | Gemini | alt | 39.70s | [7.0 MB](http://127.0.0.1:4173/media/gemini-03-92-peratus-duit-dunia-hanya-online-alt/gemini-03-92-peratus-duit-dunia-hanya-online-alt.mp4) |
| [03 · Buka e-mel pun guna deep web?](http://127.0.0.1:4173/#/watch/codex-03-deep-web-harian-clean) | Codex | clean | 16.48s | [4.3 MB](http://127.0.0.1:4173/media/codex-03-deep-web-harian-clean/codex-03-deep-web-harian-clean.mp4) |
| [03 · 92% Duit Dunia Hanya Wujud Online — Apa Jadi Jika Internet Mati?](http://127.0.0.1:4173/#/watch/gemini-03-92-peratus-duit-dunia-hanya-online-clean) | Gemini | clean | 39.70s | [6.3 MB](http://127.0.0.1:4173/media/gemini-03-92-peratus-duit-dunia-hanya-online-clean/gemini-03-92-peratus-duit-dunia-hanya-online-clean.mp4) |
| [04 · Kenapa ada pekerja takut balik awal di Jepun?](http://127.0.0.1:4173/#/watch/codex-04-takut-pulang-awal) | Codex | final | 16.83s | [7.7 MB](http://127.0.0.1:4173/media/codex-04-takut-pulang-awal/codex-04-takut-pulang-awal.mp4) |
| [04 · Cara Gila Bekas CEO Nissan Lari Dari Jepun Dalam Kotak Audio](http://127.0.0.1:4173/#/watch/gemini-04-carlos-ghosn-lari-dalam-kotak-audio) | Gemini | final | 55.20s | [12.5 MB](http://127.0.0.1:4173/media/gemini-04-carlos-ghosn-lari-dalam-kotak-audio/gemini-04-carlos-ghosn-lari-dalam-kotak-audio.mp4) |
| [04 · Kenapa ada pekerja takut balik awal di Jepun?](http://127.0.0.1:4173/#/watch/codex-04-takut-pulang-awal-clean) | Codex | clean | 16.83s | [7.3 MB](http://127.0.0.1:4173/media/codex-04-takut-pulang-awal-clean/codex-04-takut-pulang-awal-clean.mp4) |
| [04 · Cara Gila Bekas CEO Nissan Lari Dari Jepun Dalam Kotak Audio](http://127.0.0.1:4173/#/watch/gemini-04-carlos-ghosn-lari-dalam-kotak-audio-clean) | Gemini | clean | 55.20s | [11.6 MB](http://127.0.0.1:4173/media/gemini-04-carlos-ghosn-lari-dalam-kotak-audio-clean/gemini-04-carlos-ghosn-lari-dalam-kotak-audio-clean.mp4) |
| [05 · Tawaran gaji dolar yang memerangkap rakyat Malaysia](http://127.0.0.1:4173/#/watch/codex-05-jerat-kerja-kemboja) | Codex | final | 23.05s | [6.7 MB](http://127.0.0.1:4173/media/codex-05-jerat-kerja-kemboja/codex-05-jerat-kerja-kemboja.mp4) |
| [05 · Karoshi: Kerja 110 Jam Seminggu Hingga Maut Pada Usia 34 Tahun](http://127.0.0.1:4173/#/watch/gemini-05-karoshi-kerja-110-jam-mati-usia-34) | Gemini | final | 47.60s | [21.6 MB](http://127.0.0.1:4173/media/gemini-05-karoshi-kerja-110-jam-mati-usia-34/gemini-05-karoshi-kerja-110-jam-mati-usia-34.mp4) |
| [05 · Tawaran gaji dolar yang memerangkap rakyat Malaysia](http://127.0.0.1:4173/#/watch/codex-05-jerat-kerja-kemboja-clean) | Codex | clean | 23.05s | [6.2 MB](http://127.0.0.1:4173/media/codex-05-jerat-kerja-kemboja-clean/codex-05-jerat-kerja-kemboja-clean.mp4) |
| [05 · Karoshi: Kerja 110 Jam Seminggu Hingga Maut Pada Usia 34 Tahun](http://127.0.0.1:4173/#/watch/gemini-05-karoshi-kerja-110-jam-mati-usia-34-clean) | Gemini | clean | 47.60s | [21.2 MB](http://127.0.0.1:4173/media/gemini-05-karoshi-kerja-110-jam-mati-usia-34-clean/gemini-05-karoshi-kerja-110-jam-mati-usia-34-clean.mp4) |
| [06 · Pindah rumah di Korea Utara, potret dulu?](http://127.0.0.1:4173/#/watch/codex-06-potret-korea-utara) | Codex | final | 20.32s | [5.0 MB](http://127.0.0.1:4173/media/codex-06-potret-korea-utara/codex-06-potret-korea-utara.mp4) |
| [06 · Fakta Mengejutkan: Dark Web Sebenarnya Dicipta Oleh Tentera Laut AS](http://127.0.0.1:4173/#/watch/gemini-06-dark-web-dicipta-tentera-laut-as) | Gemini | final | 50.40s | [9.9 MB](http://127.0.0.1:4173/media/gemini-06-dark-web-dicipta-tentera-laut-as/gemini-06-dark-web-dicipta-tentera-laut-as.mp4) |
| [06 · Pindah rumah di Korea Utara, potret dulu?](http://127.0.0.1:4173/#/watch/codex-06-potret-korea-utara-clean) | Codex | clean | 20.32s | [4.6 MB](http://127.0.0.1:4173/media/codex-06-potret-korea-utara-clean/codex-06-potret-korea-utara-clean.mp4) |
| [06 · Fakta Mengejutkan: Dark Web Sebenarnya Dicipta Oleh Tentera Laut AS](http://127.0.0.1:4173/#/watch/gemini-06-dark-web-dicipta-tentera-laut-as-clean) | Gemini | clean | 50.40s | [8.9 MB](http://127.0.0.1:4173/media/gemini-06-dark-web-dicipta-tentera-laut-as-clean/gemini-06-dark-web-dicipta-tentera-laut-as-clean.mp4) |
| [07 · Counterstrike dan serangan awal, apa bezanya?](http://127.0.0.1:4173/#/watch/codex-07-counterstrike-jepun) | Codex | final | 20.68s | [5.2 MB](http://127.0.0.1:4173/media/codex-07-counterstrike-jepun/codex-07-counterstrike-jepun.mp4) |
| [07 · Bajet Tentera Jepun $62.2B Tertinggi Sejak 1958 — Bersedia Perang?](http://127.0.0.1:4173/#/watch/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958) | Gemini | final | 59.15s | [21.4 MB](http://127.0.0.1:4173/media/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958.mp4) |
| [07 · Counterstrike dan serangan awal, apa bezanya?](http://127.0.0.1:4173/#/watch/codex-07-counterstrike-jepun-clean) | Codex | clean | 20.68s | [4.7 MB](http://127.0.0.1:4173/media/codex-07-counterstrike-jepun-clean/codex-07-counterstrike-jepun-clean.mp4) |
| [07 · Bajet Tentera Jepun $62.2B Tertinggi Sejak 1958 — Bersedia Perang?](http://127.0.0.1:4173/#/watch/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958-clean) | Gemini | clean | 59.15s | [20.4 MB](http://127.0.0.1:4173/media/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958-clean/gemini-07-bajet-perang-jepun-tertinggi-sejak-1958-clean.mp4) |
| [08 · Kalau internet terputus, macam mana stok kedai sampai?](http://127.0.0.1:4173/#/watch/codex-08-internet-dan-bekalan) | Codex | final | 26.83s | [10.3 MB](http://127.0.0.1:4173/media/codex-08-internet-dan-bekalan/codex-08-internet-dan-bekalan.mp4) |
| [08 · Hukuman 3 Generasi & Kisah Benar Lahir Di Kem 14 Korea Utara](http://127.0.0.1:4173/#/watch/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara) | Gemini | final | 53.75s | [10.2 MB](http://127.0.0.1:4173/media/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara.mp4) |
| [08 · Kalau internet terputus, macam mana stok kedai sampai?](http://127.0.0.1:4173/#/watch/codex-08-internet-dan-bekalan-clean) | Codex | clean | 26.83s | [9.6 MB](http://127.0.0.1:4173/media/codex-08-internet-dan-bekalan-clean/codex-08-internet-dan-bekalan-clean.mp4) |
| [08 · Hukuman 3 Generasi & Kisah Benar Lahir Di Kem 14 Korea Utara](http://127.0.0.1:4173/#/watch/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara-clean) | Gemini | clean | 53.75s | [9.2 MB](http://127.0.0.1:4173/media/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara-clean/gemini-08-hukuman-tiga-generasi-kem-14-korea-utara-clean.mp4) |
| [09 · Aurora sampai ke Mexico pada 1859?](http://127.0.0.1:4173/#/watch/codex-09-aurora-mexico) | Codex | final | 23.95s | [5.6 MB](http://127.0.0.1:4173/media/codex-09-aurora-mexico/codex-09-aurora-mexico.mp4) |
| [09 · Jepun Memecut Ke Arah Kepupusan: 720K Lahir vs 1.6 Juta Mati](http://127.0.0.1:4173/#/watch/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan) | Gemini | final | 42.30s | [9.4 MB](http://127.0.0.1:4173/media/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan.mp4) |
| [09 · Aurora sampai ke Mexico pada 1859?](http://127.0.0.1:4173/#/watch/codex-09-aurora-mexico-clean) | Codex | clean | 23.95s | [5.0 MB](http://127.0.0.1:4173/media/codex-09-aurora-mexico-clean/codex-09-aurora-mexico-clean.mp4) |
| [09 · Jepun Memecut Ke Arah Kepupusan: 720K Lahir vs 1.6 Juta Mati](http://127.0.0.1:4173/#/watch/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan-clean) | Gemini | clean | 42.30s | [8.8 MB](http://127.0.0.1:4173/media/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan-clean/gemini-09-jepun-sedang-memecut-ke-arah-kepupusan-clean.mp4) |
| [10 · Bagaimana krisis makanan Korea Utara bermula?](http://127.0.0.1:4173/#/watch/codex-10-krisis-makanan) | Codex | final | 18.12s | [10.4 MB](http://127.0.0.1:4173/media/codex-10-krisis-makanan/codex-10-krisis-makanan.mp4) |
| [10 · Hanya 30 Minit Amaran Sebelum Ribut Solar Lumpuhkan Internet Dunia](http://127.0.0.1:4173/#/watch/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet) | Gemini | final | 49.65s | [17.2 MB](http://127.0.0.1:4173/media/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet.mp4) |
| [10 · Bagaimana krisis makanan Korea Utara bermula?](http://127.0.0.1:4173/#/watch/codex-10-krisis-makanan-clean) | Codex | clean | 18.12s | [10.0 MB](http://127.0.0.1:4173/media/codex-10-krisis-makanan-clean/codex-10-krisis-makanan-clean.mp4) |
| [10 · Hanya 30 Minit Amaran Sebelum Ribut Solar Lumpuhkan Internet Dunia](http://127.0.0.1:4173/#/watch/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet-clean) | Gemini | clean | 49.65s | [16.7 MB](http://127.0.0.1:4173/media/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet-clean/gemini-10-amaran-30-minit-ribut-solar-lumpuhkan-internet-clean.mp4) |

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
