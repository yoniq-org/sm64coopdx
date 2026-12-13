#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../build/deps/libsm64"
out=../../public/actor.mjs
emcc -O2 --no-entry -Wno-incompatible-pointer-types -Wno-int-conversion \
  -DGBI_FLOATS -DVERSION_US -DNO_SEGMENTED_MEMORY -I src -I src/decomp/include \
  -sMODULARIZE=1 -sEXPORT_ES6=1 -sENVIRONMENT=web,node -sEXPORTED_FUNCTIONS=_malloc,_free \
  -sEXPORTED_RUNTIME_METHODS=HEAPU8,HEAPF32 -sALLOW_MEMORY_GROWTH=1 \
  ../../../src/actor.c src/{gfx_adapter,load_anim_data,load_tex_data,debug_print}.c \
  src/decomp/{global_state,memory}.c src/decomp/engine/{graph_node,graph_node_manager,guMtxF2L,geo_layout,math_util}.c \
  src/decomp/game/{rendering_graph_node,mario_misc,behavior_actions,object_stuff}.c src/decomp/mario/*.c \
  src/decomp/tools/{libmio0,n64graphics}.c -o "$out"
