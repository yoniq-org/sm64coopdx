# Campus 64

A single-player Georgia Tech level for the browser. This target compiles the Mario action, movement, math and animation code in this sm64coopdx checkout to WebAssembly. The level uses GT Simulator's deployed campus scenery, landmark builders, terrain and collision geometry. The map and character run locally in each player's browser.

The base world registers 77 landmark groups. Two adjoining Atlanta districts stream in 15 more. Ten modeled interiors have working entrances, and the Ramblin' Wreck and student team cars appear in their campus parking locations.

## Build

Place your original **big-endian US Super Mario 64 ROM** directly in `sm64coopdx/rom/`. Any filename works. The build reads that directory and checks both the active US MD5 in `src/pc/rom_checker.cpp` and the SHA-1 in `sm64.us.sha1`. The accepted hashes are listed in the [ROM directory](../rom/README.md).

Use a POSIX environment such as Linux or WSL with Node.js 22+, Python 3.10+, GNU Make 4.3+, a host C compiler and Emscripten. This target has been built with Emscripten 3.1.69. From the repository root run

```sh
cd web
npm ci
npx playwright install chromium
npm run build
npm start
```

`npm start` listens on all IPv4 interfaces, equivalent to `npm start -- 0.0.0.0 3004`. From another device, use the server's hostname and port `3004`. On the host, [play locally](http://127.0.0.1:3004/).

Set `EMCC` to the compiler executable if Emscripten is outside `PATH` and the usual emsdk location. Set `CHROMIUM_PATH` to use an existing Chromium installation for rendering and tests. Once the toolchain and browser are installed, the build uses local files throughout.

The server reads only `web/build/public/`. After building, Node.js, `web/server.mjs`, and that directory are sufficient to host the game. Run `npm test` from `web/` to exercise movement, collision, interiors and district streaming through a temporary local listener. To test the running deployment from the host, run `npm test -- http://0.0.0.0:3004/`.

The game requires WebGL 2. The renderer uses GT Simulator's automatic graphics settings on hardware GPUs. On a software renderer it reduces the drawing resolution and nearby detail distance. Open `/?quality=full` to force the full scene detail, shadows and viewing distance on any renderer.

## Play

Select **Enter campus** to start at the Tech Tower lawn. **Campus map** lets you choose a named landmark or building, or drop a pin anywhere. The map also supports panning and zooming. Open it during play with M or the minimap. Use E at a marked doorway to visit a modeled interior. Esc opens the pause menu.

The live coordinates above the minimap give Mario’s world position in metres, to two decimal places. X increases east, Y measures height above the world origin, and Z increases south. Use X and Z for map placements. Include Y to specify a floor, rooftop, or spot in the air.

At Bobby Dodd Stadium, Bowser in the Sky starts at midfield at X 414.02, Z 239.11. He charges Mario on foot and follows him through jumps. Take flight with the Wing Cap or cross a sideline or end line and Bowser patrols the turf. Land inside the field and he picks up the chase again. The field extends from X 389.80 to 437.81 and Z 184.05 to 292.53.

At Russ Chandler Stadium, Chain Chomp guards the mound. Its wooden post is fixed at X 233.11, Y −8.69, Z −314.46. Approach to hear the bark and trigger a lunge. Mario can stand on the post and ground-pound it while the chain holds.

MIPS starts on the turf at Roe Stamps Field at X −554.77, Z −239.08. Approach and he runs to another spot on the field. Face him and use Punch or Dive to catch him. Press Punch again on the ground to put him down and repeat the chase. If Mario carries him off the field or uses the campus map to travel, MIPS stays on the field.

Three objects stand side by side on the Tech Tower lawn, seven metres in front of Mario when he spawns.

- **Front-left — red Wing Cap box.** Jump into the underside of the floating box and collect the cap it releases. Triple-jump or launch from the cannon to fly.
- **Straight ahead — cannon.** Drop into the square opening in the lawn. The cannon rises, swivels and tilts into position. When the sight appears, aim with the movement controls and press Jump to launch Mario.
- **Front-right — Koopa.** Land on the turtle to knock its shell loose. Land on the shell or run into it to ride. Jump to hop over obstacles and crouch on the ground to dismount.

Touch the **T** in the Tech Tower sign facing the spawn lawn to collect it. Mario hovers at the point of contact and performs his star dance as the letter circles him. He drops one second after saying “Here we go!” The letter stays collected until the page reloads.

| Action | Keyboard and mouse | Gamepad |
| --- | --- | --- |
| Move | W A S D | Left stick |
| Jump | Space or J | A / Cross |
| Punch, kick, dive, grab or put down | X or K | X / Square |
| Crouch or ground pound | Shift or Ctrl | LT / L2 |
| Look around | Drag or arrow keys | Right stick |
| Camera distance | Mouse wheel | |
| Campus map | M | |
| Pause | Esc | |

Touch devices have a movement stick, camera drag, and A, B and Z buttons. The player uses SM64's native action transitions for chained jumps, long jumps, wall kicks, dives and ledge grabs. Collision queries use the campus spatial index, with a moving coordinate origin to keep the full map within SM64's local coordinate range.

## Repository contents

| Path from repository root | Contents |
| --- | --- |
| `web/scenery/` | The 72 original GT Simulator deployment files used by the level, including its scene builders, world, terrain, districts and fonts. The build verifies each file against `web/tools/scenery.lock.json` and adapts a copy of the entry point for Mario. |
| `web/public/` | The interface, fonts, campus cover, map image and searchable location directory included in Git. |
| `web/src/`, `web/engine/`, `web/tools/`, `web/server.mjs` | Browser and engine source, build and test tools, and the Node.js server. |
| `rom/` | Each builder's local ROM. Git tracks the directory instructions. |
| `web/build/` | Ignored build products, including the compiled engine, native decoder and complete playable site. The build extracts Mario, the Tech Tower actors, Bowser, Chain Chomp, MIPS, and their textures, animations and audio from the local ROM and renders the title portrait here. |

To update the checked-in campus artwork after a scenery change, run `npm run campus-art` after building. It renders the scenery without loading Mario and writes the cover, atlas and locations into `web/build/public/campus/`. Review and copy those three files into `web/public/campus/` to include them in a commit.

Campus scenery comes from Aniketh Cheluva's GT Simulator. The simulator credits OpenStreetMap contributors for the geographic database (ODbL), and AWS Terrain Tiles with USGS elevation data. Its browser renderer uses three.js and JetBrains Mono. The corresponding notices are in `web/public/licenses/`, and the interface font licenses are in `web/public/fonts/`. [GT Simulator](https://ramblin-ten.vercel.app/) · [OpenStreetMap attribution](https://www.openstreetmap.org/copyright).

The bundled credits identify terms for the map data, renderer and fonts. Redistribution permission for the simulator's original scene code and artwork is unverified.
