#!/bin/sh
# form.html is the source. Copies it to:
#   404.html          → any /<form-name> link works (served with status 404)
#   <form-name>.html  → that link is served with status 200 (better for QR scanners and link previews)
# Form names come from the arguments, or from tools/form-pages.txt (one per line).
set -e
cd "$(dirname "$0")/.."
cp form.html 404.html
slugs="$*"
[ -z "$slugs" ] && slugs=$(grep -v '^[[:space:]]*$' tools/form-pages.txt)
for slug in $slugs; do cp form.html "$slug.html"; done
echo "ok: 404.html" $slugs
