#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
mkdir -p build/local
zig build-exe -target wasm32-wasi -O ReleaseFast -fstrip -lc -fno-entry --import-symbols --export=tick --export=reset -femit-bin=build/local/game.wasm -cflags -std=gnu11 -fwrapv -O2 -fno-strict-aliasing -fsigned-char \
 -DSOCKET_H -D_LANGUAGE_C -DVERSION_US -DNON_MATCHING -DAVOID_UB -DF3DEX_GBI_2 -DF3DEX_GBI_SHARED -DF3DZEX_GBI_2 \
 -Inative -I../include -I../src -I.. -I../lib/lua/include -I../lib/coopnet/include -I../sound \
 -Wno-unused-result -Wno-unknown-pragmas -Wno-macro-redefined -Wno-deprecated-non-prototype \
 -- \
 ../src/game/mario{,_actions_{airborne,moving,stationary,object,automatic},_step}.c ../src/engine/{math_util,graph_node}.c native/game.c
