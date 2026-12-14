#include <emscripten/emscripten.h>
#include <math.h>
#include <string.h>
#include "sm64.h"
#include "audio/external.h"
#include "engine/graph_node.h"
#include "engine/math_util.h"
#include "game/area.h"
#include "game/camera.h"
#include "game/characters.h"
#include "game/game_init.h"
#include "game/hardcoded.h"
#include "game/interaction.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/mario_actions_airborne.h"
#include "game/mario_actions_automatic.h"
#include "game/mario_actions_moving.h"
#include "game/mario_actions_object.h"
#include "game/mario_actions_stationary.h"
#include "game/memory.h"

void update_mario_inputs(struct MarioState *m);
void mario_reset_bodystate(struct MarioState *m);
void update_mario_info_for_cam(struct MarioState *m);
void mario_update_hitbox_and_cap_model(struct MarioState *m);
extern u32 gAudioRandom;

struct MarioState gMarioStates[MAX_PLAYERS];
struct MarioState *gMarioState = gMarioStates;
static struct Object player;
static struct Object cannon, shell;
static struct Controller pad;
static struct Camera camera;
struct Camera *gCamera = &camera;
static struct Area area;
static struct PlayerCameraState status;
static struct MarioBodyState body;
static struct Character character;
static struct MarioAnimation playback;
static struct SpawnInfo spawn;
u32 gGlobalTimer;
u16 gAreaUpdateCounter;

// Header layout shared with mario_assets.py. The clip buffer lives until page unload.
struct Clip {
    s16 flags, divisor, first, loop, end, bones;
    u32 values, valuesLength, indices, indexLength;
};
static struct Animation animations[256];
static u32 clipCount;
EMSCRIPTEN_KEEPALIVE int campus_animations(u8 *data, u32 length) {
    if (length < 4) return 0;
    u32 count = *(u32 *)data;
    if (count > 256 || length < 4 + count * sizeof(struct Clip)) return 0;
    struct Clip *clips = (struct Clip *)(data + 4);
    for (u32 i = 0; i < count; i++) {
        struct Clip *c = &clips[i];
        if (c->values > length || c->indices > length ||
            c->valuesLength > (length - c->values) / 2 ||
            c->indexLength > (length - c->indices) / 2) return 0;
        animations[i] = (struct Animation) {
            c->flags, c->divisor, c->first, c->loop, c->end, c->bones,
            (u16 *)(data + c->values), (u16 *)(data + c->indices), 0, c->valuesLength, c->indexLength
        };
    }
    clipCount = count;
    return count;
}

s32 load_patchable_table(struct MarioAnimation *anim, u32 id, bool isAnim) {
    if (!isAnim || id >= clipCount) return FALSE;
    anim->targetAnim = &animations[id];
    return TRUE;
}

struct Character *get_character(struct MarioState *m) { return &character; }
s32 get_character_anim(struct MarioState *m, enum CharacterAnimID id) { return id; }
f32 get_character_anim_offset(struct MarioState *m) { return 0; }

EMSCRIPTEN_KEEPALIVE void campus_spawn(float y, int yaw) {
    u16 remainingWingTime = gMarioState->capTimer;
    memset(gMarioState, 0, sizeof(*gMarioState));
    memset(&player, 0, sizeof(player));
    memset(&pad, 0, sizeof(pad));
    memset(&body, 0, sizeof(body));
    area.camera = &camera;
    area.terrainType = TERRAIN_GRASS;
    struct MarioState *m = gMarioState;
    m->area = &area;
    m->controller = &pad;
    m->character = &character;
    m->marioBodyState = &body;
    m->statusForCamera = &status;
    m->marioObj = &player;
    m->spawnInfo = &spawn;
    m->animation = &playback;
    m->health = 0x880;
    m->numLives = 4;
    m->unkB0 = 0xbd;
    m->flags = MARIO_NORMAL_CAP | MARIO_CAP_ON_HEAD;
    m->capTimer = remainingWingTime;
    if (remainingWingTime) m->flags |= MARIO_WING_CAP;
    m->pos[1] = m->floorHeight = m->peakHeight = y;
    m->faceAngle[1] = yaw;
    m->waterLevel = -11000;
    player.header.gfx.animInfo.animID = -1;
    vec3f_set(player.header.gfx.scale, 1, 1, 1);
    vec3f_copy(player.header.gfx.pos, m->pos);
    m->action = ACT_IDLE;
    mario_update_hitbox_and_cap_model(m);
}

