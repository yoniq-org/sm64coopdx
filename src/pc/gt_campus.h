#ifndef GT_CAMPUS_H
#define GT_CAMPUS_H

#include <ultra64.h>

struct GraphNode;

Gfx *geo_gt_campus_render(s32 callContext, struct GraphNode *node, void *context);
void gt_campus_on_area_load(void);
void gt_campus_autoboot(void);
int gt_campus_menu_pose(void);

#endif
