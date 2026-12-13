#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <math.h>

#ifdef __EMSCRIPTEN__
#include <emscripten.h>
#define GT_EXPORT EMSCRIPTEN_KEEPALIVE
#else
#define GT_EXPORT
#endif

#include <ultra64.h>
#include "sm64.h"
#include "gt_campus.h"
#include "area.h"
#include "bettercamera.h"
#include "camera.h"
#include "game_init.h"
#include "hardcoded.h"
#include "level_update.h"
#include "mario.h"
#include "print.h"
#include "rendering_graph_node.h"
#include "engine/math_util.h"
#include "engine/surface_load.h"
#include "engine/surface_collision.h"
#include "pc/platform.h"
#include "pc/fs/fs.h"
#include "pc/utils/miniz/miniz.h"

#define GT_NUM_MATERIALS 10

struct GtWaterBox {
    s32 minX, minZ, maxX, maxZ, waterY, type;
};

struct GtChunk {
    f32 minX, minY, minZ;
    f32 maxX, maxY, maxZ;
    f32 cx, cy, cz, radius;
    f32 maxDrawDist;
    Gfx *dl;
};

struct GtLandmarkZone {
    const char *name;
    f32 xm, zm, radiusM;
};

static const struct GtLandmarkZone sGtZones[] = {
    { "KESSLER CAMPANILE",       -108.0f,    30.0f,  65.0f },
    { "TECH GREEN",                15.0f,   -25.0f, 105.0f },
    { "CLOUGH COMMONS",            82.0f,   -55.0f,  75.0f },
    { "PRICE GILBERT LIBRARY",    125.0f,    25.0f,  75.0f },
    { "SKILES COURTYARD",          65.0f,   115.0f,  80.0f },
    { "TECH TOWER",               244.0f,   254.0f,  95.0f },
    { "JOHN LEWIS STUDENT CTR",  -125.0f,    45.0f,  85.0f },
    { "FERST CENTER",            -175.0f,   -65.0f,  75.0f },
    { "KLAUS COMPUTING",          215.0f,  -195.0f, 105.0f },
    { "COLLEGE OF COMPUTING",      65.0f,  -225.0f,  85.0f },
    { "KENDEDA BUILDING",        -145.0f,  -265.0f,  85.0f },
    { "BIOTECH QUAD",              25.0f,  -385.0f, 120.0f },
    { "BOBBY DODD STADIUM",       445.0f,   195.0f, 175.0f },
    { "PETERS PARKING DECK",      395.0f,    15.0f,  95.0f },
    { "BRITTAIN DINING HALL",     520.0f,    95.0f,  70.0f },
    { "FRESHMAN HILL",            535.0f,   195.0f,  95.0f },
    { "NORTH AVE APARTMENTS",     560.0f,   430.0f, 140.0f },
    { "FIFTH STREET BRIDGE",      640.0f,  -250.0f,  90.0f },
    { "TECH SQUARE",              815.0f,  -235.0f, 145.0f },
    { "CODA TOWER",               895.0f,  -165.0f,  85.0f },
    { "MCCAMISH PAVILION",        525.0f,  -645.0f, 125.0f },
    { "RUSS CHANDLER STADIUM",    335.0f,  -415.0f, 105.0f },
    { "CAMPUS RECREATION CTR",   -675.0f,  -125.0f, 125.0f },
    { "ROE STAMPS FIELD",        -685.0f,    45.0f, 130.0f },
    { "WEST VILLAGE",            -785.0f,  -420.0f, 120.0f },
    { "MRDC & LOVE MFG",         -365.0f,  -295.0f, 120.0f },
    { "STUDENT COMPETITION CTR", -620.0f, -1250.0f, 130.0f },
};

static bool sGtLoaded = false;
static s32 sGtFirstFrameRendered = 0;
static f32 sGtSpawnX = 1200.0f;
static f32 sGtSpawnY = 250.0f;
static f32 sGtSpawnZ = -1800.0f;

static u8 *sGtTextures[GT_NUM_MATERIALS] = { NULL };
static Gfx sGtMatSetupDl[GT_NUM_MATERIALS][12];

static u32 sGtNumChunks = 0;
static struct GtChunk *sGtChunks = NULL;
static Vtx *sGtAllVerts = NULL;
static Gfx *sGtAllChunkGfx = NULL;

