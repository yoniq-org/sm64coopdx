#ifndef GT_CAMPUS_H
#define GT_CAMPUS_H

#include <PR/ultratypes.h>
#include <PR/gbi.h>
#include <stdbool.h>
#include "types.h"

struct GraphNode;

void gt_campus_ensure_loaded(void);
void gt_campus_populate_collision(void);
bool gt_campus_find_water_level(f32 x, f32 z, f32 *outWaterLevel);
Gfx *geo_gt_campus_render(s32 callContext, struct GraphNode *node, void *context);
void gt_campus_update(void);
void gt_campus_get_spawn(f32 *outX, f32 *outY, f32 *outZ);
void gt_campus_warp_to_meters(f32 xm, f32 zm, f32 lookXm, f32 lookZm);
const char *gt_campus_get_current_zone_name(void);

#endif // GT_CAMPUS_H
