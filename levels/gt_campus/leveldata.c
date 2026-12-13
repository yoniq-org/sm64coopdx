#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <zlib.h>
#include <ultra64.h>

#ifdef TARGET_WEB
#include <GLES3/gl3.h>
#include <emscripten/emscripten.h>
#endif

#include "sm64.h"
#include "surface_terrains.h"
#include "make_const_nonconst.h"
#include "engine/surface_load.h"
#include "engine/math_util.h"
#include "engine/graph_node.h"
#include "game/rendering_graph_node.h"
#include "game/camera.h"
#include "game/level_update.h"
#include "game/area.h"
#include "game/hardcoded.h"
#include "game/memory.h"
#include "levels/gt_campus/header.h"

const Collision gt_campus_dummy_collision[] = {
    COL_INIT(),
    COL_VERTEX_INIT(4),
    COL_VERTEX(-100, -32000, -100),
    COL_VERTEX(-100, -32000,  100),
    COL_VERTEX( 100, -32000,  100),
    COL_VERTEX( 100, -32000, -100),
    COL_TRI_INIT(SURFACE_DEFAULT, 2),
    COL_TRI(0, 1, 2),
    COL_TRI(0, 2, 3),
    COL_TRI_STOP(),
    COL_END(),
};

typedef struct {
    s16 ob[3];
    u16 flag;
    s16 tc[2];
    u8  cn[4];
} GTCVtx;
_Static_assert(sizeof(GTCVtx) == 16, "GTCVtx must match packed 16-byte vertex record");

typedef struct {
    u16 w, h;
    u8 log2W, log2H, hasAlpha;
    u8 *rgba32;
} GTCTexture;

#ifdef TARGET_WEB
typedef struct {
    u16 texId;
    u8 cms, cmt;
    u8 twoSided;
    u8 mode; // 0 = vtx color only, 1 = modulate rgb opaque, 2 = modulate rgba cutout
    u32 indexOffset;
    u32 indexCount;
} GTCGLBatch;
#endif

typedef struct {
    f32 ox, oy, oz;
    f32 minX, minY, minZ;
    f32 maxX, maxY, maxZ;
    f32 maxDist;
    u32 rawOffset;
    u32 nOp, nAl;
#ifdef TARGET_WEB
    GLuint vaoOp, vboOp, iboOp;
    GLuint vaoAl, vboAl, iboAl;
    GTCGLBatch *opBatches;
    GTCGLBatch *alBatches;
    u16 numOpDraws, numAlDraws;
    bool builtOp, builtAl;
#endif
} GTCChunk;

static bool sLoaded = false;
static bool sLoadFailed = false;
static u8 *sRawData = NULL;
static u32 sNumTextures = 0;
static GTCTexture *sTextures = NULL;
static u32 sNumChunks = 0;
static GTCChunk *sChunks = NULL;
static const GTCVtx *sVtxPool = NULL;
static const u8 *sTriIdx = NULL;
static u32 sNumTriIdx = 0;
static const u8 *sColBase = NULL;
static u32 sNumColliders = 0;
static f32 sSpawnYCm = 30.0f;

static inline u16 rd_u16(const u8 *p) { u16 v; memcpy(&v, p, 2); return v; }
static inline u32 rd_u32(const u8 *p) { u32 v; memcpy(&v, p, 4); return v; }
static inline s32 rd_s32(const u8 *p) { s32 v; memcpy(&v, p, 4); return v; }
static inline f32 rd_f32(const u8 *p) { f32 v; memcpy(&v, p, 4); return v; }