static u32 sGtNumWaterBoxes = 0;
static struct GtWaterBox *sGtWaterBoxes = NULL;

static u32 sGtNumSurfaces = 0;
static struct Surface *sGtSurfaces = NULL;
static u32 sGtNumNodesCap = 0;
static struct SurfaceNode *sGtNodes = NULL;

// Balanced Atlanta afternoon sun + sky hemisphere ambient
static Lights1 sGtSunLight = gdSPDefLights1(
    116, 122, 134,
    156, 150, 138,
     58,  92,  52
);

static inline u16 rd_u16(const u8 *p) {
    u16 v;
    memcpy(&v, p, sizeof(v));
    return v;
}
static inline s16 rd_s16(const u8 *p) {
    s16 v;
    memcpy(&v, p, sizeof(v));
    return v;
}
static inline u32 rd_u32(const u8 *p) {
    u32 v;
    memcpy(&v, p, sizeof(v));
    return v;
}
static inline s32 rd_s32(const u8 *p) {
    s32 v;
    memcpy(&v, p, sizeof(v));
    return v;
}
static inline f32 rd_f32(const u8 *p) {
    f32 v;
    memcpy(&v, p, sizeof(v));
    return v;
}

static void gt_build_material_dls(void) {
    for (u32 m = 0; m < GT_NUM_MATERIALS; m++) {
        Gfx *dl = sGtMatSetupDl[m];
        if (m == 0 || sGtTextures[m] == NULL) {
            gSPTexture(dl++, 0xFFFF, 0xFFFF, 0, G_TX_RENDERTILE, G_OFF);
            gDPSetCombineMode(dl++, G_CC_SHADE, G_CC_SHADE);
        } else {
            gSPTexture(dl++, 0xFFFF, 0xFFFF, 0, G_TX_RENDERTILE, G_ON);
            gDPSetCombineMode(dl++, G_CC_MODULATERGB, G_CC_MODULATERGB);
            gDPLoadTextureBlock(
                dl++,
                sGtTextures[m],
                G_IM_FMT_RGBA,
                G_IM_SIZ_32b,
                64, 64, 0,
                G_TX_WRAP | G_TX_NOMIRROR,
                G_TX_WRAP | G_TX_NOMIRROR,
                6, 6,
                G_TX_NOLOD, G_TX_NOLOD
            );
        }
        gSPEndDisplayList(dl++);
    }
}

static FILE *gt_open_asset_file(void) {
    const char *candidates[6];
    char exePath1[SYS_MAX_PATH];
    char exePath2[SYS_MAX_PATH];
    char writePath[SYS_MAX_PATH];

    snprintf(exePath1, sizeof(exePath1), "%s/assets/gt_campus_custom.bin", sys_exe_path_dir());
    snprintf(exePath2, sizeof(exePath2), "%s/../../assets/gt_campus_custom.bin", sys_exe_path_dir());
    snprintf(writePath, sizeof(writePath), "%s/assets/gt_campus_custom.bin", fs_get_write_path(""));

    candidates[0] = "/assets/gt_campus_custom.bin";
    candidates[1] = "assets/gt_campus_custom.bin";
    candidates[2] = exePath1;
    candidates[3] = exePath2;
    candidates[4] = writePath;
    candidates[5] = "/data/pcports/supermario64/final/agy-gemini-carbon-high/sm64coopdx/assets/gt_campus_custom.bin";

    for (int i = 0; i < 6; i++) {
        FILE *f = fopen(candidates[i], "rb");
        if (f != NULL) {
            printf("[GT Campus] Loading campus asset pack from: %s\n", candidates[i]);
            return f;
        }
    }
    return NULL;
}

