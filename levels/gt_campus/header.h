#ifndef GT_CAMPUS_HEADER_H
#define GT_CAMPUS_HEADER_H

#include "types.h"

extern const GeoLayout gt_campus_area_1_geo[];
extern const Collision gt_campus_dummy_collision[];
extern const LevelScript level_gt_campus_entry[];

extern Gfx *geo_gt_campus_opaque(s32 callContext, struct GraphNode *node, UNUSED void *context);
extern Gfx *geo_gt_campus_alpha(s32 callContext, struct GraphNode *node, UNUSED void *context);
extern void gt_campus_register_surfaces(void);
extern s32 gt_campus_init_level(s16 arg0, s32 arg1);

#endif
