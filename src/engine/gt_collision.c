/**
 * Full 32-bit Float-Precision Collision Engine for the Georgia Tech Campus
 *
 * Replaces SM64's s16 (+-32767) spatial partition when exploring our 2.5km x 2.3km
 * Georgia Tech campus level (at 1m = 80 SM64 units -> +-112,000 SM64 units!).
 * Supports exact 5m USGS DEM terrain + 77,500+ solid/walkable 3D triangles indexed
 * in an 8m uniform grid + Campanile fountain water + camera raycasts.
 */
#include "gt_collision.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

#include "surface_terrains.h"
#include "game/area.h"
#include "game/hardcoded.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "level_table.h"

#define GT_COL_SCALE 80.0f
#define GT_WORLD_MINX (-1300.0f * GT_COL_SCALE)
#define GT_WORLD_MAXX ( 1300.0f * GT_COL_SCALE)
#define GT_WORLD_MINZ (-1200.0f * GT_COL_SCALE)
#define GT_WORLD_MAXZ ( 1000.0f * GT_COL_SCALE)

typedef struct {
    float v0[3], v1[3], v2[3];
    float nx, ny, nz, oo;
    float minX, maxX, minY, maxY, minZ, maxZ;
    uint8_t surf;
    uint8_t kind; // 0=floor, 1=ceil, 2=wall
} GTColTri;

typedef struct {
    float minX, maxX, minZ, maxZ, y;
} GTWaterBox;

static bool      sColLoaded = false;
static float     sTX0 = 0, sTZ0 = 0, sTDx = 400.0f;
static uint32_t  sTNx = 0, sTNz = 0;
static float    *sHeights = NULL;
static uint8_t  *sGroundSurf = NULL;

static float     sGX0 = 0, sGZ0 = 0, sGCell = 640.0f;
static uint32_t  sGNx = 0, sGNz = 0;
static uint32_t  sNumTris = 0;
static GTColTri *sTris = NULL;
static uint32_t *sGridOffsets = NULL;
static uint32_t *sGridIndices = NULL;

static uint32_t    sNumWater = 0;
static GTWaterBox *sWater = NULL;

// Ring buffer of synthetic struct Surface returned to SM64 physics/camera/shadow
#define GT_SURF_POOL_SIZE 512
static struct Surface sSurfPool[GT_SURF_POOL_SIZE];
static uint32_t sSurfPoolCursor = 0;

static inline s16 clamp_s16(float v) {
    if (v > 32767.0f) return 32767;
    if (v < -32768.0f) return -32768;
    return (s16)v;
}

static inline s16 map_surf_type(uint8_t s) {
    switch (s) {
        case 1:  return SURFACE_NOT_SLIPPERY;
        case 2:  return SURFACE_WATER;
        case 3:  return SURFACE_SLIPPERY;
        case 4:  return SURFACE_NOISE_DEFAULT;
        default: return SURFACE_NOT_SLIPPERY;
    }
}

static struct Surface *alloc_gt_surf(float nx, float ny, float nz, float oo, float minY, float maxY, uint8_t surfType) {
    struct Surface *s = &sSurfPool[sSurfPoolCursor++ & (GT_SURF_POOL_SIZE - 1)];
    memset(s, 0, sizeof(*s));
    s->type = map_surf_type(surfType);
    s->flags = 0;
    s->room = 0;
    s->normal.x = nx;
    s->normal.y = ny;
    s->normal.z = nz;
    s->originOffset = oo;
    s->lowerY = clamp_s16(minY);
    s->upperY = clamp_s16(maxY);
    s->object = NULL;
    return s;
}