static bool gt_campus_ensure_loaded(void) {
    if (sLoaded) { return true; }
    if (sLoadFailed) { return false; }

    static const char *paths[] = { "/gt_campus.bin", "gt_campus.bin", "/user/gt_campus.bin" };
    FILE *f = NULL;
    const char *openedPath = NULL;
    for (u32 i = 0; i < 3; i++) {
        f = fopen(paths[i], "rb");
        if (f != NULL) {
            openedPath = paths[i];
            break;
        }
    }
    if (f == NULL) {
        fprintf(stderr, "[GT_CAMPUS] Could not open gt_campus.bin\n");
        sLoadFailed = true;
        return false;
    }

    u8 hdr[12];
    if (fread(hdr, 1, 12, f) != 12 || memcmp(hdr, "GTCZ", 4) != 0) {
        fprintf(stderr, "[GT_CAMPUS] Invalid gt_campus.bin header\n");
        fclose(f);
        sLoadFailed = true;
        return false;
    }

    u32 uncompLen = rd_u32(hdr + 4);
    u32 compLen = rd_u32(hdr + 8);
    sRawData = (u8 *) malloc(uncompLen);
    if (sRawData == NULL) {
        fprintf(stderr, "[GT_CAMPUS] OOM allocating %u bytes\n", uncompLen);
        fclose(f);
        sLoadFailed = true;
        return false;
    }

    const u32 IN_CHUNK = 1U << 20;
    u8 *inBuf = (u8 *) malloc(IN_CHUNK);
    if (inBuf == NULL) {
        free(sRawData); sRawData = NULL;
        fclose(f);
        sLoadFailed = true;
        return false;
    }

    z_stream strm;
    memset(&strm, 0, sizeof(strm));
    if (inflateInit(&strm) != Z_OK) {
        free(inBuf); free(sRawData); sRawData = NULL;
        fclose(f);
        sLoadFailed = true;
        return false;
    }

    u32 compRemaining = compLen;
    u32 outOffset = 0;
    int zret = Z_OK;
    while (zret != Z_STREAM_END) {
        if (strm.avail_in == 0 && compRemaining > 0) {
            u32 toRead = compRemaining < IN_CHUNK ? compRemaining : IN_CHUNK;
            size_t got = fread(inBuf, 1, toRead, f);
            if (got == 0) { zret = Z_DATA_ERROR; break; }
            strm.next_in = inBuf;
            strm.avail_in = (uInt) got;
            compRemaining -= (u32) got;
        }
        strm.next_out = sRawData + outOffset;
        strm.avail_out = uncompLen - outOffset;
        uInt prevAvailOut = strm.avail_out;
        zret = inflate(&strm, Z_NO_FLUSH);
        outOffset += prevAvailOut - strm.avail_out;
        if (zret != Z_OK && zret != Z_STREAM_END) { break; }
        if (strm.avail_in == 0 && compRemaining == 0 && zret != Z_STREAM_END) { break; }
    }
    inflateEnd(&strm);
    free(inBuf);
    fclose(f);

    if (zret != Z_STREAM_END || outOffset != uncompLen || memcmp(sRawData, "GTC1", 4) != 0) {
        fprintf(stderr, "[GT_CAMPUS] Zlib inflate/magic error (zret=%d out=%u/%u)\n", zret, outOffset, uncompLen);
        free(sRawData); sRawData = NULL;
        sLoadFailed = true;
        return false;
    }

#ifdef TARGET_WEB
    if (openedPath != NULL) {
        remove(openedPath);
    }
#endif

    // Parse GTC1 32B header
    sNumTextures  = rd_u32(sRawData + 4);
    sNumChunks    = rd_u32(sRawData + 8);
    sNumColliders = rd_u32(sRawData + 12);
    u32 numVerts  = rd_u32(sRawData + 16);
    sNumTriIdx    = rd_u32(sRawData + 20);
    sSpawnYCm     = rd_f32(sRawData + 24);
    u32 totalSubBatches = rd_u32(sRawData + 28);

    u32 off = 32;
    const u8 *texHdrBase = sRawData + off;
    off += sNumTextures * 12;

    u8 *texPixBase = sRawData + off;
    u32 totalTexBytes = 0;
    sTextures = (GTCTexture *) calloc(sNumTextures, sizeof(GTCTexture));
    for (u32 i = 0; i < sNumTextures; i++) {
        const u8 *th = texHdrBase + i * 12;
        u16 w = rd_u16(th + 0);
        u16 h = rd_u16(th + 2);
        u32 byteOff = rd_u32(th + 8);
        sTextures[i].w = w;
        sTextures[i].h = h;
        sTextures[i].log2W = th[4];
        sTextures[i].log2H = th[5];
        sTextures[i].hasAlpha = th[6];
        sTextures[i].rgba32 = texPixBase + byteOff;
        u32 endByte = byteOff + (u32) w * (u32) h * 4U;
        if (endByte > totalTexBytes) { totalTexBytes = endByte; }
    }
    off += totalTexBytes;

    u32 chunkStreamOff = off;
    u32 tmpOff = chunkStreamOff;
    for (u32 c = 0; c < sNumChunks; c++) {
        u32 nOp = rd_u32(sRawData + tmpOff + 40);
        u32 nAl = rd_u32(sRawData + tmpOff + 44);
        tmpOff += 48 + (nOp + nAl) * 16;
    }

    sVtxPool = (const GTCVtx *) (sRawData + tmpOff);
    tmpOff += numVerts * 16;

    sTriIdx = sRawData + tmpOff;
    tmpOff += (sNumTriIdx + 3U) & ~3U;

    sColBase = sRawData + tmpOff;

    sChunks = (GTCChunk *) calloc(sNumChunks, sizeof(GTCChunk));
    tmpOff = chunkStreamOff;
    for (u32 c = 0; c < sNumChunks; c++) {
        const u8 *cp = sRawData + tmpOff;
        GTCChunk *ch = &sChunks[c];
        ch->ox = rd_f32(cp + 0);   ch->oy = rd_f32(cp + 4);   ch->oz = rd_f32(cp + 8);
        ch->minX = rd_f32(cp + 12); ch->minY = rd_f32(cp + 16); ch->minZ = rd_f32(cp + 20);
        ch->maxX = rd_f32(cp + 24); ch->maxY = rd_f32(cp + 28); ch->maxZ = rd_f32(cp + 32);
        ch->maxDist = rd_f32(cp + 36);
        ch->nOp = rd_u32(cp + 40);
        ch->nAl = rd_u32(cp + 44);
        ch->rawOffset = tmpOff + 48;
        tmpOff += 48 + (ch->nOp + ch->nAl) * 16;
    }

    printf("[GT_CAMPUS] Loaded textures:%u chunks:%u batches:%u verts:%u tris:%u colliders:%u spawnY:%.1f\n",
           sNumTextures, sNumChunks, totalSubBatches, numVerts, sNumTriIdx / 3U, sNumColliders, sSpawnYCm);
    sLoaded = true;
    return true;
}

