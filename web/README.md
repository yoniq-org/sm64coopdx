# Campus 64

A single-player browser target for SM64CoopDX. Mario starts on Tech Green. The level uses the terrain, streets, buildings, vegetation, individually modeled landmarks and authored interiors from the public [GT Simulator](https://ramblin-ten.vercel.app/). The parked Ramblin’ Wreck and engineering team vehicles use their original models. The campus is the only selectable level. NPCs and traffic are disabled.

## Play

Open the running server in a WebGL 2 browser and choose **Enter campus**. Hardware-accelerated rendering gives the best view distance and frame rate. The first visit downloads the game engine and constructs the campus. All requests during play go to the local server.

| Action | Control |
| --- | --- |
| Move | WASD or arrow keys |
| Jump | Space |
| Punch or dive | J |
| Crouch or ground pound | Shift |
| Rotate the camera | Drag the scene or press Q/E |
| Adjust camera pitch or distance | I/K or mouse wheel |
| Use a door | F or the on-screen prompt |
| Map and fast travel | M |
| Pause | Escape |

The map supports search, drag to pan, zoom, and dropping a destination pin. Gamepads and touch controls are also supported.

## Build and run

Place your own original, big-endian US Super Mario 64 ROM in the checkout’s `rom/` directory. Any filename works. The build checks the US SHA-1 from `sm64.us.sha1` and the active US MD5 in `src/pc/rom_checker.cpp`. It reads the matching file in place. [ROM input and expected hashes](../rom/README.md)

On Linux, install the port’s native build prerequisites, Python 3, Git, curl, GNU Make 4.3+, Node.js 20+ and Emscripten. This target was tested with Emscripten 7.0.5. Activate the SDK, or install it under `~/emsdk`. Starting at the repository root, run

```sh
cd web
npm ci
npx playwright install chromium
npm run build
npm start
```

Open [localhost on port 3005](http://localhost:3005/) on the server machine, or use its LAN address from another device. The default binding is `0.0.0.0:3005` (all IPv4 interfaces). Set `HOST` or `PORT` to change the binding. Run `npm test` from `web/` with the server running.

The first build needs network access for toolchain packages, Lua 5.3.6, libsm64 and its pinned Mario geometry import. The campus snapshot and fonts come from this checkout. Set `JOBS` to adjust compilation concurrency. Set `REBUILD_COVER=1` to retake the title images with Chromium.

## What belongs in Git

| Path | Contents |
| --- | --- |
| `web/assets/gt-simulator/` | Versioned simulator modules, world geometry, elevation data and data manifest |
| `web/assets/fonts/` | Barlow Condensed and DM Sans with their OFL notices |
| `web/src/`, `web/tools/`, `web/build.sh`, `web/serve.mjs`, package files | Browser interface, CoopDX bindings, build tools and the HTTP server |
| `rom/` | The README is versioned. Every other file is private to the local checkout |
| `web/build/` | Ignored compiler output, build dependencies, extracted banks, rendered title images and deployment files |
| `web/node_modules/` | Ignored local Node.js dependencies |

The web server serves only `web/build/public/`. Mario’s geometry, textures, animations, audio and both title images are generated locally. A source commit contains the server and the campus files needed to recreate this directory. Desktop builds use their usual output location.

## Map and engine

The checked-in simulator snapshot uses the entry module `main-VKHPN4XM.js`, world data `31fc07fc`, and terrain data `a8b95f59`. The build selects campus layers and connects their geometry to CoopDX collision. Simulator models and map data retain their original attribution. [GT Simulator](https://ramblin-ten.vercel.app/) · [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

Mario’s actions, collision, animation timing and sound use the CoopDX engine. The libsm64 display-list adapter renders the resulting pose. [SM64CoopDX](https://github.com/coop-deluxe/sm64coopdx) · [libsm64](https://github.com/libsm64/libsm64)
