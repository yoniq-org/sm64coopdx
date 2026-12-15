#include <emscripten/emscripten.h>
#include <string.h>
#include "actors.h"
// The tethered turn, lunge and chain solver are file-local in the port's behavior unit.
// Compile the browser adapter in that unit to run them with a permanent pivot.
#include "game/obj_behaviors_2.c"

static struct Object chomp, playerTarget;
static struct ChainSegment segments[5];
static struct Animation jaw;

struct ChompPose {
    Vec3f points[5]; // Relative to the post. Point zero is the Chomp's feet.
    f32 yaw, pitch, frame;
};
static struct ChompPose pose;

EM_JS(f32, chomp_ground, (f32 x, f32 z), { return Module.chompGround(x, z); });

static void write_pose(void) {
    for (int i = 0; i < 5; i++) vec3f_copy(pose.points[i], &segments[i].posX);
    pose.yaw = (s16)chomp.oMoveAngleYaw;
    pose.pitch = (s16)chomp.oFaceAnglePitch;
    pose.frame = chomp.header.gfx.animInfo.animFrame;
}

EMSCRIPTEN_KEEPALIVE struct ChompPose *campus_chomp_init(int frames) {
    memset(&chomp, 0, sizeof(chomp));
    memset(segments, 0, sizeof(segments));
    chomp.oChainChompSegments = segments;
    chomp.oChainChompMaxDistFromPivotPerChainPart = 750.0f / 5;
    chomp.oChainChompMaxDistBetweenChainParts = chomp.oChainChompMaxDistFromPivotPerChainPart;
    // Start beside the stake, with its four links spanning the gap.
    chomp.oPosZ = 480;
    chomp.oPosY = chomp_ground(0, chomp.oPosZ);
    chomp.oMoveFlags = OBJ_MOVE_ON_GROUND;
    chomp.header.gfx.node.flags |= GRAPH_RENDER_ACTIVE;
    for (int i = 0; i < 5; i++) {
        segments[i].posZ = chomp.oPosZ * (5 - i) / 5;
        segments[i].posY = chomp.oPosY * (5 - i) / 5;
    }
    jaw.loopEnd = frames;
    geo_obj_init_animation(&chomp.header.gfx, &jaw);
    chomp.header.gfx.animInfo.animFrame = 0;
    write_pose();
    return &pose;
}

EMSCRIPTEN_KEEPALIVE struct ChompPose *campus_chomp_step(f32 x, f32 y, f32 z) {
    struct Object *saved = gCurrentObject, *savedTarget = gCampusActorTarget;
    gCurrentObject = &chomp;
    gCampusActorTarget = &playerTarget;
    vec3f_set(&playerTarget.oPosX, x, y, z);
    chomp.oDistanceToMario = dist_between_objects(&chomp, &playerTarget);
    if (chomp.oSubAction == CHAIN_CHOMP_SUB_ACT_LUNGE) chain_chomp_sub_act_lunge();
    else chain_chomp_sub_act_turn();

    cur_obj_move_xz_using_fvel_and_yaw();
    chomp.oFloorHeight = chomp_ground(chomp.oPosX, chomp.oPosZ);
    cur_obj_move_y(chomp.oGravity, -0.5f, 2.0f);
    // In this coordinate frame the pivot is always (0, 0, 0).
    f32 distance = vec3f_length(&chomp.oPosX);
    f32 reach = 5 * chomp.oChainChompMaxDistFromPivotPerChainPart;
    chomp.oChainChompRestrictedByChain = distance > reach;
    if (chomp.oChainChompRestrictedByChain) vec3f_mul(&chomp.oPosX, reach / distance);
    chomp.oChainChompDistToPivot = fminf(distance, reach);
    vec3f_copy(&segments[0].posX, &chomp.oPosX);
    chain_chomp_update_chain_segments();

    struct AnimInfo *info = &chomp.header.gfx.animInfo;
    info->animFrame = geo_update_animation_frame(info, &info->animFrameAccelAssist);
    info->animTimer = gAreaUpdateCounter;
    chomp.oTimer++;
    write_pose();
    gCurrentObject = saved;
    gCampusActorTarget = savedTarget;
    campus_actor_contact(x - chomp.oPosX, y - chomp.oPosY, z - chomp.oPosZ,
                         2 * sChainChompHitbox.radius, 2 * sChainChompHitbox.height,
                         fmaxf(16, gMarioState->forwardVel), sChainChompHitbox.damageOrCoinValue);
    return &pose;
}
