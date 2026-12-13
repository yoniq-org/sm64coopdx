#!/bin/bash
# SDL's emscripten audio driver creates Module['SDL2'] with MAIN_THREAD_EM_ASM,
# then reads audioContext.sampleRate with EM_ASM. Under PROXY_TO_PTHREAD those
# run on different JS realms and the read throws. Rebuild that one object into
# the pthread SDL archive.
set -euo pipefail

EMCC="$(command -v emcc)"
CACHE="$(cd "$(dirname "$EMCC")/cache" && pwd)"
SRC="$(find "$CACHE/ports/sdl2" -path '*/audio/emscripten/SDL_emscriptenaudio.c' -print -quit)"
LIB="$CACHE/sysroot/lib/wasm32-emscripten/libSDL2-mt.a"
if [[ -z "$SRC" || ! -f "$LIB" ]]; then
    echo "sdl2 port cache not found under $CACHE" >&2
    exit 1
fi

python3 - "$SRC" <<'PY'
import pathlib, sys
path = pathlib.Path(sys.argv[1])
text = path.read_text()
old = "    this->spec.freq = EM_ASM_INT({\n      var SDL2 = Module['SDL2'];\n      return SDL2.audioContext.sampleRate;\n    });"
new = """    /* Altered: PROXY_TO_PTHREAD keeps Module['SDL2'] on the browser thread. */
    this->spec.freq = MAIN_THREAD_EM_ASM_INT({
      var SDL2 = Module['SDL2'];
      return SDL2.audioContext.sampleRate;
    });"""
if "PROXY_TO_PTHREAD keeps Module['SDL2']" in text:
    sys.exit(0)
if old not in text:
    sys.stderr.write("SDL_emscriptenaudio.c sample-rate site not found\n")
    sys.exit(1)
path.write_text(text.replace(old, new, 1))
PY

ROOT="$(cd "$(dirname "$SRC")/../../.." && pwd)"
WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT
emcc -c -O2 -pthread \
    -I "$ROOT/include" \
    -I "$ROOT/src" \
    "$SRC" -o "$WORKDIR/SDL_emscriptenaudio.c.o"
cp -a "$LIB" "$LIB.bak"
(
    cd "$WORKDIR"
    emar r "$LIB" SDL_emscriptenaudio.c.o
)
echo "patched $LIB"
