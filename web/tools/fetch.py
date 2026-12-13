"""Fetch the source surveys into a private, reusable cache. Run from web/."""
from pathlib import Path
import json
import os
import subprocess
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

CACHE = Path(__file__).resolve().parents[1] / ".cache"
CACHE.mkdir(exist_ok=True)
session = requests.Session()
session.mount("https://", HTTPAdapter(max_retries=Retry(
    total=5, backoff_factor=2, status_forcelist=[429, 500, 502, 503, 504])))
BASE = "https://services2.arcgis.com/I9cUOJUZvdGAJncI/arcgis/rest/services/"


def download(url, path, expected=None):
    if path.exists() and (expected is None or path.stat().st_size == expected):
        return
    print("Downloading", path.name, flush=True)
    temp = path.with_suffix(".part")
    with session.get(url, stream=True, timeout=180) as r:
        r.raise_for_status()
        with temp.open("wb") as f:
            for chunk in r.iter_content(1024*512):
                f.write(chunk)
    if expected and temp.stat().st_size != expected:
        raise OSError(f"Incomplete download of {url}")
    temp.replace(path)


def survey(name, service, fields, where="1=1"):
    path = CACHE / (name + ".geojson")
    if path.exists():
        return
    features = []
    while True:
        r = session.get(BASE + service + "/FeatureServer/0/query", params=dict(
            f="geojson", where=where, outFields=fields, outSR=4326,
            resultRecordCount=1000, resultOffset=len(features)), timeout=120)
        r.raise_for_status()
        data = r.json()
        if not data.get("features"):
            if "error" in data:
                raise ValueError(data["error"])
            break
        features.extend(data["features"])
        if len(data["features"]) < 1000:
            break
    print(name, len(features), flush=True)
    path.write_text(json.dumps(dict(type="FeatureCollection", features=features)))


def fetch():
    local = CACHE / "gt.osm.pbf"
    if not local.exists():
        state = CACHE / "georgia.pbf"
        download("https://download.geofabrik.de/north-america/us/georgia-latest.osm.pbf", state)
        part = CACHE / "gt.partial.osm.pbf"
        subprocess.run([os.environ.get('OSMIUM','osmium'), "extract", "-b",
                        "-84.416,33.763,-84.377,33.789", "-o", str(part), "--overwrite",
                        "-f", "pbf", "-F", "pbf", str(state)], check=True)
        part.replace(local)
    survey("trees", "Trees_All_View1", "OBJECTID,COMMONNAME,DBH1,TOTHT,CanopyRadiusFT,GENUS_SPECIES", "TreeStatus='Active'")
    survey("walks", "GTSidewalks", "FID,CLASSNAME,OVERLAP")
    catalog = CACHE / "lpc.json"
    download("https://tnmaccess.nationalmap.gov/api/v1/products?datasets=Lidar%20Point%20Cloud%20(LPC)&bbox=-84.414,33.765,-84.38,33.786&outputFormat=JSON", catalog)
    for tile in json.loads(catalog.read_text())["items"]:
        if "GA_Statewide_2018" in tile["title"]:
            url = tile["downloadURL"]
            download(url, CACHE / url.split("/")[-1], int(tile["sizeInBytes"]))


if __name__ == "__main__":
    fetch()
