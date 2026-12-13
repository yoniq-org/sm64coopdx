/**
 * Georgia Tech Campus Level Controller & Web JS Bridge
 *
 * Manages initialization of the WebGL2 procedural campus renderer and 32-bit
 * float collision engine, configures SM64 engine limits for the 2.5km campus,
 * supplies GEO_ASM hooks for the level geo layout, and exports clean C/WASM
 * functions for fast-travel landmarks, live HUD telemetry, time-of-day, and
 * camera controls.
 */
#include "gt_campus.h"

#include <stdio.h>
#include <math.h>
#include <ultra64.h>

#include "sm64.h"
#include "engine/graph_node.h"
#include "engine/gt_collision.h"
#include "engine/math_util.h"
#include "engine/surface_collision.h"
#include "game/area.h"
#include "game/bettercamera.h"
#include "game/camera.h"
#include "game/display.h"
#include "game/hardcoded.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/memory.h"
#include "game/rendering_graph_node.h"
#include "level_table.h"
#include "pc/configfile.h"
#include "pc/gfx/gt_renderer.h"

#ifdef __EMSCRIPTEN__
#include <emscripten.h>
#define GT_EXPORT EMSCRIPTEN_KEEPALIVE
#else
#define GT_EXPORT
#endif

static bool sCampusReady = false;

bool gt_campus_init(void) {
    if (sCampusReady) return true;

    const char *gfxPath = "/sm64/gt_campus_gfx.bin";
    const char *colPath = "/sm64/gt_campus_col.bin";

    bool gfxOk = gt_renderer_init(gfxPath);
    bool colOk = gt_collision_init(colPath);

    // Configure SM64 engine bounds & camera settings for our 2.5km open-world campus
    gLevelValues.entryLevel = LEVEL_CASTLE_GROUNDS;
    gLevelValues.cellHeightLimit = 32000;
    gLevelValues.floorLowerLimit = -11000;
    gLevelValues.floorLowerLimitMisc = -10000;
    gLevelValues.floorLowerLimitShadow = -10000;
    gLevelValues.fixCollisionBugs = 1;
    gLevelValues.fixCollisionBugsRoundedCorners = 1;

    // Disable vanilla Castle Grounds camera position clamps & intro cutscenes
    camera_set_use_course_specific_settings(FALSE);

    // Hide vanilla N64 Stars/Lives/Coins top HUD so our Georgia Tech web HUD sits cleanly unobstructed
    extern u8 gOverrideHideHud;
    gOverrideHideHud = TRUE;

    // Extended near/far clip plane so Midtown Atlanta skyscrapers (Bank of America Plaza
    // at 312m tall, Coda at 119m, Tech Tower across campus) render cleanly without z-fighting
    gOverrideNear = 40.0f;
    gOverrideFar  = 480000.0f;

    sCampusReady = gfxOk && colOk;
    printf("[GT Campus] Initialized (gfx=%d, col=%d)\n", gfxOk ? 1 : 0, colOk ? 1 : 0);
    return sCampusReady;
}

void gt_campus_shutdown(void) {
    gt_renderer_shutdown();
    gt_collision_shutdown();
    sCampusReady = false;
}

Gfx *geo_gt_campus_opaque(s32 callContext, struct GraphNode *node, UNUSED void *context) {
    if (callContext != GEO_CONTEXT_RENDER) return NULL;
    // Keep vanilla N64 Lives/Stars/Coins HUD hidden so our Georgia Tech web HUD sits cleanly unobstructed
    extern u8 gOverrideHideHud;
    gOverrideHideHud = TRUE;
    // Layer 0 (LAYER_FORCE) draws inside Z-buffered pass BEFORE Mario (LAYER_OPAQUE = 1)
    node->flags = (node->flags & 0xFF) | (LAYER_FORCE << 8);
    Gfx *dl = alloc_display_list(2 * sizeof(Gfx));
    if (!dl) return NULL;
    Gfx *p = dl;
    gDPNoOpTag(p++, GT_GBI_TAG_OPAQUE);
    gSPEndDisplayList(p++);
    return dl;
}

Gfx *geo_gt_campus_transparent(s32 callContext, struct GraphNode *node, UNUSED void *context) {
    if (callContext != GEO_CONTEXT_RENDER) return NULL;
    // Layer 5 (LAYER_TRANSPARENT) draws AFTER Mario with proper depth test
    node->flags = (node->flags & 0xFF) | (LAYER_TRANSPARENT << 8);
    Gfx *dl = alloc_display_list(2 * sizeof(Gfx));
    if (!dl) return NULL;
    Gfx *p = dl;
    gDPNoOpTag(p++, GT_GBI_TAG_TRANSPARENT);
    gSPEndDisplayList(p++);
    return dl;
}

