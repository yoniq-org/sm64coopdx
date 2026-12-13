// Platform services for a single outdoor course with no network peers,
// NPCs, cutscenes, Lua mods, save slots, or warp destinations.
#include <emscripten/emscripten.h>
#include "sm64.h"
#include "game/area.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/characters.h"
#include "game/bettercamera.h"
#include "game/object_list_processor.h"
#include "pc/network/network.h"
#include "pc/cliopts.h"
#include "pc/lua/smlua.h"
#include "pc/configfile.h"

struct CLIOptions gCLIOpts;
NewCamera gNewCamera;
struct NetworkPlayer gNetworkPlayers[MAX_PLAYERS], *gNetworkPlayerLocal = gNetworkPlayers;
struct ServerSettings gServerSettings;
struct NumTimesCalled gNumCalls;
struct Object *gCheckingSurfaceCollisionsForObject;
s16 gCCMEnteredSlide, gCameraMovementFlags, gCheckingSurfaceCollisionsForCamera,
    gCurrLevelNum, gCurrSaveFileNum = 1, gCutsceneTimer, gFindFloorIncludeSurfaceIntangible, sCurrPlayMode;
s32 gDialogID = -1, gRumblePakTimer, gNumFindFloorMisses;
s8 gDebugLevelSelect, gShowDebugText;
u8 gOverrideFreezeCamera;
f32 gRenderingDelta = 1, gGlobalSoundSource[3];
bool gDjuiInMainMenu, gDjuiInPlayerMenu, configDebugInfo, configDebugError, gNetworkAreaLoaded = true;
int lost;

#define OUTPUT
#define SMLUA_EVENT_HOOK(id, ret, ...) bool smlua_call_event_hooks_##id(__VA_ARGS__) { return false; }
#include "pc/lua/smlua_hook_events.inl"
#undef SMLUA_EVENT_HOOK
#undef OUTPUT
bool smlua_call_action_hook(enum LuaActionHookType t, struct MarioState *m, s32 *cancel) { return false; }
const BehaviorScript *smlua_override_behavior(const BehaviorScript *b) { return b; }

#define UNUSED_ACTOR(n) const BehaviorScript bhv##n[1] = {0}
UNUSED_ACTOR(Bobomb); UNUSED_ACTOR(Bowser); UNUSED_ACTOR(BubblePlayer);
UNUSED_ACTOR(GiantPole); UNUSED_ACTOR(Hoot); UNUSED_ACTOR(JumpingBox); UNUSED_ACTOR(Tree);
#define UNUSED_HUD(n, N) Gfx n##_cap_seg3_dl_03022F48[1],n##_cap_mesh_layer_1[1],n##_cap_mesh_layer_5[1],n##_cap_##N##_logo_decal[1]; const u8 texture_hud_char_##n##_head[1]={0}
UNUSED_HUD(mario,m); UNUSED_HUD(luigi,l); UNUSED_HUD(toad,t); UNUSED_HUD(wario,w); UNUSED_HUD(waluigi,r);

void network_send_object(struct Object *o) {}
u8 is_other_player_active(void) { return 0; }
u8 is_player_active(struct MarioState *m) { return m == gMarioState; }
u8 is_player_in_local_area(struct MarioState *m) { return m == gMarioState; }
s32 save_file_get_total_star_count(s32 file, s32 min, s32 max) { return 0; }
s16 level_trigger_warp(struct MarioState *m, s32 op) { lost = 1; return 0; }
void get_area_minimum_y(u8 *has, f32 *min) { *has = 0; }
void reset_red_coins_collected(void) {}
void load_level_init_text(u32 arg) {}
void print_text_fmt_int(s32 x, s32 y, const char *s, s32 n) {}
f32 delta_interpolate_f32(f32 a, f32 b, f32 t) { return a + (b-a)*t; }
bool get_first_person_enabled(void) { return false; }
void set_camera_mode(struct Camera *c, s16 mode, s16 frames) {}
void set_camera_shake_from_hit(s16 shake) {}
void soft_reset_camera(struct Camera *c) {}
struct Object *cur_obj_find_nearest_pole(void) { return NULL; }
struct Object *cur_obj_nearest_object_with_behavior(const BehaviorScript *b) { return NULL; }
struct Object *spawn_object(struct Object *p, s32 model, const BehaviorScript *b) { return NULL; }
void spawn_wind_particles(s16 pitch, s16 yaw) {}
f32 dist_between_objects(struct Object *a, struct Object *b) { return 1e6f; }
s16 obj_angle_to_object(struct Object *a, struct Object *b) { return 0; }
s16 obj_pitch_to_object(struct Object *a, struct Object *b) { return 0; }
u32 mario_check_object_grab(struct MarioState *m) { return 0; }
void mario_handle_special_floors(struct MarioState *m) {}
void mario_process_interactions(struct MarioState *m) {}
void mario_blow_off_cap(struct MarioState *m, f32 speed) {}
void mario_drop_held_object(struct MarioState *m) {}
void mario_grab_used_object(struct MarioState *m) {}
void mario_stop_riding_and_holding(struct MarioState *m) {}
void mario_stop_riding_object(struct MarioState *m) {}
void mario_throw_held_object(struct MarioState *m) {}
void cutscene_take_cap_off(struct MarioState *m) {}
void cutscene_put_cap_on(struct MarioState *m) {}
s32 mario_execute_cutscene_action(struct MarioState *m) { return set_mario_action(m,ACT_IDLE,0); }
s32 mario_execute_submerged_action(struct MarioState *m) { lost=1; return 0; }
void queue_rumble_data_mario(struct MarioState *m, s16 a, s16 b) {}
void reset_rumble_timers(struct MarioState *m) {}
void reset_rumble_timers_2(struct MarioState *m, s32 a) {}
u8 is_rumble_finished_and_queue_empty(void) { return 1; }

EM_JS(void, sound_event, (int bank, int id), { Module.onSound?.(bank,id); });
void play_sound(s32 bits, f32 *pos) { sound_event((bits >> 28) & 15, (bits >> 16) & 255); }
void play_sound_with_freq_scale(s32 bits, f32 *pos, f32 scale) { play_sound(bits,pos); }
void stop_sound(u32 bits, f32 *pos) {}
void play_infinite_stairs_music(void) {}
void fadeout_cap_music(void) {}
void stop_cap_music(void) {}
void set_sound_moving_speed(u8 bank, u8 speed) {}
void lower_background_noise(s32 a) {}
void raise_background_noise(s32 a) {}
u32 gTimeStopState;
struct Object gObjectPool[OBJECT_POOL_CAPACITY];
void smlua_free(void *p, u16 lot) { free(p); }
void smlua_cobject_invalidate(void *p, u16 lot) {}
