/**
 * Native WebGL2 / OpenGL ES 3.0 Georgia Tech Campus Renderer for SM64CoopDX
 *
 * Shares the exact WebGL2 framebuffer, 24-bit depth buffer, and camera MP_matrix
 * with Super Mario 64's Fast3D renderer so Mario, Mario's shadow, particles, and HUD
 * integrate seamlessly with pixel-perfect occlusion across the entire 2.5km campus!
 */
#include "gt_renderer.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

#ifdef __EMSCRIPTEN__
#include <GLES3/gl3.h>
#include <emscripten.h>
#elif defined(USE_GLES)
#include <GLES3/gl3.h>
#else
#define GL_GLEXT_PROTOTYPES 1
#include <SDL2/SDL_opengl.h>
#endif

#include "game/camera.h"
#include "game/level_update.h"

#define GT_SCALE 80.0f
#define SHADOW_MAP_SIZE 2048

typedef struct {
    GLuint vao;
    GLuint vbo;
    uint32_t numVerts;
    float aabb[6]; // minX, minY, minZ, maxX, maxY, maxZ (SM64 units)
} GTChunk;

static bool     sLoaded = false;
static GTChunk *sOpaqueChunks = NULL;
static uint32_t sNumOpaque = 0;
static GTChunk *sTransChunks = NULL;
static uint32_t sNumTrans = 0;
static GLuint   sAtlasTex = 0;

static GLuint   sWorldProg = 0;
static GLuint   sShadowProg = 0;
static GLuint   sSkyProg = 0;
static GLuint   sSkyVao = 0;

static GLuint   sShadowFBO = 0;
static GLuint   sShadowTex = 0;
static bool     sShadowReady = false;

static int      sTimePreset = 0; // 0=Golden Afternoon (default), 1=High Noon, 2=Sunset, 3=Night
static float    sAnimTime = 0.0f;

// Uniform locations for world shader
static struct {
    GLint uMVP;
    GLint uXAdjust;
    GLint uLightVP;
    GLint uCamPos;
    GLint uSunDir;
    GLint uSunCol;
    GLint uSkyTop;
    GLint uSkyHoriz;
    GLint uFogCol;
    GLint uNight;
    GLint uTime;
    GLint uAtlas;
    GLint uShadowMap;
    GLint uShadowEnabled;
} sWorldLoc;

static struct {
    GLint uLightVP;
} sShadowLoc;

static struct {
    GLint uInvVP;
    GLint uCamPos;
    GLint uSunDir;
    GLint uSkyTop;
    GLint uSkyMid;
    GLint uSkyHoriz;
    GLint uSunCol;
    GLint uNight;
    GLint uTime;
} sSkyLoc;

// ============================================================================
// Shaders (GLSL ES 3.00 — 100% WebGL2 Native!)
// ============================================================================

static const char *sWorldVS =
"#version 300 es\n"
"precision highp float;\n"
"layout(location = 0) in vec3 aPos;\n"
"layout(location = 1) in vec3 aNorm;\n"
"layout(location = 2) in vec2 aUV;\n"
"layout(location = 3) in vec4 aCol;\n"
"layout(location = 4) in vec4 aMat;\n" // matId, p1, p2, p3 (0..255)
"uniform mat4 uMVP;\n"
"uniform float uXAdjust;\n"
"uniform mat4 uLightVP;\n"
"uniform float uTime;\n"
"out vec3 vWorldPos;\n"
"out vec3 vNorm;\n"
"out vec2 vUV;\n"
"out vec4 vCol;\n"
"out vec4 vMat;\n"
"out vec4 vShadowPos;\n"
"void main() {\n"
"    vec3 p = aPos;\n"
"    // Subtle gentle wind sway on foliage (matId == 13)\n"
"    if (aMat.x > 12.5 && aMat.x < 13.5 && aMat.y > 0.5) {\n"
"        float sway = sin(uTime * 1.6 + p.x * 0.002 + p.z * 0.0017) * 6.5;\n"
"        p.x += sway;\n"
"        p.z += sway * 0.6;\n"
"    }\n"
"    vWorldPos = p;\n"
"    vNorm = aNorm;\n"
"    vUV = aUV;\n"
"    vCol = aCol;\n"
"    vMat = aMat;\n"
"    vShadowPos = uLightVP * vec4(p + aNorm * 14.0, 1.0);\n"
"    vec4 clip = uMVP * vec4(p, 1.0);\n"
"    clip.x *= uXAdjust;\n"
"    gl_Position = clip;\n"
"}\n";

