// Single-player host for CoopDX. Campus coordinates stay in meters on the JS
// side. Keep positions as floats throughout, bypassing the N64's signed 16-bit
// cell grid.
#include "sm64.h"
#include "game/area.h"
#include "game/mario.h"
#include "game/level_update.h"
#include "game/game_init.h"
#include "game/camera.h"
#include "game/bettercamera.h"
#include "game/hardcoded.h"
#include "game/memory.h"
#include "engine/graph_node.h"
#include "engine/surface_collision.h"
#include "pc/network/network.h"
#include "object_fields.h"

#include "../build/anim.h"

struct MarioState gMarioStates[MAX_PLAYERS], *gMarioState = gMarioStates;
struct Object player, *gMarioObject = &player, *gMarioObjects[MAX_PLAYERS] = { &player };
struct Camera camera;
struct Area area = { .camera = &camera }, *gCurrentArea = &area;
struct MarioBodyState body;
struct MarioAnimation anim;
struct PlayerCameraState gPlayerCameraState[MAX_PLAYERS];
struct Controller controller, *gPlayer1Controller = &controller;
struct NetworkPlayer gNetworkPlayers[MAX_PLAYERS];
struct ServerSettings gServerSettings;
struct LevelValues gLevelValues = { .floorLowerLimit = -11000,
                                    .cellHeightLimit = 20000,
                                    .fixCollisionBugs = 1,
                                    .fixCollisionBugsPickBestWall = 1,
                                    .fixCollisionBugsGroundPoundBonks = 1 };
struct LakituState gLakituState;
NewCamera gNewCamera;
struct Character gCharacters[CT_MAX];
struct Character *get_character(struct MarioState *m) {
    return gCharacters;
}
s32 get_character_anim(struct MarioState *m, enum CharacterAnimID id) {
    return id;
}
s32 load_patchable_table(struct MarioAnimation *a, u32 id, bool isAnim) {
    a->targetAnim = &animations[id < 209 ? id : 0];
    return 1;
}

s16 sCurrPlayMode, gCameraMovementFlags;
u16 gAreaUpdateCounter;
u32 gGlobalTimer, gAudioRandom;
s32 gDialogID = -1;
bool gDjuiInMainMenu;
static float state[96];

extern float ground(float x, float y, float z, float *normal);
extern int wall(float x, float y, float z, float r, float *hit);
static struct Surface floors[64], walls[64];
static int fid, wid;
f32 find_floor(f32 x, f32 y, f32 z, struct Surface **out) {
    struct Surface *f = &floors[(fid++) & 63];
    *out = f;
    return ground(x, y, z, &f->normal.x);
}
f32 find_floor_height(f32 x, f32 y, f32 z) {
    struct Surface *f;
    return find_floor(x, y, z, &f);
}
s32 find_wall_collisions(struct WallCollisionData *c) {
    float hit[4];
    c->numWalls = c->normalCount = 0;
    if (!wall(c->x, c->y + c->offsetY, c->z, c->radius, hit))
        return 0;
    struct Surface *w = &walls[(wid++) & 63];
    c->x = hit[0];
    c->z = hit[1];
    c->walls[0] = w;
    c->normalAddition[0] = w->normal.x = hit[2];
    c->normalAddition[1] = 0;
    c->normalAddition[2] = w->normal.z = hit[3];
    c->numWalls = c->normalCount = 1;
    return 1;
}
s32 f32_find_wall_collision(f32 *x, f32 *y, f32 *z, f32 off, f32 rad) {
    struct WallCollisionData c = { *x, *y, *z, off, rad };
    s32 n = find_wall_collisions(&c);
    *x = c.x;
    *z = c.z;
    return n;
}
f32 find_ceil(f32 x, f32 y, f32 z, struct Surface **p) {
    *p = NULL;
    return 20000;
}
f32 find_water_level(f32 x, f32 z) {
    return -11000;
}
f32 find_poison_gas_level(f32 x, f32 z) {
    return -11000;
}

