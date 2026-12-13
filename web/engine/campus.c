// Single-local-player entry point to the port. The web renderer consumes
// joint matrices after each fixed 30 Hz game tick, in the original units.
#include <emscripten/emscripten.h>
#include <string.h>
#include "sm64.h"
#include "audio/external.h"
#include "audio/data.h"
#include "engine/graph_node.h"
#include "engine/math_util.h"
#include "engine/surface_collision.h"
#include "game/area.h"
#include "game/camera.h"
#include "game/game_init.h"
#include "game/hardcoded.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/mario_misc.h"
#include "game/object_list_processor.h"
#include "game/rendering_graph_node.h"
#include "pc/network/network.h"
#include "seq_ids.h"

struct MarioState gMarioStates[MAX_PLAYERS], *gMarioState = gMarioStates;
struct Controller gControllers[MAX_PLAYERS];
struct MarioAnimation D_80339D10[MAX_PLAYERS];
struct PlayerCameraState gPlayerCameraState[MAX_PLAYERS];
struct MarioBodyState gBodyStates[MAX_PLAYERS];
struct SpawnInfo gPlayerSpawnInfos[MAX_PLAYERS];
struct NetworkPlayer gNetworkPlayers[MAX_PLAYERS], *gNetworkPlayerLocal = gNetworkPlayers;
struct LakituState gLakituState;
struct Area gAreaData[2], *gCurrentArea = &gAreaData[1];
static struct Camera camera;
struct Camera *gCamera = &camera;
static struct Object avatar;
struct Object *gMarioObjects[MAX_PLAYERS] = { &avatar };
struct Object *gMarioObject = &avatar, *gCurrentObject = &avatar;
s16 gCurrLevelNum = LEVEL_BOB, gCurrAreaIndex = 1, gCurrCourseNum = 1, gCurrActNum = 1;
s16 gCurrSaveFileNum = 1, gCameraMovementFlags, sCurrPlayMode;
u32 gGlobalTimer;
u16 gAreaUpdateCounter;
struct LevelValues gLevelValues = {
    .fixCollisionBugs = true,
    .fixCollisionBugsRoundedCorners = true,
    .fixCollisionBugsFalseLedgeGrab = true,
    .fixCollisionBugsGroundPoundBonks = true,
    .fixCollisionBugsPickBestWall = true,
    .cellHeightLimit = 31500,
    .floorLowerLimit = -28000,
    .floorLowerLimitMisc = -27000,
    .floorLowerLimitShadow = -27000,
    .wallMaxRadius = 200,
    .floorNormalMinY = .01f,
    .ceilNormalMaxY = -.01f,
    .maxCoins = 999,
    .maxLives = 100,
    .numCoinsToLife = 50,
    .wingCapDuration = 32767,
    .wingCapSequence = SEQ_EVENT_POWERUP
};

// Parent and rest translations from the high-detail layout (actors/mario/geo.inc.c).
static const s16 hierarchy[20][4] = {
    {-1,0,0,0}, {0,0,0,0}, {1,68,0,0}, {2,87,0,0},
    {2,67,-10,79}, {4,0,0,0}, {5,65,0,0}, {6,60,0,0},
    {2,68,-10,-79}, {8,0,0,0}, {9,65,0,0}, {10,60,0,0},
    {1,13,-8,42}, {12,0,0,0}, {13,89,0,0}, {14,67,0,0},
    {1,13,-8,-42}, {16,0,0,0}, {17,89,0,0}, {18,67,0,0}
};

static Mat4 joints[22];
static f32 output[32];

static void rotate_part(Mat4 target, Vec3s angles) {
    Vec3s rot = { angles[1], angles[2], angles[0] };
    Mat4 tmp;
    mtxf_rotate_zxy_and_translate(tmp, gVec3fZero, rot);
    mtxf_mul(target, tmp, target);
}

