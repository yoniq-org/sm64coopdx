#include <emscripten/emscripten.h>
#include <math.h>
#include <string.h>
#include "sm64.h"
#include "audio/external.h"
#include "behavior_data.h"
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
#include "game/object_list_processor.h"
#include "actors.h"

void update_mario_inputs(struct MarioState *m);
void mario_reset_bodystate(struct MarioState *m);
void squish_mario_model(struct MarioState *m);
void update_mario_info_for_cam(struct MarioState *m);
void mario_update_hitbox_and_cap_model(struct MarioState *m);
extern u32 gAudioRandom;

struct MarioState gMarioStates[MAX_PLAYERS];
struct MarioState *gMarioState = gMarioStates;
static struct Object player;
static struct Object cannon, shell;
static f32 cannonHalfWidth;
enum { CANNON_REST_DEPTH = 340 };
// The local player uses the same three deployment actions as bhvCannon in BoB.
void opened_cannon_act_4(void);
void opened_cannon_act_6(void);
void opened_cannon_act_5(void);
static struct Object rabbit;
static bool rabbitGrabbable;
static bool towerLetterCollected;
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
    player.hitboxRadius = 37; // bhvMario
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

// The sweep returns the first point of contact along Mario's actual physics step.
EM_JS(f32, touch_tower_letter, (f32 ax, f32 ay, f32 az, f32 bx, f32 by, f32 bz, f32 radius, f32 height), {
    return Module.towerLetterContact(ax, ay, az, bx, by, bz, radius, height);
});

static void tower_star_dance(struct MarioState *m) {
    enum {
        VOICE_FRAME = 42, // general_star_dance_handler
        VOICE_LENGTH = (22768 * 30 + 15999) / 16000, // verified US "Here we go!" sample at 16 kHz
        RELEASE_FRAME = VOICE_FRAME + VOICE_LENGTH + 30
    };
    s32 frame = ++m->actionTimer;
    if (frame == RELEASE_FRAME) {
        set_mario_action(m, ACT_FREEFALL, 0);
        mario_set_forward_vel(m, 18.0f); // Fall clear of the portico onto the lawn.
        return;
    }
    set_character_animation(m, CHAR_ANIM_STAR_DANCE);
    if (frame >= 40) m->marioBodyState->handState = MARIO_HAND_PEACE_SIGN;
    if (frame == VOICE_FRAME) play_character_sound(m, CHAR_SOUND_HERE_WE_GO);
    vec3f_copy(player.header.gfx.pos, m->pos);
    vec3s_set(player.header.gfx.angle, 0, m->faceAngle[1], 0);
}

static void check_tower_letter(struct MarioState *m, Vec3f start) {
    if (towerLetterCollected) return;
    f32 t = touch_tower_letter(start[0], start[1], start[2], m->pos[0], m->pos[1], m->pos[2],
                               player.hitboxRadius, player.hitboxHeight);
    if (t < 0) return;
    towerLetterCollected = true;
    mario_stop_riding_and_holding(m);
    for (s32 i = 0; i < 3; i++) m->pos[i] = start[i] + t * (m->pos[i] - start[i]);
    m->peakHeight = m->pos[1];
    vec3s_set(m->faceAngle, 0, 0, 0); // Face the spawn lawn and the celebration camera.
    vec3s_set(m->angleVel, 0, 0, 0);
    mario_set_forward_vel(m, 0);
    m->vel[1] = 0;
    set_mario_action(m, ACT_STAR_DANCE_NO_EXIT, 1);
    tower_star_dance(m);
}

static void reset_cannon(void) {
    cannon.oPosX = cannon.oHomeX;
    cannon.oPosY = cannon.oHomeY;
    cannon.oPosZ = cannon.oHomeZ;
    cannon.oMoveAngleYaw = (s16)(cannon.oBehParams2ndByte << 8);
    cannon.oMoveAnglePitch = 0;
    cannon.oCannonUnkF4 = 0;
    cannon.oInteractStatus = 0;
    cannon.oTimer = cannon.oAction = 0;
}

EMSCRIPTEN_KEEPALIVE void campus_place_cannon(f32 x, f32 rimY, f32 z, s32 yaw, f32 halfWidth) {
    memset(&cannon, 0, sizeof(cannon));
    cannon.oHomeX = x;
    cannon.oHomeY = rimY - CANNON_REST_DEPTH;
    cannon.oHomeZ = z;
    cannon.oBehParams2ndByte = (u16)(yaw - 0x4000) >> 8;
    cannon.header.gfx.node.flags = GRAPH_RENDER_ACTIVE;
    cannonHalfWidth = halfWidth;
    reset_cannon();
}

