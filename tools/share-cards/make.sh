#!/usr/bin/env bash
# Makes the pictures shown when a page of the site is shared (Facebook,
# Messenger, WhatsApp, LinkedIn...): 1200 x 630, the shape those apps expect.
# Each card is the brand's dark panel with the logo, next to a photo of the
# site. Output: public/images/share/*.jpg (used by the pages' og:image).
#
# Needs Microsoft Edge and ffmpeg (set the two paths below), run from anywhere:
#   bash tools/share-cards/make.sh
# A new Element without a card simply shares its main photo instead; to give
# it one, add a line to CARDS below and run the script again.
set -euo pipefail

EDGE="${EDGE:-/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe}"
FFMPEG="${FFMPEG:-ffmpeg}"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/public/images/share"
WORK="$(mktemp -d)"
mkdir -p "$OUT"
# file:/// address of the public folder, for fonts and photos.
PUB="file:///$(cd "$ROOT/public" && pwd -W 2>/dev/null || pwd)"

# name | big word on the panel (empty = the logo is the big thing) | photo(s)
CARDS=(
  "home||/images/rise-room.jpg"
  "elements|Elements|/images/rise-room.jpg /images/drift-room.jpg"
  "rise|Rise|/images/rise-room.jpg"
  "keeper|Keeper|/images/interiors-keeper.jpg"
  "bond|Bond|/images/bond-room.jpg"
  "drift|Drift|/images/drift-room.jpg"
  "trinity|Trinity|/images/trinity-room.jpg"
  "interiors||/images/interiors-keeper.jpg"
  "story||/images/drift-room.jpg"
)

for card in "${CARDS[@]}"; do
  IFS="|" read -r name word photos <<< "$card"
  imgs=""
  for ph in $photos; do imgs+="<img src=\"$PUB$ph\" alt=\"\">"; done
  if [ -n "$word" ]; then
    panel="<p class=\"word\">$word</p><img class=\"logo small\" src=\"$PUB/images/wordmark-bone.svg\" alt=\"\">"
  else
    panel="<img class=\"logo\" src=\"$PUB/images/wordmark-bone.svg\" alt=\"\"><p class=\"site\">auvellora.eu</p>"
  fi
  cat > "$WORK/$name.html" <<HTML
<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: Fraunces; font-weight: 300 560; src: url($PUB/fonts/fraunces-latin.woff2) format("woff2"); }
@font-face { font-family: Hanken; font-weight: 300 600; src: url($PUB/fonts/hanken-grotesk-latin.woff2) format("woff2"); }
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #1E1A17; }
.card { display: flex; width: 1200px; height: 630px; }
.panel { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; color: #E5DBCF;
  background: radial-gradient(ellipse at 50% 55%, rgba(197,138,61,0.16), rgba(197,138,61,0) 62%), #1E1A17; }
.logo { width: 400px; display: block; }
.logo.small { width: 190px; opacity: 0.85; }
.word { margin: 0; font: 340 112px/1 Fraunces, Georgia, serif; letter-spacing: -0.012em; }
.site { margin: 0; font: 500 21px/1 Hanken, sans-serif; letter-spacing: 0.2em; text-transform: uppercase; color: #D8AC6E; }
.photos { display: flex; height: 630px; }
.photos img { display: block; height: 630px; width: 504px; object-fit: cover; }
.photos img + img { margin-left: 6px; }
.photos.two img { width: 375px; }
</style></head><body><div class="card">
<div class="panel">$panel</div>
<div class="photos$( [ "$(wc -w <<< "$photos")" -gt 1 ] && echo " two" )">$imgs</div>
</div></body></html>
HTML
  "$EDGE" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --user-data-dir="$WORK/profile" --virtual-time-budget=3000 --window-size=1200,630 \
    --screenshot="$(cd "$WORK" && pwd -W 2>/dev/null || pwd)/$name.png" "file:///$(cd "$WORK" && pwd -W 2>/dev/null || pwd)/$name.html" >/dev/null 2>&1
  "$FFMPEG" -v error -y -i "$WORK/$name.png" -vf "crop=1200:630:0:0" -q:v 3 "$OUT/$name.jpg"
  echo "made public/images/share/$name.jpg"
done
rm -rf "$WORK"
