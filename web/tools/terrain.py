"""Rasterize classified returns on a one-meter grid. Work in local east/south axes."""

from pathlib import Path

import laspy
import numpy as np
from pyproj import Transformer
from scipy.ndimage import distance_transform_edt, gaussian_filter, maximum_filter

# Linearizing the projection on this small patch saves transforming 40M points.
t = Transformer.from_crs(4326, 5070, always_xy=True)
X, Y = t.transform(-84.397, 33.7765)
a, b = t.transform(-84.397 + 1 / 92622, 33.7765)
c, d = t.transform(-84.397, 33.7765 - 1 / 110919)
inv = np.linalg.inv([[a - X, c - X], [b - Y, d - Y]])
shape = (2001, 2801)
ground, weights, trees, roof = np.zeros((4, *shape), dtype="f")
files = list(Path(".cache").glob("*.laz"))
assert len(files) >= 13
for file in files:
    cloud = laspy.read(file)
    x, y = np.asarray(cloud.x) - X, np.asarray(cloud.y) - Y
    i = np.rint(inv[0, 0] * x + inv[0, 1] * y + 1400).astype("i")
    j = np.rint(inv[1, 0] * x + inv[1, 1] * y + 1000).astype("i")
    inside = (i >= 0) & (i < 2801) & (j >= 0) & (j < 2001)
    i, j, h, cl = [
        v[inside] for v in (i, j, np.asarray(cloud.z), np.asarray(cloud.classification))
    ]
    print(file, len(h), flush=True)
    m = cl == 2
    np.add.at(ground, (j[m], i[m]), h[m])
    np.add.at(weights, (j[m], i[m]), 1)
    for band, k in [(trees, 5), (roof, 6)]:
        m = cl == k
        np.maximum.at(band, (j[m], i[m]), h[m])
ground /= np.maximum(weights, 1)
dist, inds = distance_transform_edt(weights == 0, return_indices=True)
print("ground max gap", dist.max())
ground = ground[tuple(inds)]
# Keep edges and paths smooth even where the returns are occluded by buildings.
for scale in (1.35, 4, 12, 28):
    blend = np.clip((dist - scale * 0.65) / scale, 0, 1) if scale > 2 else 1.0
    ground += (gaussian_filter(ground, scale) - ground) * blend
ground -= 285
roof -= 285
trees = np.clip(trees - ground - 285, 0, 34)
canopy = gaussian_filter(maximum_filter(trees, 3), 1.5)
z, x = np.where((canopy == maximum_filter(canopy, 9)) & (canopy > 4))
treepoints = np.column_stack((x - 1400, z - 1000, canopy[z, x])).round(1)
print("DEM range", ground.min(), ground.max(), "trees", len(x))
np.savez(".cache/survey.npz", ground=ground, trees=treepoints, roof=roof)
