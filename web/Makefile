# Run in web/ after build.sh, or with the dependencies pre-installed.
# GNU make 4.3 or newer supports grouped targets for a single multi-file tool.
ifneq ($(realpath Makefile),$(realpath $(firstword $(MAKEFILE_LIST))))
$(error Use make -C web so the web targets operate only inside web/)
endif
.DEFAULT_GOAL := all
.DELETE_ON_ERROR:
DIST := build/dist
ASSETS := $(DIST)/assets
PY ?= $(if $(wildcard .work/venv/bin/python),.work/venv/bin/python,python3)
EMCC ?= $(or $(shell command -v emcc 2>/dev/null),$(wildcard $(HOME)/emsdk/upstream/emscripten/emcc),emcc)
NODE ?= node
FLAGS := -O3 -std=gnu11 -Wno-c23-extensions -fwrapv -fno-strict-aliasing -fsigned-char -fno-common \
 -ffunction-sections -fdata-sections -D_LANGUAGE_C -DVERSION_US=1 -DNON_MATCHING=1 \
 -DAVOID_UB=1 -DF3DEX_GBI_2=1 -DF3DEX_GBI_SHARED=1 -DBITS_32=1 -DHAVE_SDL2=1 \
 -Iengine -Ibuild -I../include -I../src -I.. -I../sound -I../lib/lua/include -I../lib/coopnet/include \
 -Wno-unused-command-line-argument -Wno-incompatible-function-pointer-types -Wno-incompatible-pointer-types \
 -Wno-implicit-const-int-float-conversion -Wno-int-conversion -Wno-incompatible-pointer-types-discards-qualifiers
GAME := mario mario_step mario_actions_airborne mario_actions_automatic mario_actions_moving \
 mario_actions_object mario_actions_stationary mario_actions_submerged characters memory sound_init
ENGINE := math_util graph_node surface_collision
AUDIO := data effects external globals_start heap load playback seqplayer synthesis
FILES := $(addprefix src/game/,$(GAME)) $(addprefix src/engine/,$(ENGINE)) $(addprefix src/audio/,$(AUDIO)) src/pc/mixer src/pc/ultra_reimplementation src/buffers/buffers lib/src/alBnkfNew
OBJS := $(addprefix build/,$(addsuffix .o,$(FILES))) build/campus.o build/partition.o build/platform.o build/rom.o
LDFLAGS := -O3 -sASSERTIONS=0 -sMODULARIZE=1 -sEXPORT_ES6=1 -sEXPORT_NAME=CoopDX -sENVIRONMENT=web,node \
 -sINITIAL_MEMORY=67108864 -sSTACK_SIZE=2097152 -sFILESYSTEM=0 -sNO_EXIT_RUNTIME=1 \
 -sEXPORTED_RUNTIME_METHODS=HEAPF32,HEAPU8,HEAP16,HEAP32 -Wl,--error-limit=0 --no-entry

.PHONY: all core assets site geography check-rom check test browser serve clean source
all: core assets geography site check
	$(PY) scripts/compress.py

# The linked WASM contains local cartridge data and must stay untracked.
core: $(DIST)/coop.mjs $(DIST)/coop.wasm
$(DIST)/coop.mjs $(DIST)/coop.wasm &: $(OBJS)
	@mkdir -p $(DIST)
	@echo "Linking CoopDX for WebAssembly"
	@$(EMCC) $(OBJS) $(LDFLAGS) -o $(DIST)/coop.mjs

build/%.o: ../%.c engine/SDL2/SDL.h Makefile
	@mkdir -p $(@D)
	@$(EMCC) $(FLAGS) -MMD -MP -c $< -o $@
build/%.o: engine/%.c engine/SDL2/SDL.h Makefile
	@mkdir -p $(@D)
	@$(EMCC) $(FLAGS) -MMD -MP -c $< -o $@
# Check on every invocation, including incremental builds. A matching dump
# always has the same content, so its filename and timestamp are irrelevant.
ROM_INPUTS := scripts/rom.py scripts/layout.py ../sm64.us.sha1 ../src/pc/rom_checker.cpp
check-rom: $(ROM_INPUTS)
	@$(PY) scripts/rom.py
ROM_DATA := build/gSoundDataADSR.bin build/gSoundDataRaw.bin build/gMusicData.bin build/gBankSetsData.bin
BANKS := $(addprefix ../sound/,sound_data_compressed.ctl sound_data_compressed.tbl \
 sequences_compressed.bin bank_sets_compressed samples_assets.c samples_offsets.h \
 sequences_assets.c sequences_offsets.h)
build/rom.c $(ROM_DATA) &: scripts/cartridge.py ../tools/mario_anims_converter.py \
 $(wildcard ../assets/anims/*.inc.c) $(ROM_INPUTS) $(BANKS) | check-rom
	@mkdir -p build
	$(PY) scripts/cartridge.py
build/rom.o: build/rom.c $(ROM_DATA) Makefile
	@$(EMCC) $(FLAGS) -MMD -MP -c $< -o $@
ACTOR := $(ASSETS)/actor.bin $(ASSETS)/hud.bin
$(ACTOR) &: scripts/actor.py ../actors/mario/model.inc.c ../assets.json $(ROM_INPUTS) | check-rom
	$(PY) scripts/actor.py

# The saved geographic snapshots are sufficient for an offline map build.
LAND := $(ASSETS)/campus.json $(ASSETS)/land.bin $(ASSETS)/shade.bin
$(LAND) &: scripts/stage.py scripts/passages.py scripts/mapdata.py scripts/layout.py $(wildcard geo/*.gz)
	$(PY) scripts/stage.py
TILES := $(ASSETS)/cars.json $(ASSETS)/overview.png $(ASSETS)/ground/0_0.png
$(TILES) &: scripts/tiles.py $(LAND)
	$(PY) scripts/tiles.py
MAP := $(ASSETS)/atlas.png $(ASSETS)/central.png
$(MAP) &: scripts/atlas.py $(LAND)
	$(PY) scripts/atlas.py
CITY := $(addprefix $(ASSETS)/,items.bin props.bin walls.bin city.bin trees.bin signs.json guide.json detail/0_0.bin)
$(CITY) &: scripts/bake.mjs $(wildcard model/*.ts) src/geo.ts src/places.ts $(LAND) $(TILES) package-lock.json
	$(NODE) scripts/bake.mjs
assets: $(ACTOR) $(CITY) $(MAP)

geography: $(DIST)/notices.txt $(ASSETS)/geography.zip
$(DIST)/notices.txt $(ASSETS)/geography.zip &: scripts/credits.py scripts/package.py geo/README.md $(LAND) $(TILES) package-lock.json
	$(PY) scripts/credits.py

site: $(DIST)/main.js $(DIST)/style.css $(DIST)/index.html
$(DIST)/main.js $(DIST)/style.css $(DIST)/index.html &: scripts/bundle.mjs $(wildcard src/*) package-lock.json
	$(NODE) scripts/bundle.mjs
check:
	node_modules/.bin/tsc --noEmit
test: all
	$(PY) tests/roms.py
	$(NODE) scripts/test.mjs
	$(PY) tests/artifacts.py
browser: test
	$(NODE) tests/browser.mjs
serve: all
	$(PY) scripts/serve.py
source:
	$(PY) scripts/package.py
clean:
	rm -rf build

-include $(OBJS:.o=.d)
