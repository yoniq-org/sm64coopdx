// One local player. The renderer supplies a moving window of real course
// triangles to keep SM64's signed 16-bit collision coordinates in range.
#include <emscripten/emscripten.h>
#include <string.h>
#include "sm64.h"
#include "engine/surface_load.c"
#include "game/camera.h"
#include "game/characters.h"
#include "game/mario_step.h"

struct LevelValues gLevelValues = {
    .fixCollisionBugs = 1, .fixCollisionBugsRoundedCorners = 1,
    .fixCollisionBugsPickBestWall = 1, .fixCollisionBugsFalseLedgeGrab = 1,
    .fixCollisionBugsGroundPoundBonks = 1, .wallMaxRadius = 200,
    .floorLowerLimit = -28000, .cellHeightLimit = 28000, .wingCapLookUpReq = 120
};

u8 gMarioAnims[1024 * 1024] __attribute__((aligned(8)));
struct MarioState gMarioStates[MAX_PLAYERS], *gMarioState = gMarioStates;
static struct Object player;
struct Object *gCurrentObject = &player;
static struct Controller controller;
static struct MarioBodyState body;
static struct MarioAnimation animation;
static struct PlayerCameraState cameraState;
static struct SpawnInfo spawn;
static struct Camera camera;
struct Camera *gCamera = &camera;
static struct Area campus = {.index = 1, .camera = &camera};
struct Area *gCurrentArea = &campus;
struct LakituState gLakituState;
u16 gAreaUpdateCounter;
u32 gGlobalTimer;
s16 *gEnvironmentRegions;
u32 gAudioRandom;
extern int lost;
static s16 triangles[65536][9];
static f32 frame[96];

EMSCRIPTEN_KEEPALIVE u8 *animation_buffer(void) { return gMarioAnims; }
EMSCRIPTEN_KEEPALIVE s16 *triangle_buffer(void) { return &triangles[0][0]; }

EMSCRIPTEN_KEEPALIVE void load_window(int count, int dx, int dz) {
    if (!sSurfaceStaticPool) alloc_surface_pools();
    else clear_static_surfaces();
    gSurfaceNodesAllocated = gSurfacesAllocated = 0;
    for (int i = 0; i < count && i < 65536; i++) {
        s16 indices[] = {0,1,2}, *p = indices;
        struct Surface *s = read_surface_data(triangles[i], &p, SURFACE_POOL_STATIC);
        if (s) {
            s->type = SURFACE_DEFAULT;
            add_surface_without_hook(s);
        }
    }
    struct MarioState *m = gMarioState;
    m->pos[0] -= dx;
    m->pos[2] -= dz;
    player.header.gfx.pos[0] -= dx;
    player.header.gfx.pos[2] -= dz;
    m->ceil = m->wall = NULL;
    m->floorHeight = find_floor(m->pos[0], m->pos[1], m->pos[2], &m->floor);
}

EMSCRIPTEN_KEEPALIVE f32 floor_at(f32 x, f32 y, f32 z) {
    struct Surface *s;
    return find_floor(x,y,z,&s);
}

EMSCRIPTEN_KEEPALIVE void start(f32 x, f32 y, f32 z, int yaw) {
    struct MarioState *m = gMarioState;
    memset(m, 0, sizeof(*m));
    memset(&player, 0, sizeof(player));
    memset(&body, 0, sizeof(body));
    memset(&controller, 0, sizeof(controller));
    m->area = &campus;
    m->spawnInfo = &spawn;
    m->marioObj = &player;
    m->marioBodyState = &body;
    m->animation = &animation;
    m->controller = &controller;
    m->statusForCamera = &cameraState;
    m->character = &gCharacters[CT_MARIO];
    m->action = ACT_IDLE;
    m->health = 0x880;
    m->unkB0 = 0xbd;
    m->framesSinceA = m->framesSinceB = 0xff;
    m->flags = MARIO_CAP_ON_HEAD | MARIO_NORMAL_CAP;
    player.header.gfx.animInfo.animID = -1;
    m->faceAngle[1] = yaw;
    m->waterLevel = -28000;
    m->floorHeight = find_floor(x,y,z,&m->floor);
    m->peakHeight = m->floorHeight;
    vec3f_set(m->pos,x,m->floorHeight,z);
    vec3f_copy(player.header.gfx.pos,m->pos);
    vec3f_set(player.header.gfx.scale,1,1,1);
    set_character_animation(m, CHAR_ANIM_IDLE_HEAD_CENTER);
    lost = 0;
}

