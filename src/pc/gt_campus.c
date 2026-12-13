#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include <ultra64.h>
#include "sm64.h"
#include "game/area.h"
#include "game/camera.h"
#include "game/level_update.h"
#include "game/mario.h"
#include "game/sound_init.h"
#include "engine/math_util.h"
#include "pc/configfile.h"
#include "pc/djui/djui.h"
#include "pc/djui/djui_panel.h"
#include "pc/gt_campus.h"

#define GT_LAYER_MASK 0xFF00

static int sLoaded = FALSE;
static s16 sSpawnX = 0;
static s16 sSpawnY = 800;
static s16 sSpawnZ = 0;
static s16 sSpawnYaw = 0;
static Vtx *sVerts = NULL;
static Gfx *sDisplayList = NULL;
static s16 *sCollision = NULL;

static u16 read_u16(const u8 *p) {
    return (u16) p[0] | ((u16) p[1] << 8);
}

static u32 read_u32(const u8 *p) {
    return (u32) p[0] | ((u32) p[1] << 8) | ((u32) p[2] << 16) | ((u32) p[3] << 24);
}

static s16 read_s16(const u8 *p) {
    return (s16) read_u16(p);
}

static u8 *read_whole_file(const char *name, size_t *outSize) {
    static const char *patterns[] = {
        "/gt-campus/%s",
        "gt-campus/%s",
        "./gt-campus/%s",
        NULL,
    };
    char path[512];

    for (int i = 0; patterns[i] != NULL; i++) {
        FILE *file;
        long length;
        u8 *data;

        snprintf(path, sizeof(path), patterns[i], name);
        file = fopen(path, "rb");
        if (file == NULL) {
            continue;
        }
        if (fseek(file, 0, SEEK_END) != 0) {
            fclose(file);
            continue;
        }
        length = ftell(file);
        if (length <= 0) {
            fclose(file);
            continue;
        }
        if (fseek(file, 0, SEEK_SET) != 0) {
            fclose(file);
            continue;
        }
        data = (u8 *) malloc((size_t) length);
        if (data == NULL) {
            fclose(file);
            printf("gt campus: out of memory reading %s\n", path);
            return NULL;
        }
        if (fread(data, 1, (size_t) length, file) != (size_t) length) {
            free(data);
            fclose(file);
            continue;
        }
        fclose(file);
        *outSize = (size_t) length;
        printf("gt campus: opened %s (%ld bytes)\n", path, length);
        return data;
    }

    printf("gt campus: could not open %s\n", name);
    return NULL;
}

static void apply_mario_spawn(void) {
    for (s32 i = 0; i < MAX_PLAYERS; i++) {
        gPlayerSpawnInfos[i].startPos[0] = sSpawnX;
        gPlayerSpawnInfos[i].startPos[1] = sSpawnY;
        gPlayerSpawnInfos[i].startPos[2] = sSpawnZ;
        gPlayerSpawnInfos[i].startAngle[1] = sSpawnYaw;
    }
}

static void apply_warp_spawn(void) {
    struct SpawnInfo *info = gCurrentArea->objectSpawnInfos;
    // Keep the airborne-warp hitbox under the floor so standing on the spawn
    // does not immediately retrigger it. Death still returns to this point,
    // and Mario falls onto the campus floor.
    s16 warpY = (s16) (sSpawnY - 400);
    while (info != NULL) {
        info->startPos[0] = sSpawnX;
        info->startPos[1] = warpY;
        info->startPos[2] = sSpawnZ;
        info = info->next;
    }
}

static int load_collision(void) {
    size_t size = 0;
    u8 *data = read_whole_file("campus.col", &size);
    u32 words;
    s16 *col;

    if (data == NULL) {
        return FALSE;
    }
    if (size < 8 || memcmp(data, "GTCL", 4) != 0) {
        printf("gt campus: collision header is not GTCL\n");
        free(data);
        return FALSE;
    }
    words = read_u32(data + 4);
    if (words == 0 || 8 + (size_t) words * 2 > size) {
        printf("gt campus: collision length %u does not fit the file\n", words);
        free(data);
        return FALSE;
    }
    if (read_u16(data + 8) != 0x0040) {
        printf("gt campus: collision does not start with vertex load\n");
        free(data);
        return FALSE;
    }
    col = (s16 *) malloc(words * sizeof(s16));
    if (col == NULL) {
        free(data);
        return FALSE;
    }
    for (u32 i = 0; i < words; i++) {
        col[i] = read_s16(data + 8 + i * 2);
    }
    free(data);
    sCollision = col;
    printf("gt campus: collision %u words\n", words);
    return TRUE;
}