void gt_campus_ensure_loaded(void) {
    if (sGtLoaded) { return; }
    sGtLoaded = true;

    FILE *f = gt_open_asset_file();
    if (!f) {
        printf("[GT Campus] ERROR: Could not locate assets/gt_campus_custom.bin!\n");
        return;
    }

    u8 hdr[12];
    if (fread(hdr, 1, 12, f) != 12 || memcmp(hdr, "GTCZ", 4) != 0) {
        printf("[GT Campus] ERROR: Invalid GTCZ header!\n");
        fclose(f);
        return;
    }

    u32 uncompSize = rd_u32(hdr + 4);
    u32 compSize   = rd_u32(hdr + 8);

    u8 *compBuf = (u8 *)malloc(compSize);
    if (!compBuf || fread(compBuf, 1, compSize, f) != compSize) {
        printf("[GT Campus] ERROR: Failed reading compressed stream!\n");
        free(compBuf);
        fclose(f);
        return;
    }
    fclose(f);

#ifdef __EMSCRIPTEN__
    // Free MEMFS file copy after reading into memory to keep browser RAM lean
    remove("/assets/gt_campus_custom.bin");
#endif

    u8 *payload = (u8 *)malloc(uncompSize);
    mz_ulong destLen = (mz_ulong)uncompSize;
    int zrc = mz_uncompress(payload, &destLen, compBuf, (mz_ulong)compSize);
    free(compBuf);

    if (zrc != MZ_OK || destLen != uncompSize || memcmp(payload, "GTC2", 4) != 0) {
        printf("[GT Campus] ERROR: Decompression failed (rc=%d)!\n", zrc);
        free(payload);
        return;
    }

    u32 off = 8; // skip "GTC2" + version
    sGtSpawnX = rd_f32(payload + off); off += 4;
    sGtSpawnY = rd_f32(payload + off); off += 4;
    sGtSpawnZ = rd_f32(payload + off); off += 4;
    u32 numTex    = rd_u32(payload + off); off += 4;
    u32 numChunks = rd_u32(payload + off); off += 4;
    u32 numColTri = rd_u32(payload + off); off += 4;

    // 1. Copy 64x64 RGBA32 procedural textures
    for (u32 t = 0; t < numTex; t++) {
        u32 texBytes = 64 * 64 * 4;
        if (t + 1 < GT_NUM_MATERIALS) {
            sGtTextures[t + 1] = (u8 *)malloc(texBytes);
            memcpy(sGtTextures[t + 1], payload + off, texBytes);
        }
        off += texBytes;
    }
    gt_build_material_dls();

    // First pass over chunks to count exact Vtx and Gfx needed for single contiguous allocation
    u32 chunksStartOff = off;
    u64 totalVerts = 0;
    u64 totalGfxCmds = 0;
    for (u32 c = 0; c < numChunks; c++) {
        off += 28; // 6 bbox floats + maxDrawDist
        u32 nb = rd_u32(payload + off); off += 4;
        for (u32 b = 0; b < nb; b++) {
            u8 nv = payload[off + 1];
            u8 nt = payload[off + 2];
            off += 4;
            off += (u32)nv * 16;
            off += ((u32)nt * 3 + 3) & ~3u;
            totalVerts += nv;
            // mat call (1) + gSPVertex (1) + ceil(nt/2) tri cmds
            totalGfxCmds += 2 + ((nt + 1) / 2);
        }
        totalGfxCmds += 2; // gSPEndDisplayList + safety
    }

    // 2. Parse WaterBoxes & 32-bit Collision Triangles at tail first!
    sGtNumWaterBoxes = rd_u32(payload + off); off += 4;
    if (sGtNumWaterBoxes > 0) {
        sGtWaterBoxes = (struct GtWaterBox *)calloc(sGtNumWaterBoxes, sizeof(struct GtWaterBox));
        for (u32 w = 0; w < sGtNumWaterBoxes; w++) {
            sGtWaterBoxes[w].minX   = rd_s32(payload + off + 0);
            sGtWaterBoxes[w].minZ   = rd_s32(payload + off + 4);
            sGtWaterBoxes[w].maxX   = rd_s32(payload + off + 8);
            sGtWaterBoxes[w].maxZ   = rd_s32(payload + off + 12);
            sGtWaterBoxes[w].waterY = rd_s32(payload + off + 16);
            sGtWaterBoxes[w].type   = rd_s32(payload + off + 20);
            off += 24;
        }
    }

    u32 numColVerts = rd_u32(payload + off); off += 4;
    const u8 *colVertPtr = payload + off;
    off += numColVerts * 12;
    const u8 *colTriPtr = payload + off;

    sGtSurfaces = (struct Surface *)calloc(numColTri, sizeof(struct Surface));
    u32 validSurfaces = 0;
    u64 estNodes = 0;

    for (u32 t = 0; t < numColTri; t++) {
        const u8 *tp = colTriPtr + t * 16;
        u32 i0 = rd_u32(tp + 0);
        u32 i1 = rd_u32(tp + 4);
        u32 i2 = rd_u32(tp + 8);
        s16 st = rd_s16(tp + 12);
        if (i0 >= numColVerts || i1 >= numColVerts || i2 >= numColVerts) { continue; }

        s32 x1 = rd_s32(colVertPtr + i0 * 12 + 0);
        s32 y1 = rd_s32(colVertPtr + i0 * 12 + 4);
        s32 z1 = rd_s32(colVertPtr + i0 * 12 + 8);

        s32 x2 = rd_s32(colVertPtr + i1 * 12 + 0);
        s32 y2 = rd_s32(colVertPtr + i1 * 12 + 4);
        s32 z2 = rd_s32(colVertPtr + i1 * 12 + 8);

        s32 x3 = rd_s32(colVertPtr + i2 * 12 + 0);
        s32 y3 = rd_s32(colVertPtr + i2 * 12 + 4);
        s32 z3 = rd_s32(colVertPtr + i2 * 12 + 8);

        f32 nx = (f32)(y2 - y1) * (f32)(z3 - z2) - (f32)(z2 - z1) * (f32)(y3 - y2);
        f32 ny = (f32)(z2 - z1) * (f32)(x3 - x2) - (f32)(x2 - x1) * (f32)(z3 - z2);
        f32 nz = (f32)(x2 - x1) * (f32)(y3 - y2) - (f32)(y2 - y1) * (f32)(x3 - x2);
        f32 mag = sqrtf(nx * nx + ny * ny + nz * nz);
        if (mag < 0.0001f) { continue; }
        f32 invMag = 1.0f / mag;
        nx *= invMag; ny *= invMag; nz *= invMag;

        struct Surface *s = &sGtSurfaces[validSurfaces++];
        s->type = st;
        s->flags = (ny <= 0.01f && ny >= -0.01f && (nx < -0.707f || nx > 0.707f)) ? SURFACE_FLAG_X_PROJECTION : 0;
        s->room = 0;
        s->poolType = SURFACE_POOL_STATIC;
        s->force = 0;
        s->vertex1[0] = s->prevVertex1[0] = x1;
        s->vertex1[1] = s->prevVertex1[1] = y1;
        s->vertex1[2] = s->prevVertex1[2] = z1;
        s->vertex2[0] = s->prevVertex2[0] = x2;
        s->vertex2[1] = s->prevVertex2[1] = y2;
        s->vertex2[2] = s->prevVertex2[2] = z2;
        s->vertex3[0] = s->prevVertex3[0] = x3;
        s->vertex3[1] = s->prevVertex3[1] = y3;
        s->vertex3[2] = s->prevVertex3[2] = z3;
        s->normal.x = nx;
        s->normal.y = ny;
        s->normal.z = nz;
        s->originOffset = -(nx * (f32)x1 + ny * (f32)y1 + nz * (f32)z1);

        s32 minY = MIN(MIN(y1, y2), y3);
        s32 maxY = MAX(MAX(y1, y2), y3);
        s->lowerY = minY - 5;
        s->upperY = maxY + 5;

        s32 minX = MIN(MIN(x1, x2), x3) + LEVEL_BOUNDARY_MAX - 50;
        s32 maxX = MAX(MAX(x1, x2), x3) + LEVEL_BOUNDARY_MAX + 50;
        s32 minZ = MIN(MIN(z1, z2), z3) + LEVEL_BOUNDARY_MAX - 50;
        s32 maxZ = MAX(MAX(z1, z2), z3) + LEVEL_BOUNDARY_MAX + 50;
        s32 cMinX = MAX(0, minX / CELL_SIZE);
        s32 cMaxX = MIN(NUM_CELLS_INDEX, maxX / CELL_SIZE);
        s32 cMinZ = MAX(0, minZ / CELL_SIZE);
        s32 cMaxZ = MIN(NUM_CELLS_INDEX, maxZ / CELL_SIZE);
        if (cMaxX >= cMinX && cMaxZ >= cMinZ) {
            estNodes += (u64)(cMaxX - cMinX + 1) * (u64)(cMaxZ - cMinZ + 1);
        }
    }
    sGtNumSurfaces = validSurfaces;
    sGtNumNodesCap = (u32)(estNodes + 1024);
    sGtNodes = (struct SurfaceNode *)malloc(sGtNumNodesCap * sizeof(struct SurfaceNode));

    // 3. Build Contiguous Visual Chunks (Vtx + Gfx display lists)
    sGtNumChunks = numChunks;
    sGtChunks = (struct GtChunk *)calloc(numChunks, sizeof(struct GtChunk));
    sGtAllVerts = (Vtx *)malloc(totalVerts * sizeof(Vtx));
    sGtAllChunkGfx = (Gfx *)malloc(totalGfxCmds * sizeof(Gfx));

    off = chunksStartOff;
    u64 vCursor = 0;
    u64 gCursor = 0;

    for (u32 c = 0; c < numChunks; c++) {
        struct GtChunk *ch = &sGtChunks[c];
        ch->minX = rd_f32(payload + off + 0);
        ch->minY = rd_f32(payload + off + 4);
        ch->minZ = rd_f32(payload + off + 8);
        ch->maxX = rd_f32(payload + off + 12);
        ch->maxY = rd_f32(payload + off + 16);
        ch->maxZ = rd_f32(payload + off + 20);
        ch->maxDrawDist = rd_f32(payload + off + 24);
        u32 nb = rd_u32(payload + off + 28);
        off += 32;

        ch->cx = (ch->minX + ch->maxX) * 0.5f;
        ch->cy = (ch->minY + ch->maxY) * 0.5f;
        ch->cz = (ch->minZ + ch->maxZ) * 0.5f;
        f32 hx = (ch->maxX - ch->minX) * 0.5f;
        f32 hy = (ch->maxY - ch->minY) * 0.5f;
        f32 hz = (ch->maxZ - ch->minZ) * 0.5f;
        ch->radius = sqrtf(hx * hx + hy * hy + hz * hz);

        f32 scaleX = (ch->maxX - ch->minX) / 65535.0f;
        f32 scaleY = (ch->maxY - ch->minY) / 65535.0f;
        f32 scaleZ = (ch->maxZ - ch->minZ) / 65535.0f;

        Gfx *dl = &sGtAllChunkGfx[gCursor];
        ch->dl = dl;
        s32 curMat = -1;

        for (u32 b = 0; b < nb; b++) {
            u8 matId = payload[off + 0];
            u8 nv    = payload[off + 1];
            u8 nt    = payload[off + 2];
            off += 4;

            if (matId >= GT_NUM_MATERIALS) { matId = 0; }
            if ((s32)matId != curMat) {
                gSPDisplayList(dl++, sGtMatSetupDl[matId]);
                curMat = (s32)matId;
            }

            Vtx *vb = &sGtAllVerts[vCursor];
            vCursor += nv;

            for (u32 vi = 0; vi < nv; vi++) {
                const u8 *vp = payload + off + vi * 16;
                u16 qx   = rd_u16(vp + 0);
                u16 qy   = rd_u16(vp + 2);
                u16 qz   = rd_u16(vp + 4);
                u16 octN = rd_u16(vp + 6);
                s16 tu   = rd_s16(vp + 8);
                s16 tv   = rd_s16(vp + 10);

                vb[vi].v.ob[0] = ch->minX + (f32)qx * scaleX;
                vb[vi].v.ob[1] = ch->minY + (f32)qy * scaleY;
                vb[vi].v.ob[2] = ch->minZ + (f32)qz * scaleZ;
                vb[vi].v.flag  = octN;
                vb[vi].v.tc[0] = tu;
                vb[vi].v.tc[1] = tv;
                vb[vi].v.cn[0] = vp[12];
                vb[vi].v.cn[1] = vp[13];
                vb[vi].v.cn[2] = vp[14];
                vb[vi].v.cn[3] = vp[15];
            }
            off += (u32)nv * 16;

            gSPVertex(dl++, vb, nv, 0);

            const u8 *tp = payload + off;
            u32 ti = 0;
            while (ti + 1 < nt) {
                gSP2Triangles(
                    dl++,
                    tp[ti * 3 + 0], tp[ti * 3 + 1], tp[ti * 3 + 2], 0,
                    tp[(ti + 1) * 3 + 0], tp[(ti + 1) * 3 + 1], tp[(ti + 1) * 3 + 2], 0
                );
                ti += 2;
            }
            if (ti < nt) {
                gSP1Triangle(dl++, tp[ti * 3 + 0], tp[ti * 3 + 1], tp[ti * 3 + 2], 0);
            }
            off += ((u32)nt * 3 + 3) & ~3u;
        }

        gSPEndDisplayList(dl++);
        gCursor = (u64)(dl - sGtAllChunkGfx);
    }

    free(payload);
    printf("[GT Campus] Loaded %u chunks (%llu verts) and %u 32-bit collision surfaces!\n",
           sGtNumChunks, (unsigned long long)vCursor, sGtNumSurfaces);
}