static const char *sWorldFS =
"#version 300 es\n"
"precision highp float;\n"
"in vec3 vWorldPos;\n"
"in vec3 vNorm;\n"
"in vec2 vUV;\n"
"in vec4 vCol;\n"
"in vec4 vMat;\n"
"in vec4 vShadowPos;\n"
"uniform vec3 uCamPos;\n"
"uniform vec3 uSunDir;\n"
"uniform vec3 uSunCol;\n"
"uniform vec3 uSkyTop;\n"
"uniform vec3 uSkyHoriz;\n"
"uniform vec3 uFogCol;\n"
"uniform float uNight;\n"
"uniform float uTime;\n"
"uniform sampler2D uAtlas;\n"
"uniform sampler2D uShadowMap;\n"
"uniform float uShadowEnabled;\n"
"out vec4 fragColor;\n"
"\n"
"float hash21(vec2 p) {\n"
"    p = fract(p * vec2(123.34, 456.21));\n"
"    p += dot(p, p + 45.32);\n"
"    return fract(p.x * p.y);\n"
"}\n"
"float vnoise(vec2 p) {\n"
"    vec2 i = floor(p);\n"
"    vec2 f = fract(p);\n"
"    f = f * f * (3.0 - 2.0 * f);\n"
"    float a = hash21(i);\n"
"    float b = hash21(i + vec2(1.0, 0.0));\n"
"    float c = hash21(i + vec2(0.0, 1.0));\n"
"    float d = hash21(i + vec2(1.0, 1.0));\n"
"    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\n"
"}\n"
"float fbm(vec2 p) {\n"
"    return 0.55 * vnoise(p) + 0.30 * vnoise(p * 2.13 + 7.1) + 0.15 * vnoise(p * 4.71 + 13.7);\n"
"}\n"
"float sampleShadow(vec4 sp, float ndl) {\n"
"    if (uShadowEnabled < 0.5 || ndl <= 0.02) return 1.0;\n"
"    vec3 proj = sp.xyz / sp.w * 0.5 + 0.5;\n"
"    if (proj.x < 0.02 || proj.x > 0.98 || proj.y < 0.02 || proj.y > 0.98 || proj.z > 0.999) return 1.0;\n"
"    // Soft edge fade at shadow frustum boundary\n"
"    float edge = min(min(proj.x, 1.0 - proj.x), min(proj.y, 1.0 - proj.y));\n"
"    float edgeFade = smoothstep(0.02, 0.12, edge);\n"
"    float bias = max(0.0012 * (1.0 - ndl), 0.00055);\n"
"    float texel = 1.0 / 2048.0;\n"
"    float sum = 0.0;\n"
"    for (int dx = -1; dx <= 1; dx += 2) {\n"
"        for (int dy = -1; dy <= 1; dy += 2) {\n"
"            float d = texture(uShadowMap, proj.xy + vec2(float(dx), float(dy)) * texel * 0.85).r;\n"
"            sum += (proj.z - bias <= d) ? 1.0 : 0.0;\n"
"        }\n"
"    }\n"
"    return mix(1.0, sum * 0.25, edgeFade);\n"
"}\n"
"\n"
"void main() {\n"
"    int mat = int(vMat.x + 0.5);\n"
"    vec3 N = normalize(vNorm);\n"
"    vec3 V = normalize(uCamPos - vWorldPos);\n"
"    float distM = length(uCamPos - vWorldPos) / 80.0;\n"
"    vec2 wm = vWorldPos.xz / 80.0;\n"
"\n"
"    vec3 albedo = vCol.rgb;\n"
"    float alpha = vCol.a;\n"
"    float specStr = 0.06;\n"
"    float specPow = 24.0;\n"
"    vec3 emissive = vec3(0.0);\n"
"\n"
"    if (mat == 0) { // GRASS (lush Tech Green & campus lawns)\n"
"        float n1 = fbm(wm * 0.085);\n"
"        float n2 = vnoise(wm * 1.8);\n"
"        float blades = vnoise(wm * 7.5);\n"
"        albedo *= mix(0.84, 1.14, n1);\n"
"        albedo = mix(albedo, albedo * vec3(1.06, 1.09, 0.90), n2 * 0.35);\n"
"        albedo *= mix(0.93, 1.06, blades * clamp(1.0 - distM / 80.0, 0.0, 1.0));\n"
"        specStr = 0.03;\n"
"    } else if (mat == 1) { // CONCRETE (sidewalks, Skiles Walkway, plazas, stairs)\n"
"        float grain = vnoise(wm * 2.5);\n"
"        albedo *= mix(0.93, 1.04, grain);\n"
"        vec2 g = abs(fract(wm / 2.2) - 0.5);\n"
"        float joint = smoothstep(0.47, 0.495, max(g.x, g.y)) * clamp(1.0 - distM / 95.0, 0.0, 1.0);\n"
"        albedo *= (1.0 - joint * 0.16);\n"
"        if (vMat.y > 0.5) { // steps horizontal treads\n"
"            float st = smoothstep(0.42, 0.49, abs(fract(vUV.y * 2.6) - 0.5));\n"
"            albedo *= (1.0 - st * 0.22);\n"
"        }\n"
"        specStr = 0.08;\n"
"    } else if (mat == 2) { // ASPHALT (campus streets, parking, I-75/85 Connector)\n"
"        float agg = vnoise(wm * 6.0);\n"
"        albedo *= mix(0.88, 1.10, agg * clamp(1.0 - distM / 110.0, 0.0, 1.0));\n"
"        float p1 = vMat.y;\n"
"        if (p1 > 0.5 && p1 < 1.5) { // Street: double yellow centerlines + crisp edge lines\n"
"            float cdist = abs(vUV.x - 0.5);\n"
"            if (cdist > 0.012 && cdist < 0.032) albedo = vec3(0.92, 0.74, 0.16);\n"
"            if (vUV.x < 0.045 || vUV.x > 0.955) albedo = mix(albedo, vec3(0.88, 0.89, 0.90), 0.75);\n"
"        } else if (p1 >= 1.5) { // Highway Connector: multi-lane white dashes\n"
"            float lane = fract(vUV.x * 4.0);\n"
"            float dash = step(0.45, fract(vUV.y * 0.11));\n"
"            if ((lane < 0.04 || lane > 0.96) && vUV.x > 0.08 && vUV.x < 0.92 && dash > 0.5) {\n"
"                albedo = vec3(0.90, 0.91, 0.92);\n"
"            }\n"
"            if (abs(vUV.x - 0.5) < 0.025) albedo = vec3(0.85, 0.78, 0.28);\n"
"        }\n"
"        specStr = 0.12;\n"
"    } else if (mat == 4) { // BRICK_WALK (iconic GT terracotta brick walkways!)\n"
"        vec2 bp = wm * vec2(4.2, 8.4);\n"
"        bp.x += step(0.5, fract(bp.y * 0.5)) * 0.5;\n"
"        vec2 f = fract(bp);\n"
"        float mortar = (step(0.90, f.x) + step(0.84, f.y)) * clamp(1.0 - distM / 70.0, 0.0, 1.0);\n"
"        float bvar = hash21(floor(bp));\n"
"        albedo *= mix(0.86, 1.12, bvar);\n"
"        albedo = mix(albedo, vec3(0.76, 0.73, 0.68), clamp(mortar, 0.0, 1.0) * 0.55);\n"
"    } else if (mat == 5 || mat == 7) { // PROCEDURAL BRICK OR STONE ARCHITECTURAL FACADE!\n"
"        float flH = max(2.6, vMat.y * 0.1);\n"
"        float bayW = max(1.8, vMat.z * 0.1);\n"
"        int style = int(vMat.w + 0.5);\n"
"        float uM = vUV.x;\n"
"        float vM = vUV.y;\n"
"        // Brick courses or ashlar stone joints\n"
"        float detailFade = clamp(1.0 - distM / 220.0, 0.0, 1.0);\n"
"        if (mat == 5) {\n"
"            vec2 br = vec2(uM * 3.8, vM * 9.5);\n"
"            br.x += step(0.5, fract(br.y * 0.5)) * 0.5;\n"
"            vec2 bf = fract(br);\n"
"            float mort = (step(0.92, bf.x) + step(0.85, bf.y)) * clamp(1.0 - distM / 90.0, 0.0, 1.0);\n"
"            albedo *= mix(0.90, 1.08, hash21(floor(br * 0.5)));\n"
"            albedo = mix(albedo, vec3(0.78, 0.75, 0.70), clamp(mort, 0.0, 1.0) * 0.35);\n"
"        } else {\n"
"            vec2 st = fract(vec2(uM / 3.0, vM / flH));\n"
"            float seam = (step(0.97, st.x) + step(0.95, st.y)) * detailFade;\n"
"            albedo *= (1.0 - clamp(seam, 0.0, 1.0) * 0.14);\n"
"        }\n"
"        // Ground floor granite/limestone plinth band\n"
"        if (vM < 1.35) {\n"
"            albedo = mix(albedo, vec3(0.62, 0.60, 0.57), 0.78);\n"
"        } else if (style < 3) {\n"
"            float fy = fract((vM - 0.6) / flH);\n"
"            float fx = fract(uM / bayW);\n"
"            vec2 cell = vec2(floor(uM / bayW), floor((vM - 0.6) / flH));\n"
"            float wL = (style == 1) ? 0.08 : ((style == 2) ? 0.16 : 0.22);\n"
"            float wR = 1.0 - wL;\n"
"            float wB = (style == 1) ? 0.28 : 0.22;\n"
"            float wT = (style == 1) ? 0.80 : 0.84;\n"
"            bool inWin = (fx > wL && fx < wR && fy > wB && fy < wT);\n"
"            // White stone lintel & sill around classic GT brick windows!\n"
"            bool inTrim = (fx > wL - 0.04 && fx < wR + 0.04 && ((fy >= wB - 0.06 && fy <= wB) || (fy >= wT && fy <= wT + 0.06)));\n"
"            if (inWin) {\n"
"                if (style == 2 && mat == 7) { // Parking deck dark open bays\n"
"                    albedo = vec3(0.16, 0.18, 0.21);\n"
"                } else {\n"
"                    float roomSeed = hash21(cell + floor(wm * 0.1));\n"
"                    vec3 refl = mix(vec3(0.14, 0.22, 0.30), uSkyHoriz * 0.82, 0.45 + 0.35 * (1.0 - abs(dot(N, V))));\n"
"                    vec3 blind = mix(refl, vec3(0.42, 0.46, 0.48), step(0.72, roomSeed) * 0.35);\n"
"                    // Mullion crosshair\n"
"                    float mux = abs(fx - 0.5);\n"
"                    float muy = abs(fy - (wB + wT) * 0.5);\n"
"                    bool mull = (mux < 0.025 || muy < 0.022) && detailFade > 0.15;\n"
"                    albedo = mull ? vec3(0.84, 0.83, 0.80) : blind;\n"
"                    specStr = mull ? 0.08 : 0.55;\n"
"                    specPow = 64.0;\n"
"                    // Warm interior lit windows at dusk/night!\n"
"                    float lit = step(0.42, roomSeed) * uNight;\n"
"                    emissive = vec3(1.0, 0.82, 0.50) * lit * (mull ? 0.0 : 0.85);\n"
"                }\n"
"            } else if (inTrim && mat == 5 && detailFade > 0.1) {\n"
"                albedo = vec3(0.86, 0.83, 0.78);\n"
"            }\n"
"            // Subtle horizontal floor stringcourse on ribbon/modern halls\n"
"            if (fy < 0.07 && style == 1) albedo = mix(albedo, vec3(0.82, 0.80, 0.75), 0.55);\n"
"        }\n"
"    } else if (mat == 6) { // GLASS CURTAIN WALL (CULC, Klaus, Coda, NCR, Scheller, Biotech!)\n"
"        float flH = max(2.8, vMat.y * 0.1);\n"
"        float bayW = max(1.6, vMat.z * 0.1);\n"
"        float fx = fract(vUV.x / bayW);\n"
"        float fy = fract(vUV.y / flH);\n"
"        vec2 cell = vec2(floor(vUV.x / bayW), floor(vUV.y / flH));\n"
"        bool isMullion = (fx < 0.055 || fx > 0.945 || fy < 0.06 || fy > 0.94);\n"
"        bool isSpandrel = (fy < 0.24);\n"
"        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.2);\n"
"        float paneVar = hash21(cell + floor(wm * 0.05));\n"
"        if (isMullion) {\n"
"            albedo = vec3(0.70, 0.74, 0.78);\n"
"            specStr = 0.25;\n"
"        } else if (isSpandrel) {\n"
"            albedo = albedo * 0.58;\n"
"            specStr = 0.35;\n"
"        } else {\n"
"            vec3 skyRefl = mix(uSkyTop * 0.85, uSkyHoriz, 0.55);\n"
"            albedo = mix(albedo * mix(0.75, 1.05, paneVar), skyRefl, 0.32 + fresnel * 0.48);\n"
"            specStr = 0.75;\n"
"            specPow = 96.0;\n"
"            emissive = vec3(0.95, 0.86, 0.64) * step(0.48, paneVar) * uNight * 0.75;\n"
"        }\n"
"    } else if (mat == 8) { // ARCHITECTURAL METAL / RIBBED PANELS (Klaus, CRC, McCamish)\n"
"        float rib = sin(vUV.x * 8.0) * 0.5 + 0.5;\n"
"        albedo *= mix(0.91, 1.05, rib * clamp(1.0 - distM / 140.0, 0.0, 1.0));\n"
"        specStr = 0.32;\n"
"        specPow = 42.0;\n"
"    } else if (mat == 9) { // ROOFS (slate shingles / gravel / patina copper)\n"
"        float n = fbm(wm * 0.4);\n"
"        albedo *= mix(0.90, 1.08, n);\n"
"        if (vMat.y > 0.5) { // Pitched shingle lines\n"
"            float sh = smoothstep(0.85, 0.96, fract(vWorldPos.y * 0.04));\n"
"            albedo *= (1.0 - sh * 0.14);\n"
"        }\n"
"        specStr = 0.14;\n"
"    } else if (mat == 10) { // ATHLETIC TURF (mowed stripes!)\n"
"        float stripe = step(0.5, fract(wm.y * 0.11));\n"
"        albedo *= mix(0.90, 1.08, stripe);\n"
"        specStr = 0.04;\n"
"    } else if (mat == 11) { // TENNIS / BASKETBALL COURT ACRYLIC\n"
"        albedo *= mix(0.95, 1.04, vnoise(wm * 4.0));\n"
"    } else if (mat == 12) { // SHIMMERING FOUNTAIN WATER (Campanile!)\n"
"        float rip = sin(length(wm - vec2(-78.9, 39.3)) * 5.0 - uTime * 3.8) * 0.5 + 0.5;\n"
"        float w2 = vnoise(wm * 2.5 + uTime * 0.4);\n"
"        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.5);\n"
"        albedo = mix(albedo * mix(0.88, 1.15, rip * 0.5 + w2 * 0.5), uSkyHoriz, 0.25 + fresnel * 0.5);\n"
"        specStr = 0.85;\n"
"        specPow = 128.0;\n"
"    } else if (mat == 13) { // STYLIZED TREE FOLIAGE\n"
"        float leaf = vnoise(vWorldPos.xz * 0.03 + vWorldPos.y * 0.04);\n"
"        albedo *= mix(0.86, 1.14, leaf);\n"
"        specStr = 0.04;\n"
"    } else if (mat == 14) { // SOLID / METALLIC ACCENTS (Campanile steel, gold finials, columns)\n"
"        float metal = vMat.y / 255.0;\n"
"        specStr = mix(0.10, 0.82, metal);\n"
"        specPow = mix(24.0, 96.0, metal);\n"
"        if (metal > 0.5) {\n"
"            float f = pow(1.0 - max(0.0, dot(N, V)), 2.0);\n"
"            albedo = mix(albedo, uSkyHoriz * 1.1, f * 0.35);\n"
"        }\n"
"    } else if (mat == 15) { // EMISSIVE (Tech Tower gold TECH sign, streetlamps, traffic lights, BoA crown!)\n"
"        emissive = albedo * mix(0.45, 1.35, uNight);\n"
"        specStr = 0.5;\n"
"    } else if (mat == 16) { // WARM MASS TIMBER / WOOD (Kendeda, Student Center, West Village)\n"
"        float plank = smoothstep(0.90, 0.98, fract(vUV.x * 3.5));\n"
"        albedo *= mix(0.92, 1.06, vnoise(wm * 3.0)) * (1.0 - plank * 0.18);\n"
"    } else if (mat == 17) { // TERRACOTTA BASEBALL DIRT & RUNNING TRACK\n"
"        albedo *= mix(0.90, 1.08, vnoise(wm * 3.2));\n"
"    } else if (mat == 18) { // TEXTURE ATLAS (Bobby Dodd Hyundai Field, Scoreboard, Stamps, Peters, GT Signs!)\n"
"        vec4 tex = texture(uAtlas, vUV);\n"
"        albedo = tex.rgb;\n"
"        if (vMat.y > 0.5) emissive = albedo * mix(0.28, 0.95, uNight); // Backlit HD scoreboard!\n"
"        specStr = 0.06;\n"
"    }\n"
"\n"
"    // Directional Sun + Real-Time PCF Shadow + Hemisphere Sky/Ground Bounce Lighting\n"
"    float ndl = max(dot(N, uSunDir), 0.0);\n"
"    float sh = sampleShadow(vShadowPos, ndl);\n"
"    vec3 hemi = mix(vec3(0.32, 0.34, 0.30) * (1.0 - 0.72 * uNight), uSkyTop * 0.52 + vec3(0.24, 0.28, 0.34) * (1.0 - 0.70 * uNight), N.y * 0.5 + 0.5);\n"
"    vec3 diff = uSunCol * ndl * sh * 0.92;\n"
"    vec3 H = normalize(uSunDir + V);\n"
"    float spec = pow(max(dot(N, H), 0.0), specPow) * specStr * sh * step(0.01, ndl);\n"
"    // Subtle sunlit leaf translucency on trees\n"
"    vec3 backLight = (mat == 13) ? (albedo * uSunCol * max(0.0, dot(-V, uSunDir)) * 0.24) : vec3(0.0);\n"
"\n"
"    vec3 lit = albedo * (hemi + diff) + uSunCol * spec + backLight + emissive;\n"
"\n"
"    // Smooth atmospheric distance aerial perspective haze (matches GT Simulator horizon blend!)\n"
"    float fogAmt = 1.0 - exp(-pow(distM * 0.00042, 1.35));\n"
"    fogAmt = clamp(fogAmt, 0.0, 0.88);\n"
"    vec3 finalCol = mix(lit, uFogCol, fogAmt);\n"
"\n"
"    // Subtle ACES-ish filmic highlight rolloff for crisp vibrant colors\n"
"    finalCol = finalCol / (1.0 + finalCol * 0.16) * 1.14;\n"
"    fragColor = vec4(finalCol, alpha);\n"
"}\n";

