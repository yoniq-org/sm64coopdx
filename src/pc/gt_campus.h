#ifndef GT_CAMPUS_H
#define GT_CAMPUS_H

#include <stdbool.h>
#include <PR/ultratypes.h>
#include "types.h"

#ifdef __cplusplus
extern "C" {
#endif

bool gt_campus_init(void);
void gt_campus_shutdown(void);

// GeoLayout GEO_ASM callbacks for Georgia Tech Campus rendering
Gfx *geo_gt_campus_opaque(s32 callContext, struct GraphNode *node, void *context);
Gfx *geo_gt_campus_transparent(s32 callContext, struct GraphNode *node, void *context);

// JS / Emscripten interactive API
void gt_teleport_mario(float x, float y, float z, float yawDeg);
void gt_get_mario_pos(float *out4);
void gt_set_time_of_day(int preset);
int  gt_get_time_of_day(void);
void gt_toggle_camera_mode(void);
void gt_set_mouse_camera(int enabled);
void gt_set_camera_distance(int idx);
void gt_set_camera_angle(float yawDeg, float tiltDeg);

#ifdef __cplusplus
}
#endif

#endif // GT_CAMPUS_H
