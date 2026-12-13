/* The browser supplies terrain and a controller. Simulation, collision,
 * character actions, animation timing and sound run in the CoopDX engine. */
#include <emscripten.h>
#include "sm64.h"
#include "game/area.h"
#include "game/mario.h"
#include "game/game_init.h"
#include "game/level_update.h"
#include "game/object_list_processor.h"
#include "game/hardcoded.h"
#include "game/characters.h"
#include "game/camera.h"
#include "game/memory.h"
#include "game/save_file.h"
#include "game/sound_init.h"
#include "engine/math_util.h"
#include "engine/graph_node.h"
#include "engine/surface_load.h"
#include "engine/surface_collision.h"
#include "audio/external.h"
#include "seq_ids.h"
#include "audio/seqplayer.h"
#include "pc/network/network.h"
#include "pc/rom_assets.h"
#include "pc/crash_handler.h"
#include "pc/configfile.h"

static struct Object player;
static struct Area campus;
static struct Camera camera;
static float pose[32];
static s16 pcm[544 * 4];
struct PcDebug gPcDebug;
char gLastRemoteBhv[256];
bool gUpdateMessage;
void check_for_updates(void) {}
void show_update_popup(void) {}
void crash_handler_init(void) {}

struct AssetSlice { void *dst; u32 offset, bytes; bool shorts; };
static struct AssetSlice *slices;
static size_t sliceCount, capacity;
void __wrap_rom_assets_queue(void *dst, enum RomAssetType type, u32 address,
                             u32 physicalSize, u32 offset, u32 size) {
    if (type != ROM_ASSET_SAMPLE && type != ROM_ASSET_ANIM) return;
    if (sliceCount == capacity) {
        capacity += 1024;
        slices = realloc(slices, capacity * sizeof(*slices));
    }
    slices[sliceCount++] = (struct AssetSlice){dst, address + offset, size, type == ROM_ASSET_ANIM};
}
EMSCRIPTEN_KEEPALIVE void campus_asset(u32 address, const u8 *bytes, u32 size) {
    for (size_t n = 0; n < sliceCount; ++n) {
        struct AssetSlice *a = slices + n;
        if (a->offset < address || a->offset + a->bytes > address + size) continue;
        const u8 *src = bytes + (a->offset - address);
        if (a->shorts) {
            for (u32 i = 0; i < a->bytes / 2; ++i)
                ((u16 *)a->dst)[i] = (src[i*2] << 8) | src[i*2+1];
        } else memcpy(a->dst, src, a->bytes);
    }
}
EMSCRIPTEN_KEEPALIVE void campus_init(void) {
    free(slices);
    slices = NULL;
    sliceCount = capacity = 0;
    gCurrSaveFileNum = 1;
    gCurrAreaIndex = 1;
    gCurrentArea = &campus;
    campus.index = 1;
    campus.camera = &camera;
    campus.terrainType = TERRAIN_STONE;
    gCamera = &camera;
    gMarioObject = gCurrentObject = gMarioObjects[0] = &player;
    gNetworkPlayerLocal = &gNetworkPlayers[0];
    gNetworkPlayerLocal->connected = true;
    gNetworkPlayerLocal->fadeOpacity = 255;
    gMarioState = &gMarioStates[0];
    hardcoded_reset_default_values();
    gLevelValues.fixCollisionBugs = true;
    alloc_surface_pools();
    init_mario_single_from_save_file(gMarioState, 0);
    gMarioState->character = &gCharacters[0];
    player.activeFlags = ACTIVE_FLAG_ACTIVE;
    player.header.gfx.node.type = GRAPH_NODE_TYPE_OBJECT;
    player.oIntangibleTimer = 0;
    audio_init();
    set_background_music(0, SEQ_LEVEL_GRASS, 0);
    set_sequence_player_volume(SEQ_PLAYER_LEVEL, 0.45f);
    set_sequence_player_volume(SEQ_PLAYER_SFX, 1.0f);
}
EMSCRIPTEN_KEEPALIVE void campus_terrain(s16 *data) {
    load_area_terrain(1, data, NULL, NULL);
}
EMSCRIPTEN_KEEPALIVE void campus_spawn(s16 x, s16 y, s16 z, s16 angle) {
    vec3s_set(gPlayerSpawnInfos[0].startPos, x, y, z);
    gPlayerSpawnInfos[0].startAngle[1] = angle;
    init_single_mario(gMarioState);
    gMarioState->health = 0x880;
    gMarioState->peakHeight = y;
    gMarioState->action = ACT_IDLE;
    gMarioState->controller->buttonDown = 0;
}
EMSCRIPTEN_KEEPALIVE void campus_rebase(float dx, float dy, float dz) {
    struct MarioState *m = gMarioState;
    m->pos[0] += dx; m->pos[1] += dy; m->pos[2] += dz;
    m->peakHeight += dy;
    m->floorHeight = find_floor(m->pos[0], m->pos[1], m->pos[2], &m->floor);
    m->wall = NULL; m->ceil = NULL;
}
EMSCRIPTEN_KEEPALIVE float *campus_tick(float x, float y, s16 yaw, unsigned buttons) {
    struct MarioState *m = gMarioState;
    struct Controller *c = m->controller;
    c->stickX = x * 64; c->stickY = y * 64;
    c->stickMag = fminf(64, hypotf(c->stickX, c->stickY));
    c->buttonPressed = buttons & ~c->buttonDown;
    c->buttonDown = buttons;
    camera.yaw = yaw;
    m->marioObj->oPosX = m->pos[0]; m->marioObj->oPosY = m->pos[1]; m->marioObj->oPosZ = m->pos[2];
    gGlobalTimer++;
    gAreaUpdateCounter++;
    campus.localAreaTimer++;
    execute_mario_action(&player);
    struct AnimInfo *a = &player.header.gfx.animInfo;
    if (a->curAnim) a->animFrame = geo_update_animation_frame(a, &a->animFrameAccelAssist);
    a->animTimer = gAreaUpdateCounter;
    for (int i = 0; i < 3; ++i) {
        pose[i] = m->pos[i];
        pose[3+i] = player.header.gfx.angle[i];
        pose[10+i] = player.header.gfx.pos[i] - m->pos[i];
        pose[13+i] = player.header.gfx.scale[i];
        pose[16+i] = m->marioBodyState->torsoAngle[i];
        pose[19+i] = m->marioBodyState->headAngle[i];
    }
    pose[6] = a->animID; pose[7] = a->animFrame;
    pose[8] = m->forwardVel; pose[9] = m->floorHeight;
    pose[22] = m->marioBodyState->handState; pose[23] = m->marioBodyState->eyeState;
    pose[24] = m->health; pose[25] = m->vel[1]; pose[26] = m->faceAngle[1];
    pose[27] = m->marioBodyState->punchState;
    ((u32 *)pose)[28] = m->action;
    audio_game_loop_tick();
    return pose;
}
extern void create_next_audio_buffer(s16 *, u32);
EMSCRIPTEN_KEEPALIVE s16 *campus_audio(int frames) {
    if (frames < 1 || frames > 544) return NULL;
    create_next_audio_buffer(pcm, frames);
    create_next_audio_buffer(pcm + frames * 2, frames);
    return pcm;
}