// Call exactly once per 30 Hz game tick. Use the port's own animation
// clock, including fractional walk cycles and reversed/held frames.
EMSCRIPTEN_KEEPALIVE f32 *step(f32 sx, f32 sy, int buttons, int yaw, int terrain) {
    struct MarioState *m = gMarioState;
    gGlobalTimer++;
    gAreaUpdateCounter++;
    gAudioRandom = gAudioRandom * 1664525 + 1013904223;
    controller.stickX = sx;
    controller.stickY = sy;
    controller.stickMag = sqrtf(sx*sx + sy*sy);
    controller.buttonPressed = buttons & ~controller.buttonDown;
    controller.buttonDown = buttons;
    camera.yaw = yaw;
    campus.terrainType = terrain;
    m->health = 0x880;
    m->hurtCounter = 0;
    m->particleFlags = 0;
    player.oPosX = m->pos[0];
    player.oPosY = m->pos[1];
    player.oPosZ = m->pos[2];
    execute_mario_action(&player);
    struct GraphNodeObject *gfx = &player.header.gfx;
    struct AnimInfo *info = &gfx->animInfo;
    struct Animation *anim = info->curAnim;
    if (lost || !m->floor || !anim) return NULL;
    info->animFrame = geo_update_animation_frame(info, &info->animFrameAccelAssist);
    info->animTimer = gAreaUpdateCounter;
    for (int i=0; i<3; i++) {
        frame[i] = gfx->pos[i];
        frame[3+i] = gfx->angle[i];
        frame[6+i] = gfx->scale[i];
        frame[9+i] = m->pos[i];
        frame[12+i] = body.torsoAngle[i];
    }
    frame[15] = m->floorHeight;
    frame[16] = info->animID;
    frame[17] = info->animFrame;
    frame[18] = body.handState;
    frame[19] = body.eyeState;
    frame[20] = m->forwardVel;
    frame[21] = m->vel[1];
    frame[22] = m->action & 0x1ff;
    frame[23] = m->particleFlags;
    frame[24] = m->floor->normal.x;
    frame[25] = m->floor->normal.y;
    frame[26] = m->floor->normal.z;
    u16 *p = anim->index;
    f32 scale = anim->animYTransDivisor ? (f32)info->animYTrans / anim->animYTransDivisor : 1;
    for (int i=0; i<63; i++) {
        s16 v = retrieve_animation_value(anim,info->animFrame,&p);
        if (i < 3) {
            bool ignored = (anim->flags & ANIM_FLAG_6) ||
                (anim->flags & (i == 1 ? ANIM_FLAG_VERT_TRANS : ANIM_FLAG_HOR_TRANS));
            frame[27+i] = ignored ? 0 : v * scale;
        } else frame[27+i] = v;
    }
    frame[90] = m->action == ACT_FLYING;
    if (!frame[90]) m->flags &= ~MARIO_WING_CAP;
    return frame;
}

// Course-specific launch pad on demand. All subsequent frames are the
// port's ACT_FLYING (air speed, pitch, banking, dive, bonk and landing).
EMSCRIPTEN_KEEPALIVE void launch(int yaw) {
    struct MarioState *m = gMarioState;
    if (!m->floor || m->pos[1] > 19200) return;
    if (m->action != ACT_FLYING) {
        m->flags |= MARIO_WING_CAP;
        m->faceAngle[1] = yaw + 0x8000;
        m->faceAngle[2] = 0;
        m->angleVel[0] = m->angleVel[1] = 0;
        set_mario_action(m, ACT_FLYING, 0);
    }
    m->faceAngle[0] = 0x1350;
    m->forwardVel = 74;
    play_character_sound(m, CHAR_SOUND_YAHOO);
}
