# Run at the root of the CoopDX checkout.
override CC := emcc
override CXX := em++
override CC_CHECK := true
override BUILD_DIR_BASE := web/build/coop
override HOST_TOOLS_OUTPUT := web/build/host-tools
override WEB_BUILD := 1
override DISCORD_SDK := 0
override COOPNET := 0
override UPDATER := 0
override STRICT := 0
override BACKEND_CFLAGS := -DHAVE_SDL2=1 -sUSE_SDL=2
override BACKEND_LDFLAGS :=
override EXTRA_CPP_FLAGS := -std=gnu++17
override EXTRA_CPP_INCLUDES :=
override OPT_FLAGS := -O1
override EXTRA_CFLAGS := -DUSE_GLES -MMD -MP -Wno-error=implicit-function-declaration -Wno-incompatible-function-pointer-types -Wno-int-conversion -Wno-incompatible-pointer-types -Wno-unknown-warning-option -Wno-deprecated-non-prototype -Wno-unused-value
include Makefile

WEB_DROP = src/pc/update_checker src/pc/crash_handler sound/sound_data
WEB_OBJECTS = $(filter-out $(addprefix $(BUILD_DIR)/,$(addsuffix .o,$(WEB_DROP))),$(O_FILES)) $(ULTRA_O_FILES) $(GODDARD_O_FILES)
web-objects: $(WEB_OBJECTS)

$(BUILD_DIR)/web/src/campus.o: | $(BUILD_DIR)/web/src
$(BUILD_DIR)/web/src:
	mkdir -p $@
-include $(BUILD_DIR)/web/src/campus.d

$(BUILD_DIR)/engine.a: $(WEB_OBJECTS) web/tools/engine.mk
	emar rcs $@.new $(WEB_OBJECTS)
	mv $@.new $@
web/build/audio/banks.o: web/tools/audio_banks.py sound/sound_data_compressed.ctl sound/sound_data_compressed.tbl sound/sequences_compressed.bin sound/bank_sets_compressed
	python3 web/tools/audio_banks.py
	emcc -c web/build/audio/banks.s -o $@

web/build/public/coop.mjs web/build/public/coop.wasm &: web/build/audio/banks.o web/tools/engine.mk $(BUILD_DIR)/web/src/campus.o $(BUILD_DIR)/engine.a web/build/deps/lua-5.3.6/src/liblua.a
	em++ -O1 -g2 --no-entry -sMODULARIZE=1 -sEXPORT_ES6=1 -sENVIRONMENT=web,node -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=134217728 -sSTACK_SIZE=4194304 -sEXPORTED_FUNCTIONS=_malloc,_free -sEXPORTED_RUNTIME_METHODS=HEAPU8,HEAPF32,HEAP16,HEAPU32 -sUSE_ZLIB=1 -sUSE_SDL=2 -sGL_ENABLE_GET_PROC_ADDRESS=1 -Wl,--wrap=rom_assets_queue -o web/build/public/coop.mjs web/build/audio/banks.o $(BUILD_DIR)/web/src/campus.o $(BUILD_DIR)/sound/samples_assets.o $(BUILD_DIR)/sound/sequences_assets.o $(BUILD_DIR)/engine.a web/build/deps/lua-5.3.6/src/liblua.a
