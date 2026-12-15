// Host services for a single outdoor level. Desktop networking, Lua callbacks,
// object lists and inter-level warps have no participants in this build.
#include <emscripten/emscripten.h>
#include "sm64.h"
#include "audio/external.h"
#include "engine/math_util.h"
#include "game/area.h"
#include "game/bettercamera.h"
#include "game/camera.h"
#include "game/characters.h"
#include "game/hardcoded.h"
#include "game/interaction.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/memory.h"
#include "game/object_helpers.h"
#include "game/object_list_processor.h"
#include "game/obj_behaviors.h"
#include "game/spawn_object.h"
#include "game/rumble_init.h"
#include "game/sound_init.h"
#include "pc/lua/smlua_hooks.h"
#include "pc/network/network.h"
#include "actors.h"

struct LakituState gLakituState;
NewCamera gNewCamera;
struct LevelValues gLevelValues = { .fixInvalidShellRides = TRUE, .wingCapLookUpReq = 1000,
                                   .wingCapDuration = 1800 };
struct ServerSettings gServerSettings;
struct NetworkPlayer gNetworkPlayers[MAX_PLAYERS];
struct NetworkPlayer *gNetworkPlayerLocal = gNetworkPlayers;
s16 sCurrPlayMode, gCameraMovementFlags, gCutsceneTimer, gCurrLevelNum, gCurrSaveFileNum;
s8 gShowDebugText;
u8 gOverrideFreezeCamera;
bool configDebugError, gDjuiInMainMenu, gDjuiInPlayerMenu;
u32 gAudioRandom = 1;

EM_JS(void, campus_sound, (int voice, int id, int variant, float volume), {
    Module.audioEvent?.(voice, id >>> 0, variant, volume);
});
void play_sound(s32 id, f32 *pos) {
    f32 volume = 1.0f;
    if (gCurrentObject && pos == gCurrentObject->header.gfx.cameraToObject)
        volume = fmaxf(0, 1.0f - gCurrentObject->oDistanceToMario / 4600.0f);
    if (volume > 0) campus_sound(0, id, 0, volume);
}
void play_character_sound(struct MarioState *m, enum CharacterSound sound) { campus_sound(1, sound, 0, 1); }
void play_character_sound_offset(struct MarioState *m, enum CharacterSound sound, u32 offset) { campus_sound(1, sound, offset >> 16, 1); }
void play_character_sound_if_no_flag(struct MarioState *m, enum CharacterSound sound, u32 flags) {
    if (!(m->flags & flags)) play_character_sound(m, sound);
    m->flags |= flags;
}
void stop_sound(u32 id, f32 *pos) {}
void stop_cap_music(void) {}
void stop_shell_music(void) {}
void fadeout_cap_music(void) {}
void set_sound_moving_speed(u8 bank, u8 speed) {}
void lower_background_noise(s32 a) {}
void raise_background_noise(s32 a) {}
void reset_rumble_timers(struct MarioState *m) {}
void reset_rumble_timers_2(struct MarioState *m, s32 a) {}
void queue_rumble_data_mario(struct MarioState *m, s16 duration, s16 strength) {}

void *segmented_to_virtual(const void *addr) { return (void *)addr; }
void *virtual_to_segmented(u32 segment, const void *addr) { return (void *)addr; }
void get_area_minimum_y(u8 *present, f32 *y) { *present = FALSE; }
void print_text_fmt_int(s32 x, s32 y, const char *fmt, s32 n) {}
void load_level_init_text(u32 arg) {}
s16 level_trigger_warp(struct MarioState *m, s32 warpOp) { m->health = 0x880; return 0; }
s32 save_file_get_total_star_count(s32 file, s32 min, s32 max) { return 0; }
bool get_first_person_enabled(void) { return false; }
void set_camera_shake_from_hit(s16 shake) {}
void set_camera_mode(struct Camera *c, s16 mode, s16 frames) { c->mode = mode; }
void soft_reset_camera(struct Camera *c) {}