static void pose(struct MarioState *m) {
    struct GraphNodeObject *gfx = &avatar.header.gfx;
    struct MarioBodyState *body = m->marioBodyState;
    struct AnimInfo *info = &gfx->animInfo;
    struct Animation *anim = info->curAnim;
    if (!anim) return;

    info->animFrame = geo_update_animation_frame(info, &info->animFrameAccelAssist);
    info->animTimer = gAreaUpdateCounter;
    u16 *attrs = (u16 *)anim->index;
    f32 factor = anim->animYTransDivisor ? (f32)info->animYTrans / anim->animYTransDivisor : 1;
    Mat4 root, local;
    Vec3f offset, scale;
    Vec3s rot;
    vec3f_dif(offset, gfx->pos, m->pos);
    mtxf_rotate_zxy_and_translate(root, offset, gfx->angle);
    for (int k = 0; k < 3; k++) scale[k] = gfx->scale[k] * .25f;
    mtxf_scale_vec3f(root, root, scale);
    if (body->action != ACT_WALKING && body->action != ACT_BUTT_SLIDE && body->action != ACT_HOLD_BUTT_SLIDE)
        vec3s_set(body->torsoAngle, 0, 0, 0);
    if (!(body->action & ACT_FLAG_WATER_OR_TEXT)) vec3s_set(body->headAngle, 0, 0, 0);

    for (int j = 0; j < 20; j++) {
        int parent = hierarchy[j][0];
        for (int k = 0; k < 3; k++) {
            offset[k] = hierarchy[j][1 + k];
            if (j == 0) {
                s16 d = retrieve_animation_value(anim, info->animFrame, &attrs);
                if (!(anim->flags & (ANIM_FLAG_6 | (k == 1 ? ANIM_FLAG_VERT_TRANS : ANIM_FLAG_HOR_TRANS))))
                    offset[k] += d * factor;
            }
        }
        for (int k = 0; k < 3; k++) rot[k] = retrieve_animation_value(anim, info->animFrame, &attrs);
        mtxf_rotate_xyz_and_translate(local, offset, rot);
        if (j == 2) {
            Mat4 torso;
            mtxf_copy(torso, joints[1]);
            rotate_part(torso, body->torsoAngle);
            mtxf_mul(joints[j], local, torso);
        } else {
            mtxf_mul(joints[j], local, parent < 0 ? root : joints[parent]);
        }
        if (j == 3) rotate_part(joints[j], body->headAngle);
    }

    if (body->punchState & 63) {
        static const s8 sizes[] = {10,12,16,24,10,10,10,14,20,30,10,10,10,16,20,26,26,20};
        static const int limb[] = {11,7,19};
        body->punchState--;
        int idx = body->punchState >> 6;
        if (idx < 3 && (body->punchState & 63) < 6) {
            f32 s = sizes[idx*6 + (body->punchState & 63)] * .1f;
            vec3f_set(scale, s,s,s);
            mtxf_scale_vec3f(joints[limb[idx]], joints[limb[idx]], scale);
        }
    }

    for (int side = 0; side < 2; side++) {
        int sign = side ? 1 : -1;
        vec3f_set(offset, 142,-51,sign*126);
        vec3s_set(rot, -sign*4004,sign*7281,-24576);
        mtxf_rotate_zxy_and_translate(local, offset, rot);
        mtxf_mul(joints[20 + side], local, joints[3]);
        int rate = body->wingFlutter ? 8192 : 4096;
        s16 angle = (1.f+coss(gAreaUpdateCounter * rate)) * (body->wingFlutter ? 6144.f : 4096.f);
        vec3s_set(rot, 0,sign*angle,0);
        rotate_part(joints[20 + side], rot);
    }
}

EMSCRIPTEN_KEEPALIVE Mat4 *joint_matrices(void) { return joints; }

EMSCRIPTEN_KEEPALIVE int spawn(int x, int y, int z, int yaw) {
    struct MarioState *m = gMarioState;
    memset(m, 0, sizeof(*m));
    memset(&avatar, 0, sizeof(avatar));
    memset(gBodyStates, 0, sizeof(gBodyStates[0]));
    memset(gControllers, 0, sizeof(gControllers[0]));
    gCurrentArea->camera = &camera;
    camera.defMode = camera.mode = CAMERA_MODE_CLOSE;
    gLakituState.mode = camera.mode;
    gCurrentArea->index = 1;
    gCurrentArea->terrainType = TERRAIN_GRASS;
    gNetworkPlayerLocal->connected = true;
    avatar.activeFlags = ACTIVE_FLAG_ACTIVE;
    vec3s_set(gPlayerSpawnInfos[0].startPos, x,y,z);
    vec3s_set(gPlayerSpawnInfos[0].startAngle, 0,yaw,0);
    init_mario_single_from_save_file(m, 0);
    init_single_mario(m);
    if (!m->floor) return 0;
    m->pos[1] = m->peakHeight = m->floorHeight;
    return 1;
}

// Campus spans many ordinary courses. Preserve CoopDX's wing-cap controls,
// collision steps and aerial actions, with sustained lift between landmarks.
// Neutral stick trims out the normal speed-dependent pitch drift after takeoff.
static unsigned int liftTicks;
static void flight_assist(struct MarioState *m, f32 climb, int launch) {
    if (launch && m->pos[1] < 26200) {
        int airborne = m->action == ACT_FLYING;
        liftTicks = airborne ? 25 : 53;
        m->flags |= MARIO_WING_CAP | MARIO_CAP_ON_HEAD;
        m->capTimer = 32760;
        m->faceAngle[0] = airborne ? 0x1a00 : 0x2500;
        m->angleVel[0] = 0;
        m->forwardVel = airborne ? 98 : 85;
        set_mario_action(m, ACT_FLYING, 0);
        play_sound(SOUND_MARIO_YAHOO, avatar.header.gfx.cameraToObject);
    }
    if (m->action != ACT_FLYING) return;
    if (climb < -5 || climb > 5) liftTicks = 0;
    if (liftTicks) {
        if (m->forwardVel < 85) m->forwardVel = 85;
        --liftTicks;
    } else {
        m->forwardVel = approach_f32(m->forwardVel, 78.f, 2.f, 2.1f);
        if (climb > -5 && climb < 5) {
            m->angleVel[0] /= 2;
            // update_flying adds six angle units per unit of excess speed.
            // Clamp tiny residuals so a level flight doesn't slowly descend.
            s16 pitch = m->faceAngle[0];
            f32 target = (pitch < 16 && pitch > -16) ? 0.f : pitch * .862f;
            f32 next = m->forwardVel - 32.1f - target / 8192.f;
            m->faceAngle[0] = (s16)(target - next * 6.f);
        }
    }
    if (m->pos[1] > 26400) {
        liftTicks = 0;
        m->faceAngle[0] = -0x900;
        m->angleVel[0] = 0;
    }
}

