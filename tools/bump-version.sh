#!/bin/sh
# Run after changing anything in assets/ or config.js (or any page).
# Raises ?v=N in every page, writes version.json (phones refresh to it), and syncs form copies.
set -e
cd "$(dirname "$0")/.."
cur=$(grep -o 'common.js?v=[0-9]*' form.html | head -1 | grep -o '[0-9]*$')
next=$((cur + 1))
for f in index.html form.html admin.html certificate.html verify.html attend.html; do
  sed -i '' "s/?v=$cur\"/?v=$next\"/g" "$f"
done
printf '{ "v": %s }\n' "$next" > version.json
tools/sync-form-pages.sh
echo "version $cur -> $next"
