# Georgia Tech 64

One outdoor, single-player course for the web build of sm64coopdx. Start on Tech Green, collect up to 100 coins, explore at street level or use the Wing Cap to reach the rooftops. The whole course stays in one continuous coordinate system, including West Campus, the Historic District, the stadiums and the bridges to Tech Square. There are no NPCs or other game levels.

This target compiles the port's Mario action, movement, animation and collision code to WebAssembly. Three.js draws the campus and the animated player. It has its own local camera, controls and audio implementation. Multiplayer, the Lua mod loader, save slots and the desktop menus are outside this target. The native game source and its build remain separate.

## Play

With the server listening on `0.0.0.0:3006`, open [the campus locally](http://127.0.0.1:3006/) or use the server's network address and port `3006` from another device. The browser needs WebGL 2 and WebAssembly. Sound starts after the first button press. Open the pause menu for sound and fullscreen controls. Reloading starts a fresh coin count.

| Action | Keyboard and mouse |
| --- | --- |
| Run | W A S D |
| Jump | Space |
| Punch, kick or dive | X |
| Crouch or ground pound | Z or Shift |
| Long jump | Run, hold Z briefly, then press Space |
| Launch or boost | F |
| Fly | A and D bank, S climbs, W dives, Z ends flight |
| Look around | Drag the scene, use Q and E or use the arrow keys |
| Zoom and recenter | Scroll to zoom, C to recenter |
| Toggle aerial view | V |
| Map and building search | M or the minimap |
| Respawn at your last destination | R |
| Pause or resume | H or Esc |

The map has 20 numbered starting spots. Drag to pan and use the wheel or + and − to zoom. Select a number to arrive on foot, or click an unmarked point to land on its highest collision surface. Search also includes named buildings, with roof arrivals when available. Press Esc to close the map from the search field.

On a touchscreen, use the left stick to run and drag the scene to look. A jumps, B attacks, Z crouches and F launches. The pause menu includes aerial view. A standard gamepad works in browsers that expose the Gamepad API. Use the two sticks to move and look, the lower face button to jump, either side button to attack, the upper button to fly, the left shoulder to crouch and Start to pause.

## Build from a fresh checkout

1. Place your own unmodified, big-endian US Super Mario 64 ROM directly in the repository's [rom/](../rom/README.md) directory. Any filename works. The build skips mismatches and reads the first regular file that matches both the active US MD5 in [rom_checker.cpp](../src/pc/rom_checker.cpp) and the SHA-1 in [sm64.us.sha1](../sm64.us.sha1). This target uses US asset offsets. It does not follow ROM symlinks or convert byte-swapped dumps.
2. On Linux, install Node.js with npm, Python 3.11 or 3.12 with venv or uv, a C compiler, GNU Make 4.3 or newer, FFmpeg and the Emscripten SDK. Activate Emscripten in your shell or install it under `~/emsdk`. The build looks for `emsdk_env.sh` there or under `$EMSDK` if needed.
3. Run the following commands from the sm64coopdx root.

```sh
cd web
npm run build
npm start
```

The build script installs packages from the lockfile and Python requirements, converts the local player data, compiles the engine and bundles the game. The [campus snapshot](assets/campus/) includes the map, terrain, surface types and all 384 ground textures. A normal build uses these files directly. Downloading the raw surveys is optional.

The server binds to all IPv4 interfaces at `0.0.0.0:3006` by default. For local access only, run `HOST=127.0.0.1 PORT=3006 npm start`. Open the URL printed on startup. Only the game's runtime files under `web/build/public/` are served. Clients receive generated character art and audio to play. The original ROM, source, compiler intermediates and survey cache remain outside the served directory. Use a trusted network for the running game.

### Iterating

Run these commands inside `web/` after the first build. Refresh the browser to pick up changes.

| Change | Command |
| --- | --- |
| JavaScript, HTML, CSS or bundled campus files | `npm run bundle` |
| C bridge or upstream engine | `make -j4 engine && npm run bundle` with Emscripten active |
| ROM converter | `.venv/bin/python tools/player.py` |
| Check the ROM without building | `python3 tools/rom.py` |
| Regenerate the campus from surveys | `npm run campus && npm run bundle` |

Regenerate the campus only when updating the map. This step rewrites the shareable files under `web/assets/campus/` and can run without a ROM. It installs the extra packages in `requirements-campus.txt` and needs osmium-tool for the initial extract. Set `OSMIUM` to override its executable. Allow several GB of disk and RAM. Use `JOBS=2` on smaller machines. The source downloads and intermediate elevation grids are reused from `.cache/`. Start with an empty cache to refresh all the source data. Upstream mapping data can change between downloads.

### Verification and Git

```sh
npm run check:git
npx playwright-core install chromium
npm test
```

The browser test uses a running server. Set `GAME_URL` to override the address and `CHROMIUM` for an existing Chromium executable. It checks keyboard and touch interactions, flight, aerial view, map travel, all 20 landmark approaches, clearance at all 100 coins, five specific rooftop heights and 1,692 distributed starts. The `?debug` query exposes the state used by the test. Use `?start=1` for Tech Tower and `?start=2` for Bobby Dodd Stadium.

Include the repository ignore rules, `rom/README.md`, the web sources, the server and `web/assets/campus/` in the commit. The snapshot contains only geographic data and original map artwork. Web assets such as images, sound, models and the two terrain binaries can be versioned. Keep the ROM and the entire local `web/build/` tree out of Git. The local build contains the WebAssembly module, converted model, textures, animations, sound and compiled site.

The Git check verifies that every campus file is available for a checkout and that Git excludes the 2,072 native asset paths in [assets.json](../assets.json), ROM names, local builds and dependency directories. After a build it also compares file contents to catch renamed copies of player assets. It allows one identical sound already in the upstream tree at its original path. Review the staged diff before publishing.

## How the course is built

- [tools/fetch.py](tools/fetch.py) retrieves [OpenStreetMap data](https://www.openstreetmap.org/copyright) via the [Geofabrik Georgia extract](https://download.geofabrik.de/north-america/us/georgia.html), the Georgia Tech [tree inventory](https://services2.arcgis.com/I9cUOJUZvdGAJncI/arcgis/rest/services/Trees_All_View1/FeatureServer/0) and [sidewalk layer](https://services2.arcgis.com/I9cUOJUZvdGAJncI/arcgis/rest/services/GTSidewalks/FeatureServer/0), and the 2018 Georgia survey from [USGS 3DEP](https://www.usgs.gov/3d-elevation-program). Map data © OpenStreetMap contributors under the ODbL.
- [tools/survey.py](tools/survey.py) separates ground, structure and tree returns. The local origin is 33.7747° N, 84.3973° W. Positive X goes east and positive Z goes south. The 3,072 × 2,304 m area includes adjacent Midtown streets. [tools/campus.py](tools/campus.py) combines mapped footprints, survey heights and procedural detail. [tools/groundmap.py](tools/groundmap.py) bakes paths, parking, fields, markings, shadows and surface materials into the map and 192 pairs of ground tiles.
- [src/architecture.js](src/architecture.js) triangulates roofs and courtyards. [src/landmarks.js](src/landmarks.js), [src/commons.js](src/commons.js) and [src/frontages.js](src/frontages.js) add custom geometry. [src/physics.js](src/physics.js) and [engine/bridge.c](engine/bridge.c) stream a 96 m collision window into the native collision system at 96 game units per metre, keeping nearby geometry within the engine's signed coordinate range. Player simulation runs in 30 Hz steps.
- [tools/player.py](tools/player.py) reads the supplied ROM and the port's model descriptions to generate local animation, model, decal and sound data. [engine/solo.c](engine/solo.c) supplies the single-player platform hooks.

[GT Simulator](https://ramblin-ten.vercel.app/) inspired the campus treatment. This is an independent reconstruction from survey data and original geometry. Architectural references include the [campus map](https://admission.gatech.edu/images/pdf/CampusMapJuly2025.pdf), [Clough Commons](https://ce.gatech.edu/node/7514), [Ferst Center](https://arts.gatech.edu/ferst-center), [Klaus](https://provost.gatech.edu/news/taking-undergraduate-computer-science-online), [Kendeda](https://www.buildinggreen.com/blog/redefining-risks-sustainable-buildings) [College of Computing](https://www.cc.gatech.edu/buildings-and-facilities), [McCamish Pavilion](https://www.hgor.com/our-work/gatech-mccamish), [Exhibition Hall](https://discoveratlanta.com/meetings/partner/exhibition-hall-at-georgia-tech-student-center/) and [Campus Recreation Center](https://gymnearx.com/atlanta/gnx/georgia-tech-campus-recreation-center). Reference photographs are not shipped. Building heights, facades, roof fixtures, plantings and street furniture are approximations where surveys are incomplete or out of date. Buildings have playable exteriors and roofs. Interiors, swimming and traffic simulation are omitted.