bool gt_collision_init(const char *colBinPath) {
    if (sColLoaded) return true;
    FILE *f = fopen(colBinPath, "rb");
    if (!f) {
        fprintf(stderr, "[GT Collision] Could not open %s\n", colBinPath);
        return false;
    }

    char magic[4];
    uint32_t version = 0;
    if (fread(magic, 1, 4, f) != 4 || memcmp(magic, "GTCL", 4) != 0) {
        fprintf(stderr, "[GT Collision] Invalid magic in %s\n", colBinPath);
        fclose(f);
        return false;
    }
    fread(&version, 4, 1, f);
    fread(&sTX0, 4, 1, f);
    fread(&sTZ0, 4, 1, f);
    fread(&sTDx, 4, 1, f);
    fread(&sTNx, 4, 1, f);
    fread(&sTNz, 4, 1, f);
    fread(&sGX0, 4, 1, f);
    fread(&sGZ0, 4, 1, f);
    fread(&sGCell, 4, 1, f);
    fread(&sGNx, 4, 1, f);
    fread(&sGNz, 4, 1, f);
    fread(&sNumTris, 4, 1, f);
    fread(&sNumWater, 4, 1, f);

    size_t hCount = (size_t)sTNx * sTNz;
    sHeights = malloc(hCount * sizeof(float));
    sGroundSurf = malloc(hCount);
    fread(sHeights, sizeof(float), hCount, f);
    fread(sGroundSurf, 1, hCount, f);
    size_t pad = (4 - (hCount & 3)) & 3;
    if (pad) fseek(f, (long)pad, SEEK_CUR);

    // Read raw 40-byte triangles and precompute normals & AABBs
    sTris = malloc((size_t)sNumTris * sizeof(GTColTri));
    for (uint32_t i = 0; i < sNumTris; i++) {
        float rawV[9];
        uint8_t meta[4];
        fread(rawV, sizeof(float), 9, f);
        fread(meta, 1, 4, f);
        GTColTri *t = &sTris[i];
        t->v0[0] = rawV[0]; t->v0[1] = rawV[1]; t->v0[2] = rawV[2];
        t->v1[0] = rawV[3]; t->v1[1] = rawV[4]; t->v1[2] = rawV[5];
        t->v2[0] = rawV[6]; t->v2[1] = rawV[7]; t->v2[2] = rawV[8];
        t->surf = meta[0];
        t->kind = meta[1];

        float ux = t->v1[0] - t->v0[0], uy = t->v1[1] - t->v0[1], uz = t->v1[2] - t->v0[2];
        float vx = t->v2[0] - t->v0[0], vy = t->v2[1] - t->v0[1], vz = t->v2[2] - t->v0[2];
        float nx = uy * vz - uz * vy;
        float ny = uz * vx - ux * vz;
        float nz = ux * vy - uy * vx;
        float nl = sqrtf(nx * nx + ny * ny + nz * nz);
        if (nl < 1e-6f) nl = 1.0f;
        t->nx = nx / nl; t->ny = ny / nl; t->nz = nz / nl;
        t->oo = -(t->nx * t->v0[0] + t->ny * t->v0[1] + t->nz * t->v0[2]);

        t->minX = fminf(fminf(t->v0[0], t->v1[0]), t->v2[0]);
        t->maxX = fmaxf(fmaxf(t->v0[0], t->v1[0]), t->v2[0]);
        t->minY = fminf(fminf(t->v0[1], t->v1[1]), t->v2[1]);
        t->maxY = fmaxf(fmaxf(t->v0[1], t->v1[1]), t->v2[1]);
        t->minZ = fminf(fminf(t->v0[2], t->v1[2]), t->v2[2]);
        t->maxZ = fmaxf(fmaxf(t->v0[2], t->v1[2]), t->v2[2]);
    }

    if (sNumWater > 0) {
        sWater = malloc((size_t)sNumWater * sizeof(GTWaterBox));
        fread(sWater, sizeof(GTWaterBox), sNumWater, f);
    }

    size_t numCells = (size_t)sGNx * sGNz;
    sGridOffsets = malloc((numCells + 1) * sizeof(uint32_t));
    fread(sGridOffsets, sizeof(uint32_t), numCells + 1, f);
    uint32_t totalRefs = sGridOffsets[numCells];
    sGridIndices = malloc((size_t)totalRefs * sizeof(uint32_t));
    fread(sGridIndices, sizeof(uint32_t), totalRefs, f);
    fclose(f);

    sColLoaded = true;
    printf("[GT Collision] Loaded %ux%u heightfield + %u tris in %ux%u grid (%u refs, %u water)\n",
           sTNx, sTNz, sNumTris, sGNx, sGNz, totalRefs, sNumWater);
    return true;
}

