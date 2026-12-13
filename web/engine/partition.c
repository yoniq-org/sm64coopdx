// Keep the native triangle reader and collision partition intact. Only the
// source of triangle lists changes. This also lets us recycle the native pools.
#include <emscripten/emscripten.h>
#include "engine/surface_load.c"

#define TRI_BATCH 8192
static s16 triangles[TRI_BATCH][10];

EMSCRIPTEN_KEEPALIVE s16 *triangle_buffer(void) { return &triangles[0][0]; }

EMSCRIPTEN_KEEPALIVE void begin_partition(s32 dx, s32 dz) {
    static bool allocated;
    if (!allocated) {
        alloc_surface_pools();
        allocated = true;
    } else {
        clear_static_surfaces();
    }
    gSurfacesAllocated = gSurfaceNodesAllocated = 0;
    struct MarioState *m = gMarioState;
    if (m->marioObj) {
        m->pos[0] -= dx;
        m->pos[2] -= dz;
        m->marioObj->header.gfx.pos[0] -= dx;
        m->marioObj->header.gfx.pos[2] -= dz;
        m->marioObj->oPosX -= dx;
        m->marioObj->oPosZ -= dz;
        m->floor = m->wall = m->ceil = NULL;
    }
}

EMSCRIPTEN_KEEPALIVE void add_triangles(int count) {
    s16 indices[3] = {0, 1, 2}, *face = indices;
    for (int n = 0; n < count && n < TRI_BATCH; ++n) {
        struct Surface *s = read_surface_data(triangles[n], &face, SURFACE_POOL_STATIC);
        if (!s) continue;
        s->type = triangles[n][9];
        s->room = 0;
        s->flags = 0;
        s->force = 0;
        s->object = NULL;
        add_surface_without_hook(s);
    }
    gNumStaticSurfaces = gSurfacesAllocated;
    gNumStaticSurfaceNodes = gSurfaceNodesAllocated;
}

EMSCRIPTEN_KEEPALIVE f32 floor_at(float x, float y, float z) {
    struct Surface *s = NULL;
    return find_floor(x, y, z, &s);
}

// Generic map pins can fall on a steep roof, against a railing, or below
// a canopy. Check a possible landing with the same native queries used by
// movement, without advancing input, animation, or sound during the search.
EMSCRIPTEN_KEEPALIVE int can_land(float x, float y, float z) {
    struct Surface *floor = NULL, *ceiling = NULL;
    float h = find_floor(x, y, z, &floor);
    // Leave a small margin above CoopDX's normal-surface slide cutoff
    // of cos(38 degrees). Gentler pitched roofs remain accessible.
    if (!floor || floor->normal.y < .805f || floor->type == SURFACE_VERY_SLIPPERY) {
        return 0;
    }
    float top = find_ceil(x, h + 80, z, &ceiling);
    if (ceiling && top - h < 390.f) {
        return 0;
    }
    if (f32_find_wall_collision(&x, &h, &z, 30, 52) ||
        f32_find_wall_collision(&x, &h, &z, 100, 52) ||
        f32_find_wall_collision(&x, &h, &z, 150, 52)) {
        return 0;
    }
    return 1;
}
