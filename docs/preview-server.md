# Preview server, progress board, templates, photo resizing

Everything here runs from the project root. `AGENTS.md` says when each is wanted.

Preview server, from the project root:

- Windows: `tools/serve.ps1` (serves `site/` on port 8787)
- Mac: `python3 -m http.server 8787 --directory site --bind 127.0.0.1`

The server runs until stopped and occupies the terminal it started in: start it in the background, or in its own window. If 8787 is busy, use 8788 and quote the address you are actually serving. Then fetch `http://localhost:<port>/` and confirm the `<title>` is this business, because a server left running from another site answers on the same port and looks right. A fetch of that address that fails means the server has stopped: start it again before judging the page. To stop it, close that window or end the process.

The progress board is `tools/status.html`, which reads `PROGRESS.md` and `content/brief.md` and redraws itself every few seconds. It needs the project root served, so it has its own server and its own port, from the project root:

- Windows: `tools/serve.ps1 -Root . -Port 8792`
- Mac: `python3 tools/serve.py . 8792`

Then open `http://localhost:8792/tools/status.html`. Both of those decode the address before they judge it and then refuse any path with a segment beginning with a dot, or a `node_modules` segment, so `.env` and `.git` are never served; `python3 -m http.server` does neither, so do not use it on the project root.

To show the owner the templates in `templates/`, serve that folder on its own port, from the project root:

- Windows: `tools/serve.ps1 -Root templates -Port 8790`
- Mac: `python3 -m http.server 8790 --directory templates --bind 127.0.0.1`

Claude Code also has `templates-windows` and `templates-mac` launch configurations that run those commands. Then open `http://localhost:8790/<folder>/`, one address per template. In narrated mode the owner opens the same addresses in their own browser, or the template gallery on the product website.

Resizing a photo the owner has dropped in `content/assets/`:

- Windows: `tools/resize.ps1`
- Mac: `sips`, then `node tools/strip-exif.mjs <file>`, because `sips` copies the camera’s notes, the GPS coordinates included, into everything it writes
