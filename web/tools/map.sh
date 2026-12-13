#!/bin/bash
# Optional refresh of the versioned campus. Normal builds use public/gt as-is.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/gt .cache
if [[ ! -x .venv/bin/python ]]; then
  uv venv --python 3.11 .venv
fi
uv pip install --python .venv/bin/python -r tools/requirements.txt
if [[ tools/osm.py -nt .cache/osm.json ]]; then
  .venv/bin/python tools/osm.py
fi
if [[ tools/terrain.py -nt .cache/survey.npz || tools/lidar.py -nt .cache/survey.npz ]]; then
  .venv/bin/python tools/lidar.py
  .venv/bin/python tools/terrain.py
fi
.venv/bin/python tools/campus.py