void gt_collision_shutdown(void) {
    free(sHeights); sHeights = NULL;
    free(sGroundSurf); sGroundSurf = NULL;
    free(sTris); sTris = NULL;
    free(sWater); sWater = NULL;
    free(sGridOffsets); sGridOffsets = NULL;
    free(sGridIndices); sGridIndices = NULL;
    sColLoaded = false;
}

bool gt_collision_is_active(void) {
    return sColLoaded && (gCurrLevelNum == LEVEL_CASTLE_GROUNDS);
}

f32 gt_collision_terrain_height(f32 x, f32 z, Vec3f outNorm, u8 *outSurf) {
    if (!sHeights) {
        if (outNorm) { outNorm[0] = 0; outNorm[1] = 1; outNorm[2] = 0; }
        if (outSurf) *outSurf = 1;
        return 0.0f;
    }
    float fx = (x - sTX0) / sTDx;
    float fz = (z - sTZ0) / sTDx;
    if (fx < 0.0f) fx = 0.0f;
    if (fx > (float)(sTNx - 1) - 0.0001f) fx = (float)(sTNx - 1) - 0.0001f;
    if (fz < 0.0f) fz = 0.0f;
    if (fz > (float)(sTNz - 1) - 0.0001f) fz = (float)(sTNz - 1) - 0.0001f;

    uint32_t ix = (uint32_t)fx, iz = (uint32_t)fz;
    float tx = fx - (float)ix, tz = fz - (float)iz;
    uint32_t idx = iz * sTNx + ix;
    float h00 = sHeights[idx], h10 = sHeights[idx + 1];
    float h01 = sHeights[idx + sTNx], h11 = sHeights[idx + sTNx + 1];

    float h, dhdx, dhdz;
    if (tx + tz <= 1.0f) {
        h = h00 + (h10 - h00) * tx + (h01 - h00) * tz;
        dhdx = (h10 - h00) / sTDx;
        dhdz = (h01 - h00) / sTDx;
    } else {
        h = h11 + (h01 - h11) * (1.0f - tx) + (h10 - h11) * (1.0f - tz);
        dhdx = (h11 - h01) / sTDx;
        dhdz = (h11 - h10) / sTDx;
    }
    if (outNorm) {
        float nx = -dhdx, ny = 1.0f, nz = -dhdz;
        float nl = sqrtf(nx * nx + ny * ny + nz * nz);
        outNorm[0] = nx / nl; outNorm[1] = ny / nl; outNorm[2] = nz / nl;
    }
    if (outSurf) {
        *outSurf = sGroundSurf[idx];
    }
    return h;
}

static inline bool point_in_tri_xz(float x, float z, const GTColTri *t) {
    float x0 = t->v0[0], z0 = t->v0[2];
    float x1 = t->v1[0], z1 = t->v1[2];
    float x2 = t->v2[0], z2 = t->v2[2];
    float c0 = (x1 - x0) * (z - z0) - (z1 - z0) * (x - x0);
    float c1 = (x2 - x1) * (z - z1) - (z2 - z1) * (x - x1);
    float c2 = (x0 - x2) * (z - z2) - (z0 - z2) * (x - x2);
    return (c0 >= -0.05f && c1 >= -0.05f && c2 >= -0.05f) ||
           (c0 <=  0.05f && c1 <=  0.05f && c2 <=  0.05f);
}

