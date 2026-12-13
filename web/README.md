# Georgia Tech for SM64CoopDX

Explore Georgia Tech as Mario in one continuous, single-player browser level. Start at Tech Tower and press **F**. Leave the controls centered during takeoff to collect the star over the gold letters, then cruise north past the library and athletic fields. All of campus is open from the first frame.

## Play

Use a WebGL 2 browser and click the game or press a key to enable sound. **M** opens the campus map. Choose one of 44 stops, type a building name or drop a pin, then select **Travel here**. Drag to pan, use the wheel or pinch to zoom, and select the centering button to find Mario. A dropped pin aims for the highest stable surface. If the selected point is too steep or obstructed, the game searches nearby for a safe landing. Named stops also take you under canopies and onto pedestrian bridges.

Choose **Mark** to explore on foot or with the Wing Cap. The dotted line on the map shows the direct bearing. The mint arrow under the minimap turns relative to the camera, with horizontal distance in metres or kilometres. Reopen the map and choose **Clear** to remove the waypoint. It also clears when you arrive on the ground.

Try running straight ahead from **Klaus & Binary Bridge**, **EcoCommons Slides** or **Crum & Forster**. At **Bobby Dodd Stadium**, run down Grant Field toward midfield. Try the climb up **Freshman Hill**, then go through the opening between Price Gilbert Library and Crosland Tower. At **Exhibition Hall**, take the stairs to the balcony and look back across the Pathway. For an aerial tour, boost from Tech Tower and turn west toward Tech Green, Stamps Field and the solar roof at the recreation center.

| Action | Keyboard and mouse |
| --- | --- |
| Move | WASD |
| Look and zoom | Drag, arrow keys or Q / E, mouse wheel |
| Center the camera behind Mario | C |
| Jump | Space |
| Punch or dive | X or J |
| Crouch, slide or ground pound | Shift or Z |
| Long jump | Run, crouch and immediately jump |
| Launch or boost the Wing Cap | F |
| Fly | A / D turn, S climbs and W dives. Release to cruise. Press Z to drop. |
| Campus map | M or the minimap |
| Return to the last arrival | R |
| Pause and settings | Escape or P |
| Toggle audio | V |

**Touch** uses the left stick to move. Drag the scene to look around. Tap A to jump, B to punch or dive, Z to crouch or drop and the wing to fly. Tap the minimap to travel.

**Standard gamepads** use the left and right sticks for movement and camera, the bottom face button to jump, either side face button to punch, the top face button to fly, a trigger or left bumper to crouch and the right bumper to center the camera. Select opens the map and Start pauses. Use the pointer for menus. Some browsers restrict gamepads on HTTP connections.

**Settings** include day, sunset and night, automatic or manual graphics quality, sound and music. The 16 stars and 125 coins are optional. Browser storage keeps collection progress and preferences for the current site. To start the collection again, open **Pause → Credits & data → Reset collectibles** and press twice to confirm.

## Build and serve

This single-player build uses the sources from this [SM64CoopDX](https://github.com/coop-deluxe/sm64coopdx) checkout and the four Georgia Tech data files in [web/geo](geo/README.md). The tested upstream revision is `8cd6e5977d9f`. No map download or API key is needed.

1. Install GNU Make 4.3+, Python 3.12 with venv, Node.js 22+ with npm, and an Emscripten SDK on Linux. The script detects an active `emcc`, `$EMSDK` or `$HOME/emsdk`.
2. Put your own unmodified 8 MiB **US Super Mario 64 ROM** directly in the repository's `rom/` directory, beside `web/`. Any filename works. The scanner skips symlinks. The build recognizes z64, v64 and n64 byte order from the contents, normalizes in memory and checks both [the US SHA-1](../sm64.us.sha1) and [the port's active MD5 entry](../src/pc/rom_checker.cpp). The US engine and extraction offsets require this version.
3. From the repository root, run the following commands.

```sh
./web/build.sh check-rom
./web/build.sh serve
```

