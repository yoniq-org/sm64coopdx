# Super Mario 64 — Georgia Tech Campus (Web Port)

WebAssembly + WebGL port of `sm64coopdx` hosting the 1:1 Georgia Tech University campus recreated from GT Simulator.

## Directory Layout
- `web/index.html` — Web UI, loader, live campus zone HUD, and 18-landmark Quick-Warp drawer
- `web/server.mjs` — Node.js HTTP server (`PORT=3001`) serving `web/build/us_web`, `assets/gt_campus_custom.bin`, `lang/English.ini`, and streaming the verified ROM from `rom/`
- `web/build/` — Emscripten WebAssembly build output directory (gitignored)
- `rom/` — Place your vanilla US Super Mario 64 ROM matching MD5 `20b854b239203baf6c961b850a4a51a2` (gitignored)
- `tools/gt_campus_gen/build_gt_campus.mjs` — Rebuilds `assets/gt_campus_custom.bin` from the bundled GT Simulator terrain, world, and 76 procedural landmark modules

## Rebuilding & Running

1. **(Optional) Regenerate the Georgia Tech campus binary pack**:
   ```bash
   node tools/gt_campus_gen/build_gt_campus.mjs
   ```

2. **Compile `sm64coopdx` to WebAssembly (outputs into `web/build/us_web/`)**:
   ```bash
   make TARGET_WEB=1 -j$(nproc)
   ```

3. **Place a vanilla US SM64 ROM in `rom/`** (verified against MD5 `20b854b239203baf6c961b850a4a51a2`), then launch the web server:
   ```bash
   node web/server.mjs
   ```
   Open `http://0.0.0.0:3001` (or `http://localhost:3001`).
