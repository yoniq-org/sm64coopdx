# Georgia Tech campus geography

The geographic database and compiled geographic records in this distribution are available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The individual OSM contents are subject to the [Database Contents License](https://opendatacommons.org/licenses/dbcl/1-0/). This notice applies to the geography. The renderer, game code and cartridge material are separate.

## Sources

* [GT Simulator](https://ramblin-ten.vercel.app/) by @anikethcheluva identifies its baked campus map as an ODbL derivative database in its credits. The source snapshots are the [world records](https://ramblin-ten.vercel.app/data/world-31fc07fc.v2.bin.gz) and [terrain grid](https://ramblin-ten.vercel.app/data/terrain-a8b95f59.v2.bin.gz). The mod uses its own reader in `scripts/mapdata.py` with both SHA-256 digests. The reader expands delta-coded coordinate streams, polygon rings and the elevation raster.
* The [Geofabrik Georgia extract](https://download.geofabrik.de/north-america/us/georgia.html) supplies additional OpenStreetMap features. The PBF used here had SHA-256 `a51f36a0880035211f95e923ed1f1682cadec2305eef2424a33476d209f5d8bd`. The latest extract changes over time. The included output fixes the build to this snapshot.
* Source elevation comes from AWS Terrain Tiles / Mapzen Terrarium, derived from USGS 3DEP / NED. Roof levels and crown estimates come from public domain [USGS 3DEP](https://www.usgs.gov/3d-elevation-program) lidar, [Georgia statewide 2018, block B2](https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/LPC/Projects/GA_Statewide_2018_B18_DRRA/GA_Statewide_B2_2018/LAZ/). Six point clouds span e1063 through e1065 and n1254 through n1255. Their SHA-256 digests are in `scripts/survey.py`.

## Reconstruction

The base snapshot includes both campus polygons, 5,696 building and building-part records, 12,158 road and path centerlines, 1,484 surface areas and 196 barriers. The engine covers the 6.08 by 5.36 km terrain extent, including the surrounding streets in Atlanta. The playable data also include individual arcades, additional walkway connections, level sports surfaces and modeled parking spaces.

The survey combines classified returns on a one-metre grid. Local maxima over surrounding ground give 18,483 candidate tree crowns. OpenStreetMap positions, additional planting and spacing rules supplement them. The compiler also removes crowns inside buildings or across selected walks. The 1,490 sampled roof profiles report height percentiles. Where samples indicate a pitched roof, `scripts/roofline.py` fits a setback and pitch and uses the polygon's straight skeleton to build the hips, valleys and ridges. This snapshot includes 224 such profiles. The model has 25 buildings with separately shaped ground-floor passages.

The landscape and building models are original approximations. The scan predates several major construction projects. For the newer features, references include [Georgia Tech's EcoCommons](https://facilities.gatech.edu/ecocommons), the [ASLA plan and photos](https://www.asla.org/awards-events-main-landing/honors-awards/pro-student-awards/2024-professional-awards/9427), [Technology Square Phase 3](https://www.scheller.gatech.edu/about-scheller/tech-square/tech-square-phase-3.html) and [GTRI's CODA page](https://www.gtri.gatech.edu/about/location/coda-building). Reference material for central campus includes [Cooper Carry's Campus Center photos](https://www.coopercarry.com/projects/georgia-tech-campus-center/), [the Ferst Center](https://arts.gatech.edu/ferst-center), [the library](https://library.gatech.edu/about) and [the alumni association's Freshman Hill survey](https://www.gtalumni.org/news/2026/measuring-freshman-hills-steepest-point.html). The mod contains no reference photographs. Mapped positions, visual details and collision surfaces are intended for exploration in the game.

## Coordinates and files

The horizontal origin is 33.77466° N, 84.39733° W. Local X increases east and Z increases south. World Y measures height in metres relative to a 284.1 m datum. JSON coordinates use decimetres unless specified below.

* `campus.json.gz` stores the expanded records. A polygon has an exterior `xy` with optional interior rings in `holes`. Names use `n`, categories use `k` or `t`, widths use `w` and heights use `h`. Identifiers starting with w, n and r generally refer to OSM ways, nodes and relations.
* `heights.i16.gz` stores a 1,217 by 1,073 row-major grid of signed little-endian 16-bit elevations in decimetres. Samples start at (−2400, −2720) m, with 5 m spacing in X and Z.
* `fixtures.json.gz` holds supplemental fixtures, garden polygons and the list of additional paths. A fixture contains a category, X and Z.
* `survey.json.gz` has roof percentiles (10, 50, 85 and 97), fitted roof shells and canopy tuples in the order X, Z, height, radius. Each shell records an eave level in decimetres, nodes in the order X, Z, rise above eave in **centimetres**, and faces indexing those nodes.
* The in-game data download also contains `compiled/campus.json`, `compiled/cars.json` and `compiled/land.bin`. These add modeled roof levels, the planted canopy, walkways, parking and the graded terrain. Road `deck` arrays and signed 16-bit terrain samples are in **centimetres**. A building's optional `lower` shapes describe the footprint under the `soffit` height in decimetres. Car tuples give X, Z and heading in degrees.

## Refresh the inputs

A standard game build uses the four checked-in geographic inputs. To remeasure them, start in `web/` after running `./build.sh`. Download a Georgia OSM PBF from Geofabrik. The survey script uses curl to fetch the six USGS tiles and keeps the raw files in the ignored `.work/` directory. The following commands replace the geographic inputs.

```sh
.work/venv/bin/python -m pip install -r scripts/requirements-refresh.txt
.work/venv/bin/python scripts/mapdata.py
.work/venv/bin/python scripts/supplement.py /absolute/path/to/georgia.osm.pbf
.work/venv/bin/python scripts/survey.py
./build.sh test
```

Changes to the base snapshot can alter feature identifiers or edge ordering. Recheck the landmark footprints, routes and bridge heights after a refresh. Keep this notice and credit the data sources when redistributing the geography under ODbL.
