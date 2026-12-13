#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."

# Check inputs before Vite empties the previous build. No map downloads are
# needed on a clean checkout, regardless of the files' modification dates.
python3 tools/rom.py --check >/dev/null
if [[ ${REMAP:-0} == 1 ]]; then
  bash tools/map.sh
fi
for file in public/gt/{campus.json,terrain.dat,plan.webp,base.webp,{0..139}.webp}; do
  if [[ ! -s "$file" ]]; then
    echo "Missing $file. Restore web/public/gt from Git or run npm run map." >&2
    exit 1
  fi
done

# public/ contains shareable assets only. Keep every ROM export in build/.
node_modules/.bin/vite build --outDir build
python3 tools/rom.py
bash tools/wasm.sh