static int walk_batches(const u8 *data, size_t size, u32 nbatch, u32 *outVerts, u32 *outGfx, int build) {
    size_t cursor = 20;
    u32 vertBase = 0;
    u32 gfxCount = 3;
    Gfx *dl = sDisplayList;

    if (build) {
        gDPSetCombineMode(dl++, G_CC_SHADE, G_CC_SHADE);
        gSPLoadGeometryMode(dl++, G_ZBUFFER | G_SHADE | G_SHADING_SMOOTH);
        gDPSetRenderMode(dl++, G_RM_AA_ZB_OPA_SURF, G_RM_AA_ZB_OPA_SURF2);
    }

    for (u32 batch = 0; batch < nbatch; batch++) {
        u8 r, g, b, a;
        u16 nvert, ntri;
        u32 vstart;

        if (cursor + 8 > size) {
            printf("gt campus: mesh ended inside batch %u\n", batch);
            return FALSE;
        }
        r = data[cursor];
        g = data[cursor + 1];
        b = data[cursor + 2];
        a = data[cursor + 3];
        nvert = read_u16(data + cursor + 4);
        ntri = read_u16(data + cursor + 6);
        cursor += 8;
        if (nvert > 56 || cursor + (size_t) nvert * 6 + (size_t) ntri * 3 > size) {
            printf("gt campus: bad batch %u verts %u tris %u\n", batch, nvert, ntri);
            return FALSE;
        }
        vstart = vertBase;
        if (build && nvert > 0 && ntri > 0) {
            for (u16 v = 0; v < nvert; v++) {
                Vtx *vtx = &sVerts[vstart + v];
                const u8 *vp = data + cursor + (size_t) v * 6;
                vtx->v.ob[0] = (float) read_s16(vp);
                vtx->v.ob[1] = (float) read_s16(vp + 2);
                vtx->v.ob[2] = (float) read_s16(vp + 4);
                vtx->v.flag = 0;
                vtx->v.tc[0] = 0;
                vtx->v.tc[1] = 0;
                vtx->v.cn[0] = r;
                vtx->v.cn[1] = g;
                vtx->v.cn[2] = b;
                vtx->v.cn[3] = a;
            }
            gSPVertex(dl++, &sVerts[vstart], nvert, 0);
            gfxCount++;
            for (u16 t = 0; t < ntri; ) {
                const u8 *ip = data + cursor + (size_t) nvert * 6 + (size_t) t * 3;
                u8 i0 = ip[0];
                u8 i1 = ip[1];
                u8 i2 = ip[2];
                if (i0 >= nvert || i1 >= nvert || i2 >= nvert) {
                    t++;
                    continue;
                }
                if (t + 1 < ntri) {
                    const u8 *ip2 = ip + 3;
                    u8 j0 = ip2[0];
                    u8 j1 = ip2[1];
                    u8 j2 = ip2[2];
                    if (j0 < nvert && j1 < nvert && j2 < nvert) {
                        gSP2Triangles(dl++, i0, i1, i2, 0, j0, j1, j2, 0);
                        gfxCount++;
                        t = (u16) (t + 2);
                        continue;
                    }
                }
                gSP1Triangle(dl++, i0, i1, i2, 0);
                gfxCount++;
                t++;
            }
        } else if (nvert > 0 && ntri > 0) {
            gfxCount += 1;
            gfxCount += (ntri + 1) / 2;
        }
        cursor += (size_t) nvert * 6 + (size_t) ntri * 3;
        vertBase += nvert;
    }

    if (build) {
        gSPEndDisplayList(dl++);
    }
    gfxCount++;
    *outVerts = vertBase;
    *outGfx = gfxCount;
    return TRUE;
}

