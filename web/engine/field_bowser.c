#include <emscripten/emscripten.h>
#include "sm64.h"
#include "engine/graph_node.h"
#include "game/object_helpers.h"
#include "game/object_list_processor.h"
#include "game/rendering_graph_node.h"
#include "game/spawn_sound.h"
#include "actors.h"

// Linked from the desktop port's bowser.inc.c.
void bowser_act_charge_mario(void);
s32 bowser_set_anim_slow_gait(void);
void bowser_open_eye_switch(struct Object *obj, struct GraphNodeSwitchCase *eyes);
extern struct SoundState D_8032F5B8[]; // Bowser's animation sound table

static struct Object boss, target;
static struct GraphNodeSwitchCase eyes;
static struct Animation clips[22];
static struct AnimationTable animations = {
    .count = 22,
    .anims = { [13] = &clips[13], [18] = &clips[18], [19] = &clips[19],
               [20] = &clips[20], [21] = &clips[21] }
};
static bool pursuing;

EMSCRIPTEN_KEEPALIVE void campus_bowser_clip(int id, int frames) {
    if (id >= 0 && id < animations.count) clips[id].loopEnd = frames;
    boss.oAnimations = &animations;
    boss.oBehParams2ndByte = 2; // Bowser in the Sky
}

struct BowserPose { f32 yaw, speed, animation, frame, eyes, footfall; };

// Mario and the patrol waypoints use the same local horizontal coordinate frame.
EMSCRIPTEN_KEEPALIVE struct BowserPose *campus_bowser_step(int pursue, f32 dx, f32 dz, int hitEdge) {
    static struct BowserPose pose;
    struct Object *saved = gCurrentObject;
    struct Object *savedTarget = gCampusActorTarget;
    gCurrentObject = &boss;
    gCampusActorTarget = pursue ? &target : NULL;
    target.oPosX = dx;
    target.oPosZ = dz;
    s16 heading = obj_angle_to_object(&boss, &target);
    if (pursue) {
        if (!pursuing || boss.oAction == 0) {
            boss.oAction = 7; // native charge
            boss.oSubAction = boss.oTimer = 0;
        }
        pursuing = true;
        if (boss.oSubAction == 0) cur_obj_rotate_yaw_toward(heading, 0x600);
        if (hitEdge && boss.oSubAction == 1) boss.oSubAction = 3;
        bowser_act_charge_mario();
        boss.oTimer++;
    } else {
        pursuing = false;
        boss.oAction = boss.oSubAction = boss.oTimer = 0;
        cur_obj_rotate_yaw_toward(heading, 0x400);
        bowser_set_anim_slow_gait();
    }
    bowser_open_eye_switch(&boss, &eyes);
    boss.oBowserUnk1AE++;
    struct AnimInfo *info = &boss.header.gfx.animInfo;
    info->animFrame = geo_update_animation_frame(info, &info->animFrameAccelAssist);
    info->animTimer = gAreaUpdateCounter;
    const struct SoundState *sound = &D_8032F5B8[boss.oSoundStateID];
    pose = (struct BowserPose){ (s16)boss.oMoveAngleYaw, boss.oForwardVel,
                               boss.oSoundStateID, info->animFrame, eyes.selectedCase,
                               sound->playSound && (info->animFrame == sound->animFrame1 ||
                                                    info->animFrame == sound->animFrame2) };
    gCurrentObject = saved;
    gCampusActorTarget = savedTarget;
    return &pose;
}

// bhvBowserBodyAnchor uses a 100 x 300 damage cylinder and BIG_KNOCKBACK.
// dx, dy, dz are Mario's feet relative to Bowser, in SM64 units.
EMSCRIPTEN_KEEPALIVE void campus_bowser_contact(f32 dx, f32 dy, f32 dz) {
    campus_actor_contact(dx, dy, dz, 100, 300, 40, 2);
}
