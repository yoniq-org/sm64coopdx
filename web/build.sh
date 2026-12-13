#!/usr/bin/env bash
set -eo pipefail

web_dir="$(cd "$(dirname "$0")" && pwd -P)"
cd "$web_dir/.."
python3 web/tools/assets.py
if ! command -v emcc >/dev/null; then
    emsdk_script="${EMSDK:-$HOME/emsdk}/emsdk_env.sh"
    if [[ ! -f "$emsdk_script" ]]; then
        echo "Activate the Emscripten SDK before building." >&2
        exit 1
    fi
    source "$emsdk_script"
fi
set -u
processors="$(nproc)"
jobs="${JOBS:-$(( processors < 16 ? processors : 16 ))}"
cache="$web_dir/build/deps"
public="$web_dir/build/public"
mkdir -p "$cache" "$public"

if [[ ! -f "$cache/lua.tar.gz" ]]; then
    curl --fail --location --retry 3 https://www.lua.org/ftp/lua-5.3.6.tar.gz -o "$cache/lua.download"
    mv "$cache/lua.download" "$cache/lua.tar.gz"
fi
echo "fc5fd69bb8736323f026672b1b7235da613d7177e72558893a0bdcd320466d60  $cache/lua.tar.gz" | sha256sum -c -
if [[ ! -f "$cache/lua-5.3.6/src/lua.h" ]]; then
    tar xzf "$cache/lua.tar.gz" -C "$cache"
fi
make -C "$cache/lua-5.3.6/src" -j"$jobs" liblua.a CC='emcc -O1' AR='emar rcu' RANLIB=emranlib
embuilder build sdl2 zlib
make -f web/tools/engine.mk -j"$jobs" web/build/public/coop.mjs web/build/public/coop.wasm

actor_dir="$cache/libsm64"
actor_version=fd11813208272b4271d92bd92feb8f3fdbe61be5
if [[ ! -d "$actor_dir/.git" ]]; then
    git init -q "$actor_dir"
    git -C "$actor_dir" remote add origin https://github.com/libsm64/libsm64.git
fi
if ! git -C "$actor_dir" rev-parse --verify "$actor_version^{commit}" >/dev/null 2>&1; then
    git -C "$actor_dir" fetch --depth=1 origin "$actor_version"
fi
if [[ "$(git -C "$actor_dir" rev-parse --verify HEAD 2>/dev/null || true)" != "$actor_version" ]]; then
    git -C "$actor_dir" checkout --detach "$actor_version"
fi
if [[ ! -s "$actor_dir/src/decomp/mario/geo.inc.h" ]]; then
    (cd "$actor_dir" && python3 import-mario-geo.py)
fi
bash web/tools/actor.sh
python3 web/tools/prepare_map.py
cp -R web/assets/fonts "$public/"
cp web/src/*.{css,html,js,svg} web/build/public/
if [[ ! -s web/build/public/cover.webp || ! -s web/build/public/cover-portrait.webp || "${REBUILD_COVER:-0}" == 1 ]]; then
    (cd web && node tools/cover.mjs)
fi
python3 web/tools/compress.py