static int load_mesh(void) {
    size_t size = 0;
    u8 *data = read_whole_file("campus.mesh", &size);
    u32 version;
    u32 nbatch;
    u32 nverts = 0;
    u32 ngfx = 0;

    if (data == NULL) {
        return FALSE;
    }
    if (size < 20 || memcmp(data, "GTCM", 4) != 0) {
        printf("gt campus: mesh header is not GTCM\n");
        free(data);
        return FALSE;
    }
    version = read_u32(data + 4);
    if (version != 1) {
        printf("gt campus: mesh version %u\n", version);
        free(data);
        return FALSE;
    }
    sSpawnX = read_s16(data + 8);
    sSpawnY = read_s16(data + 10);
    sSpawnZ = read_s16(data + 12);
    sSpawnYaw = read_s16(data + 14);
    nbatch = read_u32(data + 16);
    if (!walk_batches(data, size, nbatch, &nverts, &ngfx, FALSE)) {
        free(data);
        return FALSE;
    }
    sVerts = (Vtx *) calloc(nverts + 1, sizeof(Vtx));
    sDisplayList = (Gfx *) calloc(ngfx + 8, sizeof(Gfx));
    if (sVerts == NULL || sDisplayList == NULL) {
        printf("gt campus: out of memory for %u verts and %u commands\n", nverts, ngfx);
        free(data);
        return FALSE;
    }
    if (!walk_batches(data, size, nbatch, &nverts, &ngfx, TRUE)) {
        free(data);
        return FALSE;
    }
    free(data);
    printf("gt campus: mesh spawn %d %d %d yaw %d, %u verts\n", sSpawnX, sSpawnY, sSpawnZ, sSpawnYaw, nverts);
    return TRUE;
}

static void ensure_loaded(void) {
    if (sLoaded) {
        return;
    }
    if (!load_mesh() || !load_collision()) {
        printf("gt campus: pack failed to load\n");
        return;
    }
    sLoaded = TRUE;
}

void gt_campus_on_area_load(void) {
    ensure_loaded();
    if (!sLoaded || gCurrentArea == NULL) {
        return;
    }
    gCurrentArea->terrainData = sCollision;
    gCurrentArea->macroObjects = NULL;
    apply_mario_spawn();
    apply_warp_spawn();
}

int gt_campus_menu_pose(void) {
    if (!sLoaded || gMarioState == NULL) {
        return FALSE;
    }
    vec3f_set(gMarioState->pos, sSpawnX, sSpawnY, sSpawnZ);
    gMarioState->faceAngle[1] = sSpawnYaw;
    gMarioState->vel[0] = 0;
    gMarioState->vel[1] = 0;
    gMarioState->vel[2] = 0;
    gMarioState->forwardVel = 0;
    vec3f_set(gLakituState.curPos, sSpawnX, sSpawnY + 320, sSpawnZ + 900);
    vec3f_set(gLakituState.goalPos, sSpawnX, sSpawnY + 320, sSpawnZ + 900);
    gLakituState.nextYaw = (s16) (sSpawnYaw + 0x8000);
    if (gMarioState->marioObj != NULL) {
        gMarioState->marioObj->oPosX = sSpawnX;
        gMarioState->marioObj->oPosY = sSpawnY;
        gMarioState->marioObj->oPosZ = sSpawnZ;
        gMarioState->marioObj->oFaceAngleYaw = sSpawnYaw;
    }
    return TRUE;
}

void gt_campus_autoboot(void) {
#ifdef __EMSCRIPTEN__
    static int sBooted = FALSE;
    if (!sLoaded || gCurrentArea == NULL) {
        return;
    }
    if (gCurrLevelNum != LEVEL_CASTLE_GROUNDS || gMarioState == NULL || gMarioState->marioObj == NULL) {
        return;
    }
    if (!sBooted) {
        if (configLanguage[0] == '\0') {
            snprintf(configLanguage, MAX_CONFIG_STRING, "%s", "English");
        }
        djui_panel_shutdown();
        gt_campus_menu_pose();
        set_mario_action(gMarioState, ACT_IDLE, 0);
        if (gCurrentArea != NULL) {
            set_background_music(gCurrentArea->musicParam, gCurrentArea->musicParam2, 0);
        }
        sBooted = TRUE;
        printf("gt campus: playable at %d %d %d\n", sSpawnX, sSpawnY, sSpawnZ);
    }
#endif
}

Gfx *geo_gt_campus_render(s32 callContext, struct GraphNode *node, UNUSED void *context) {
    if (node != NULL) {
        node->flags = (s16) ((node->flags & ~GT_LAYER_MASK) | (LAYER_OPAQUE << 8));
    }
    if (callContext != GEO_CONTEXT_RENDER) {
        return NULL;
    }
    ensure_loaded();
    return sLoaded ? sDisplayList : NULL;
}
