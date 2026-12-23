#!/bin/sh
set -eu

cd "$(dirname "$0")"
printf 'Way2Go is running at http://localhost:4173\n'
exec python3 -m http.server 4173 --bind 0.0.0.0