f32 gt_collision_find_floor(f32 x, f32 y, f32 z, struct Surface **pfloor) {
    f32 bestY = gLevelValues.floorLowerLimit;
    Vec3f bestN = { 0.0f, 1.0f, 0.0f };
    float bestOO = 0.0f;
    uint8_t bestSurf = 0;
    bool found = false;

    // 1. Exact 5m terrain heightfield candidate
    Vec3f tNorm;
    uint8_t tSurf = 1;
    f32 ty = gt_collision_terrain_height(x, z, tNorm, &tSurf);
    if (y >= ty - 78.0f) {
        bestY = ty;
        bestN[0] = tNorm[0]; bestN[1] = tNorm[1]; bestN[2] = tNorm[2];
        bestOO = -(tNorm[0] * x + tNorm[1] * ty + tNorm[2] * z);
        bestSurf = tSurf;
        found = true;
    }

    // 2. Spatial grid floor triangles (bridges, roofs, stairs, bleachers, platforms!)
    int gx = (int)floorf((x - sGX0) / sGCell);
    int gz = (int)floorf((z - sGZ0) / sGCell);
    if (gx >= 0 && gx < (int)sGNx && gz >= 0 && gz < (int)sGNz) {
        uint32_t cell = (uint32_t)gz * sGNx + (uint32_t)gx;
        uint32_t start = sGridOffsets[cell], end = sGridOffsets[cell + 1];
        for (uint32_t k = start; k < end; k++) {
            const GTColTri *t = &sTris[sGridIndices[k]];
            if (t->kind != 0) continue; // floors only
            if (x < t->minX - 1.0f || x > t->maxX + 1.0f || z < t->minZ - 1.0f || z > t->maxZ + 1.0f) continue;
            if (!point_in_tri_xz(x, z, t)) continue;
            if (fabsf(t->ny) < 1e-4f) continue;
            f32 hy = -(x * t->nx + z * t->nz + t->oo) / t->ny;
            if (y < hy - 78.0f) continue;
            if (!found || hy > bestY) {
                bestY = hy;
                bestN[0] = t->nx; bestN[1] = t->ny; bestN[2] = t->nz;
                bestOO = t->oo;
                bestSurf = t->surf;
                found = true;
            }
        }
    }

    if (pfloor) {
        *pfloor = found ? alloc_gt_surf(bestN[0], bestN[1], bestN[2], bestOO, bestY - 10.0f, bestY + 10.0f, bestSurf) : NULL;
    }
    return bestY;
}

f32 gt_collision_find_ceil(f32 x, f32 y, f32 z, struct Surface **pceil) {
    f32 bestY = gLevelValues.cellHeightLimit;
    const GTColTri *bestTri = NULL;

    int gx = (int)floorf((x - sGX0) / sGCell);
    int gz = (int)floorf((z - sGZ0) / sGCell);
    if (gx >= 0 && gx < (int)sGNx && gz >= 0 && gz < (int)sGNz) {
        uint32_t cell = (uint32_t)gz * sGNx + (uint32_t)gx;
        uint32_t start = sGridOffsets[cell], end = sGridOffsets[cell + 1];
        for (uint32_t k = start; k < end; k++) {
            const GTColTri *t = &sTris[sGridIndices[k]];
            if (t->kind != 1) continue; // ceilings only
            if (x < t->minX - 1.0f || x > t->maxX + 1.0f || z < t->minZ - 1.0f || z > t->maxZ + 1.0f) continue;
            if (!point_in_tri_xz(x, z, t)) continue;
            if (fabsf(t->ny) < 1e-4f) continue;
            f32 hy = -(x * t->nx + z * t->nz + t->oo) / t->ny;
            if (y > hy + 78.0f) continue;
            if (hy < bestY) {
                bestY = hy;
                bestTri = t;
            }
        }
    }

    if (pceil) {
        *pceil = bestTri ? alloc_gt_surf(bestTri->nx, bestTri->ny, bestTri->nz, bestTri->oo, bestTri->minY, bestTri->maxY, bestTri->surf) : NULL;
    }
    return bestY;
}