Open [the local game](http://127.0.0.1:3007/). The first command only checks the ROM and is optional. The second checks the ROM, installs pinned dependencies into `web/.work/venv` and `web/node_modules/`, builds the site and starts the server. Press Ctrl+C to stop it.

The server listens on all IPv4 interfaces (`0.0.0.0`) on port `3007` by default. From another device, open the host's LAN address on port `3007`. Use `./web/build.sh` to build without serving. To serve an existing build, run

```sh
python3 web/scripts/serve.py --host 0.0.0.0 --port 3007
```

All web build products stay in `web/build/`. The server serves only `web/build/dist/`, with WebAssembly MIME types, conditional requests and compressed responses. The compression cache, object files, generated C and audio banks stay outside that document root. Re-run the build after edits. `make -C web clean` removes only the web build directory and leaves the native build and your ROM alone.

## What is included

* The web build compiles the checkout's Mario movement, actions, collision queries, animation and stereo mixer to WebAssembly. The game runs 30 simulation steps per second and interpolates the camera and pose for display. A moving collision origin keeps the port's native coordinates in range. Browser controls, graphics and audio output use the DOM, WebGL 2 and Web Audio.
* The level spans both Georgia Tech campus polygons and the surrounding Atlanta grid. [GT Simulator](https://ramblin-ten.vercel.app/) supplies the openly licensed geographic database. Additional cartography, lidar measurements and individual landmark models add roofs, arcades, stairs, bridges, stadiums, trees and street furniture. See [geography and credits](geo/README.md) for sources and refresh instructions.
* This is a stylized outdoor reconstruction. Building fronts, heights, landscaping, road details and collision surfaces are approximations. Most interiors are closed and decorative details can be non-solid. Pedestrians, NPCs, multiplayer, moving vehicles and the original game courses are excluded. The Wing Cap has a launch assist and sustained flight for the size of the map. Falls cost no lives.

## Verification

Run the following from `web/`.

```sh
./build.sh test
npx playwright install chromium
./build.sh browser
```

The first command builds, checks TypeScript and runs the actual compiled core through action, audio, travel, collision and pickup tests. It also checks ROM selection and byte order, the generated meshes, terrain, geography download, transport variants and, in a Git checkout, ignore rules and accidentally tracked private files. The suite also checks all 44 travel stops and 70 two-way routes, including both flights of the Exhibition Hall stair, the Freshman Hill climb and the elevated walkways. It verifies that Mario can settle and jump at each in-bounds search record and building center. The path test records its results in `build/walks.json`. It walks both directions of each eligible mapped pedestrian path, cycleway and stair segment at least 2 m long with a vertex inside campus. It allows steering toward each successive point. The test covers 1,629 lines and 3,258 runs on this snapshot.

The browser test launches an isolated Chromium profile and a temporary loopback server. It checks ordinary startup, graphics recovery, keyboard, mouse, simulated gamepad, emulated touch in both orientations, map corners and persistence. Use `CHROMIUM=/path/to/chromium` to select an installed executable. To test the running service and save local screenshots in the ignored build directory, run the following from `web/`.

```sh
GAME_URL=http://0.0.0.0:3007/ SCREENSHOTS=1 node tests/browser.mjs
```

## Share the mod source

Commit the web source, server, lockfile, build scripts, geographic inputs and ignore rules together. In a new checkout, `rom/.gitignore` keeps the directory present and private even for dumps with unusual filenames. The native port already supplies its own source files and tracked assets.

**Keep compiled builds private.** The site includes locally generated game material such as the player mesh, decals, HUD graphics, animations, audio samples and music. Git ignores the raw ROM, extracted files and the entire web build. Ignore rules apply to paths and untracked files. Review `git status --short --untracked-files=all` and `git diff --cached --stat` before publishing.

For a source-only overlay on a compatible checkout, `make -C web source` creates `web/out/gt-campus-mod.zip` without reading a cartridge. It contains `rom/.gitignore`, the web mod sources and documentation, and the four geographic inputs under their database license. Extract it at the root of the checkout.

The in-game **Credits & data** page includes the source attributions, a download of the adapted geographic database and a link to the third-party notices.
