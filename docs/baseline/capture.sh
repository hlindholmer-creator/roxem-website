#!/usr/bin/env bash
# Baseline full-page screenshots for the Roxem design refinement (step 1).
# Run outside the Claude sandbox (it blocks headless Chrome):
#   bash docs/baseline/capture.sh                       # deployed site (commit 0cc1389)
#   bash docs/baseline/capture.sh http://localhost:3000 # a local `npm run build && npm run start`
#
# Heights are the page heights measured on 2026-12-05 for 0cc1389, so each PNG holds the
# whole page. A later build may differ: re-measure document.documentElement.scrollHeight.
set -euo pipefail

URL="${1:-https://roxem-website.vercel.app/}"
OUT="$(cd "$(dirname "$0")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="$(mktemp -d)"

shoot() { # width height
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --user-data-dir="$PROFILE" --force-device-scale-factor=1 \
    --window-size="$1,$2" --virtual-time-budget=4000 \
    --screenshot="$OUT/home-$1.png" "$URL" >/dev/null 2>&1
  echo "home-$1.png"
}

shoot 1440 10758
shoot 1024 10688
shoot 768 14116
shoot 390 17270
shoot 375 17752
rm -rf "$PROFILE"