static void closest_pt_tri_f32(const GTColTri *t, float sx, float sy, float sz, float out[3]) {
    float e0x = t->v1[0] - t->v0[0], e0y = t->v1[1] - t->v0[1], e0z = t->v1[2] - t->v0[2];
    float e1x = t->v2[0] - t->v0[0], e1y = t->v2[1] - t->v0[1], e1z = t->v2[2] - t->v0[2];
    float v0x = t->v0[0] - sx,       v0y = t->v0[1] - sy,       v0z = t->v0[2] - sz;

    float a = e0x*e0x + e0y*e0y + e0z*e0z;
    float b = e0x*e1x + e0y*e1y + e0z*e1z;
    float c = e1x*e1x + e1y*e1y + e1z*e1z;
    float d = e0x*v0x + e0y*v0y + e0z*v0z;
    float e = e1x*v0x + e1y*v0y + e1z*v0z;

    float det = a * c - b * b;
    float s = b * e - c * d;
    float tv = b * d - a * e;

    if (s + tv < det) {
        if (s < 0.0f) {
            if (tv < 0.0f) {
                if (d < 0.0f) { s = fminf(fmaxf(-d / (a + 1e-9f), 0.0f), 1.0f); tv = 0.0f; }
                else          { s = 0.0f; tv = fminf(fmaxf(-e / (c + 1e-9f), 0.0f), 1.0f); }
            } else {
                s = 0.0f; tv = fminf(fmaxf(-e / (c + 1e-9f), 0.0f), 1.0f);
            }
        } else if (tv < 0.0f) {
            s = fminf(fmaxf(-d / (a + 1e-9f), 0.0f), 1.0f); tv = 0.0f;
        } else {
            float inv = 1.0f / (det + 1e-9f);
            s *= inv; tv *= inv;
        }
    } else {
        if (s < 0.0f) {
            float t0 = b + d, t1 = c + e;
            if (t1 > t0) {
                float num = t1 - t0, den = a - 2.0f * b + c;
                s = fminf(fmaxf(num / (den + 1e-9f), 0.0f), 1.0f); tv = 1.0f - s;
            } else {
                tv = fminf(fmaxf(-e / (c + 1e-9f), 0.0f), 1.0f); s = 0.0f;
            }
        } else if (tv < 0.0f) {
            if (a + d > b + e) {
                float num = c + e - b - d, den = a - 2.0f * b + c;
                s = fminf(fmaxf(num / (den + 1e-9f), 0.0f), 1.0f); tv = 1.0f - s;
            } else {
                s = fminf(fmaxf(-d / (a + 1e-9f), 0.0f), 1.0f); tv = 0.0f;
            }
        } else {
            float num = c + e - b - d, den = a - 2.0f * b + c;
            s = fminf(fmaxf(num / (den + 1e-9f), 0.0f), 1.0f); tv = 1.0f - s;
        }
    }
    out[0] = t->v0[0] + s * e0x + tv * e1x;
    out[1] = t->v0[1] + s * e0y + tv * e1y;
    out[2] = t->v0[2] + s * e0z + tv * e1z;
}

