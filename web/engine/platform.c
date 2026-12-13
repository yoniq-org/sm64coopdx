// Integration points normally supplied by desktop co-op, Lua, UI and object
// lists. This world has one local player, static stage geometry and no NPCs.
// Behaviors and alternate character models have identities, but are never run.
#include <stdlib.h>
#include "sm64.h"
#include "behavior_data.h"
#include "engine/math_util.h"
#include "game/area.h"
#include "game/bettercamera.h"
#include "game/camera.h"
#include "game/first_person_cam.h"
#include "game/interaction.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/mario_actions_cutscene.h"
#include "game/obj_behaviors.h"
#include "game/object_helpers.h"
#include "game/object_list_processor.h"
#include "game/print.h"
#include "game/rumble_init.h"
#include "game/save_file.h"
#include "pc/cliopts.h"
#include "pc/network/network.h"
#include "pc/lua/smlua.h"
#include "pc/thread.h"

struct CLIOptions gCLIOpts;
struct ServerSettings gServerSettings;
struct NumTimesCalled gNumCalls;
struct Object gObjectPool[OBJECT_POOL_CAPACITY];
struct Object *gCheckingSurfaceCollisionsForObject;
s16 gCheckingSurfaceCollisionsForCamera, gFindFloorIncludeSurfaceIntangible;
s16 gCutsceneTimer, gMarioCurrentRoom, gCCMEnteredSlide, *gEnvironmentRegions;
s32 gRumblePakTimer, gNumFindFloorMisses, gDialogID = -1;
u32 gTimeStopState;
s8 gDebugLevelSelect, gShowDebugText;
u8 gOverrideFreezeCamera;
bool gDjuiInMainMenu, gDjuiInPlayerMenu, gNetworkAreaLoaded = true;
bool configDebugInfo, configDebugPrint, configDebugError, configFadeoutDistantSounds;
f32 gRenderingDelta = 1;
NewCamera gNewCamera;

u8 is_player_active(struct MarioState *m) { return m == gMarioState; }
u8 is_player_in_local_area(struct MarioState *m) { return is_player_active(m); }
u8 is_other_player_active(void) { return false; }
void network_send_object(struct Object *o) {}
int lock_mutex(struct ThreadHandle *handle) { return 0; }
int unlock_mutex(struct ThreadHandle *handle) { return 0; }
void print_text_fmt_int(s32 x, s32 y, const char *str, s32 n) {}
f32 delta_interpolate_f32(f32 a, f32 b, f32 t) { return a + t*(b-a); }
void get_area_minimum_y(u8 *hasMinY, f32 *minY) { *hasMinY = 1; *minY = -27000; }
void load_level_init_text(u32 arg) {}
s32 save_file_get_total_star_count(s32 i, s32 minCourse, s32 maxCourse) { return 0; }
void reset_red_coins_collected(void) {}
s16 level_trigger_warp(struct MarioState *m, s32 warpOp) { return 0; }
s32 mario_execute_cutscene_action(struct MarioState *m) { return set_mario_action(m, ACT_IDLE, 0); }
void cutscene_take_cap_off(struct MarioState *m) {}
void cutscene_put_cap_on(struct MarioState *m) { m->flags |= MARIO_CAP_ON_HEAD; }

void soft_reset_camera(struct Camera *cam) { cam->mode = cam->defMode; }
bool get_first_person_enabled(void) { return false; }
void set_camera_mode(struct Camera *c, s16 mode, s16 frames) { c->mode = mode; gLakituState.mode = mode; }
void set_camera_shake_from_hit(s16 shake) {}
void queue_rumble_data_mario(struct MarioState *m, s16 a, s16 b) {}
u8 is_rumble_finished_and_queue_empty(void) { return true; }
void reset_rumble_timers(struct MarioState* m) {}
void reset_rumble_timers_2(struct MarioState* m, s32 a) {}
void func_sh_8024CA04(void) {}