void gt_campus_populate_collision(void) {
    if (gCurrLevelNum != LEVEL_CASTLE_GROUNDS) { return; }
    gt_campus_ensure_loaded();
    if (!sGtSurfaces || !sGtNodes || sGtNumSurfaces == 0) { return; }

    u32 nodeIdx = 0;
    for (u32 i = 0; i < sGtNumSurfaces; i++) {
        struct Surface *s = &sGtSurfaces[i];
        s16 listIndex;
        if (s->normal.y > 0.01f) {
            listIndex = SPATIAL_PARTITION_FLOORS;
        } else if (s->normal.y < -0.01f) {
            listIndex = SPATIAL_PARTITION_CEILS;
        } else {
            listIndex = SPATIAL_PARTITION_WALLS;
        }

        s32 minX = MIN(MIN(s->vertex1[0], s->vertex2[0]), s->vertex3[0]) + LEVEL_BOUNDARY_MAX - 50;
        s32 maxX = MAX(MAX(s->vertex1[0], s->vertex2[0]), s->vertex3[0]) + LEVEL_BOUNDARY_MAX + 50;
        s32 minZ = MIN(MIN(s->vertex1[2], s->vertex2[2]), s->vertex3[2]) + LEVEL_BOUNDARY_MAX - 50;
        s32 maxZ = MAX(MAX(s->vertex1[2], s->vertex2[2]), s->vertex3[2]) + LEVEL_BOUNDARY_MAX + 50;

        s32 minCellX = MAX(0, minX / CELL_SIZE);
        s32 maxCellX = MIN(NUM_CELLS_INDEX, maxX / CELL_SIZE);
        s32 minCellZ = MAX(0, minZ / CELL_SIZE);
        s32 maxCellZ = MIN(NUM_CELLS_INDEX, maxZ / CELL_SIZE);

        for (s32 cz = minCellZ; cz <= maxCellZ; cz++) {
            for (s32 cx = minCellX; cx <= maxCellX; cx++) {
                if (nodeIdx >= sGtNumNodesCap) { break; }
                struct SurfaceNode *n = &sGtNodes[nodeIdx++];
                n->surface = s;
                // With fixCollisionBugs = TRUE, find_floor_from_list & find_ceil_from_list
                // scan the entire cell list to pick the exact highest floor / lowest ceiling,
                // so O(1) head insertion is both 100x faster and 100% exact!
                struct SurfaceNode *head = &gStaticSurfacePartition[cz][cx][listIndex];
                n->next = head->next;
                head->next = n;
            }
        }
    }

    gSurfacesAllocated += (s32)sGtNumSurfaces;
    gSurfaceNodesAllocated += (s32)nodeIdx;
}

