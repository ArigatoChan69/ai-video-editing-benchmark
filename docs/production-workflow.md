# Web delivery

The manifest links 23 Codex and 23 Gemini edits. Each Pages directory contains a web preview, poster and applicable captions and cover. Both collections keep original MP4 files in GitHub Releases. Local development uses those same download links.

Run npm ci, npm run build and npm test. The tests use a loopback server and Chromium. The Pages workflow checks every web asset against the manifest on a fresh checkout before deploying main. Never publish a local build directory containing imported originals or private files.