// Shadow depth pass vertex/fragment shaders
static const char *sShadowVS =
"#version 300 es\n"
"precision highp float;\n"
"layout(location = 0) in vec3 aPos;\n"
"uniform mat4 uLightVP;\n"
"void main() {\n"
"    gl_Position = uLightVP * vec4(aPos, 1.0);\n"
"}\n";

static const char *sShadowFS =
"#version 300 es\n"
"precision highp float;\n"
"void main() {}\n";

// Fullscreen Procedural Sky Dome + Sun + Drifting Soft Cumulus Clouds Shader!
static const char *sSkyVS =
"#version 300 es\n"
"precision highp float;\n"
"out vec2 vNDC;\n"
"void main() {\n"
"    vec2 pos[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\n"
"    vNDC = pos[gl_VertexID];\n"
"    gl_Position = vec4(pos[gl_VertexID], 0.99999, 1.0);\n"
"}\n";

static const char *sSkyFS =
"#version 300 es\n"
"precision highp float;\n"
"in vec2 vNDC;\n"
"uniform mat4 uInvVP;\n"
"uniform vec3 uCamPos;\n"
"uniform vec3 uSunDir;\n"
"uniform vec3 uSkyTop;\n"
"uniform vec3 uSkyMid;\n"
"uniform vec3 uSkyHoriz;\n"
"uniform vec3 uSunCol;\n"
"uniform float uNight;\n"
"uniform float uTime;\n"
"out vec4 fragColor;\n"
"float hash21(vec2 p) {\n"
"    p = fract(p * vec2(234.34, 435.345));\n"
"    p += dot(p, p + 34.23);\n"
"    return fract(p.x * p.y);\n"
"}\n"
"float noise(vec2 p) {\n"
"    vec2 i = floor(p), f = fract(p);\n"
"    f = f * f * (3.0 - 2.0 * f);\n"
"    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);\n"
"}\n"
"float fbm(vec2 p) {\n"
"    float v = 0.0, a = 0.5;\n"
"    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(11.3, 7.1); a *= 0.5; }\n"
"    return v;\n"
"}\n"
"void main() {\n"
"    vec4 nearPt = uInvVP * vec4(vNDC, -1.0, 1.0);\n"
"    vec4 farPt  = uInvVP * vec4(vNDC,  1.0, 1.0);\n"
"    vec3 dir = normalize(farPt.xyz / farPt.w - nearPt.xyz / nearPt.w);\n"
"    float h = clamp(dir.y, 0.0, 1.0);\n"
"    vec3 col = mix(uSkyHoriz, uSkyMid, smoothstep(0.0, 0.26, h));\n"
"    col = mix(col, uSkyTop, smoothstep(0.18, 0.78, h));\n"
"    // Sun glow & crisp disc\n"
"    float sunDot = max(dot(dir, uSunDir), 0.0);\n"
"    col += uSunCol * pow(sunDot, 7.0) * 0.34;\n"
"    col += uSunCol * smoothstep(0.9991, 0.9996, sunDot) * 1.8;\n"
"    // Soft drifting stylized Georgia sky clouds (matches ramblin_shot1.png!)\n"
"    if (dir.y > 0.03) {\n"
"        vec2 cuv = dir.xz / (dir.y + 0.14) * 1.45 + vec2(uTime * 0.008, uTime * 0.003);\n"
"        float c = fbm(cuv);\n"
"        float cloudMask = smoothstep(0.50, 0.74, c) * smoothstep(0.03, 0.22, dir.y);\n"
"        vec3 cloudCol = mix(vec3(0.95, 0.96, 0.98), uSunCol * 1.05, 0.25 + 0.3 * pow(sunDot, 3.0));\n"
"        cloudCol *= (1.0 - uNight * 0.80);\n"
"        col = mix(col, cloudCol, cloudMask * 0.78);\n"
"    }\n"
"    // Crisp stars at night only (never during sunset!)\n"
"    if (uNight > 0.65 && dir.y > 0.08) {\n"
"        vec2 sc = floor(dir.xz / (dir.y + 0.2) * 165.0);\n"
"        float st = step(0.9965, hash21(sc));\n"
"        float starFade = smoothstep(0.65, 1.0, uNight);\n"
"        col += vec3(0.9, 0.94, 1.0) * st * starFade * smoothstep(0.08, 0.35, dir.y);\n"
"    }\n"
"    fragColor = vec4(col, 1.0);\n"
"}\n";