bool gt_campus_find_water_level(f32 x, f32 z, f32 *outWaterLevel) {
    if (gCurrLevelNum != LEVEL_CASTLE_GROUNDS || sGtNumWaterBoxes == 0 || !sGtWaterBoxes) {
        return false;
    }
    for (u32 i = 0; i < sGtNumWaterBoxes; i++) {
        const struct GtWaterBox *wb = &sGtWaterBoxes[i];
        if (x > (f32)wb->minX && x < (f32)wb->maxX && z > (f32)wb->minZ && z < (f32)wb->maxZ) {
            *outWaterLevel = (f32)wb->waterY;
            return true;
        }
    }
    return false;
}

Gfx *geo_gt_campus_render(s32 callContext, struct GraphNode *node, UNUSED void *context) {
    if (callContext != GEO_CONTEXT_RENDER) { return NULL; }
    gt_campus_ensure_loaded();
    if (sGtNumChunks == 0 || !sGtChunks) { return NULL; }

    // Ensure crisp 0.8m near plane and 9.8km far plane for full campus + Atlanta skyline vista!
    gOverrideNear = 80.0f;
    gOverrideFar  = 980000.0f;

    struct GraphNodeGenerated *gen = (struct GraphNodeGenerated *)node;
    gen->fnNode.node.flags = (gen->fnNode.node.flags & 0xFF) | (LAYER_OPAQUE << 8);

    Vec3f camPos = { gLakituState.pos[0], gLakituState.pos[1], gLakituState.pos[2] };
    Vec3f camFwd = {
        gLakituState.focus[0] - camPos[0],
        gLakituState.focus[1] - camPos[1],
        gLakituState.focus[2] - camPos[2]
    };
    f32 fwdLen = sqrtf(camFwd[0] * camFwd[0] + camFwd[1] * camFwd[1] + camFwd[2] * camFwd[2]);
    if (fwdLen > 0.001f) {
        camFwd[0] /= fwdLen;
        camFwd[1] /= fwdLen;
        camFwd[2] /= fwdLen;
    } else {
        camFwd[0] = 0.0f; camFwd[1] = 0.0f; camFwd[2] = -1.0f;
    }

    // First pass: collect visible chunk indices
    static u32 *sVisibleIds = NULL;
    static u32 sVisibleCap = 0;
    if (sVisibleCap < sGtNumChunks) {
        free(sVisibleIds);
        sVisibleCap = sGtNumChunks;
        sVisibleIds = (u32 *)malloc(sVisibleCap * sizeof(u32));
    }

    u32 visCount = 0;
    for (u32 i = 0; i < sGtNumChunks; i++) {
        const struct GtChunk *ch = &sGtChunks[i];
        f32 dx = ch->cx - camPos[0];
        f32 dy = ch->cy - camPos[1];
        f32 dz = ch->cz - camPos[2];
        f32 distSq = dx * dx + dy * dy + dz * dz;
        f32 maxD = ch->maxDrawDist + ch->radius;
        if (distSq > maxD * maxD) { continue; }

        f32 dist = sqrtf(distSq);
        if (dist > ch->radius + 12000.0f) {
            // Generous widescreen frustum cone check
            f32 dotFwd = dx * camFwd[0] + dy * camFwd[1] + dz * camFwd[2];
            if (dotFwd + ch->radius < 0.42f * dist) {
                continue;
            }
        }
        sVisibleIds[visCount++] = i;
    }

    Gfx *head = alloc_display_list((visCount + 16) * sizeof(Gfx));
    if (!head) { return NULL; }
    Gfx *dl = head;

    gDPPipeSync(dl++);
    gDPSetCycleType(dl++, G_CYC_1CYCLE);
    gDPSetRenderMode(dl++, G_RM_AA_ZB_OPA_SURF, G_RM_AA_ZB_OPA_SURF2);
    gDPSetTexturePersp(dl++, G_TP_PERSP);
    gDPSetTextureFilter(dl++, G_TF_BILERP);
    gSPSetLights1(dl++, sGtSunLight);
    gSPClearGeometryMode(dl++, 0xFFFFFFFF);
    gSPSetGeometryMode(dl++, G_ZBUFFER | G_SHADE | G_SHADING_SMOOTH | G_CULL_BACK | G_LIGHTING | G_PACKED_NORMALS_EXT);

    for (u32 v = 0; v < visCount; v++) {
        gSPDisplayList(dl++, sGtChunks[sVisibleIds[v]].dl);
    }

    // Restore clean vanilla SM64 RSP/RDP state so Mario & UI render normally!
    gSPTexture(dl++, 0xFFFF, 0xFFFF, 0, G_TX_RENDERTILE, G_OFF);
    gDPSetCombineMode(dl++, G_CC_SHADE, G_CC_SHADE);
    gSPClearGeometryMode(dl++, G_PACKED_NORMALS_EXT);
    gSPSetGeometryMode(dl++, G_ZBUFFER | G_SHADE | G_SHADING_SMOOTH | G_CULL_BACK | G_LIGHTING);
    gSPEndDisplayList(dl++);

    sGtFirstFrameRendered = 1;
    return head;
}

