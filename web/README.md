# Campus 64

Campus 64 is a single outdoor Georgia Tech level for the browser. Start at Tech Tower Lawn, follow the coins, and look for 12 stars. The map covers 2.8 km east to west and 2 km north to south, including neighboring Atlanta blocks. Progress lasts until you reload the page.

The browser build compiles the movement and animation routines from this sm64coopdx checkout to WebAssembly. A small single-player host runs Mario at 30 simulation steps per second. Three.js renders the level and interpolates the player poses. The desktop game and its build system are unchanged. The web host leaves out multiplayer, Lua mods, NPCs, interiors and the original courses.

## Play

Use a WebGL 2 browser with hardware acceleration enabled. Sound starts on first input.

| Action | Keyboard or mouse |
| --- | --- |
| Move | WASD or arrow keys |
| Jump | Space. Jump again on landing for a double jump |
| Punch or dive | X |
| Crouch or ground pound | Shift or Z. Crouch and jump while running for a long jump |
| Rotate and zoom | Drag or press Q / E. Scroll or press − / + |
| Toggle overhead view | C |
| Open map | M. Search by name, choose a destination or click the map to travel |
| Return to last start | R |
| Help, sound, full screen | H, V, F |
| Close a dialog | Escape |

On touchscreens, steer with the left stick and drag the scenery to rotate. A jumps, B punches or dives, and Z crouches or ground pounds. Tap the minimap to travel.

## Build and serve

The browser source and Georgia Tech map ship together in this repository. A normal build uses the bundled files in `web/public/gt/` and requires no map downloads or GIS tools.

Use Linux with Bash, Python 3.9 or later, Node.js with npm, and Zig on your PATH. Tested with Python 3.12, Node 26.15 and Zig 0.17.1. The native sources must be available in the parent sm64coopdx checkout.

1. From the repository root, run `mkdir -p rom`.
2. Put your own Super Mario 64 US Rev 0 dump directly in `rom/`. The filename is arbitrary. The folder is excluded from Git.
3. From the same repository root, run the following commands.

```sh
cd web
npm ci
npm run build
npm start
```

The build checks regular files in `rom/` against the enabled US MD5 in [rom_checker.cpp](../src/pc/rom_checker.cpp) and the SHA-1 in [sm64.us.sha1](../sm64.us.sha1). It recognizes big-endian, byte-swapped and little-endian dumps by content. Byte order is normalized in memory. The original stays in place. To check the dump without building, run `python3 tools/rom.py --check` from `web/`.

Open [the local game](http://localhost:3008/). The server listens on all interfaces by default. Set `HOST=127.0.0.1` to restrict it to this machine, or set `PORT` to change the port. Restart after rebuilding because the server loads the site into memory. To work on JS and CSS, stop the production server and run `npm run dev` after the first build.

## What to commit

Include the repository's `.gitignore`, the web source, and all 144 files in `web/public/gt/`. The campus data consists of 140 ground tiles, the base texture, the map, the terrain height field and the campus JSON. Keep the original OpenStreetMap attribution visible when sharing the level.

The production site is built in `web/build/`. The build recreates this directory each time. The generated `anim.h`, compiled WebAssembly, player model, HUD and sounds all stay under it. The server loads the entry page and resources from `assets/`, `gt/` and `local/` under the build directory. Players receive the game data needed to play, so keep the server on a trusted network. Keep `rom/`, `web/build/`, development dependencies and geographic processing caches out of Git.

For a shareable overlay, run `npm run source` from `web/`. It creates `build/campus-64-source.zip` from an explicit list of source and campus files. Extract the `web/` folder at the root of an sm64coopdx checkout and merge the included root `.gitignore` with any local rules. The tested base commit is `8cd6e5977d9f920d51ca71f2c61801d019ed79c6`.

## Tests

From `web/`, after building, install the test browser once and run the suite.

```sh
npx playwright install chromium
npm test
git -C .. status --short --untracked-files=all
```

The tests check Git exclusions, compare all campus assets with the production copies, and run Chromium on an independent loopback server. They cover movement at 26 destinations, star placement, collision at Tech Tower, Mario actions, the map, keyboard, touch, camera and audio. A one-meter grid check estimates connectivity between all destinations and stars.

## Optional map regeneration

Only use `npm run map` when you want to replace the versioned campus files. This requires curl, uv, Python 3.11 and DejaVu fonts. The first run downloads roughly 570 MB of geographic inputs and installs GIS dependencies into `web/.venv/`. Subsequent runs reuse `web/.cache/`. Move this cache aside for fresh upstream data. Review changes to `public/gt/` before committing because the upstream map changes over time. Run `npm run build` to use the updated map. `REMAP=1 npm run build` runs both steps together.

## Level sources and editing

- [GT Simulator](https://ramblin-ten.vercel.app/) provided the visual reference. The level is independently constructed. Building heights, façades, vegetation, street furniture and collision shapes are approximate.
- [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via the [Geofabrik Georgia extract](https://download.geofabrik.de/north-america/us/georgia.html), supply footprints, paths, roads, land use and names. OpenStreetMap data is available under the Open Database License.
- [USGS 3DEP](https://www.usgs.gov/3d-elevation-program) Georgia statewide 2018 lidar supplies terrain, roof and tree canopy measurements. Construction and planting since the survey can differ from the model.

`tools/osm.py` and `tools/lidar.py` fetch the geographic sources. `tools/terrain.py` processes the point clouds. `tools/campus.py` builds the height field, map, ground textures and scenery data. Coordinates are meters east and south from 33.7765° N, 84.397° W. One meter corresponds to 100 engine units.

Edit façades in `src/buildings.js`, custom structures in `src/landmarks.js`, props in `src/scenery.js`, and travel points and collectibles in `src/explore.js`. Keep collision surfaces in sync with edited geometry using `src/physics.js`. The WebAssembly boundary is in `native/game.c` and `src/player.js`.
