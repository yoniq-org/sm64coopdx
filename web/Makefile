.DEFAULT_GOAL := engine
CFLAGS := -O3 -fsigned-char -fwrapv -fno-strict-aliasing -ffunction-sections -fdata-sections -Iengine -Ibuild -I../include -I../src -I.. -I../sound -I../lib/lua/include -I../lib/coopnet/include -D_LANGUAGE_C -DBITS_32=1 -DVERSION_US=1 -DF3D_NEW=1 -DNON_MATCHING=1 -DAVOID_UB=1
CFILES := game/mario game/mario_step game/mario_actions_stationary game/mario_actions_moving game/mario_actions_airborne game/mario_actions_automatic game/mario_actions_object engine/math_util engine/surface_collision engine/graph_node game/memory game/characters
OBJS := $(addprefix build/,$(addsuffix .o,$(CFILES)))
core: $(OBJS)
build/%.o: ../src/%.c Makefile
	@mkdir -p $(@D)
	emcc $(CFLAGS) -MMD -c $< -o $@
-include $(OBJS:.o=.d)

PORT := build/bridge.o build/solo.o
build/%.o: engine/%.c Makefile
	@mkdir -p build
	emcc $(CFLAGS) -MMD -c $< -o $@
-include $(PORT:.o=.d)
engine: build/coop.mjs build/coop.wasm
build/coop.mjs build/coop.wasm &: $(OBJS) $(PORT) Makefile
	emcc -O3 --no-entry -sENVIRONMENT=web -sINCOMING_MODULE_JS_API=wasmBinary,locateFile -sMODULARIZE -sEXPORT_ES6 -sFILESYSTEM=0 -sINITIAL_MEMORY=33554432 -sEXPORTED_RUNTIME_METHODS=HEAPU8,HEAPF32,HEAP16 -Wl,--error-limit=0 $(OBJS) $(PORT) -o build/coop.mjs
.PHONY: core engine