EMSCRIPTEN_KEEPALIVE void campus_open_box(int hitFromBelow) {
    struct MarioState *m = gMarioState;
    if (hitFromBelow && m->vel[1] > 0) m->vel[1] = 0;
    play_sound(SOUND_GENERAL_BREAK_BOX, player.header.gfx.cameraToObject);
}

EMSCRIPTEN_KEEPALIVE void campus_wing_cap(void) {
    struct MarioState *m = gMarioState;
    m->flags = (m->flags & ~MARIO_CAP_IN_HAND) | MARIO_WING_CAP | MARIO_CAP_ON_HEAD;
    m->capTimer = gLevelValues.wingCapDuration;
    play_character_sound(m, CHAR_SOUND_HERE_WE_GO);
}

EMSCRIPTEN_KEEPALIVE void campus_enter_cannon(f32 x, f32 pivotY, f32 z, s32 yaw) {
    struct MarioState *m = gMarioState;
    memset(&cannon, 0, sizeof(cannon));
    cannon.oPosX = x;
    cannon.oPosY = pivotY - 350.0f; // act_in_cannon seats Mario 350 units above the object's origin.
    cannon.oPosZ = z;
    cannon.oMoveAngleYaw = m->faceAngle[1] = yaw;
    cannon.oMoveAnglePitch = m->faceAngle[0] = 0x1c00;
    cannon.oAction = 1;
    m->interactObj = m->usedObj = &cannon;
    mario_stop_riding_object(m);
    set_mario_action(m, ACT_IN_CANNON, 0);
    play_sound(SOUND_GENERAL_CANNON_UP, player.header.gfx.cameraToObject);
}

EMSCRIPTEN_KEEPALIVE void campus_cannon_look(s32 yawDelta, s32 pitchDelta) {
    struct MarioState *m = gMarioState;
    if (m->action != ACT_IN_CANNON || m->actionState != 2) return;
    player.oMarioCannonInputYaw = clamp(player.oMarioCannonInputYaw + yawDelta, -0x4000, 0x4000);
    m->faceAngle[0] = clamp(m->faceAngle[0] + pitchDelta, 0, 0x38e3);
}

EMSCRIPTEN_KEEPALIVE void campus_stomp_koopa(f32 top) {
    struct MarioState *m = gMarioState;
    set_mario_action(m, ACT_FREEFALL, 0);
    m->pos[1] = top;
    m->vel[1] = 30;
    m->flags &= ~MARIO_UNKNOWN_08;
    play_sound(SOUND_ACTION_BOUNCE_OFF_OBJECT, player.header.gfx.cameraToObject);
}

EMSCRIPTEN_KEEPALIVE void campus_ride_shell(void) {
    struct MarioState *m = gMarioState;
    shell.oInteractType = INTERACT_KOOPA_SHELL;
    m->usedObj = m->interactObj = m->riddenObj = &shell;
    set_mario_action(m, ACT_RIDING_SHELL_GROUND, 0);
}

EMSCRIPTEN_KEEPALIVE void campus_shift(f32 dx, f32 dz) {
    struct MarioState *m = gMarioState;
    m->pos[0] -= dx;
    m->pos[2] -= dz;
    player.header.gfx.pos[0] -= dx;
    player.header.gfx.pos[2] -= dz;
    player.oPosX -= dx;
    player.oPosZ -= dz;
    cannon.oPosX -= dx;
    cannon.oPosZ -= dz;
}

struct Pose {
    Vec3f pos, gfxPos, angles, scale, translation, joints[20];
    f32 speed, floor, airborne, animID, frame, action, hand, punch, eye, blink;
    Vec3f torso;
    f32 capTime, wingAngle, riding, inCannon, faceYaw, facePitch, hitbox, velocityY, attacking;
};
static struct Pose pose;

