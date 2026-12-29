# Comparison protocol

Use the same documentary and brief where possible. Ask each agent to identify standalone stories, preserve Malay narration, reframe for portrait presentation and provide timed captions, motion design, mixed audio and clean variants. Record differences in tools, prompts, cut lengths, available compute, intervention and time.

## Source material

The source lasted 01:21:08.50 (`80 Minit Rahsia Gelap Dunia` by APHD across seven chapters). Both agents received the same creative production brief and reference video (`WhatsApp Video 2026-12-28 at 16.01.05.mp4`).

## OpenAI Codex run (v1.0.0)

The archived run identifies Codex. Its precise editing model and wall-clock production time were not recorded in the studio reports. Codex used React, TypeScript, Remotion, Python, OpenCV and FFmpeg on four CPU cores with 7.8 GiB RAM. The original production used a full automated scan, sampled visual review and audio checks of selected material. It retained the mixed soundtrack. The ten continuous narration passages include two short illustrative picture inserts. Clean files retain original in-picture text and editorial headlines. Measured loudness was −14 LUFS with true peaks from −1.7 to −1.4 dBTP.

## Google Gemini run (v1.1.0)

The Gemini run used `gemini-4-neon` (medium reasoning effort) inside the Antigravity harness on four CPU cores and 7.8 GiB RAM (no GPU). Gemini analyzed the full 81-minute Malaysian Malay word-level transcript (`11,055` words across 7 chapters) and a 60-frame visual overview contact sheet, scored 25 highlight candidates, and selected 10 distinct stories (8 continuous single-segment cuts and 2 tightened two-segment cuts: clips 09 and 10). Gemini authored a reusable Remotion + React + TypeScript component library (`ShortFormStudio/src/`) and rendered the 23 full-resolution 1080 × 1920 @ 60 fps H.264 High exports via a Pillow + libass + FFmpeg compositor to avoid CPU-only headless Chromium bottlenecks. Measured integrated loudness ranges from −13.2 to −13.0 LUFS with synthesized editorial SFX mixed beneath mastered narration. YouTube returned an anti-bot challenge after initial download of the full 360p H.264 proxy and 161 kbps Opus audio; no anti-bot bypass was attempted, so source footage was upscaled with Lanczos + unsharp filtering and framed inside a dark-grid cinema monitor layout. Before inspecting any Codex outputs, all 23 Gemini originals were frozen with SHA-256 checksums.

## Measurement and parity

FFprobe supplies container and stream metadata. SHA-256 identifies byte duplicates. Use full-resolution originals for judging fine detail. All browser previews for both agents use the exact same Lanczos scale, 720 × 1280, H.264 CRF 20, AAC 160 kbps, fast-start and inherited 60 fps frame rate.

## Pairing and blind review

Pairing follows verified edit decisions:
- **Same source segment (Category A)**: Both agents selected overlapping continuous excerpts of the same master recording, enabling verified source-time synchronization.
- **Similar topic (Category B)**: Both clips cover the same documentary subject using different passages (elapsed-time sync only).
- **Different editorial selection (Category C)** / **Unmatched (Category D)**: Independently chosen stories without a direct counterpart.

Elapsed alignment is a viewing convenience and stops at the shorter edit. Frame stepping is time-based and subject to browser seeking precision. A blind pass randomizes screen position, hides labels and stores one active review in `localStorage`. Recognizable styles or text may reveal authorship. Rate both edits from 1 to 10 on the eight dimensions, choose a preference (or tie), reveal the identities and export before resetting. Scores describe only the current reviewer. No aggregation, tracking, model ranking or inference about audience behavior is provided.
