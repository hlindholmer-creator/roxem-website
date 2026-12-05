#!/usr/bin/env bash
# After-screenshots for step 2 (design system foundations).
# The Claude sandbox blocks headless Chrome and local ports, so run this yourself:
#   npm run build && npm run start          # in one terminal (http://localhost:3000)
#   bash docs/step2/capture.sh              # in another
# Window heights are generous so each PNG holds the whole page (blank space below is expected).
set -euo pipefail

BASE="${1:-http://localhost:3000}"
OUT="$(cd "$(dirname "$0")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="$(mktemp -d)"

shoot() { # name path width height
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --user-data-dir="$PROFILE" --force-device-scale-factor=1 \
    --window-size="$3,$4" --virtual-time-budget=4000 \
    --screenshot="$OUT/$1-$3.png" "$BASE$2" >/dev/null 2>&1
  echo "$1-$3.png"
}

shoot home / 1440 11000
shoot home / 390 19000
shoot tjansten /tjansten 1440 6600
shoot tjansten /tjansten 390 12000
shoot marknaden /marknaden 1440 8800
shoot marknaden /marknaden 390 15000
rm -rf "$PROFILE"