void reset(float x, float y, float z, int yaw) {
    struct MarioState *m = gMarioState;
    memset(m, 0, sizeof(*m));
    memset(&player, 0, sizeof(player));
    memset(&controller, 0, sizeof(controller));
    memset(&body, 0, sizeof(body));
    m->area = &area;
    m->marioObj = &player;
    m->controller = &controller;
    m->marioBodyState = &body;
    m->statusForCamera = gPlayerCameraState;
    m->character = gCharacters;
    m->animation = &anim;
    m->unkB0 = 189;
    m->action = ACT_IDLE;
    m->flags = MARIO_CAP_ON_HEAD | MARIO_NORMAL_CAP;
    m->health = 0x880;
    m->framesSinceA = m->framesSinceB = 255;
    m->faceAngle[1] = yaw;
    m->floorHeight = find_floor(x, y, z, &m->floor);
    m->waterLevel = -11000;
    m->pos[0] = x;
    m->pos[1] = y;
    m->pos[2] = z;
    player.header.gfx.animInfo.animID = -1;
    for (int i = 0; i < 3; i++) {
        player.header.gfx.scale[i] = 1;
        player.header.gfx.pos[i] = m->pos[i];
    }
}

float *tick(float x, float y, int yaw, int buttons) {
    struct MarioState *m = gMarioState;
    camera.yaw = yaw;
    controller.stickX = x;
    controller.stickY = y;
    controller.stickMag = __builtin_sqrtf(x * x + y * y);
    controller.buttonPressed = buttons & ~controller.buttonDown;
    controller.buttonReleased = controller.buttonDown & ~buttons;
    controller.buttonDown = buttons;
    gAreaUpdateCounter++;
    gGlobalTimer++;
    gAudioRandom = gAudioRandom * 1664525 + 1013904223;
    m->health = 0x880;
    m->hurtCounter = 0;
    m->particleFlags = 0;
    player.oPosX = m->pos[0];
    player.oPosY = m->pos[1];
    player.oPosZ = m->pos[2];
    execute_mario_action(&player);
    struct GraphNodeObject *gfx = &player.header.gfx;
    struct AnimInfo *a = &gfx->animInfo;
    a->animFrame = geo_update_animation_frame(a, &a->animFrameAccelAssist);
    a->animTimer = gAreaUpdateCounter;
    for (int i = 0; i < 3; i++) {
        state[i] = m->pos[i];
        state[i + 3] = gfx->angle[i];
        state[i + 6] = gfx->scale[i];
        state[9 + i] = gfx->pos[i];
        state[12 + i] = body.torsoAngle[i];
    }
    state[15] = m->floorHeight;
    state[16] = m->action;
    state[17] = a->animID;
    state[18] = a->animFrame;
    state[19] = m->forwardVel;
    state[20] = m->vel[1];
    state[21] = m->particleFlags;
    state[22] = body.handState;
    state[23] = body.eyeState;
    if (a->curAnim) {
        struct Animation *cur = a->curAnim;
        u16 *index = cur->index;
        for (int i = 0; i < 63; i++)
            state[24 + i] = retrieve_animation_value(cur, a->animFrame, &index);
        if (cur->flags & (ANIM_FLAG_HOR_TRANS | ANIM_FLAG_6))
            state[24] = state[26] = 0;
        if (cur->flags & (ANIM_FLAG_VERT_TRANS | ANIM_FLAG_6))
            state[25] = 0;
        if (cur->animYTransDivisor)
            for (int i = 24; i < 27; i++)
                state[i] *= 189.f / cur->animYTransDivisor;
    }
    return state;
}

// Unused host settings and behaviour handles referenced by the action engine.
#include "pc/cliopts.h"
struct CLIOptions gCLIOpts;
bool configDebugInfo, configDebugError, gNetworkAreaLoaded = true, gDjuiInPlayerMenu;
u8 gOverrideFreezeCamera, gFindWallDirectionActive, gFindWallDirectionAirborne;
Vec3f gFindWallDirection, gGlobalSoundSource;
struct NetworkPlayer *gNetworkPlayerLocal = gNetworkPlayers;
struct Camera *gCamera = &camera;
s16 gCurrSaveFileNum = 1, gCurrLevelNum = 1, gCutsceneTimer;
s8 gDebugLevelSelect, gShowDebugText;
s32 gRumblePakTimer;
const BehaviorScript bhvBobomb[] = { 0 }, bhvBowser[] = { 0 }, bhvBubblePlayer[] = { 0 },
                     bhvGiantPole[] = { 0 }, bhvHoot[] = { 0 }, bhvJumpingBox[] = { 0 },
                     bhvTree[] = { 0 };
void *segmented_to_virtual(const void *addr) {
    return (void *) addr;
}

void play_character_sound_if_no_flag(struct MarioState *m, enum CharacterSound id, u32 flags) {
    if (!(m->flags & flags)) {
        play_character_sound(m, id);
        m->flags |= flags;
    }
}