void gt_campus_register_surfaces(void) {
    if (!gt_campus_ensure_loaded()) {
        return;
    }
    for (u32 i = 0; i < sNumColliders; i++) {
        const u8 *cp = sColBase + i * 40;
        Vec3i v1 = { rd_s32(cp + 0),  rd_s32(cp + 4),  rd_s32(cp + 8) };
        Vec3i v2 = { rd_s32(cp + 12), rd_s32(cp + 16), rd_s32(cp + 20) };
        Vec3i v3 = { rd_s32(cp + 24), rd_s32(cp + 28), rd_s32(cp + 32) };
        s16 surfType = (s16) rd_u16(cp + 36);
        s8 flags = (s8) cp[38];
        surface_load_static_tri_s32(v1, v2, v3, surfType, flags, 0, 0);
    }
    gNumStaticSurfaces = gSurfacesAllocated;
    gNumStaticSurfaceNodes = gSurfaceNodesAllocated;
    printf("[GT_CAMPUS] Registered %u static colliders (pool: %d/%d surfaces, %d/%d nodes)\n",
           sNumColliders, gSurfacesAllocated, SURFACE_POOL_SIZE, gSurfaceNodesAllocated, SURFACE_NODE_POOL_SIZE);
}

s32 gt_campus_init_level(UNUSED s16 arg0, UNUSED s32 arg1) {
    if (gt_campus_ensure_loaded()) {
        s16 spawnY = (s16) (sSpawnYCm + 45.0f);
        for (s32 i = 0; i < MAX_PLAYERS; i++) {
            gPlayerSpawnInfos[i].startPos[0] = 450;
            gPlayerSpawnInfos[i].startPos[1] = spawnY;
            gPlayerSpawnInfos[i].startPos[2] = 450;
        }
    }
    gOverrideNear = 60.0f;
    gOverrideFar = 600000.0f;
    gLevelValues.cellHeightLimit = 50000;
    gLevelValues.floorLowerLimit = -11000;
    gLevelValues.floorLowerLimitMisc = -11000;
    gLevelValues.floorLowerLimitShadow = -11000;
    return 0;
}

#ifdef TARGET_WEB
// ---- Direct WebGL2 / OpenGL ES 3 Static VBO Renderer ----
static bool sGlInited = false;
static GLuint sProg = 0;
static GLint uLocMP = -1;
static GLint uLocChunkOffset = -1;
static GLint uLocXAdjust = -1;
static GLint uLocTexInvSize = -1;
static GLint uLocTex = -1;
static GLint uLocMode = -1;
static GLint uLocFogColor = -1;
static GLint uLocFogStart = -1;
static GLint uLocFogEnd = -1;
static GLuint sSamplers[9]; // [wrapS 0..2][wrapT 0..2]
static GLuint *sGlTex = NULL;
static u32 sGlTexUploaded = 0;

typedef struct {
    u32 idx;
    f32 dSq;
} VisChunk;
static VisChunk *sVisList = NULL;

typedef struct {
    u16 texId;
    u8 cms, cmt;
    u8 twoSided;
    u8 mode;
    u8 numVerts;
    u16 numTris;
    u32 firstVert;
    u32 firstTriIdx;
} RawBatchSort;

