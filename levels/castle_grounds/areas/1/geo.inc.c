// Georgia Tech Campus — Single-Level GeoLayout
const GeoLayout castle_grounds_geo_00073C[] = {
   GEO_NODE_SCREEN_AREA(10, SCREEN_WIDTH/2, SCREEN_HEIGHT/2, SCREEN_WIDTH/2, SCREEN_HEIGHT/2),
   GEO_OPEN_NODE(),
      GEO_ZBUFFER(1),
      GEO_OPEN_NODE(),
         GEO_CAMERA_FRUSTUM_WITH_FUNC(50, 40, 30000, geo_camera_fov),
         GEO_OPEN_NODE(),
            GEO_CAMERA(16, 0, 400, 1800, 0, 200, 960, geo_camera_main),
            GEO_OPEN_NODE(),
               GEO_ASM(0, geo_gt_campus_opaque),
               GEO_RENDER_OBJ(),
               GEO_ASM(1, geo_gt_campus_transparent),
            GEO_CLOSE_NODE(),
         GEO_CLOSE_NODE(),
      GEO_CLOSE_NODE(),
   GEO_CLOSE_NODE(),
   GEO_END(),
};
