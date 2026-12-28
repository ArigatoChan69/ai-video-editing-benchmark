# Local production workflow

1. Discover only the finished files named by the studio edit list. Check SHA-256 and probe original streams. The raw master, temporary renders and references stay outside the project.
2. Copy authorized originals into ignored local storage. Build a WebP still from each edit, a matching preview and optional WebVTT sidecar. Retain originals for downloads and preserve SRT timing.
3. Validate the local files with npm run media:validate. Build with npm run build and run npm test using Chromium. Screenshots remain under the ignored public/screenshots directory. The test uses loopback port 4288.
4. With the local files present run python3 scripts/serve.py. The range-capable server binds 127.0.0.1 and blocks directory listings. Share links work on this machine only while the server runs at the same address.
5. Version reviewed code and descriptive metadata only. The private repository has no Pages workflow, no public deployment and no media assets.