GT_EXPORT void gt_teleport_mario(float x, float y, float z, float yawDeg) {
    struct MarioState *m = &gMarioStates[0];
    if (!m || !m->marioObj) return;

    // Find safe walkable surface at or slightly above requested Y
    struct Surface *floor = NULL;
    f32 floorY = gt_collision_find_floor(x, y + 260.0f, z, &floor);
    f32 targetY = y;
    if (floor != NULL && targetY < floorY + 8.0f) {
        targetY = floorY + 8.0f;
    }

    s16 yawS16 = (s16)((yawDeg / 360.0f) * 65536.0f);

    m->pos[0] = x;
    m->pos[1] = targetY;
    m->pos[2] = z;
    m->vel[0] = 0.0f;
    m->vel[1] = 0.0f;
    m->vel[2] = 0.0f;
    m->forwardVel = 0.0f;
    m->slideVelX = 0.0f;
    m->slideVelZ = 0.0f;
    m->faceAngle[0] = 0;
    m->faceAngle[1] = yawS16;
    m->faceAngle[2] = 0;
    m->intendedYaw = yawS16;
    m->floor = floor;
    m->floorHeight = floorY;
    m->health = 0x880; // Full health on fast travel

    // Update Mario object & interpolation state cleanly
    m->marioObj->oPosX = x;
    m->marioObj->oPosY = targetY;
    m->marioObj->oPosZ = z;
    m->marioObj->header.gfx.pos[0] = x;
    m->marioObj->header.gfx.pos[1] = targetY;
    m->marioObj->header.gfx.pos[2] = z;
    m->marioObj->header.gfx.prevPos[0] = x;
    m->marioObj->header.gfx.prevPos[1] = targetY;
    m->marioObj->header.gfx.prevPos[2] = z;

    if (floor != NULL && fabsf(targetY - floorY) < 40.0f) {
        m->pos[1] = floorY;
        m->marioObj->oPosY = floorY;
        set_mario_action(m, ACT_IDLE, 0);
    } else {
        set_mario_action(m, ACT_FREEFALL, 0);
    }

    // Snap Free Camera (Puppycam) and Lakitu directly behind Mario facing yawS16
    s16 camNewYaw = (s16)(-yawS16 - 0x4000);
    gNewCamera.yaw = camNewYaw;
    gNewCamera.yawTarget = camNewYaw;
    gNewCamera.yawAccel = 0;
    gNewCamera.tilt = 1500;
    gNewCamera.tiltAccel = 0;
    gNewCamera.centering = false;
    gNewCamera.panX = 0;
    gNewCamera.panZ = 0;

    f32 dist = gNewCamera.distance > 100.0f ? gNewCamera.distance : 950.0f;
    f32 camX = x - sins(yawS16) * dist;
    f32 camZ = z - coss(yawS16) * dist;
    f32 camY = m->pos[1] + 280.0f;

    gNewCamera.pos[0] = camX;
    gNewCamera.pos[1] = camY;
    gNewCamera.pos[2] = camZ;
    gNewCamera.lookAt[0] = x;
    gNewCamera.lookAt[1] = m->pos[1] + 125.0f;
    gNewCamera.lookAt[2] = z;

    gLakituState.pos[0] = gLakituState.curPos[0] = gLakituState.goalPos[0] = camX;
    gLakituState.pos[1] = gLakituState.curPos[1] = gLakituState.goalPos[1] = camY;
    gLakituState.pos[2] = gLakituState.curPos[2] = gLakituState.goalPos[2] = camZ;
    gLakituState.focus[0] = gLakituState.curFocus[0] = gLakituState.goalFocus[0] = x;
    gLakituState.focus[1] = gLakituState.curFocus[1] = gLakituState.goalFocus[1] = m->pos[1] + 125.0f;
    gLakituState.focus[2] = gLakituState.curFocus[2] = gLakituState.goalFocus[2] = z;
    gLakituState.yaw = (s16)(yawS16 + 0x8000);
    gLakituState.nextYaw = gLakituState.yaw;
    gLakituState.skipCameraInterpolationTimestamp = gGlobalTimer;

    if (gCurrentArea && gCurrentArea->camera) {
        gCurrentArea->camera->pos[0] = camX;
        gCurrentArea->camera->pos[1] = camY;
        gCurrentArea->camera->pos[2] = camZ;
        gCurrentArea->camera->focus[0] = x;
        gCurrentArea->camera->focus[1] = m->pos[1] + 125.0f;
        gCurrentArea->camera->focus[2] = z;
        gCurrentArea->camera->yaw = gLakituState.yaw;
    }
}

GT_EXPORT void gt_get_mario_pos(float *out4) {
    if (!out4) return;
    struct MarioState *m = &gMarioStates[0];
    out4[0] = m->pos[0];
    out4[1] = m->pos[1];
    out4[2] = m->pos[2];
    out4[3] = (float)m->faceAngle[1] * (360.0f / 65536.0f);
}

GT_EXPORT void gt_set_time_of_day(int preset) {
    gt_renderer_set_time_preset(preset);
}

GT_EXPORT int gt_get_time_of_day(void) {
    return gt_renderer_get_time_preset();
}

GT_EXPORT void gt_toggle_camera_mode(void) {
    configEnableFreeCamera = !configEnableFreeCamera;
    newcam_init_settings();
}

GT_EXPORT void gt_set_mouse_camera(int enabled) {
    configFreeCameraMouse = (enabled != 0);
    newcam_init_settings();
}

GT_EXPORT void gt_set_camera_distance(int idx) {
    if (idx < 0) idx = 0;
    if (idx > 2) idx = 2;
    gNewCamera.distanceTargetIndex = (u8)idx;
    static const f32 dists[3] = { 750.0f, 1250.0f, 2000.0f };
    gNewCamera.distance = dists[idx];
}

GT_EXPORT void gt_set_camera_angle(float yawDeg, float tiltDeg) {
    s16 yawS16 = (s16)((yawDeg / 360.0f) * 65536.0f);
    gNewCamera.yaw = (s16)(-yawS16 - 0x4000);
    gNewCamera.yawTarget = gNewCamera.yaw;
    gNewCamera.yawAccel = 0;
    s16 tiltS16 = (s16)((tiltDeg / 360.0f) * 65536.0f);
    if (tiltS16 < -0x2800) tiltS16 = -0x2800;
    if (tiltS16 >  0x2E00) tiltS16 =  0x2E00;
    gNewCamera.tilt = tiltS16;
    gNewCamera.tiltAccel = 0;
    gNewCamera.centering = false;
}