s32 gt_collision_find_walls(struct WallCollisionData *data) {
    float x = data->x;
    float y = data->y + data->offsetY;
    float z = data->z;
    float radius = data->radius;
    if (radius > gLevelValues.wallMaxRadius) radius = gLevelValues.wallMaxRadius;
    s32 numCols = 0;
    data->normalAddition[0] = 0.0f;
    data->normalAddition[1] = 0.0f;
    data->normalAddition[2] = 0.0f;
    data->normalCount = 0;

    // Gentle campus perimeter bounds so Mario never leaves the world
    if (x < GT_WORLD_MINX + radius) {
        data->x = x = GT_WORLD_MINX + radius;
        if (data->numWalls < 4) data->walls[data->numWalls++] = alloc_gt_surf(1, 0, 0, -GT_WORLD_MINX, -5000, 30000, 0);
        numCols++;
    } else if (x > GT_WORLD_MAXX - radius) {
        data->x = x = GT_WORLD_MAXX - radius;
        if (data->numWalls < 4) data->walls[data->numWalls++] = alloc_gt_surf(-1, 0, 0, GT_WORLD_MAXX, -5000, 30000, 0);
        numCols++;
    }
    if (z < GT_WORLD_MINZ + radius) {
        data->z = z = GT_WORLD_MINZ + radius;
        if (data->numWalls < 4) data->walls[data->numWalls++] = alloc_gt_surf(0, 0, 1, -GT_WORLD_MINZ, -5000, 30000, 0);
        numCols++;
    } else if (z > GT_WORLD_MAXZ - radius) {
        data->z = z = GT_WORLD_MAXZ - radius;
        if (data->numWalls < 4) data->walls[data->numWalls++] = alloc_gt_surf(0, 0, -1, GT_WORLD_MAXZ, -5000, 30000, 0);
        numCols++;
    }

    int ix0 = (int)floorf((x - radius - sGX0) / sGCell);
    int ix1 = (int)floorf((x + radius - sGX0) / sGCell);
    int iz0 = (int)floorf((z - radius - sGZ0) / sGCell);
    int iz1 = (int)floorf((z + radius - sGZ0) / sGCell);
    if (ix0 < 0) ix0 = 0; if (ix1 >= (int)sGNx) ix1 = (int)sGNx - 1;
    if (iz0 < 0) iz0 = 0; if (iz1 >= (int)sGNz) iz1 = (int)sGNz - 1;

    uint32_t seen[64];
    int seenCount = 0;

    for (int gz = iz0; gz <= iz1; gz++) {
        for (int gx = ix0; gx <= ix1; gx++) {
            uint32_t cell = (uint32_t)gz * sGNx + (uint32_t)gx;
            uint32_t start = sGridOffsets[cell], end = sGridOffsets[cell + 1];
            for (uint32_t k = start; k < end; k++) {
                uint32_t tid = sGridIndices[k];
                const GTColTri *t = &sTris[tid];
                if (t->kind != 2) continue; // walls only
                if (y < t->minY || y > t->maxY) continue;
                if (x < t->minX - radius || x > t->maxX + radius || z < t->minZ - radius || z > t->maxZ + radius) continue;

                // Deduplicate triangle spanning neighbor cells
                bool dup = false;
                for (int s = 0; s < seenCount; s++) if (seen[s] == tid) { dup = true; break; }
                if (dup) continue;
                if (seenCount < 64) seen[seenCount++] = tid;

                float cp[3];
                closest_pt_tri_f32(t, x, y, z, cp);
                if (fabsf(cp[1] - y) > 2.0f) continue;

                float dx = x - cp[0];
                float dz = z - cp[2];
                float dist = sqrtf(dx * dx + dz * dz);
                if (dist >= radius) continue;

                float pushX, pushZ, cnx = t->nx, cnz = t->nz;
                if (dist > 1e-4f) {
                    cnx = dx / dist; cnz = dz / dist;
                    // Only push out from the front face of the wall
                    if (cnx * t->nx + cnz * t->nz < -0.15f) continue;
                    pushX = cnx * (radius - dist);
                    pushZ = cnz * (radius - dist);
                } else {
                    pushX = t->nx * radius;
                    pushZ = t->nz * radius;
                }

                x += pushX;
                z += pushZ;
                data->x = x;
                data->z = z;
                data->normalAddition[0] += cnx;
                data->normalAddition[2] += cnz;
                data->normalCount++;
                if (data->numWalls < 4) {
                    data->walls[data->numWalls++] = alloc_gt_surf(t->nx, t->ny, t->nz, t->oo, t->minY, t->maxY, t->surf);
                }
                numCols++;
            }
        }
    }
    return numCols;
}

f32 gt_collision_find_water_level(f32 x, f32 z) {
    for (uint32_t i = 0; i < sNumWater; i++) {
        const GTWaterBox *w = &sWater[i];
        if (x >= w->minX && x <= w->maxX && z >= w->minZ && z <= w->maxZ) {
            return w->y;
        }
    }
    return gLevelValues.floorLowerLimit;
}