void gt_campus_get_spawn(f32 *outX, f32 *outY, f32 *outZ) {
    gt_campus_ensure_loaded();
    if (outX) *outX = sGtSpawnX;
    if (outY) *outY = sGtSpawnY;
    if (outZ) *outZ = sGtSpawnZ;
}

const char *gt_campus_get_current_zone_name(void) {
    f32 xm = gMarioStates[0].pos[0] / 100.0f;
    f32 zm = gMarioStates[0].pos[2] / 100.0f;
    const char *best = "GEORGIA TECH CAMPUS";
    f32 bestScore = 1e9f;
    for (u32 i = 0; i < sizeof(sGtZones) / sizeof(sGtZones[0]); i++) {
        f32 dx = xm - sGtZones[i].xm;
        f32 dz = zm - sGtZones[i].zm;
        f32 d = sqrtf(dx * dx + dz * dz);
        if (d <= sGtZones[i].radiusM && d < bestScore) {
            bestScore = d;
            best = sGtZones[i].name;
        }
    }
    return best;
}

GT_EXPORT void gt_campus_warp_to_meters(f32 xm, f32 zm, f32 lookXm, f32 lookZm) {
    if (!gMarioStates[0].marioObj) { return; }
    f32 wx = xm * 100.0f;
    f32 wz = zm * 100.0f;
    struct Surface *floor = NULL;
    // Probe high to land cleanly on plazas/bridges/terraces/ground
    f32 fy = find_floor(wx, 18000.0f, wz, &floor);
    if (!floor || fy <= gLevelValues.floorLowerLimit + 10.0f) {
        fy = sGtSpawnY;
    }
    gMarioStates[0].pos[0] = wx;
    gMarioStates[0].pos[1] = fy + 100.0f;
    gMarioStates[0].pos[2] = wz;
    gMarioStates[0].vel[0] = 0.0f;
    gMarioStates[0].vel[1] = 0.0f;
    gMarioStates[0].vel[2] = 0.0f;
    gMarioStates[0].forwardVel = 0.0f;

    f32 dx = lookXm - xm;
    f32 dz = lookZm - zm;
    if (dx * dx + dz * dz > 0.01f) {
        s16 faceYaw = atan2s(dz, dx);
        gMarioStates[0].faceAngle[1] = faceYaw;
        gMarioStates[0].marioObj->header.gfx.angle[1] = faceYaw;
        gNewCamera.yaw = -faceYaw - 0x4000;
        gNewCamera.tilt = 1100;
        gNewCamera.yawAccel = 0.0f;
        gNewCamera.tiltAccel = 0.0f;
    }

    set_mario_action(&gMarioStates[0], ACT_FREEFALL, 0);
}