EMSCRIPTEN_KEEPALIVE f32 *tick(f32 stickX, f32 stickY, int buttons, int yaw, int terrain, int launch) {
    struct MarioState *m = gMarioState;
    struct Controller *pad = m->controller;
    gGlobalTimer++;
    gAreaUpdateCounter++;
    camera.yaw = gLakituState.yaw = yaw;
    gCurrentArea->terrainType = terrain;
    pad->buttonPressed = buttons & ~pad->buttonDown;
    pad->buttonDown = buttons;
    pad->stickMag = fminf(64, sqrtf(stickX*stickX + stickY*stickY));
    pad->stickX = pad->rawStickX = stickX;
    pad->stickY = pad->rawStickY = stickY;
    m->particleFlags = 0;
    avatar.oPosX = m->pos[0];
    avatar.oPosY = m->pos[1];
    avatar.oPosZ = m->pos[2];
    avatar.header.gfx.throwMatrix = NULL;
    flight_assist(m, stickY, launch);
    // Free exploration has no life counter or fall deaths.
    m->health = 0x880;
    m->hurtCounter = 0;
    execute_mario_action(&avatar);
    if (m->action != ACT_FLYING && !(m->action & ACT_FLAG_AIR)) {
        m->flags &= ~MARIO_WING_CAP;
        m->capTimer = 0;
    }
    pose(m);
    for (int k = 0; k < 3; k++) {
        output[k] = m->pos[k];
        output[3+k] = m->vel[k];
    }
    output[6] = m->faceAngle[1];
    output[7] = m->floor ? m->floorHeight : -30000;
    output[8] = m->forwardVel;
    output[9] = avatar.header.gfx.animInfo.animID;
    output[10] = avatar.header.gfx.animInfo.animFrame;
    output[11] = m->action == ACT_FLYING;
    output[12] = (m->flags & MARIO_WING_CAP) != 0;
    output[13] = m->marioBodyState->handState == 1 || (m->action & ACT_FLAG_SWIMMING_OR_FLYING);
    static const u8 blink[] = {1,2,1,0,1,2,1};
    int frame = (gAreaUpdateCounter >> 1) & 31;
    output[14] = m->marioBodyState->eyeState ? m->marioBodyState->eyeState-1 : (frame < 7 ? blink[frame] : 0);
    output[15] = m->particleFlags;
    output[16] = m->action & ACT_ID_MASK;
    output[17] = m->faceAngle[0];
    output[18] = (m->action & ACT_FLAG_AIR) != 0;
    if (m->floor) {
        output[19] = m->floor->normal.x;
        output[20] = m->floor->normal.y;
        output[21] = m->floor->normal.z;
    }
    audio_signal_game_loop_tick();
    return output;
}

extern void create_next_audio_buffer(s16 *samples, u32 num_samples);
static s16 samples[544*2];
EMSCRIPTEN_KEEPALIVE void start_sound(void) {
    // Packed pointers retain the desktop sample offsets and its larger banks.
    gAudioSessionPresets[0].persistentBankMem = 0x21000;
    gAudioSessionPresets[0].temporaryBankMem = 0xe800;
    audio_init();
    sound_init();
    sound_reset(0);
    sound_banks_enable(SEQ_PLAYER_SFX, 0xffff);
    play_music(SEQ_PLAYER_LEVEL, SEQUENCE_ARGS(4, SEQ_LEVEL_GRASS), 0);
}
EMSCRIPTEN_KEEPALIVE s16 *audio_buffer(float music, float effects) {
    set_sequence_player_volume(SEQ_PLAYER_LEVEL, music);
    set_sequence_player_volume(SEQ_PLAYER_SFX, effects);
    set_sequence_player_volume(SEQ_PLAYER_ENV, effects);
    create_next_audio_buffer(samples, 544);
    return samples;
}
EMSCRIPTEN_KEEPALIVE void chime(int kind) {
    if (kind) {
        play_course_clear();
    } else {
        play_sound(SOUND_GENERAL_COIN, gGlobalSoundSource);
    }
}