static bool ray_tri_intersect(const float orig[3], const float dir[3], float maxT, const GTColTri *t, float *outT) {
    float e1x = t->v1[0] - t->v0[0], e1y = t->v1[1] - t->v0[1], e1z = t->v1[2] - t->v0[2];
    float e2x = t->v2[0] - t->v0[0], e2y = t->v2[1] - t->v0[1], e2z = t->v2[2] - t->v0[2];
    float hx = dir[1] * e2z - dir[2] * e2y;
    float hy = dir[2] * e2x - dir[0] * e2z;
    float hz = dir[0] * e2y - dir[1] * e2x;
    float a = e1x * hx + e1y * hy + e1z * hz;
    if (a > -1e-5f && a < 1e-5f) return false;
    float f = 1.0f / a;
    float sx = orig[0] - t->v0[0], sy = orig[1] - t->v0[1], sz = orig[2] - t->v0[2];
    float u = f * (sx * hx + sy * hy + sz * hz);
    if (u < 0.0f || u > 1.0f) return false;
    float qx = sy * e1z - sz * e1y;
    float qy = sz * e1x - sx * e1z;
    float qz = sx * e1y - sy * e1x;
    float v = f * (dir[0] * qx + dir[1] * qy + dir[2] * qz);
    if (v < 0.0f || u + v > 1.0f) return false;
    float rt = f * (e2x * qx + e2y * qy + e2z * qz);
    if (rt <= 1.0f || rt > maxT) return false;
    *outT = rt;
    return true;
}

void gt_collision_raycast(Vec3f orig, Vec3f dir, struct Surface **hitSurface, Vec3f hitPos) {
    *hitSurface = NULL;
    hitPos[0] = orig[0] + dir[0];
    hitPos[1] = orig[1] + dir[1];
    hitPos[2] = orig[2] + dir[2];

    float len = sqrtf(dir[0]*dir[0] + dir[1]*dir[1] + dir[2]*dir[2]);
    if (len < 1e-4f) return;
    float nd[3] = { dir[0] / len, dir[1] / len, dir[2] / len };
    float bestT = len;
    const GTColTri *bestTri = NULL;

    // March along ray in grid cells (camera rays are short ~1000-2500 SM64 units = 2-4 cells!)
    int steps = (int)ceilf(len / (sGCell * 0.5f));
    if (steps < 1) steps = 1;
    if (steps > 48) steps = 48;
    int lastCell = -1;

    for (int s = 0; s <= steps; s++) {
        float frac = (float)s / (float)steps;
        float px = orig[0] + dir[0] * frac;
        float py = orig[1] + dir[1] * frac;
        float pz = orig[2] + dir[2] * frac;

        // Check terrain height along ray
        Vec3f tn;
        float ty = gt_collision_terrain_height(px, pz, tn, NULL);
        if (py < ty + 18.0f && s > 0) {
            float tHit = frac * len;
            if (tHit < bestT) {
                bestT = tHit;
                bestTri = NULL;
                hitPos[0] = px; hitPos[1] = ty + 20.0f; hitPos[2] = pz;
                *hitSurface = alloc_gt_surf(tn[0], tn[1], tn[2], -(tn[0]*px + tn[1]*ty + tn[2]*pz), ty - 10, ty + 10, 1);
            }
            break;
        }

        int gx = (int)floorf((px - sGX0) / sGCell);
        int gz = (int)floorf((pz - sGZ0) / sGCell);
        if (gx < 0 || gx >= (int)sGNx || gz < 0 || gz >= (int)sGNz) continue;
        int cell = gz * (int)sGNx + gx;
        if (cell == lastCell) continue;
        lastCell = cell;

        uint32_t start = sGridOffsets[cell], end = sGridOffsets[cell + 1];
        for (uint32_t k = start; k < end; k++) {
            const GTColTri *t = &sTris[sGridIndices[k]];
            float rt;
            if (ray_tri_intersect(orig, nd, bestT, t, &rt)) {
                bestT = rt;
                bestTri = t;
            }
        }
    }

    if (bestTri) {
        hitPos[0] = orig[0] + nd[0] * bestT;
        hitPos[1] = orig[1] + nd[1] * bestT;
        hitPos[2] = orig[2] + nd[2] * bestT;
        *hitSurface = alloc_gt_surf(bestTri->nx, bestTri->ny, bestTri->nz, bestTri->oo, bestTri->minY, bestTri->maxY, bestTri->surf);
    }
}
