"""Download public USGS 3DEP statewide LAZ tiles intersecting Georgia Tech."""

import concurrent.futures
import json
import pathlib
import subprocess

cache = pathlib.Path(".cache")
cache.mkdir(exist_ok=True)
query = "https://tnmaccess.nationalmap.gov/api/v1/products?bbox=-84.412,33.767,-84.382,33.786&datasets=Lidar%20Point%20Cloud%20%28LPC%29&max=100"


def get(url, path):
    if path.exists():
        return
    tmp = path.with_suffix(".tmp")
    subprocess.run(["curl", "-fLsS", "--retry", "3", url, "-o", str(tmp)], check=True)
    tmp.rename(path)


get(query, cache / "lidar.json")
with concurrent.futures.ThreadPoolExecutor(6) as pool:
    jobs = [
        pool.submit(get, i["downloadURL"], cache / (i["title"].split()[-1] + ".laz"))
        for i in json.loads((cache / "lidar.json").read_text())["items"]
        if "GA_Statewide_2018" in i["title"]
    ]
    for job in jobs:
        job.result()
