# Adding Gemini footage locally

Keep the production directory outside the checkout. Obtain suitable permission for local use. Provide a sibling studio folder with the same layout as the Codex collection.

```text
GeminiStudio/
  analysis/selected_clips.json
  exports/final/01_example.mp4
  exports/alternatives/01_example.mp4
  exports/clean/01_example.mp4
  exports/covers/01_example.png
  exports/subtitles/01_example.srt
```

Only the final edit and edit list are mandatory. Use a unique safe filename stem with letters, digits, underscores and hyphens. The edit list is a JSON array. This is a schema example only.

```json
[{"id":1,"name":"01_example","title":"Replace with actual title","source":null}]
```

Supply source start and end in seconds only for a confirmed continuous excerpt. Otherwise keep source null. Place optional loudness measurements under reports/checks/final_01_example.json with a numeric LUFS field. Use UTF-8 SubRip captions. Import the entire agent collection on each update. Archive the previous local folder before replacing any originals. Preserve other agents’ existing local media.

```sh
npm run media:import -- ../GeminiStudio Gemini
npm run media:validate
npm run build
python3 scripts/serve.py
```

The shared import script uses the same output settings for both agents. Add verified relationships in data/comparisons.json using the new manifest IDs. Each object has an ids array of two strings and a match field chosen from Same source segment, Similar topic, Different editorial selection or Unmatched. Leave starts and length absent unless verified. For continuous overlapping excerpts of the same master, subtract each excerpt's source start from the later source start to obtain the two local offsets in ids order. Set length to the earlier end minus the later start. Require a positive interval. Check the audio and pictures at both ends. For nonlinear edits use elapsed mode unless a shared continuous segment is independently verified. The pairs.py utility regenerates the original Codex baseline and replaces any manual mappings, so skip it when adding agents.

Record the exact prompt, model, available resources, time and deviations in the methodology before reviewing. No Gemini edit or claim is included in this release.