// No dynamic object spawns. Particles and collectibles use the web renderer.
void mario_stop_riding_object(struct MarioState *m) { m->riddenObj = NULL; }
void mario_grab_used_object(struct MarioState *m) {}
void mario_drop_held_object(struct MarioState *m) { m->heldObj = NULL; }
void mario_throw_held_object(struct MarioState *m) { m->heldObj = NULL; }
void mario_stop_riding_and_holding(struct MarioState *m) { m->heldObj = m->riddenObj = NULL; }
void mario_blow_off_cap(struct MarioState *m, f32 speed) {}
struct Object *mario_get_collided_object(struct MarioState *m, u32 type) { return NULL; }
u32 mario_check_object_grab(struct MarioState *m) { return false; }
void mario_process_interactions(struct MarioState *m) {}
void mario_handle_special_floors(struct MarioState *m) {}
void spawn_wind_particles(s16 pitch, s16 yaw) {}
struct Object *spawn_object(struct Object *parent, s32 model, const BehaviorScript *bhv) { return NULL; }
struct Object *cur_obj_nearest_object_with_behavior(const BehaviorScript *bhv) { return NULL; }
struct Object *cur_obj_find_nearest_pole(void) { return NULL; }
void obj_set_model(struct Object *obj, s32 modelID) {}
f32 dist_between_objects(struct Object *a, struct Object *b) { return vec3f_dist(a->header.gfx.pos, b->header.gfx.pos); }
s16 obj_angle_to_object(struct Object *a, struct Object *b) { return atan2s(b->oPosZ-a->oPosZ, b->oPosX-a->oPosX); }
s16 obj_pitch_to_object(struct Object *a, struct Object *b) { return atan2s(dist_between_objects(a,b), b->oPosY-a->oPosY); }

#define INACTIVE(name) const BehaviorScript name[] = {0}
INACTIVE(bhvBobomb); INACTIVE(bhvBowser); INACTIVE(bhvBubblePlayer);
INACTIVE(bhvGiantPole); INACTIVE(bhvHoot); INACTIVE(bhvJumpingBox);
INACTIVE(bhvKoopaShellUnderwater); INACTIVE(bhvTree);

#define HUD(name) const u8 texture_hud_char_##name##_head[] = {0}
HUD(mario); HUD(luigi); HUD(waluigi); HUD(wario); HUD(toad);
Gfx mario_cap_m_logo_decal[1], mario_cap_seg3_dl_03022F48[1];
Gfx luigi_cap_l_logo_decal[1], luigi_cap_seg3_dl_03022F48[1];
Gfx wario_cap_w_logo_decal[1], wario_cap_seg3_dl_03022F48[1];
Gfx waluigi_cap_r_logo_decal[1], waluigi_cap_seg3_dl_03022F48[1];
Gfx toad_cap_mesh_layer_1[1], toad_cap_mesh_layer_5[1];

// No Lua VM or optional mods in the single-stage build. Preserve default
// behavior by reporting 'no override' for the native extension points.
#define OUTPUT
#define SMLUA_EVENT_HOOK(event, result, ...) bool smlua_call_event_hooks_##event(__VA_ARGS__) { return false; }
#include "pc/lua/smlua_hook_events.inl"
#undef SMLUA_EVENT_HOOK
#undef OUTPUT
bool smlua_call_action_hook(enum LuaActionHookType type, struct MarioState *m, s32 *cancel) { return false; }
const BehaviorScript *smlua_override_behavior(const BehaviorScript *bhv) { return bhv; }
void smlua_cobject_invalidate(void *ptr, u16 lot) {}
void smlua_free(void *ptr, u16 lot) { free(ptr); }
f32 *smlua_get_vec3f_for_play_sound(f32 *v) { return v; }
bool smlua_audio_utils_override(u8 id, s32 *bankId, void **seqData) { return false; }
struct CustomLevelInfo *smlua_level_util_get_info(s16 level) { return NULL; }
