#!/usr/bin/env bash
# Tells Bing (and the other IndexNow search engines: Yandex, Seznam, Naver...)
# that pages on auvellora.eu changed, so they visit them again soon instead of
# in a few weeks. ChatGPT search, Copilot and DuckDuckGo get their results
# from Bing, so this also keeps AI answers up to date.
#
# Run it AFTER a change is live on auvellora.eu:
#   bash tools/indexnow/ping.sh                      every page in the sitemap
#   bash tools/indexnow/ping.sh /elements/rise/ /sv/elements/rise/   only these
#
# The key below proves the site is ours: the same text is in
# public/1fdb32a02207fba83a66e778aca889bb.txt (https://auvellora.eu/1fdb32a02207fba83a66e778aca889bb.txt).
# Keep that file; if it is removed, the search engines ignore the pings.
set -euo pipefail
SITE="https://auvellora.eu"
KEY="1fdb32a02207fba83a66e778aca889bb"

if [ "$#" -gt 0 ]; then
  urls=()
  for p in "$@"; do urls+=("$SITE$p"); done
else
  mapfile -t urls < <(curl -fsS "$SITE/sitemap.xml" | grep -o '<loc>[^<]*</loc>' \
    | sed 's/<[^>]*>//g' | grep -v '\.\(mp4\|jpg\)$' | sort -u)
fi

list=$(printf '"%s",' "${urls[@]}"); list="[${list%,}]"
body="{\"host\":\"auvellora.eu\",\"key\":\"$KEY\",\"keyLocation\":\"$SITE/$KEY.txt\",\"urlList\":$list}"
code=$(curl -sS -o /dev/null -w '%{http_code}' -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" --data "$body")
echo "IndexNow: ${#urls[@]} pages sent, answer $code (200 or 202 = received)"
