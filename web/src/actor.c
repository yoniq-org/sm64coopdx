/* Render the CoopDX pose into a triangle buffer using libsm64's display-list
 * interpreter. The interpreter does not advance Mario's physics. */
#include <emscripten.h>
#include "decomp/shim.h"
#include "decomp/memory.h"
#include "decomp/engine/geo_layout.h"
#include "decomp/game/rendering_graph_node.h"
#include "decomp/mario/geo.inc.h"
#include "decomp/game/object_stuff.h"
#include "gfx_adapter.h"
#include "load_anim_data.h"
#include "load_tex_data.h"
#include "libsm64.h"

static struct GraphNode *model;
static struct Object actor;
static struct Area area;
static struct Camera camera;
static struct MarioAnimation animation;
static float input[32], pos[9216], normal[9216], color[9216], uv[6144];
static struct SM64MarioGeometryBuffers geo = { pos, normal, color, uv, 0 };
static u8 atlas[SM64_TEXTURE_WIDTH * SM64_TEXTURE_HEIGHT * 4];
EMSCRIPTEN_KEEPALIVE void *actor_buffer(int i) {
    void *buffers[] = {input, pos, normal, color, uv, atlas};
    return buffers[i];
}
EMSCRIPTEN_KEEPALIVE void actor_init(const u8 *assetMemory) {
    global_state_bind(global_state_create());
    memory_init();
    load_mario_textures_from_rom(assetMemory, atlas);
    load_mario_anims_from_rom(assetMemory);
    model = process_geo_layout(alloc_only_pool_init(), mario_geo_ptr);
    gCurrentArea = &area;
    area.camera = &camera;
    gCurrentObject = gMarioObject = gMarioState->marioObj = &actor;
    gMarioState->marioBodyState = &g_state->mgBodyStates[0];
}
EMSCRIPTEN_KEEPALIVE int actor_render(void) {
    struct MarioBodyState *body = gMarioState->marioBodyState;
    struct AnimInfo *a = &actor.header.gfx.animInfo;
    gAreaUpdateCounter++;
    gGlobalTimer++;
    for (int i = 0; i < 3; ++i) {
        actor.header.gfx.angle[i] = input[3+i];
        actor.header.gfx.pos[i] = input[10+i];
        actor.header.gfx.scale[i] = input[13+i];
        body->torsoAngle[i] = input[16+i];
        body->headAngle[i] = input[19+i];
    }
    body->action = ((u32 *)input)[28];
    body->handState = input[22]; body->eyeState = input[23]; body->punchState = input[27];
    load_mario_animation(&animation, (u32)input[6]);
    a->curAnim = animation.targetAnim;
    a->animYTrans = 0xBD;
    a->animFrame = input[7];
    a->animTimer = gAreaUpdateCounter;
    gfx_adapter_bind_output_buffers(&geo);
    geo_process_root_hack_single_node(model);
    return geo.numTrianglesUsed;
}