// ============================================================================
// Matrix helpers (column-major OpenGL matrices matching rsp.MP_matrix layout!)
// ============================================================================
static void mat4_mul(float out[16], const float a[16], const float b[16]) {
    float r[16];
    for (int col = 0; col < 4; col++) {
        for (int row = 0; row < 4; row++) {
            r[col * 4 + row] =
                a[0 * 4 + row] * b[col * 4 + 0] +
                a[1 * 4 + row] * b[col * 4 + 1] +
                a[2 * 4 + row] * b[col * 4 + 2] +
                a[3 * 4 + row] * b[col * 4 + 3];
        }
    }
    memcpy(out, r, sizeof(r));
}

static void mat4_ortho(float m[16], float l, float r, float b, float t, float n, float f) {
    memset(m, 0, 16 * sizeof(float));
    m[0]  = 2.0f / (r - l);
    m[5]  = 2.0f / (t - b);
    m[10] = -2.0f / (f - n);
    m[12] = -(r + l) / (r - l);
    m[13] = -(t + b) / (t - b);
    m[14] = -(f + n) / (f - n);
    m[15] = 1.0f;
}

static void mat4_lookat(float m[16], const float eye[3], const float center[3], const float up[3]) {
    float fx = center[0] - eye[0], fy = center[1] - eye[1], fz = center[2] - eye[2];
    float fl = sqrtf(fx*fx + fy*fy + fz*fz); if (fl < 1e-6f) fl = 1.0f;
    fx /= fl; fy /= fl; fz /= fl;

    float sx = fy * up[2] - fz * up[1];
    float sy = fz * up[0] - fx * up[2];
    float sz = fx * up[1] - fy * up[0];
    float sl = sqrtf(sx*sx + sy*sy + sz*sz); if (sl < 1e-6f) sl = 1.0f;
    sx /= sl; sy /= sl; sz /= sl;

    float ux = sy * fz - sz * fy;
    float uy = sz * fx - sx * fz;
    float uz = sx * fy - sy * fx;

    m[0] = sx;  m[4] = sy;  m[8]  = sz;  m[12] = -(sx*eye[0] + sy*eye[1] + sz*eye[2]);
    m[1] = ux;  m[5] = uy;  m[9]  = uz;  m[13] = -(ux*eye[0] + uy*eye[1] + uz*eye[2]);
    m[2] = -fx; m[6] = -fy; m[10] = -fz; m[14] =  (fx*eye[0] + fy*eye[1] + fz*eye[2]);
    m[3] = 0;   m[7] = 0;   m[11] = 0;   m[15] = 1.0f;
}