u8 is_player_active(struct MarioState *m) { return m == gMarioState; }
u8 is_player_in_local_area(struct MarioState *m) { return m == gMarioState; }
u8 is_other_player_active(void) { return FALSE; }
void network_send_object(struct Object *o) {}
void network_send_object_reliability(struct Object *o, bool reliable) {}
const BehaviorScript bhvBowser[] = {0}, bhvBubblePlayer[] = {0}, bhvGiantPole[] = {0};
const BehaviorScript bhvHoot[] = {0}, bhvJumpingBox[] = {0}, bhvTree[] = {0};
const BehaviorScript bhvWhitePuffSmoke2[] = {0};
const BehaviorScript bhvMips[] = {0}, bhvKoopaShellUnderwater[] = {0};
const BehaviorScript bhvCarrySomething3[] = {0}, bhvCarrySomething4[] = {0}, bhvCarrySomething5[] = {0};
struct Object *gCurrentObject;
struct Object *gCampusActorTarget;
struct Object *nearest_player_to_object(struct Object *obj) {
    return obj && obj == gCurrentObject ? gCampusActorTarget : NULL;
}
static struct ObjectNode objectLists[NUM_OBJ_LISTS];
struct ObjectNode *gObjectLists = objectLists;

__attribute__((constructor)) static void init_object_lists(void) {
    for (int i = 0; i < NUM_OBJ_LISTS; i++) {
        objectLists[i].prev = objectLists[i].next = &objectLists[i];
    }
}
struct Object *create_object(const BehaviorScript *behavior) { return NULL; }
void mario_blow_off_cap(struct MarioState *m, f32 speed) {}
void cutscene_put_cap_on(struct MarioState *m) { m->flags |= MARIO_CAP_ON_HEAD; }
void cutscene_take_cap_off(struct MarioState *m) { m->flags &= ~MARIO_CAP_ON_HEAD; }
const BehaviorScript *smlua_override_behavior(const BehaviorScript *b) { return b; }
const BehaviorScript *smlua_get_behavior_command(const BehaviorScript *b) { return b; }
u32 smlua_get_action_interaction_type(struct MarioState *m) { return 0; }
bool smlua_call_event_hooks_HOOK_ON_ATTACK_OBJECT(struct MarioState *m, struct Object *obj, s32 interaction) { return false; }
bool smlua_call_action_hook(enum LuaActionHookType t, struct MarioState *m, s32 *cancel) { return false; }
bool smlua_call_event_hooks_HOOK_ON_SET_MARIO_ACTION(struct MarioState *m) { return false; }
bool smlua_call_event_hooks_HOOK_BEFORE_PHYS_STEP(struct MarioState *m, s32 stepType, u32 stepArg, s32 *stepResultOverride) { return false; }
bool smlua_call_event_hooks_HOOK_ON_DEATH(struct MarioState *m, bool *allowDeath) { return false; }
bool smlua_call_event_hooks_HOOK_ALLOW_HAZARD_SURFACE(struct MarioState *m, s32 hazardType, bool *allowHazard) { return false; }
bool smlua_call_event_hooks_HOOK_BEFORE_SET_MARIO_ACTION(struct MarioState *m, u32 action, u32 actionArg, u32 *actionOverride) { return false; }
bool smlua_call_event_hooks_HOOK_ON_COLLIDE_LEVEL_BOUNDS(struct MarioState *m) { return false; }
bool smlua_call_event_hooks_HOOK_MARIO_OVERRIDE_PHYS_STEP_DEFACTO_SPEED(struct MarioState *m, f32 *floorNormalY) { return false; }
bool smlua_call_event_hooks_HOOK_MARIO_OVERRIDE_GEOMETRY_INPUTS(struct MarioState *m, bool *allowUpdateGeometryInputs) { return false; }
bool smlua_call_event_hooks_HOOK_ALLOW_FORCE_WATER_ACTION(struct MarioState *m, bool isInWaterAction, bool *allowForceAction) { return false; }
bool smlua_call_event_hooks_HOOK_MARIO_OVERRIDE_FLOOR_CLASS(struct MarioState *m, s32 floorClass, s32 *floorClassOverride) { return false; }
