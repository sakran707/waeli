#!/bin/sh
# form.html is the source. Copies it to:
#   404.html          → any /<form-name> link works (served with status 404)
#   <form-name>.html  → that link is served with status 200 (better for QR scanners and link previews)
# Usage: tools/sync-form-pages.sh human-rights-2026 [another-form ...]
set -e
cd "$(dirname "$0")/.."
cp form.html 404.html
for slug in "$@"; do cp form.html "$slug.html"; done
echo "ok: 404.html $*"
