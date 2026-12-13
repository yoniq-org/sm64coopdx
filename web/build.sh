#!/usr/bin/env bash
# Build everything inside this directory. No ROM is installed or downloaded.
set -e -o pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
case "$*" in
    clean|source|check-rom) exec make "$@" ;;
esac
for tool in python3 node npm make; do
    command -v "$tool" >/dev/null || { echo "Missing build tool $tool" >&2; exit 1; }
done
# Check before loading the SDK or installing packages in a fresh checkout.
python3 scripts/rom.py >/dev/null
if ! command -v emcc >/dev/null && [[ -z "${EMCC:-}" ]]; then
    SDK="${EMSDK:-$HOME/emsdk}"
    if [[ ! -r "$SDK/emsdk_env.sh" ]]; then
        echo "Activate Emscripten or set EMSDK to your emsdk checkout." >&2
        exit 1
    fi
    source "$SDK/emsdk_env.sh" >/dev/null
fi
if [[ ! -f .work/venv/bin/python ]]; then
    python3 -m venv .work/venv
fi
if [[ ! -f .work/venv/.requirements || requirements.txt -nt .work/venv/.requirements ]]; then
    .work/venv/bin/python -m pip install --disable-pip-version-check -r requirements.txt
    touch .work/venv/.requirements
fi
if [[ ! -x node_modules/.bin/esbuild || ! -f node_modules/.installed || package-lock.json -nt node_modules/.installed || package.json -nt node_modules/.installed ]]; then
    npm ci --include=dev --no-fund --no-audit
    touch node_modules/.installed
fi
exec make -j"${JOBS:-8}" PY=.work/venv/bin/python "$@"