static bool mat4_invert(const float m[16], float invOut[16]) {
    float inv[16];
    inv[0] = m[5]*m[10]*m[15] - m[5]*m[11]*m[14] - m[9]*m[6]*m[15] + m[9]*m[7]*m[14] + m[13]*m[6]*m[11] - m[13]*m[7]*m[10];
    inv[4] = -m[4]*m[10]*m[15] + m[4]*m[11]*m[14] + m[8]*m[6]*m[15] - m[8]*m[7]*m[14] - m[12]*m[6]*m[11] + m[12]*m[7]*m[10];
    inv[8] = m[4]*m[9]*m[15] - m[4]*m[11]*m[13] - m[8]*m[5]*m[15] + m[8]*m[7]*m[13] + m[12]*m[5]*m[11] - m[12]*m[7]*m[9];
    inv[12] = -m[4]*m[9]*m[14] + m[4]*m[10]*m[13] + m[8]*m[5]*m[14] - m[8]*m[6]*m[13] - m[12]*m[5]*m[10] + m[12]*m[6]*m[9];
    inv[1] = -m[1]*m[10]*m[15] + m[1]*m[11]*m[14] + m[9]*m[2]*m[15] - m[9]*m[3]*m[14] - m[13]*m[2]*m[11] + m[13]*m[3]*m[10];
    inv[5] = m[0]*m[10]*m[15] - m[0]*m[11]*m[14] - m[8]*m[2]*m[15] + m[8]*m[3]*m[14] + m[12]*m[2]*m[11] - m[12]*m[3]*m[10];
    inv[9] = -m[0]*m[9]*m[15] + m[0]*m[11]*m[13] + m[8]*m[1]*m[15] - m[8]*m[3]*m[13] - m[12]*m[1]*m[11] + m[12]*m[3]*m[9];
    inv[13] = m[0]*m[9]*m[14] - m[0]*m[10]*m[13] - m[8]*m[1]*m[14] + m[8]*m[2]*m[13] + m[12]*m[1]*m[10] - m[12]*m[2]*m[9];
    inv[2] = m[1]*m[6]*m[15] - m[1]*m[7]*m[14] - m[5]*m[2]*m[15] + m[5]*m[3]*m[14] + m[13]*m[2]*m[7] - m[13]*m[3]*m[6];
    inv[6] = -m[0]*m[6]*m[15] + m[0]*m[7]*m[14] + m[4]*m[2]*m[15] - m[4]*m[3]*m[14] - m[12]*m[2]*m[7] + m[12]*m[3]*m[6];
    inv[10] = m[0]*m[5]*m[15] - m[0]*m[7]*m[13] - m[4]*m[1]*m[15] + m[4]*m[3]*m[13] + m[12]*m[1]*m[7] - m[12]*m[3]*m[5];
    inv[14] = -m[0]*m[5]*m[14] + m[0]*m[6]*m[13] + m[4]*m[1]*m[14] - m[4]*m[2]*m[13] - m[12]*m[1]*m[6] + m[12]*m[2]*m[5];
    inv[3] = -m[1]*m[6]*m[11] + m[1]*m[7]*m[10] + m[5]*m[2]*m[11] - m[5]*m[3]*m[10] - m[9]*m[2]*m[7] + m[9]*m[3]*m[6];
    inv[7] = m[0]*m[6]*m[11] - m[0]*m[7]*m[10] - m[4]*m[2]*m[11] + m[4]*m[3]*m[10] + m[8]*m[2]*m[7] - m[8]*m[3]*m[6];
    inv[11] = -m[0]*m[5]*m[11] + m[0]*m[7]*m[9] + m[4]*m[1]*m[11] - m[4]*m[3]*m[9] - m[8]*m[1]*m[7] + m[8]*m[3]*m[5];
    inv[15] = m[0]*m[5]*m[10] - m[0]*m[6]*m[9] - m[4]*m[1]*m[10] + m[4]*m[2]*m[9] + m[8]*m[1]*m[6] - m[8]*m[2]*m[5];
    float det = m[0]*inv[0] + m[1]*inv[4] + m[2]*inv[8] + m[3]*inv[12];
    if (fabsf(det) < 1e-12f) return false;
    det = 1.0f / det;
    for (int i = 0; i < 16; i++) invOut[i] = inv[i] * det;
    return true;
}

// Extract 6 frustum clip planes from MP_matrix (with xAdjust applied to row 0)
static void extract_frustum_planes(float planes[6][4], const float mp[16], float xAdjust) {
    float r0[4] = { mp[0]*xAdjust, mp[4]*xAdjust, mp[8]*xAdjust,  mp[12]*xAdjust };
    float r1[4] = { mp[1],         mp[5],         mp[9],          mp[13] };
    float r2[4] = { mp[2],         mp[6],         mp[10],         mp[14] };
    float r3[4] = { mp[3],         mp[7],         mp[11],         mp[15] };
    for (int i = 0; i < 4; i++) {
        planes[0][i] = r3[i] + r0[i]; // Left
        planes[1][i] = r3[i] - r0[i]; // Right
        planes[2][i] = r3[i] + r1[i]; // Bottom
        planes[3][i] = r3[i] - r1[i]; // Top
        planes[4][i] = r3[i] + r2[i]; // Near
        planes[5][i] = r3[i] - r2[i]; // Far
    }
}

static inline bool aabb_in_frustum(const float planes[6][4], const float b[6]) {
    for (int p = 0; p < 6; p++) {
        float px = planes[p][0] >= 0.0f ? b[3] : b[0];
        float py = planes[p][1] >= 0.0f ? b[4] : b[1];
        float pz = planes[p][2] >= 0.0f ? b[5] : b[2];
        if (planes[p][0]*px + planes[p][1]*py + planes[p][2]*pz + planes[p][3] < 0.0f) {
            return false;
        }
    }
    return true;
}

static GLuint compile_program(const char *vsSrc, const char *fsSrc, const char *label) {
    GLint ok = 0;
    GLuint vs = glCreateShader(GL_VERTEX_SHADER);
    glShaderSource(vs, 1, &vsSrc, NULL);
    glCompileShader(vs);
    glGetShaderiv(vs, GL_COMPILE_STATUS, &ok);
    if (!ok) {
        char log[1024]; glGetShaderInfoLog(vs, sizeof(log), NULL, log);
        fprintf(stderr, "[GT Renderer] %s VS compile error:\n%s\n", label, log);
        return 0;
    }
    GLuint fs = glCreateShader(GL_FRAGMENT_SHADER);
    glShaderSource(fs, 1, &fsSrc, NULL);
    glCompileShader(fs);
    glGetShaderiv(fs, GL_COMPILE_STATUS, &ok);
    if (!ok) {
        char log[1024]; glGetShaderInfoLog(fs, sizeof(log), NULL, log);
        fprintf(stderr, "[GT Renderer] %s FS compile error:\n%s\n", label, log);
        return 0;
    }
    GLuint prog = glCreateProgram();
    glAttachShader(prog, vs);
    glAttachShader(prog, fs);
    glLinkProgram(prog);
    glGetProgramiv(prog, GL_LINK_STATUS, &ok);
    if (!ok) {
        char log[1024]; glGetProgramInfoLog(prog, sizeof(log), NULL, log);
        fprintf(stderr, "[GT Renderer] %s link error:\n%s\n", label, log);
        return 0;
    }
    glDeleteShader(vs);
    glDeleteShader(fs);
    return prog;
}

static void init_shadow_map(void) {
    glGenFramebuffers(1, &sShadowFBO);
    glGenTextures(1, &sShadowTex);
    glBindTexture(GL_TEXTURE_2D, sShadowTex);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_DEPTH_COMPONENT24, SHADOW_MAP_SIZE, SHADOW_MAP_SIZE, 0,
                 GL_DEPTH_COMPONENT, GL_UNSIGNED_INT, NULL);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);

    glBindFramebuffer(GL_FRAMEBUFFER, sShadowFBO);
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_TEXTURE_2D, sShadowTex, 0);
    GLenum none = GL_NONE;
    glDrawBuffers(1, &none);
    glReadBuffer(GL_NONE);
    sShadowReady = (glCheckFramebufferStatus(GL_FRAMEBUFFER) == GL_FRAMEBUFFER_COMPLETE);
    glBindFramebuffer(GL_FRAMEBUFFER, 0);
    if (!sShadowReady) {
        fprintf(stderr, "[GT Renderer] Shadow FBO incomplete; continuing without shadows\n");
    }
}