static int cmp_raw_batch(const void *a, const void *b) {
    const RawBatchSort *x = (const RawBatchSort *) a;
    const RawBatchSort *y = (const RawBatchSort *) b;
    if (x->mode != y->mode) return (int) x->mode - (int) y->mode;
    if (x->twoSided != y->twoSided) return (int) x->twoSided - (int) y->twoSided;
    if (x->texId != y->texId) return (int) x->texId - (int) y->texId;
    if (x->cms != y->cms) return (int) x->cms - (int) y->cms;
    return (int) x->cmt - (int) y->cmt;
}

static int cmp_vis_chunk(const void *a, const void *b) {
    const VisChunk *x = (const VisChunk *) a;
    const VisChunk *y = (const VisChunk *) b;
    if (x->dSq < y->dSq) return -1;
    if (x->dSq > y->dSq) return 1;
    return 0;
}

static inline int cm_to_idx(u8 cm) {
    if (cm & 2) return 2; // GL_CLAMP_TO_EDGE
    if (cm & 1) return 1; // GL_MIRRORED_REPEAT
    return 0;             // GL_REPEAT
}

static GLuint compile_gl_shader(GLenum type, const char *src) {
    GLuint s = glCreateShader(type);
    glShaderSource(s, 1, &src, NULL);
    glCompileShader(s);
    GLint ok = 0;
    glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
    if (!ok) {
        char logBuf[512];
        glGetShaderInfoLog(s, sizeof(logBuf), NULL, logBuf);
        fprintf(stderr, "[GT_CAMPUS] GL shader compile error: %s\n", logBuf);
    }
    return s;
}

