# Run from the sm64coopdx root. The browser links the same Mario action code as the desktop port.
EMCC ?= emcc
BUILD := web/build
OBJ := $(BUILD)/obj
MODULE := $(BUILD)/engine
TOOLS := $(BUILD)/tools
GAME := mario mario_step mario_actions_stationary mario_actions_moving mario_actions_airborne mario_actions_automatic mario_actions_object interaction behavior_actions object_helpers spawn_sound
ENGINE := math_util graph_node
SOURCES := $(addprefix src/game/,$(addsuffix .c,$(GAME))) $(addprefix src/engine/,$(addsuffix .c,$(ENGINE))) web/engine/campus.c web/engine/collision.c web/engine/single_player.c web/engine/field_bowser.c web/engine/chain_chomp.c
OBJECTS := $(addprefix $(OBJ)/,$(SOURCES:.c=.o))
CPPFLAGS := -Iinclude -Isrc -I. -Isound -Ilib/lua/include -Ilib/coopnet/include -D_LANGUAGE_C -DVERSION_US=1 -DBITS_32=1 -DF3DEX_GBI_2E=1 -DF3DEX_GBI_SHARED=1 -DNON_MATCHING=1 -DAVOID_UB=1
CFLAGS := -O2 -flto -fno-strict-aliasing -fwrapv -Wno-unknown-pragmas -Wno-incompatible-pointer-types-discards-qualifiers

.PHONY: all
all: $(MODULE)/mario.mjs $(MODULE)/mario.wasm $(TOOLS)/disassemble_sound.py $(TOOLS)/aifc_decode

.DELETE_ON_ERROR:
$(MODULE)/mario.mjs $(MODULE)/mario.wasm &: $(OBJECTS) web/engine/Makefile
	@mkdir -p $(@D)
	"$(EMCC)" $(CFLAGS) $(OBJECTS) -o $(MODULE)/mario.mjs --no-entry -Wl,--error-limit=0 -sMODULARIZE=1 -sEXPORT_ES6=1 -sENVIRONMENT=web -sFILESYSTEM=0 -sALLOW_MEMORY_GROWTH=1 -sEXPORTED_RUNTIME_METHODS=HEAPF32,HEAPU8,HEAPU32 -sEXPORTED_FUNCTIONS=_malloc,_free

$(OBJ)/%.o: %.c web/engine/Makefile
	@mkdir -p $(@D)
	"$(EMCC)" $(CPPFLAGS) $(CFLAGS) -MMD -MP -c $< -o $@

# The campus has no wind-blown cap actor. Keep its existing host implementation.
$(OBJ)/src/game/interaction.o: CPPFLAGS += -Dmario_blow_off_cap=desktop_mario_blow_off_cap

# The port's sound extractor locates its native decoder beside the script.
$(TOOLS)/disassemble_sound.py: tools/disassemble_sound.py
	@mkdir -p $(@D)
	cp $< $@

$(TOOLS)/aifc_decode: tools/aifc_decode.c
	@mkdir -p $(@D)
	$(CC) -std=c99 -O2 $< -o $@ -lm

-include $(OBJECTS:.o=.d)
