#!/bin/bash
# Double-click this to preview the site exactly as it will look online.
# It serves the site at http://localhost:8000 and opens your browser.

set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

PORT=8000
echo "Serving Evan's Code at http://localhost:$PORT"
echo "Leave this window open while you look. Close it (or press Ctrl+C) when done."
echo

# open the browser shortly after the server starts
( sleep 1; open "http://localhost:$PORT" ) &

python3 -m http.server "$PORT"
