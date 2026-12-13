"""Reduce the national lidar point cloud to bare ground and roof samples."""
from multiprocessing import Pool
from pathlib import Path
import json
import os
import laspy
import numpy as np
import pyproj
from scipy import ndimage as nd

WEB = Path(__file__).resolve().parents[1]
CACHE = WEB / ".cache"
OUT = WEB / "assets/campus"
LON, LAT = -84.3973, 33.7747
MX, MZ = 92627, 110920
X, Z, W, D = -1536, -1344, 3072, 2304
BASE = 290
TILE = 192


def to_local(coords):
    return (coords-[LON,LAT])*[MX,-MZ]


def grid_tile(path):
    out = path.with_suffix(".npz")
    if out.exists():
        return out
    points = laspy.read(path, laz_backend=laspy.LazBackend.Lazrs)
    proj = pyproj.Transformer.from_crs(6350,4326,always_xy=True)
    # One metre bins. Interpolate the projection inside each 1 km source tile.
    x0, y0 = np.floor(points.header.mins[:2]/1000)*1000
    origin, east, north = to_local(np.array(proj.transform(
        [x0,x0+1000,x0],[y0,y0,y0+1000])).T)
    u,v = (np.array(points.x)-x0)*.001, (np.array(points.y)-y0)*.001
    x = np.rint(origin[0]-X+(east[0]-origin[0])*u+(north[0]-origin[0])*v).astype('i4')
    z = np.rint(origin[1]-Z+(east[1]-origin[1])*u+(north[1]-origin[1])*v).astype('i4')
    h = np.array(points.z,dtype='f4')-BASE
    valid = (x>=0)&(x<=W)&(z>=0)&(z<=D)&(h>-80)&(h<260)
    idx = z*(W+1)+x
    result = {}
    for label,c in [('ground',2),('roof',6),('crown',5)]:
        selected = valid & (np.asarray(points.classification)==c)
        result[label+'i'] = idx[selected]
        result[label+'y'] = h[selected]
    np.savez(out, **result)
    return out


def elevation():
    file = CACHE/"elevation.npz"
    if not file.exists():
        catalog = json.loads((CACHE/"lpc.json").read_text())
        tiles = [CACHE/t['downloadURL'].split('/')[-1] for t in catalog['items'] if 'GA_Statewide_2018' in t['title']]
        with Pool(min(6, int(os.environ.get("JOBS", "4")))) as jobs:
            parts = jobs.map(grid_tile, tiles)
        size = (D+1)*(W+1)
        grids = {}
        for key in ['ground','roof','crown']:
            sums = np.zeros(size, 'f4')
            counts = np.zeros(size, 'i4')
            for part in parts:
                with np.load(part) as data:
                    idx = data[key+'i']
                    np.add.at(sums,idx,data[key+'y'])
                    np.add.at(counts,idx,1)
            values = np.where(counts>0,sums/np.maximum(1,counts),np.nan).astype('f4').reshape(D+1,W+1)
            if key == 'ground':
                filled = values[tuple(nd.distance_transform_edt(np.isnan(values),
                                return_indices=True,return_distances=False))]
                # Interpolate through building footprints. Smooth isolated curb
                # returns and cap one-cell grades so paths remain traversable.
                filled = nd.median_filter(filled[::2,::2],3)
                values = nd.gaussian_filter(filled,.94)
                for _ in range(4):
                    values = np.clip(values,nd.maximum_filter(values,3)-1.24,
                                     nd.minimum_filter(values,3)+1.24)
            grids[key] = values
        np.savez(file,**grids)
    with np.load(file) as data:
        return [data[key] for key in ['ground','roof','crown']]


if __name__ == '__main__':
    height,*_ = elevation()
    print('Range',height.min(),height.max())
