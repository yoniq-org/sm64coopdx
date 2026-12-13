#!/usr/bin/env bash
# The normal build uses the campus snapshot checked into web/assets/campus.
set -eo pipefail
cd -P "$(dirname "${BASH_SOURCE[0]}")/.."

requirements=requirements.txt
if [[ $# -eq 1 && $1 == --regenerate-campus ]]; then
    requirements=requirements-campus.txt
    if [[ ! -f .cache/gt.osm.pbf ]] && ! command -v "${OSMIUM:-osmium}" >/dev/null; then
        echo "Install osmium-tool or set OSMIUM to regenerate the campus." >&2
        exit 1
    fi
elif [[ $# -gt 0 ]]; then
    echo "Usage: ./tools/build.sh [--regenerate-campus]" >&2
    exit 1
else
    # Reject missing or invalid ROMs before downloading any build dependencies.
    python3 tools/rom.py
    if ! command -v emcc >/dev/null && [[ -r "${EMSDK:-$HOME/emsdk}/emsdk_env.sh" ]]; then
        source "${EMSDK:-$HOME/emsdk}/emsdk_env.sh"
    fi
    for command in cc emcc make npm ffmpeg; do
        command -v "$command" >/dev/null || { echo "Missing build tool $command" >&2; exit 1; }
    done
fi
set -u
if command -v uv >/dev/null; then
    [[ -x .venv/bin/python ]] || uv venv --python 3.11 .venv
    uv pip install --python .venv/bin/python --requirement "$requirements"
else
    [[ -x .venv/bin/python ]] || python3 -m venv .venv
    .venv/bin/python -m pip install --requirement "$requirements"
fi

export JOBS="${JOBS:-4}"
if [[ $requirements == requirements-campus.txt ]]; then
    export OPENBLAS_NUM_THREADS=1
    .venv/bin/python tools/fetch.py
    .venv/bin/python tools/campus.py
    exit 0
fi

npm ci --include=dev
.venv/bin/python tools/player.py
make -j"$JOBS" engine
node tools/bundle.mjs
