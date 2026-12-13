#ifndef GT_RENDERER_H
#define GT_RENDERER_H

#include <stdbool.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

#define GT_GBI_TAG_OPAQUE      0x47544331U /* "GTC1" */
#define GT_GBI_TAG_TRANSPARENT 0x47544332U /* "GTC2" */

bool gt_renderer_init(const char *gfxBinPath);
void gt_renderer_shutdown(void);
bool gt_renderer_is_loaded(void);

// Called directly from gfx_pc.c inside gfx_run_dl() with exact SM64 MP_matrix & x_adjust_ratio
void gt_renderer_draw_opaque(const float mpMatrix[16], float xAdjustRatio);
void gt_renderer_draw_transparent(const float mpMatrix[16], float xAdjustRatio);

// Live Time-of-Day presets: 0=Afternoon Gold, 1=High Noon, 2=Atlanta Sunset, 3=Campus Night
void gt_renderer_set_time_preset(int preset);
int  gt_renderer_get_time_preset(void);

// External helper from gfx_opengl.c to restore SM64's VAO/VBO/program/texture state
extern void gfx_opengl_restore_state(void);

#ifdef __cplusplus
}
#endif

#endif // GT_RENDERER_H
