"""Write gzip sidecars atomically, leaving the precompressed GIS format intact."""

import gzip
from pathlib import Path

dist = Path(__file__).resolve().parents[1] / "build/public"
for source in dist.rglob("*"):
    if source.suffix not in {
        ".wasm",
        ".css",
        ".mjs",
        ".js",
        ".pack",
        ".html",
        ".ttf",
        ".json",
    }:
        continue
    sidecar = source.with_suffix(source.suffix + ".gz")
    if sidecar.exists() and sidecar.stat().st_mtime_ns >= source.stat().st_mtime_ns:
        continue
    temporary = sidecar.with_suffix(".tmp")
    temporary.write_bytes(gzip.compress(source.read_bytes(), compresslevel=6, mtime=0))
    temporary.replace(sidecar)
