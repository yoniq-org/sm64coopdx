#ifndef GT_COLLISION_H
#define GT_COLLISION_H

#include <stdbool.h>
#include <PR/ultratypes.h>
#include "types.h"
#include "surface_collision.h"

#ifdef __cplusplus
extern "C" {
#endif

bool gt_collision_init(const char *colBinPath);
void gt_collision_shutdown(void);
bool gt_collision_is_active(void);

f32  gt_collision_terrain_height(f32 x, f32 z, Vec3f outNorm, u8 *outSurf);
f32  gt_collision_find_floor(f32 x, f32 y, f32 z, struct Surface **pfloor);
f32  gt_collision_find_ceil(f32 x, f32 y, f32 z, struct Surface **pceil);
s32  gt_collision_find_walls(struct WallCollisionData *data);
f32  gt_collision_find_water_level(f32 x, f32 z);
void gt_collision_raycast(Vec3f orig, Vec3f dir, struct Surface **hitSurface, Vec3f hitPos);

#ifdef __cplusplus
}
#endif

#endif // GT_COLLISION_H