static void upload_chunk_list(FILE *f, uint32_t count, GTChunk **outChunks) {
    if (count == 0) { *outChunks = NULL; return; }
    GTChunk *arr = calloc(count, sizeof(GTChunk));
    *outChunks = arr;

    size_t capBytes = 0;
    uint8_t *scratch = NULL;

    for (uint32_t i = 0; i < count; i++) {
        GTChunk *ch = &arr[i];
        if (fread(ch->aabb, sizeof(float), 6, f) != 6) break;
        if (fread(&ch->numVerts, sizeof(uint32_t), 1, f) != 1) break;
        size_t bytes = (size_t)ch->numVerts * 40;
        if (bytes > capBytes) {
            free(scratch);
            capBytes = bytes;
            scratch = malloc(capBytes);
        }
        if (fread(scratch, 1, bytes, f) != bytes) break;

        glGenVertexArrays(1, &ch->vao);
        glBindVertexArray(ch->vao);
        glGenBuffers(1, &ch->vbo);
        glBindBuffer(GL_ARRAY_BUFFER, ch->vbo);
        glBufferData(GL_ARRAY_BUFFER, (GLsizeiptr)bytes, scratch, GL_STATIC_DRAW);

        // 40-byte interleaved vertex layout:
        // 0: vec3 pos (off 0)
        // 1: vec3 norm (off 12)
        // 2: vec2 uv (off 24)
        // 3: u8x4 col normalized (off 32)
        // 4: u8x4 mat raw float (off 36)
        glEnableVertexAttribArray(0);
        glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 40, (void *)0);
        glEnableVertexAttribArray(1);
        glVertexAttribPointer(1, 3, GL_FLOAT, GL_FALSE, 40, (void *)12);
        glEnableVertexAttribArray(2);
        glVertexAttribPointer(2, 2, GL_FLOAT, GL_FALSE, 40, (void *)24);
        glEnableVertexAttribArray(3);
        glVertexAttribPointer(3, 4, GL_UNSIGNED_BYTE, GL_TRUE, 40, (void *)32);
        glEnableVertexAttribArray(4);
        glVertexAttribPointer(4, 4, GL_UNSIGNED_BYTE, GL_FALSE, 40, (void *)36);
    }
    free(scratch);
    glBindVertexArray(0);
}

bool gt_renderer_init(const char *gfxBinPath) {
    if (sLoaded) return true;
    FILE *f = fopen(gfxBinPath, "rb");
    if (!f) {
        fprintf(stderr, "[GT Renderer] Could not open %s\n", gfxBinPath);
        return false;
    }

    char magic[4];
    uint32_t version = 0, atlasW = 0, atlasH = 0, numOp = 0, numTr = 0;
    if (fread(magic, 1, 4, f) != 4 || memcmp(magic, "GTGF", 4) != 0) {
        fprintf(stderr, "[GT Renderer] Invalid magic in %s\n", gfxBinPath);
        fclose(f);
        return false;
    }
    fread(&version, 4, 1, f);
    fread(&atlasW, 4, 1, f);
    fread(&atlasH, 4, 1, f);
    fread(&numOp, 4, 1, f);
    fread(&numTr, 4, 1, f);

    // Upload 1024x1024 RGBA Texture Atlas
    if (atlasW > 0 && atlasH > 0) {
        size_t abytes = (size_t)atlasW * atlasH * 4;
        uint8_t *apix = malloc(abytes);
        if (fread(apix, 1, abytes, f) == abytes) {
            glGenTextures(1, &sAtlasTex);
            glBindTexture(GL_TEXTURE_2D, sAtlasTex);
            glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA8, (GLsizei)atlasW, (GLsizei)atlasH, 0, GL_RGBA, GL_UNSIGNED_BYTE, apix);
            glGenerateMipmap(GL_TEXTURE_2D);
            glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
            glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
            glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
            glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
        }
        free(apix);
    }

    // Compile shaders
    sWorldProg  = compile_program(sWorldVS, sWorldFS, "GT World");
    sShadowProg = compile_program(sShadowVS, sShadowFS, "GT Shadow");
    sSkyProg    = compile_program(sSkyVS, sSkyFS, "GT Sky");
    if (!sWorldProg || !sSkyProg) {
        fclose(f);
        return false;
    }

    sWorldLoc.uMVP           = glGetUniformLocation(sWorldProg, "uMVP");
    sWorldLoc.uXAdjust       = glGetUniformLocation(sWorldProg, "uXAdjust");
    sWorldLoc.uLightVP       = glGetUniformLocation(sWorldProg, "uLightVP");
    sWorldLoc.uCamPos        = glGetUniformLocation(sWorldProg, "uCamPos");
    sWorldLoc.uSunDir        = glGetUniformLocation(sWorldProg, "uSunDir");
    sWorldLoc.uSunCol        = glGetUniformLocation(sWorldProg, "uSunCol");
    sWorldLoc.uSkyTop        = glGetUniformLocation(sWorldProg, "uSkyTop");
    sWorldLoc.uSkyHoriz      = glGetUniformLocation(sWorldProg, "uSkyHoriz");
    sWorldLoc.uFogCol        = glGetUniformLocation(sWorldProg, "uFogCol");
    sWorldLoc.uNight         = glGetUniformLocation(sWorldProg, "uNight");
    sWorldLoc.uTime          = glGetUniformLocation(sWorldProg, "uTime");
    sWorldLoc.uAtlas         = glGetUniformLocation(sWorldProg, "uAtlas");
    sWorldLoc.uShadowMap     = glGetUniformLocation(sWorldProg, "uShadowMap");
    sWorldLoc.uShadowEnabled = glGetUniformLocation(sWorldProg, "uShadowEnabled");

    if (sShadowProg) {
        sShadowLoc.uLightVP = glGetUniformLocation(sShadowProg, "uLightVP");
        init_shadow_map();
    }

    sSkyLoc.uInvVP    = glGetUniformLocation(sSkyProg, "uInvVP");
    sSkyLoc.uCamPos   = glGetUniformLocation(sSkyProg, "uCamPos");
    sSkyLoc.uSunDir   = glGetUniformLocation(sSkyProg, "uSunDir");
    sSkyLoc.uSkyTop   = glGetUniformLocation(sSkyProg, "uSkyTop");
    sSkyLoc.uSkyMid   = glGetUniformLocation(sSkyProg, "uSkyMid");
    sSkyLoc.uSkyHoriz = glGetUniformLocation(sSkyProg, "uSkyHoriz");
    sSkyLoc.uSunCol   = glGetUniformLocation(sSkyProg, "uSunCol");
    sSkyLoc.uNight    = glGetUniformLocation(sSkyProg, "uNight");
    sSkyLoc.uTime     = glGetUniformLocation(sSkyProg, "uTime");
    glGenVertexArrays(1, &sSkyVao);

    sNumOpaque = numOp;
    sNumTrans  = numTr;
    upload_chunk_list(f, numOp, &sOpaqueChunks);
    upload_chunk_list(f, numTr, &sTransChunks);
    fclose(f);

    sLoaded = true;
    printf("[GT Renderer] Loaded %u opaque + %u transparent campus GPU chunks (atlas %ux%u, shadows=%d)\n",
           numOp, numTr, atlasW, atlasH, sShadowReady ? 1 : 0);
    gfx_opengl_restore_state();
    return true;
}