GT_EXPORT f32 gt_campus_get_mario_x_meters(void) { return gMarioStates[0].pos[0] / 100.0f; }
GT_EXPORT f32 gt_campus_get_mario_y_meters(void) { return gMarioStates[0].pos[1] / 100.0f; }
GT_EXPORT f32 gt_campus_get_mario_z_meters(void) { return gMarioStates[0].pos[2] / 100.0f; }
GT_EXPORT const char *gt_campus_get_zone_js(void) { return gt_campus_get_current_zone_name(); }
GT_EXPORT s32 gt_campus_is_rendered(void) { return sGtFirstFrameRendered; }

void gt_campus_update(void) {
    if (gCurrLevelNum != LEVEL_CASTLE_GROUNDS || !gMarioStates[0].marioObj) { return; }
    // Safety floor recovery if Mario ever falls below campus lower limit
    if (gMarioStates[0].pos[1] < -12000.0f) {
        gMarioStates[0].pos[0] = sGtSpawnX;
        gMarioStates[0].pos[1] = sGtSpawnY + 200.0f;
        gMarioStates[0].pos[2] = sGtSpawnZ;
        gMarioStates[0].vel[0] = gMarioStates[0].vel[1] = gMarioStates[0].vel[2] = 0.0f;
        gMarioStates[0].forwardVel = 0.0f;
        gMarioStates[0].health = 0x880;
        set_mario_action(&gMarioStates[0], ACT_FREEFALL, 0);
    }
}
