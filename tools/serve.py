#!/usr/bin/env python3
"""Zero-install static file server, the Mac and Linux twin of tools/serve.ps1.

`python3 -m http.server` is fine for serving site/, which is public anyway.
This one exists because the status page is served from the project root, where
.env, .git and .claude live: anything whose path has a segment starting with a
dot, or a node_modules segment, is refused. Nothing else is different.

The path is decoded before it is judged, because the request handler decodes it
before it opens the file. A guard that reads the raw path sees %2Eenv, which
does not begin with a dot, and hands over .env.

    python3 tools/serve.py [root] [port]
"""

import functools
import http.server
import os
import sys
import urllib.parse

DENIED = ("node_modules",)


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map)
    extensions_map[".md"] = "text/markdown"

    def denied(self):
        path = self.path.split("?", 1)[0].split("#", 1)[0]
        for _ in range(4):
            decoded = urllib.parse.unquote(path, errors="surrogatepass")
            if decoded == path:
                break
            path = decoded
        for seg in path.split("/"):
            if seg and (seg.startswith(".") or seg in DENIED):
                return True
        return False

    def do_GET(self):
        if self.denied():
            self.send_error(404, "Not found")
            return
        super().do_GET()

    def do_HEAD(self):
        if self.denied():
            self.send_error(404, "Not found")
            return
        super().do_HEAD()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else "site"
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 8787
    root = os.path.abspath(root)
    handler = functools.partial(Handler, directory=root)
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    except OSError:
        print("Port %d is already in use. Stop the other server, or use %d." % (port, port + 1))
        return 1
    print("Serving %s at http://localhost:%d/  (Ctrl+C to stop)" % (root, port))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