void gt_renderer_shutdown(void) {
    if (!sLoaded) return;
    for (uint32_t i = 0; i < sNumOpaque; i++) {
        glDeleteBuffers(1, &sOpaqueChunks[i].vbo);
        glDeleteVertexArrays(1, &sOpaqueChunks[i].vao);
    }
    for (uint32_t i = 0; i < sNumTrans; i++) {
        glDeleteBuffers(1, &sTransChunks[i].vbo);
        glDeleteVertexArrays(1, &sTransChunks[i].vao);
    }
    free(sOpaqueChunks); sOpaqueChunks = NULL; sNumOpaque = 0;
    free(sTransChunks);  sTransChunks = NULL;  sNumTrans = 0;
    if (sAtlasTex) glDeleteTextures(1, &sAtlasTex);
    if (sShadowTex) glDeleteTextures(1, &sShadowTex);
    if (sShadowFBO) glDeleteFramebuffers(1, &sShadowFBO);
    if (sSkyVao) glDeleteVertexArrays(1, &sSkyVao);
    if (sWorldProg) glDeleteProgram(sWorldProg);
    if (sShadowProg) glDeleteProgram(sShadowProg);
    if (sSkyProg) glDeleteProgram(sSkyProg);
    sLoaded = false;
}

bool gt_renderer_is_loaded(void) { return sLoaded; }
void gt_renderer_set_time_preset(int preset) { sTimePreset = preset & 3; }
int  gt_renderer_get_time_preset(void) { return sTimePreset; }

// Lighting presets matching GT Simulator's iconic Golden Afternoon + Noon/Sunset/Night!
typedef struct {
    float sunDir[3];
    float sunCol[3];
    float skyTop[3];
    float skyMid[3];
    float skyHoriz[3];
    float fogCol[3];
    float night;
} GTLighting;

static GTLighting get_lighting(void) {
    GTLighting L;
    if (sTimePreset == 1) { // High Noon
        float d[3] = { 0.25f, 0.92f, 0.29f };
        memcpy(L.sunDir, d, 12);
        L.sunCol[0] = 1.00f; L.sunCol[1] = 0.99f; L.sunCol[2] = 0.95f;
        L.skyTop[0] = 0.16f; L.skyTop[1] = 0.48f; L.skyTop[2] = 0.86f;
        L.skyMid[0] = 0.42f; L.skyMid[1] = 0.68f; L.skyMid[2] = 0.92f;
        L.skyHoriz[0] = 0.78f; L.skyHoriz[1] = 0.86f; L.skyHoriz[2] = 0.94f;
        L.fogCol[0] = 0.76f; L.fogCol[1] = 0.84f; L.fogCol[2] = 0.92f;
        L.night = 0.0f;
    } else if (sTimePreset == 2) { // Atlanta Sunset
        float d[3] = { -0.82f, 0.24f, 0.52f };
        memcpy(L.sunDir, d, 12);
        L.sunCol[0] = 1.05f; L.sunCol[1] = 0.62f; L.sunCol[2] = 0.36f;
        L.skyTop[0] = 0.16f; L.skyTop[1] = 0.24f; L.skyTop[2] = 0.52f;
        L.skyMid[0] = 0.54f; L.skyMid[1] = 0.42f; L.skyMid[2] = 0.56f;
        L.skyHoriz[0] = 0.95f; L.skyHoriz[1] = 0.60f; L.skyHoriz[2] = 0.38f;
        L.fogCol[0] = 0.86f; L.fogCol[1] = 0.58f; L.fogCol[2] = 0.45f;
        L.night = 0.35f;
    } else if (sTimePreset == 3) { // Campus Night (glowing windows & gold TECH Tower!)
        float d[3] = { -0.40f, 0.78f, 0.48f };
        memcpy(L.sunDir, d, 12);
        L.sunCol[0] = 0.22f; L.sunCol[1] = 0.30f; L.sunCol[2] = 0.46f;
        L.skyTop[0] = 0.02f; L.skyTop[1] = 0.05f; L.skyTop[2] = 0.14f;
        L.skyMid[0] = 0.05f; L.skyMid[1] = 0.10f; L.skyMid[2] = 0.22f;
        L.skyHoriz[0] = 0.10f; L.skyHoriz[1] = 0.15f; L.skyHoriz[2] = 0.26f;
        L.fogCol[0] = 0.08f; L.fogCol[1] = 0.12f; L.fogCol[2] = 0.21f;
        L.night = 1.0f;
    } else { // Default 0: Golden Afternoon (~4:30 PM Atlanta — matches ramblin-ten.vercel.app!)
        float d[3] = { -0.62f, 0.64f, 0.45f };
        memcpy(L.sunDir, d, 12);
        L.sunCol[0] = 1.04f; L.sunCol[1] = 0.96f; L.sunCol[2] = 0.84f;
        L.skyTop[0] = 0.19f; L.skyTop[1] = 0.47f; L.skyTop[2] = 0.82f;
        L.skyMid[0] = 0.46f; L.skyMid[1] = 0.69f; L.skyMid[2] = 0.90f;
        L.skyHoriz[0] = 0.80f; L.skyHoriz[1] = 0.85f; L.skyHoriz[2] = 0.89f;
        L.fogCol[0] = 0.77f; L.fogCol[1] = 0.83f; L.fogCol[2] = 0.88f;
        L.night = 0.0f;
    }
    float len = sqrtf(L.sunDir[0]*L.sunDir[0] + L.sunDir[1]*L.sunDir[1] + L.sunDir[2]*L.sunDir[2]);
    L.sunDir[0] /= len; L.sunDir[1] /= len; L.sunDir[2] /= len;
    return L;
}

static float sCachedLightVP[16];