EMSCRIPTEN_KEEPALIVE struct Pose *campus_tick(float right, float forward, int buttons, int yaw) {
    struct MarioState *m = gMarioState;
    gGlobalTimer++;
    gAreaUpdateCounter++;
    gAudioRandom = gAudioRandom * 1664525u + 1013904223u;
    pad.stickX = right * 64.0f;
    pad.stickY = forward * 64.0f;
    pad.stickMag = fminf(64, sqrtf(pad.stickX * pad.stickX + pad.stickY * pad.stickY));
    pad.buttonPressed = buttons & ~pad.buttonDown;
    pad.buttonDown = buttons;
    camera.yaw = yaw;
    mario_reset_bodystate(m);
    update_mario_inputs(m);
    if (m->floor) {
        for (int i = 0; i < 16; i++) {
            int more = 0;
            switch (m->action & ACT_GROUP_MASK) {
                case ACT_GROUP_STATIONARY: more = mario_execute_stationary_action(m); break;
                case ACT_GROUP_MOVING: more = mario_execute_moving_action(m); break;
                case ACT_GROUP_AIRBORNE: more = mario_execute_airborne_action(m); break;
                case ACT_GROUP_AUTOMATIC: more = mario_execute_automatic_action(m); break;
                case ACT_GROUP_OBJECT: more = mario_execute_object_action(m); break;
                default: set_mario_action(m, ACT_IDLE, 0); break;
            }
            if (!more) break;
        }
    }
    update_mario_info_for_cam(m);
    mario_update_hitbox_and_cap_model(m);
    player.oPosX = m->pos[0];
    player.oPosY = m->pos[1];
    player.oPosZ = m->pos[2];
    vec3f_copy(pose.pos, m->pos);
    vec3f_copy(pose.gfxPos, player.header.gfx.pos);
    vec3f_copy(pose.scale, player.header.gfx.scale);
    for (int i = 0; i < 3; i++) pose.angles[i] = player.header.gfx.angle[i];
    struct AnimInfo *info = &player.header.gfx.animInfo;
    struct Animation *anim = info->curAnim;
    if (anim) {
        info->animFrame = geo_update_animation_frame(info, &info->animFrameAccelAssist);
        info->animTimer = gAreaUpdateCounter;
        u16 *attr = anim->index;
        f32 mult = anim->animYTransDivisor ? (f32)info->animYTrans / anim->animYTransDivisor : 1;
        for (int i = 0; i < 3; i++) {
            s16 v = retrieve_animation_value(anim, info->animFrame, &attr);
            bool skip = anim->flags & (ANIM_FLAG_6 | (i == 1 ? ANIM_FLAG_VERT_TRANS : ANIM_FLAG_HOR_TRANS));
            pose.translation[i] = skip ? 0 : v * mult;
        }
        for (int j = 0; j < 20; j++) {
            for (int i = 0; i < 3; i++) pose.joints[j][i] = retrieve_animation_value(anim, info->animFrame, &attr);
        }
    }
    pose.speed = m->forwardVel;
    pose.floor = m->floorHeight;
    pose.airborne = !!(m->action & ACT_FLAG_AIR);
    pose.animID = info->animID;
    pose.frame = info->animFrame;
    pose.action = m->action & ACT_ID_MASK;
    pose.hand = body.handState == MARIO_HAND_FISTS && (m->action & ACT_FLAG_SWIMMING_OR_FLYING)
        ? MARIO_HAND_OPEN : body.handState;
    if (body.punchState & 0x3f) body.punchState--;
    pose.punch = body.punchState;
    pose.eye = body.eyeState;
    pose.blink = (gAreaUpdateCounter >> 1) & 31;
    bool tilt = m->action == ACT_WALKING || m->action == ACT_BUTT_SLIDE ||
                m->action == ACT_HOLD_BUTT_SLIDE || m->action == ACT_RIDING_SHELL_GROUND;
    for (int i = 0; i < 3; i++) pose.torso[i] = tilt ? body.torsoAngle[(i + 1) % 3] : 0;
    pose.capTime = m->capTimer;
    pose.wingAngle = -1;
    if (body.capState == MARIO_HAS_WING_CAP_ON) {
        pose.wingAngle = body.wingFlutter ? (coss(gAreaUpdateCounter << 13) + 1) * 6144 :
                                            (coss(gAreaUpdateCounter << 12) + 1) * 4096;
    }
    pose.riding = !!(m->action & ACT_FLAG_RIDING_SHELL);
    pose.inCannon = m->action == ACT_IN_CANNON;
    pose.faceYaw = m->faceAngle[1];
    pose.facePitch = m->faceAngle[0];
    pose.hitbox = player.hitboxHeight;
    pose.velocityY = m->vel[1];
    pose.attacking = !!(m->action & ACT_FLAG_ATTACKING);
    return &pose;
}
