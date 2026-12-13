"""Package the browser sources and campus assets as an overlay for sm64coopdx."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
out = root / "build" / "campus-64-source.zip"
out.parent.mkdir(exist_ok=True)

# List the files explicitly so new local exports and scratch files cannot
# accidentally enter the source download.
files = [
    ".gitattributes",
    ".gitignore",
    "README.md",
    "index.html",
    "package.json",
    "package-lock.json",
    "native/SDL2/SDL.h",
    "native/game.c",
    "native/host.txt",
    "src/buildings.js",
    "src/explore.js",
    "src/graphics.js",
    "src/landmarks.js",
    "src/main.js",
    "src/physics.js",
    "src/player.js",
    "src/scenery.js",
    "src/style.css",
    "tools/build.sh",
    "tools/campus.py",
    "tools/lidar.py",
    "tools/map.sh",
    "tools/osm.py",
    "tools/requirements.txt",
    "tools/rom.py",
    "tools/serve.mjs",
    "tools/source.py",
    "tools/terrain.py",
    "tools/test.mjs",
    "tools/wasm.sh",
]
campus = ["campus.json", "terrain.dat", "base.webp", "plan.webp"]
campus.extend(f"{tile}.webp" for tile in range(140))
with ZipFile(out, "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
    archive.write(root.parent / ".gitignore", ".gitignore")
    for name in files:
        src = root / name
        if src.resolve() != src or b"\0" in src.read_bytes():
            raise ValueError(f"Expected a plain text source file at {name}")
        archive.write(src, "web/" + name)
    for name in campus:
        src = root / "public/gt" / name
        if src.resolve() != src or not src.is_file():
            raise ValueError(f"Expected a campus asset at {name}")
        archive.write(src, "web/public/gt/" + name)
print(
    f"Wrote {out.relative_to(root)} with {len(files) + 1} sources and {len(campus)} campus assets."
)
