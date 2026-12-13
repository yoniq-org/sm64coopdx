"""Clip a Georgia OSM extract and project it to a local, north-up metric grid."""

import json
import subprocess
from pathlib import Path

import numpy as np
import osmium as osm
from shapely import box, from_wkb, to_geojson
from shapely import transform as project_geometry

cache = Path(".cache")
cache.mkdir(exist_ok=True)
pbf = cache / "georgia.osm.pbf"
if not pbf.exists():
    tmp = cache / "download.tmp"
    subprocess.run(
        [
            "curl",
            "-fLsS",
            "--retry",
            "3",
            "https://download.geofabrik.de/north-america/us/georgia-latest.osm.pbf",
            "-o",
            str(tmp),
        ],
        check=True,
    )
    tmp.rename(pbf)


def transform(fn, geom):
    return project_geometry(geom, fn, interleaved=False)


def local(lon, lat):
    return ((np.asarray(lon) + 84.397) * 92622, (33.7765 - np.asarray(lat)) * 110919)


bounds = box(-1500, -1100, 1500, 1100)
wkb = osm.geom.WKBFactory()
keys = [
    "building",
    "entrance",
    "highway",
    "natural",
    "landuse",
    "leisure",
    "water",
    "waterway",
    "amenity",
    "barrier",
    "man_made",
    "historic",
    "railway",
    "area:highway",
]
features = []


def save(tags, geometry):
    if not bounds.intersects(geometry):
        return
    features.append([dict(tags), json.loads(to_geojson(geometry))])


parser = (
    osm.FileProcessor(pbf)
    .with_locations("sparse_mem_array")
    .with_areas()
    .with_filter(osm.filter.KeyFilter(*keys))
)
for obj in parser:
    if obj.is_relation() or (obj.is_area() and not obj.num_rings()[0]):
        continue
    node = (
        obj.location
        if obj.is_node()
        else obj.nodes[0]
        if obj.is_way()
        else next(obj.outer_rings())[0]
    )
    if obj.is_node() and not node.valid():
        continue
    if not (-84.421 < node.lon < -84.373 and 33.761 < node.lat < 33.792):
        continue
    try:
        if obj.is_area():
            geom = from_wkb(wkb.create_multipolygon(obj))
            for g in geom.geoms:
                save(obj.tags, transform(local, g))
        elif obj.is_node():
            save(obj.tags, transform(local, from_wkb(wkb.create_point(obj))))
        elif (
            "highway" in obj.tags
            or "barrier" in obj.tags
            or "railway" in obj.tags
            or "waterway" in obj.tags
        ) and obj.tags.get("area") != "yes":
            save(obj.tags, transform(local, from_wkb(wkb.create_linestring(obj))))
    except (RuntimeError, ValueError):
        continue
(cache / "osm.json").write_text(json.dumps(features, separators=(",", ":")))
print(len(features), "features")
