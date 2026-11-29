#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
test -d public/previews/motion
test -d public/previews/shot
if find public/previews -type f | grep -vE '^public/previews/(motion|shot)/[a-zA-Z0-9_-]+\.(jpg|mp4)$'; then
  echo '只打包已审核的两库样片和封面' >&2
  exit 1
fi
temporary=$(mktemp -d)
trap 'rm -rf "$temporary"' EXIT HUP INT TERM
tar --sort=name --mtime='UTC 2026-11-29' --owner=0 --group=0 --numeric-owner -cf "$temporary/media.tar" public/previews
gzip -n -6 "$temporary/media.tar"
split -b 3500000 -d -a 2 "$temporary/media.tar.gz" "$temporary/part-"
mkdir -p media-pack
rm -f media-pack/part-*
mv "$temporary"/part-* media-pack/
sha256sum media-pack/part-* > media-pack/SHA256SUMS
