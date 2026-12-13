#include <emscripten/emscripten.h>
#include <math.h>
#include "sm64.h"
#include "engine/surface_collision.h"

// The spatial index uses metres across the entire campus. The JS adapter
// converts each query through a moving origin into Mario's local game units.
EM_JS(float, world_floor, (float x, float y, float z, float *normal), {
    return Module.collision.floor(x, y, z, normal >> 2);
});
EM_JS(float, world_ceil, (float x, float y, float z), {
    return Module.collision.ceiling(x, y, z);
});
EM_JS(int, world_wall, (float *coords, float y, float offset, float radius), {
    return Module.collision.wall(coords >> 2, y, offset, radius);
});

// The stepper keeps earlier floor and wall pointers during its quarter steps.
static struct Surface floors[128], walls[64];
static unsigned floorIndex, wallIndex;
static struct Surface ceiling = { .normal.y = -1 };
Vec3f gFindWallDirection;
u8 gFindWallDirectionActive, gFindWallDirectionAirborne;

f32 find_floor(f32 x, f32 y, f32 z, struct Surface **out) {
    struct Surface *s = &floors[floorIndex++ % 128];
    f32 normal[3];
    f32 h = world_floor(x, y, z, normal);
    s->normal.x = normal[0];
    s->normal.y = normal[1];
    s->normal.z = normal[2];
    s->originOffset = -(normal[0] * x + normal[1] * h + normal[2] * z);
    *out = s;
    return h;
}

f32 find_ceil(f32 x, f32 y, f32 z, struct Surface **out) {
    f32 height = world_ceil(x, y, z);
    *out = height < 20000 ? &ceiling : NULL;
    return height;
}

s32 find_wall_collisions(struct WallCollisionData *d) {
    f32 xy[] = {d->x, d->z};
    d->numWalls = d->normalCount = 0;
    if (!world_wall(xy, d->y, d->offsetY, d->radius)) return 0;
    f32 dx = xy[0] - d->x, dz = xy[1] - d->z;
    f32 distance = sqrtf(dx * dx + dz * dz);
    if (distance < 0.001f) return 0;
    struct Surface *s = &walls[wallIndex++ % 64];
    s->normal.x = dx / distance;
    s->normal.z = dz / distance;
    s->originOffset = -(s->normal.x * xy[0] + s->normal.z * xy[1] - d->radius);
    d->x = xy[0];
    d->z = xy[1];
    d->normalAddition[0] = s->normal.x;
    d->normalAddition[1] = 0;
    d->normalAddition[2] = s->normal.z;
    d->walls[0] = s;
    d->numWalls = d->normalCount = 1;
    return 1;
}

s32 f32_find_wall_collision(f32 *x, f32 *y, f32 *z, f32 offset, f32 radius) {
    struct WallCollisionData d = {.x = *x, .y = *y, .z = *z, .offsetY = offset, .radius = radius};
    s32 hit = find_wall_collisions(&d);
    *x = d.x;
    *z = d.z;
    return hit;
}

f32 find_water_level(f32 x, f32 z) { return -11000; }
f32 find_poison_gas_level(f32 x, f32 z) { return -11000; }