static void ensure_gl_init(void) {
    if (sGlInited) { return; }
    sGlInited = true;

    const char *vSrc =
        "#version 300 es\n"
        "layout(location = 0) in vec3 aPos;\n"
        "layout(location = 1) in vec2 aTc;\n"
        "layout(location = 2) in vec4 aCol;\n"
        "uniform mat4 uMP;\n"
        "uniform vec3 uChunkOffset;\n"
        "uniform float uXAdjust;\n"
        "uniform vec2 uTexInvSize;\n"
        "out vec2 vUv;\n"
        "out vec4 vCol;\n"
        "out float vDist;\n"
        "void main() {\n"
        "    vec4 wp = vec4(aPos + uChunkOffset, 1.0);\n"
        "    vec4 clip = uMP * wp;\n"
        "    clip.x *= uXAdjust;\n"
        "    gl_Position = clip;\n"
        "    vUv = ((aTc / 32.0) + 0.5) * uTexInvSize;\n"
        "    vCol = aCol;\n"
        "    vDist = clip.w;\n"
        "}\n";

    const char *fSrc =
        "#version 300 es\n"
        "precision highp float;\n"
        "uniform sampler2D uTex;\n"
        "uniform int uMode;\n"
        "uniform vec3 uFogColor;\n"
        "uniform float uFogStart;\n"
        "uniform float uFogEnd;\n"
        "in vec2 vUv;\n"
        "in vec4 vCol;\n"
        "in float vDist;\n"
        "out vec4 fragColor;\n"
        "void main() {\n"
        "    vec4 c;\n"
        "    if (uMode == 0) {\n"
        "        c = vCol;\n"
        "    } else {\n"
        "        vec4 t = texture(uTex, vUv);\n"
        "        if (uMode == 2 && t.a * vCol.a < 0.35) discard;\n"
        "        c = vec4(t.rgb * vCol.rgb, 1.0);\n"
        "    }\n"
        "    float fogF = clamp((vDist - uFogStart) / (uFogEnd - uFogStart), 0.0, 0.30);\n"
        "    c.rgb = mix(c.rgb, uFogColor, fogF);\n"
        "    fragColor = c;\n"
        "}\n";

    GLuint vs = compile_gl_shader(GL_VERTEX_SHADER, vSrc);
    GLuint fs = compile_gl_shader(GL_FRAGMENT_SHADER, fSrc);
    sProg = glCreateProgram();
    glAttachShader(sProg, vs);
    glAttachShader(sProg, fs);
    glLinkProgram(sProg);
    GLint linked = 0;
    glGetProgramiv(sProg, GL_LINK_STATUS, &linked);
    if (!linked) {
        char logBuf[512];
        glGetProgramInfoLog(sProg, sizeof(logBuf), NULL, logBuf);
        fprintf(stderr, "[GT_CAMPUS] GL program link error: %s\n", logBuf);
    }
    glDeleteShader(vs);
    glDeleteShader(fs);

    uLocMP          = glGetUniformLocation(sProg, "uMP");
    uLocChunkOffset = glGetUniformLocation(sProg, "uChunkOffset");
    uLocXAdjust     = glGetUniformLocation(sProg, "uXAdjust");
    uLocTexInvSize  = glGetUniformLocation(sProg, "uTexInvSize");
    uLocTex         = glGetUniformLocation(sProg, "uTex");
    uLocMode        = glGetUniformLocation(sProg, "uMode");
    uLocFogColor    = glGetUniformLocation(sProg, "uFogColor");
    uLocFogStart    = glGetUniformLocation(sProg, "uFogStart");
    uLocFogEnd      = glGetUniformLocation(sProg, "uFogEnd");

    static const GLint glWraps[3] = { GL_REPEAT, GL_MIRRORED_REPEAT, GL_CLAMP_TO_EDGE };
    glGenSamplers(9, sSamplers);
    for (int ws = 0; ws < 3; ws++) {
        for (int wt = 0; wt < 3; wt++) {
            GLuint smp = sSamplers[ws * 3 + wt];
            glSamplerParameteri(smp, GL_TEXTURE_WRAP_S, glWraps[ws]);
            glSamplerParameteri(smp, GL_TEXTURE_WRAP_T, glWraps[wt]);
            glSamplerParameteri(smp, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
            glSamplerParameteri(smp, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
        }
    }

    sGlTex = (GLuint *) calloc(sNumTextures, sizeof(GLuint));
    sVisList = (VisChunk *) malloc(sNumChunks * sizeof(VisChunk));
}

static GLuint get_or_upload_tex(u16 texId) {
    if (texId >= sNumTextures) { return 0; }
    if (sGlTex[texId] != 0) { return sGlTex[texId]; }
    const GTCTexture *t = &sTextures[texId];
    GLuint id = 0;
    glGenTextures(1, &id);
    glBindTexture(GL_TEXTURE_2D, id);
    glPixelStorei(GL_UNPACK_ALIGNMENT, 1);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA, t->w, t->h, 0, GL_RGBA, GL_UNSIGNED_BYTE, t->rgba32);
    glGenerateMipmap(GL_TEXTURE_2D);
    sGlTex[texId] = id;
    sGlTexUploaded++;
    return id;
}

static void build_chunk_gl(GTCChunk *ch, bool isAlpha) {
    if (isAlpha ? ch->builtAl : ch->builtOp) { return; }
    if (isAlpha) ch->builtAl = true; else ch->builtOp = true;

    u32 nBatches = isAlpha ? ch->nAl : ch->nOp;
    if (nBatches == 0) { return; }

    const u8 *batchesPtr = sRawData + ch->rawOffset + (isAlpha ? ch->nOp * 16 : 0);
    RawBatchSort *sorted = (RawBatchSort *) malloc(nBatches * sizeof(RawBatchSort));
    u32 totalVerts = 0;
    u32 totalTris = 0;
    for (u32 b = 0; b < nBatches; b++) {
        const u8 *bp = batchesPtr + b * 16;
        u16 texId = rd_u16(bp);
        u8 cms = bp[2], cmt = bp[3], flags = bp[4], nv = bp[5];
        u16 nt = rd_u16(bp + 6);
        sorted[b].texId = texId;
        sorted[b].cms = (u8) cm_to_idx(cms);
        sorted[b].cmt = (u8) cm_to_idx(cmt);
        sorted[b].twoSided = (flags & 1) ? 1 : 0;
        sorted[b].mode = (texId == 0xFFFF) ? 0 : ((flags & 2) ? 2 : 1);
        sorted[b].numVerts = nv;
        sorted[b].numTris = nt;
        sorted[b].firstVert = rd_u32(bp + 8);
        sorted[b].firstTriIdx = rd_u32(bp + 12);
        totalVerts += nv;
        totalTris += nt;
    }

    if (totalVerts == 0 || totalTris == 0) {
        free(sorted);
        return;
    }

    qsort(sorted, nBatches, sizeof(RawBatchSort), cmp_raw_batch);

    GTCVtx *vboBuf = (GTCVtx *) malloc(totalVerts * sizeof(GTCVtx));
    u32 *iboBuf = (u32 *) malloc(totalTris * 3U * sizeof(u32));
    GTCGLBatch *merged = (GTCGLBatch *) malloc(nBatches * sizeof(GTCGLBatch));

    u32 vCursor = 0;
    u32 iCursor = 0;
    u32 mCount = 0;

    for (u32 b = 0; b < nBatches; b++) {
        const RawBatchSort *sb = &sorted[b];
        if (mCount == 0 ||
            merged[mCount - 1].mode != sb->mode ||
            merged[mCount - 1].twoSided != sb->twoSided ||
            merged[mCount - 1].texId != sb->texId ||
            (sb->mode != 0 && (merged[mCount - 1].cms != sb->cms || merged[mCount - 1].cmt != sb->cmt))) {
            GTCGLBatch *g = &merged[mCount++];
            g->texId = sb->texId;
            g->cms = sb->cms;
            g->cmt = sb->cmt;
            g->twoSided = sb->twoSided;
            g->mode = sb->mode;
            g->indexOffset = iCursor;
            g->indexCount = 0;
        }
        memcpy(vboBuf + vCursor, sVtxPool + sb->firstVert, (size_t) sb->numVerts * sizeof(GTCVtx));
        const u8 *ti = sTriIdx + sb->firstTriIdx;
        u32 nt = sb->numTris;
        for (u32 t = 0; t < nt; t++) {
            iboBuf[iCursor++] = vCursor + ti[t * 3 + 0];
            iboBuf[iCursor++] = vCursor + ti[t * 3 + 1];
            iboBuf[iCursor++] = vCursor + ti[t * 3 + 2];
        }
        merged[mCount - 1].indexCount += nt * 3U;
        vCursor += sb->numVerts;
    }
    free(sorted);

    GTCGLBatch *shrunk = (GTCGLBatch *) realloc(merged, mCount * sizeof(GTCGLBatch));
    if (shrunk != NULL) { merged = shrunk; }

    GLuint vao = 0, vbo = 0, ibo = 0;
    glGenVertexArrays(1, &vao);
    glBindVertexArray(vao);
    glGenBuffers(1, &vbo);
    glBindBuffer(GL_ARRAY_BUFFER, vbo);
    glBufferData(GL_ARRAY_BUFFER, (GLsizeiptr) (vCursor * sizeof(GTCVtx)), vboBuf, GL_STATIC_DRAW);
    glGenBuffers(1, &ibo);
    glBindBuffer(GL_ELEMENT_ARRAY_BUFFER, ibo);
    glBufferData(GL_ELEMENT_ARRAY_BUFFER, (GLsizeiptr) (iCursor * sizeof(u32)), iboBuf, GL_STATIC_DRAW);

    glEnableVertexAttribArray(0);
    glVertexAttribPointer(0, 3, GL_SHORT, GL_FALSE, 16, (const void *) 0);
    glEnableVertexAttribArray(1);
    glVertexAttribPointer(1, 2, GL_SHORT, GL_FALSE, 16, (const void *) 8);
    glEnableVertexAttribArray(2);
    glVertexAttribPointer(2, 4, GL_UNSIGNED_BYTE, GL_TRUE, 16, (const void *) 12);

    glBindVertexArray(0);
    free(vboBuf);
    free(iboBuf);

    if (isAlpha) {
        ch->vaoAl = vao; ch->vboAl = vbo; ch->iboAl = ibo;
        ch->alBatches = merged; ch->numAlDraws = (u16) mCount;
    } else {
        ch->vaoOp = vao; ch->vboOp = vbo; ch->iboOp = ibo;
        ch->opBatches = merged; ch->numOpDraws = (u16) mCount;
    }
}

void gt_campus_gl_render(bool isAlpha, const float *mpMatrix, float xAdjustRatio) {
    if (!gt_campus_ensure_loaded() || sNumChunks == 0) { return; }
    ensure_gl_init();

    double tStart = emscripten_get_now();

    // Camera position for distance tiering & front-to-back sort
    f32 cx = gLakituState.pos[0], cy = gLakituState.pos[1], cz = gLakituState.pos[2];
    if (gCurGraphNodeCamera != NULL) {
        cx = gCurGraphNodeCamera->pos[0];
        cy = gCurGraphNodeCamera->pos[1];
        cz = gCurGraphNodeCamera->pos[2];
    }

    // Extract 6 exact world-space frustum planes from MP_matrix * xAdjust
    // Note: C Mat4 is column-major wrt MP_matrix[row][col]: mp[col*4 + row]? No:
    // gfx_pc.c computes clip.y = v[0]*mp[0*4+1] + v[1]*mp[1*4+1] + v[2]*mp[2*4+1] + mp[3*4+1]
    // Wait: column vector of MP^T is row of GLSL clip = [mp[0], mp[4], mp[8], mp[12]]
    const f32 x0 = mpMatrix[0]  * xAdjustRatio, x1 = mpMatrix[4]  * xAdjustRatio, x2 = mpMatrix[8]  * xAdjustRatio, x3 = mpMatrix[12] * xAdjustRatio;
    const f32 y0 = mpMatrix[1],                 y1 = mpMatrix[5],                 y2 = mpMatrix[9],                 y3 = mpMatrix[13];
    const f32 z0 = mpMatrix[2],                 z1 = mpMatrix[6],                 z2 = mpMatrix[10],                z3 = mpMatrix[14];
    const f32 w0 = mpMatrix[3],                 w1 = mpMatrix[7],                 w2 = mpMatrix[11],                w3 = mpMatrix[15];

    f32 pl[6][4] = {
        { w0 + x0, w1 + x1, w2 + x2, w3 + x3 }, // Left
        { w0 - x0, w1 - x1, w2 - x2, w3 - x3 }, // Right
        { w0 + y0, w1 + y1, w2 + y2, w3 + y3 }, // Bottom
        { w0 - y0, w1 - y1, w2 - y2, w3 - y3 }, // Top
        { w0 + z0, w1 + z1, w2 + z2, w3 + z3 }, // Near
        { w0 - z0, w1 - z1, w2 - z2, w3 - z3 }, // Far
    };

    // Smooth software-renderer horizon scaling if average frame draw exceeds 80ms; full 4500m on hardware GPU!
    static f32 sHorizonScale = 1.0f;
    static f64 sAvgDrawMs = 16.0;

    u32 visCount = 0;
    for (u32 c = 0; c < sNumChunks; c++) {
        const GTCChunk *ch = &sChunks[c];
        u32 nB = isAlpha ? ch->nAl : ch->nOp;
        if (nB == 0) { continue; }

        f32 clx = cx < ch->minX ? ch->minX : (cx > ch->maxX ? ch->maxX : cx);
        f32 cly = cy < ch->minY ? ch->minY : (cy > ch->maxY ? ch->maxY : cy);
        f32 clz = cz < ch->minZ ? ch->minZ : (cz > ch->maxZ ? ch->maxZ : cz);
        f32 dx = clx - cx, dy = cly - cy, dz = clz - cz;
        f32 dSq = dx * dx + dy * dy + dz * dz;
        f32 maxD = ch->maxDist * sHorizonScale;
        if (maxD < 35000.0f) { maxD = 35000.0f; }
        if (dSq > maxD * maxD) { continue; }

        // Exact 6-plane AABB frustum test
        bool inside = true;
        for (int p = 0; p < 6; p++) {
            f32 px = (pl[p][0] >= 0.0f) ? ch->maxX : ch->minX;
            f32 py = (pl[p][1] >= 0.0f) ? ch->maxY : ch->minY;
            f32 pz = (pl[p][2] >= 0.0f) ? ch->maxZ : ch->minZ;
            if (pl[p][0] * px + pl[p][1] * py + pl[p][2] * pz + pl[p][3] < 0.0f) {
                inside = false;
                break;
            }
        }
        if (!inside) { continue; }

        sVisList[visCount].idx = c;
        sVisList[visCount].dSq = dSq;
        visCount++;
    }

    if (visCount > 1) {
        qsort(sVisList, visCount, sizeof(VisChunk), cmp_vis_chunk);
    }

    glUseProgram(sProg);
    glUniformMatrix4fv(uLocMP, 1, GL_FALSE, mpMatrix);
    glUniform1f(uLocXAdjust, xAdjustRatio);
    glUniform1i(uLocTex, 0);
    glUniform3f(uLocFogColor, 0.62f, 0.78f, 0.94f);
    glUniform1f(uLocFogStart, 220000.0f);
    glUniform1f(uLocFogEnd,   460000.0f);

    glEnable(GL_DEPTH_TEST);
    glDepthFunc(GL_LEQUAL);
    glDepthMask(GL_TRUE);
    glDisable(GL_BLEND);
    glActiveTexture(GL_TEXTURE0);

    s32 curCull = -1;
    s32 curMode = -1;
    GLuint curTexObj = 0xFFFFFFFFU;
    s32 curSamp = -1;
    u16 curTexId = 0xFFFF;

    u32 drawCalls = 0;
    u32 trisDrawn = 0;

    for (u32 i = 0; i < visCount; i++) {
        GTCChunk *ch = &sChunks[sVisList[i].idx];
        build_chunk_gl(ch, isAlpha);

        GLuint vao = isAlpha ? ch->vaoAl : ch->vaoOp;
        const GTCGLBatch *batches = isAlpha ? ch->alBatches : ch->opBatches;
        u16 nDraws = isAlpha ? ch->numAlDraws : ch->numOpDraws;
        if (vao == 0 || nDraws == 0) { continue; }

        glBindVertexArray(vao);
        glUniform3f(uLocChunkOffset, ch->ox, ch->oy, ch->oz);

        for (u16 b = 0; b < nDraws; b++) {
            const GTCGLBatch *gb = &batches[b];
            if ((s32) gb->twoSided != curCull) {
                if (gb->twoSided) {
                    glDisable(GL_CULL_FACE);
                } else {
                    glEnable(GL_CULL_FACE);
                    glCullFace(GL_BACK);
                }
                curCull = gb->twoSided;
            }
            if ((s32) gb->mode != curMode) {
                glUniform1i(uLocMode, (GLint) gb->mode);
                curMode = gb->mode;
            }
            if (gb->mode != 0 && gb->texId < sNumTextures) {
                if (gb->texId != curTexId) {
                    const GTCTexture *t = &sTextures[gb->texId];
                    glUniform2f(uLocTexInvSize, 1.0f / (f32) t->w, 1.0f / (f32) t->h);
                    curTexId = gb->texId;
                }
                GLuint texObj = get_or_upload_tex(gb->texId);
                if (texObj != curTexObj) {
                    glBindTexture(GL_TEXTURE_2D, texObj);
                    curTexObj = texObj;
                }
                s32 sampIdx = (s32) gb->cms * 3 + (s32) gb->cmt;
                if (sampIdx != curSamp) {
                    glBindSampler(0, sSamplers[sampIdx]);
                    curSamp = sampIdx;
                }
            }
            glDrawElements(GL_TRIANGLES, (GLsizei) gb->indexCount, GL_UNSIGNED_INT,
                           (const void *) (uintptr_t) (gb->indexOffset * sizeof(u32)));
            drawCalls++;
            trisDrawn += gb->indexCount / 3U;
        }
    }

    glBindSampler(0, 0);
    glBindVertexArray(0);
    glDisable(GL_CULL_FACE);
    glUseProgram(0);

    double elapsedMs = emscripten_get_now() - tStart;
    if (!isAlpha) {
        sAvgDrawMs = sAvgDrawMs * 0.7 + elapsedMs * 0.3;
        if (sAvgDrawMs > 90.0 && sHorizonScale > 0.25f) {
            sHorizonScale *= 0.85f;
        } else if (sAvgDrawMs < 35.0 && sHorizonScale < 1.0f) {
            sHorizonScale += 0.05f;
            if (sHorizonScale > 1.0f) sHorizonScale = 1.0f;
        }
    }

    static u32 sDiagCalls = 0;
    if (sDiagCalls < 4) {
        sDiagCalls++;
        struct MarioState *m = &gMarioStates[0];
        printf("[GT_CAMPUS] gl pass=%u alpha=%d mario=(%.0f,%.0f,%.0f) vis=%u draws=%u tris=%u tex=%u ms=%.1f horiz=%.2f\n",
               sDiagCalls, (int) isAlpha, m->pos[0], m->pos[1], m->pos[2],
               visCount, drawCalls, trisDrawn, sGlTexUploaded, elapsedMs, sHorizonScale);
    }
}
#endif

static Gfx sGtOpaqueDl[] = {
#ifdef TARGET_WEB
    gsSPExecuteDjui(G_GT_CAMPUS_OPAQUE_DJUI),
#endif
    gsSPEndDisplayList(),
};

static Gfx sGtAlphaDl[] = {
#ifdef TARGET_WEB
    gsSPExecuteDjui(G_GT_CAMPUS_ALPHA_DJUI),
#endif
    gsSPEndDisplayList(),
};

Gfx *geo_gt_campus_opaque(s32 callContext, struct GraphNode *node, UNUSED void *context) {
    if (callContext == GEO_CONTEXT_CREATE || callContext == GEO_CONTEXT_RENDER) {
        node->flags = (node->flags & 0xFF) | ((u16) LAYER_OPAQUE << 8);
    }
    if (callContext != GEO_CONTEXT_RENDER || !gt_campus_ensure_loaded()) { return NULL; }
    return sGtOpaqueDl;
}

Gfx *geo_gt_campus_alpha(s32 callContext, struct GraphNode *node, UNUSED void *context) {
    if (callContext == GEO_CONTEXT_CREATE || callContext == GEO_CONTEXT_RENDER) {
        node->flags = (node->flags & 0xFF) | ((u16) LAYER_ALPHA << 8);
    }
    if (callContext != GEO_CONTEXT_RENDER || !gt_campus_ensure_loaded()) { return NULL; }
    return sGtAlphaDl;
}