static void render_shadow_pass(const GTLighting *L, const float focusPos[3]) {
    if (!sShadowReady || !sShadowProg) return;
    // Unbind sShadowTex from GL_TEXTURE1 before attaching sShadowFBO to avoid WebGL2 texture feedback loops on Metal/D3D11!
    glActiveTexture(GL_TEXTURE1);
    glBindTexture(GL_TEXTURE_2D, 0);
    glActiveTexture(GL_TEXTURE0);

    // Save current viewport & scissor
    GLint vp[4];
    glGetIntegerv(GL_VIEWPORT, vp);
    GLboolean scissorOn = glIsEnabled(GL_SCISSOR_TEST);
    glDisable(GL_SCISSOR_TEST);

    // 300m x 300m shadow frustum centered on Mario (snapped to 2m grid to prevent shimmer!)
    float halfExtent = 150.0f * GT_SCALE;
    float snap = 2.0f * GT_SCALE;
    float cx = floorf(focusPos[0] / snap) * snap;
    float cy = floorf(focusPos[1] / snap) * snap;
    float cz = floorf(focusPos[2] / snap) * snap;

    float lightDist = 340.0f * GT_SCALE;
    float eye[3] = { cx + L->sunDir[0]*lightDist, cy + L->sunDir[1]*lightDist, cz + L->sunDir[2]*lightDist };
    float center[3] = { cx, cy, cz };
    float up[3] = { 0.0f, 1.0f, 0.0f };
    float lv[16], lp[16];
    mat4_lookat(lv, eye, center, up);
    mat4_ortho(lp, -halfExtent, halfExtent, -halfExtent, halfExtent, 20.0f * GT_SCALE, 720.0f * GT_SCALE);
    mat4_mul(sCachedLightVP, lp, lv);

    glBindFramebuffer(GL_FRAMEBUFFER, sShadowFBO);
    glViewport(0, 0, SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
    glColorMask(GL_FALSE, GL_FALSE, GL_FALSE, GL_FALSE);
    glEnable(GL_DEPTH_TEST);
    glDepthMask(GL_TRUE);
    glDepthFunc(GL_LEQUAL);
    glDisable(GL_BLEND);
    glEnable(GL_CULL_FACE);
    glCullFace(GL_BACK);
    glClear(GL_DEPTH_BUFFER_BIT);

    glUseProgram(sShadowProg);
    glUniformMatrix4fv(sShadowLoc.uLightVP, 1, GL_FALSE, sCachedLightVP);

    float minX = cx - halfExtent - 60.0f * GT_SCALE;
    float maxX = cx + halfExtent + 60.0f * GT_SCALE;
    float minZ = cz - halfExtent - 60.0f * GT_SCALE;
    float maxZ = cz + halfExtent + 60.0f * GT_SCALE;

    for (uint32_t i = 0; i < sNumOpaque; i++) {
        GTChunk *ch = &sOpaqueChunks[i];
        if (ch->aabb[3] < minX || ch->aabb[0] > maxX || ch->aabb[5] < minZ || ch->aabb[2] > maxZ) continue;
        glBindVertexArray(ch->vao);
        glDrawArrays(GL_TRIANGLES, 0, (GLsizei)ch->numVerts);
    }

    glBindFramebuffer(GL_FRAMEBUFFER, 0);
    glColorMask(GL_TRUE, GL_TRUE, GL_TRUE, GL_TRUE);
    glViewport(vp[0], vp[1], vp[2], vp[3]);
    if (scissorOn) glEnable(GL_SCISSOR_TEST);
}

static void draw_sky_dome(const GTLighting *L, const float mpMatrix[16], float xAdjust, const float camPos[3]) {
    // Build adjusted VP matrix and invert it to reconstruct world ray directions
    float adj[16];
    memcpy(adj, mpMatrix, sizeof(adj));
    adj[0] *= xAdjust; adj[4] *= xAdjust; adj[8] *= xAdjust; adj[12] *= xAdjust;
    float invVP[16];
    if (!mat4_invert(adj, invVP)) return;

    glDisable(GL_CULL_FACE);
    glDisable(GL_BLEND);
    glDisable(GL_DEPTH_TEST);
    glDepthMask(GL_FALSE);

    glUseProgram(sSkyProg);
    glUniformMatrix4fv(sSkyLoc.uInvVP, 1, GL_FALSE, invVP);
    glUniform3fv(sSkyLoc.uCamPos, 1, camPos);
    glUniform3fv(sSkyLoc.uSunDir, 1, L->sunDir);
    glUniform3fv(sSkyLoc.uSkyTop, 1, L->skyTop);
    glUniform3fv(sSkyLoc.uSkyMid, 1, L->skyMid);
    glUniform3fv(sSkyLoc.uSkyHoriz, 1, L->skyHoriz);
    glUniform3fv(sSkyLoc.uSunCol, 1, L->sunCol);
    glUniform1f(sSkyLoc.uNight, L->night);
    glUniform1f(sSkyLoc.uTime, sAnimTime);

    glBindVertexArray(sSkyVao);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glDepthMask(GL_TRUE);
}

static void bind_world_uniforms(const GTLighting *L, const float mpMatrix[16], float xAdjust, const float camPos[3]) {
    glUseProgram(sWorldProg);
    glUniformMatrix4fv(sWorldLoc.uMVP, 1, GL_FALSE, mpMatrix);
    glUniform1f(sWorldLoc.uXAdjust, xAdjust);
    glUniformMatrix4fv(sWorldLoc.uLightVP, 1, GL_FALSE, sCachedLightVP);
    glUniform3fv(sWorldLoc.uCamPos, 1, camPos);
    glUniform3fv(sWorldLoc.uSunDir, 1, L->sunDir);
    glUniform3fv(sWorldLoc.uSunCol, 1, L->sunCol);
    glUniform3fv(sWorldLoc.uSkyTop, 1, L->skyTop);
    glUniform3fv(sWorldLoc.uSkyHoriz, 1, L->skyHoriz);
    glUniform3fv(sWorldLoc.uFogCol, 1, L->fogCol);
    glUniform1f(sWorldLoc.uNight, L->night);
    glUniform1f(sWorldLoc.uTime, sAnimTime);
    glUniform1f(sWorldLoc.uShadowEnabled, sShadowReady ? 1.0f : 0.0f);

    glActiveTexture(GL_TEXTURE0);
    glBindTexture(GL_TEXTURE_2D, sAtlasTex);
    glUniform1i(sWorldLoc.uAtlas, 0);

    glActiveTexture(GL_TEXTURE1);
    glBindTexture(GL_TEXTURE_2D, sShadowReady ? sShadowTex : sAtlasTex);
    glUniform1i(sWorldLoc.uShadowMap, 1);
}

void gt_renderer_draw_opaque(const float mpMatrix[16], float xAdjustRatio) {
    if (!sLoaded) return;
    sAnimTime += 1.0f / 60.0f;

    GTLighting L = get_lighting();
    float camPos[3] = { gLakituState.curPos[0], gLakituState.curPos[1], gLakituState.curPos[2] };
    float focusPos[3] = { gMarioStates[0].pos[0], gMarioStates[0].pos[1], gMarioStates[0].pos[2] };

    // 1. Real-time directional shadow pass centered on Mario!
    render_shadow_pass(&L, focusPos);

    // 2. Sky dome (gradient + sun + drifting stylized Georgia clouds)
    draw_sky_dome(&L, mpMatrix, xAdjustRatio, camPos);

    // 3. Opaque Georgia Tech Campus chunks (frustum culled!)
    float planes[6][4];
    extract_frustum_planes(planes, mpMatrix, xAdjustRatio);

    glEnable(GL_DEPTH_TEST);
    glDepthMask(GL_TRUE);
    glDepthFunc(GL_LEQUAL);
    glDisable(GL_BLEND);
    glEnable(GL_CULL_FACE);
    glCullFace(GL_BACK);
    glFrontFace(GL_CCW);

    bind_world_uniforms(&L, mpMatrix, xAdjustRatio, camPos);
    for (uint32_t i = 0; i < sNumOpaque; i++) {
        GTChunk *ch = &sOpaqueChunks[i];
        if (!aabb_in_frustum(planes, ch->aabb)) continue;
        glBindVertexArray(ch->vao);
        glDrawArrays(GL_TRIANGLES, 0, (GLsizei)ch->numVerts);
    }

    glBindVertexArray(0);
    // Unbind shadow map texture unit to prevent WebGL2 feedback loops on next frame
    glActiveTexture(GL_TEXTURE1);
    glBindTexture(GL_TEXTURE_2D, 0);
    glActiveTexture(GL_TEXTURE0);
    gfx_opengl_restore_state();
}

void gt_renderer_draw_transparent(const float mpMatrix[16], float xAdjustRatio) {
    if (!sLoaded || sNumTrans == 0) return;

    GTLighting L = get_lighting();
    float camPos[3] = { gLakituState.curPos[0], gLakituState.curPos[1], gLakituState.curPos[2] };
    float planes[6][4];
    extract_frustum_planes(planes, mpMatrix, xAdjustRatio);

    glEnable(GL_DEPTH_TEST);
    glDepthMask(GL_FALSE);
    glDepthFunc(GL_LEQUAL);
    glEnable(GL_BLEND);
    glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
    glDisable(GL_CULL_FACE);

    bind_world_uniforms(&L, mpMatrix, xAdjustRatio, camPos);
    for (uint32_t i = 0; i < sNumTrans; i++) {
        GTChunk *ch = &sTransChunks[i];
        if (!aabb_in_frustum(planes, ch->aabb)) continue;
        glBindVertexArray(ch->vao);
        glDrawArrays(GL_TRIANGLES, 0, (GLsizei)ch->numVerts);
    }

    glDepthMask(GL_TRUE);
    glBindVertexArray(0);
    glActiveTexture(GL_TEXTURE1);
    glBindTexture(GL_TEXTURE_2D, 0);
    glActiveTexture(GL_TEXTURE0);
    gfx_opengl_restore_state();
}