static void update_cannon(struct MarioState *m) {
    if (cannon.oAction == 0) {
        // The original 150-unit-high interaction cylinder is inside the shaft.
        if (fabsf(m->pos[0] - cannon.oHomeX) < cannonHalfWidth &&
            fabsf(m->pos[2] - cannon.oHomeZ) < cannonHalfWidth && m->vel[1] <= 0 &&
            m->pos[1] <= cannon.oHomeY + 150 && m->pos[1] >= cannon.oHomeY - 180 &&
            interact_cannon_base(m, INTERACT_CANNON_BASE, &cannon)) {
            cannon.oAction = 4;
        }
        return;
    }
    s32 action = cannon.oAction;
    struct Object *saved = gCurrentObject;
    gCurrentObject = &cannon;
    switch (action) {
        case 4: opened_cannon_act_4(); break; // Lift
        case 6: opened_cannon_act_6(); break; // Swivel
        case 5: opened_cannon_act_5(); break; // Tilt the barrel
        case 2: cannon.oAction = 3; break;    // Fired
        case 3:
            if (cannon.oTimer > 3) reset_cannon();
            break;
    }
    gCurrentObject = saved;
    cannon.oTimer = (cannon.oAction == action) ? cannon.oTimer + 1 : 0;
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

// The field simulation supplies MIPS's feet or the hand attachment in Mario's local coordinates.
EMSCRIPTEN_KEEPALIVE void campus_mips_target(int grabbable, f32 x, f32 y, f32 z) {
    if (!rabbit.behavior) {
        rabbit.behavior = bhvMips;
        rabbit.activeFlags = ACTIVE_FLAG_ACTIVE;
        rabbit.oFlags = OBJ_FLAG_HOLDABLE;
        rabbit.oInteractType = INTERACT_GRABBABLE;
        rabbit.oInteractionSubtype = INT_SUBTYPE_HOLDABLE_NPC;
        rabbit.hitboxRadius = 50;
        rabbit.hitboxHeight = 75;
    }
    rabbitGrabbable = grabbable;
    if (gMarioState->heldObj == &rabbit) {
        vec3f_set(gMarioState->marioBodyState->heldObjLastPosition, x, y, z);
    } else {
        rabbit.oPosX = x;
        rabbit.oPosY = y;
        rabbit.oPosZ = z;
    }
}

static void check_rabbit_contact(struct MarioState *m) {
    if (!rabbitGrabbable || m->heldObj || m->riddenObj || m->action == ACT_PICKING_UP) return;
    f32 dx = rabbit.oPosX - m->pos[0], dz = rabbit.oPosZ - m->pos[2];
    f32 radius = rabbit.hitboxRadius + player.hitboxRadius;
    if (dx * dx + dz * dz < radius * radius && m->pos[1] < rabbit.oPosY + rabbit.hitboxHeight
        && rabbit.oPosY < m->pos[1] + player.hitboxHeight) {
        interact_grabbable(m, INTERACT_GRABBABLE, &rabbit);
    }
}

EMSCRIPTEN_KEEPALIVE void campus_mips_leave(void) {
    struct MarioState *m = gMarioState;
    if (m->heldObj == &rabbit || (m->usedObj == &rabbit && m->action == ACT_PICKING_UP)) {
        drop_and_set_mario_action(m, m->action & ACT_FLAG_AIR ? ACT_FREEFALL : ACT_IDLE, 0);
    }
    if (m->usedObj == &rabbit) m->usedObj = NULL;
    if (m->interactObj == &rabbit) m->interactObj = NULL;
    rabbit.oHeldState = HELD_FREE;
    rabbitGrabbable = false;
}

void campus_actor_contact(f32 dx, f32 dy, f32 dz, f32 radius, f32 height, f32 speed, u32 damage) {
    struct MarioState *m = gMarioState;
    if (m->invincTimer || (m->action & ACT_FLAG_INVULNERABLE)) return;
    radius += m->marioObj->hitboxRadius;
    if (dx * dx + dz * dz >= radius * radius || dy >= height || dy + m->marioObj->hitboxHeight <= 0) return;
    s16 towardActor = atan2s(-dz, -dx);
    s16 difference = towardActor - m->faceAngle[1];
    bool facing = difference >= -0x4000 && difference <= 0x4000;
    bool inAir = m->action & ACT_FLAG_AIR;
    m->faceAngle[1] = facing ? towardActor : towardActor + 0x8000;
    mario_set_forward_vel(m, facing ? -speed : speed);
    play_character_sound(m, CHAR_SOUND_ATTACKED);
    u32 action = inAir ? (facing ? ACT_BACKWARD_AIR_KB : ACT_FORWARD_AIR_KB)
                       : (facing ? ACT_BACKWARD_GROUND_KB : ACT_FORWARD_GROUND_KB);
    drop_and_set_mario_action(m, action, damage);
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
    cannon.oHomeX -= dx;
    cannon.oHomeZ -= dz;
}

struct Pose {
    Vec3f pos, gfxPos, angles, scale, translation, joints[20];
    f32 speed, floor, airborne, animID, frame, action, hand, punch, eye, blink;
    Vec3f torso;
    f32 capTime, wingAngle, riding, inCannon, faceYaw, facePitch, hitbox, velocityY, attacking;
    f32 mipsState;
    Vec3f mipsRelease;
    f32 jumping;
    f32 cannonReady;
    Vec3f cannonOffset;
    f32 cannonYaw, cannonPitch, cannonVisible;
    f32 towerDanceFrame;
};
static struct Pose pose;

EMSCRIPTEN_KEEPALIVE struct Pose *campus_tick(float right, float forward, int buttons, int yaw) {
    struct MarioState *m = gMarioState;
    bool wasAirborne = (m->action & ACT_FLAG_AIR) != 0;
    gGlobalTimer++;
    gAreaUpdateCounter++;
    if (m->invincTimer > 0) m->invincTimer--;
    gAudioRandom = gAudioRandom * 1664525u + 1013904223u;
    pad.stickX = right * 64.0f;
    pad.stickY = forward * 64.0f;
    pad.stickMag = fminf(64, sqrtf(pad.stickX * pad.stickX + pad.stickY * pad.stickY));
    pad.buttonPressed = buttons & ~pad.buttonDown;
    pad.buttonDown = buttons;
    camera.yaw = yaw;
    mario_reset_bodystate(m);
    if (m->action == ACT_STAR_DANCE_NO_EXIT) tower_star_dance(m);
    if (m->action != ACT_STAR_DANCE_NO_EXIT) {
        Vec3f start;
        vec3f_copy(start, m->pos);
        update_mario_inputs(m);
        check_rabbit_contact(m);
        for (int i = 0; m->floor && i < 16; i++) {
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
        update_cannon(m);
        check_tower_letter(m, start);
    }
    // SM64 advances the hard-landing recovery timer while it animates the squash.
    squish_mario_model(m);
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
    pose.towerDanceFrame = m->action == ACT_STAR_DANCE_NO_EXIT ? m->actionTimer : 0;
    pose.airborne = !!(m->action & ACT_FLAG_AIR) || pose.towerDanceFrame > 0;
    // Carry a jump through its descent and midair moves. Flight takes over at the
    // native action transition, including when a Wing Cap triple jump becomes flight.
    if (!pose.airborne || pose.towerDanceFrame || m->action == ACT_FLYING ||
        m->action == ACT_SHOT_FROM_CANNON || m->action == ACT_VERTICAL_WIND) {
        pose.jumping = false;
    } else if (m->action == ACT_WALL_KICK_AIR) {
        pose.jumping = true;
    } else if (!wasAirborne) {
        pose.jumping = m->vel[1] > 0;
    }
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
    pose.cannonReady = pose.inCannon && m->actionState == 2;
    vec3f_set(pose.cannonOffset, cannon.oPosX - cannon.oHomeX, cannon.oPosY - cannon.oHomeY - CANNON_REST_DEPTH,
              cannon.oPosZ - cannon.oHomeZ);
    pose.cannonYaw = (s16)cannon.oMoveAngleYaw;
    pose.cannonPitch = cannon.oMoveAnglePitch;
    pose.cannonVisible = !pose.cannonReady && cannon.oAction != 2 && cannon.oAction != 3;
    pose.faceYaw = m->faceAngle[1];
    pose.facePitch = m->faceAngle[0];
    pose.hitbox = player.hitboxHeight;
    pose.velocityY = m->vel[1];
    pose.attacking = !!(m->action & ACT_FLAG_ATTACKING);
    pose.mipsState = rabbit.oHeldState;
    if (rabbit.oHeldState == HELD_DROPPED || rabbit.oHeldState == HELD_THROWN) {
        vec3f_set(pose.mipsRelease, rabbit.oPosX, rabbit.oPosY, rabbit.oPosZ);
        rabbit.oHeldState = HELD_FREE;
    } else if (m->action == ACT_PICKING_UP && m->usedObj == &rabbit && !m->heldObj) {
        pose.mipsState = 4; // The punch connected and Mario is reaching down.
    }
    return &pose;
}
