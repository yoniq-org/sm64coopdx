"""Derive roof elevations and canopy locations from USGS 3DEP classified points.

Only needed to refresh geo/survey.json.gz. All coordinates here are relative
to the simulator origin. No raw point cloud is needed for a game build.
"""
import hashlib
import math
import subprocess

import laspy
import numpy as np
from pyproj import Transformer
from scipy import ndimage
import shapely

from mapdata import WORK, GEO, gz, load, encode
from roofline import measure

BASE = ('https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/LPC/Projects/'
        'GA_Statewide_2018_B18_DRRA/GA_Statewide_B2_2018/LAZ/')
TILES = {
    'e1063n1254': '32470e1d5ee61a968006caf2346df7ef2b09416466fbd4566bff3ea55063414d',
    'e1063n1255': 'cb50bb62b48b28d69382cb8785af32129366006dd74db2e46a3f26f7a6064da6',
    'e1064n1254': 'bfe46768976e1244fc2fdd25ef2ae5f443f2c471ef0e8bbbcf81d0d745dcab69',
    'e1064n1255': '88369fe6d4e1095b540fc210bfd43fb5af594ab7f2eb1d5039583f659b4afa81',
    'e1065n1254': '8fb9510080f9804429017a25877f43694f0dd76ed82ef95525588ff2e99512d9',
    'e1065n1255': 'cdce2e1e8e57a32692cc537a80dda4533613b700be244e34a0e78e6af61bfc6b',
}
FILES = {f'USGS_LPC_GA_Statewide_2018_B18_DRRA_{tile}.laz':digest
         for tile,digest in TILES.items()}
W = 2920
H = 2220
LEFT = 1380
TOP = 1240


def raster(name, origin, datum):
    filename = WORK / name
    WORK.mkdir(exist_ok=True)
    def verified(path):
        return path.is_file() and hashlib.sha256(path.read_bytes()).hexdigest()==FILES[name]
    if not verified(filename):
        download = filename.with_suffix('.laz.part')
        subprocess.run(['curl','-fSL','--retry','5','--retry-delay','8',
                        '-o',str(download),BASE+name],check=True)
        if not verified(download):
            raise ValueError(f'Unexpected USGS tile {name}')
        download.replace(filename)
    cloud = laspy.read(filename)
    lat0,lon0 = origin
    project = Transformer.from_crs(6350,4326,always_xy=True)
    lon,lat = project.transform(np.asarray(cloud.x),np.asarray(cloud.y))
    x = np.rint((lon-lon0) * 111320*math.cos(math.radians(lat0))+LEFT).astype('i4')
    z = np.rint((lat0-lat)*110574+TOP).astype('i4')
    levels = np.rint((np.asarray(cloud.z)-datum)*10).astype('i2')
    within = (x>=0)&(x<W)&(z>=0)&(z<H)
    fields = {}
    # ASPRS vegetation classes 3, 4 and 5. Class 6 is a roof return.
    for key,codes in [('roof',[6]),('canopy',[3,4,5]),('base',[2])]:
        take = within & np.isin(cloud.classification,codes)
        grid = np.full((H,W),-1200,dtype='i2')
        np.maximum.at(grid,(z[take],x[take]),levels[take])
        fields[key] = grid
    return fields


def collect(world, heights, files):
    layers = {name: np.full((H,W),-1200,dtype='i2') for name in ('roof','canopy','base')}
    for name in files:
        print('Reading',name,flush=True)
        data = raster(name,world['origin'],world['h0'])
        for k in layers:
            np.maximum(layers[k],data[k],out=layers[k])
    roof,canopy,base = layers.values()
    h = np.frombuffer(heights,dtype='<i2').reshape(1073,1217)
    yy,xx = np.mgrid[:H,:W]
    approx = ndimage.map_coordinates(h,((yy-TOP+2720)/5,(xx-LEFT+2400)/5),order=1)
    ground = np.where(np.abs(base-approx)<24,base,approx)
    ground = ndimage.gaussian_filter(ground.astype('f4'),1.2)
    roofs,shells = {},{}
    for b in world['buildings']:
        outline = np.array(b['xy'])*.1+(LEFT,TOP)
        xmin,ymin = np.floor(outline.min(0)).astype(int)
        xmax,ymax = np.ceil(outline.max(0)).astype(int)
        if xmin<0 or ymin<0 or xmax>=W or ymax>=H:
            continue
        footprint = shapely.Polygon(outline,[np.array(r)*.1+(LEFT,TOP) for r in b.get('holes',[])])
        if not footprint.is_valid:
            footprint = shapely.make_valid(footprint)
        box = np.s_[ymin:ymax+1,xmin:xmax+1]
        inside = shapely.contains_xy(footprint,xx[box],yy[box])
        hits = inside & (roof[box]>ground[box]+20)
        if hits.sum() < max(12,inside.sum()*.22):
            continue
        p10,p50,p85,p97 = np.percentile(roof[box][hits],[10,50,85,97])
        roofs[b['id']] = [int(round(v)) for v in (p10,p50,p85,p97)]
        profile=measure(b,footprint,(LEFT,TOP),hits,roof[box][hits],inside,float(np.median(ground[box][inside]))*.1)
        if profile:shells[b['id']]=profile

    canopy = np.maximum(canopy-ground,0)*.1
    # Crown maxima with adaptive separation. Ignore sparse returns from
    # power lines and spikes near deck edges.
    canopy = ndimage.maximum_filter(canopy,2)
    smooth = ndimage.gaussian_filter(canopy,1.25)
    peaks = (ndimage.maximum_filter(smooth,7)==smooth)&(smooth>3.4)
    iz,ix = np.where(peaks)
    trees = []
    taken = np.zeros_like(peaks)
    for i in np.argsort(-smooth[iz,ix]):
        x,z = int(ix[i]),int(iz[i])
        if taken[z,x] or not (10<=x<W-10 and 10<=z<H-10):
            continue
        high = min(34.,float(np.max(canopy[z-1:z+2,x-1:x+2])))
        if high<4 or smooth[z,x]<high*.52:
            continue
        radius = np.clip(high*.28,1.6,6.7)
        patch = smooth[z-8:z+9,x-8:x+9]
        spread = math.sqrt(np.count_nonzero(patch>high*.46)/math.pi)
        radius = float(np.clip(spread*.86,radius*.72,radius*1.22))
        mask = np.s_[z-9:z+10,x-9:x+10]
        taken[mask] |= (xx[mask]-x)**2 + (yy[mask]-z)**2 < (radius*1.19)**2
        trees.append([(x-LEFT)*10-5,(z-TOP)*10-5,round(high*10),round(radius*10)])
    return {'roof':roofs,'shells':shells,'canopy':sorted(trees)}


if __name__ == '__main__':
    world,heights=load()
    data=collect(world,heights,FILES)
    gz(GEO/'survey.json.gz',encode(data))
    print('Measured',len(data['roof']),'building profiles,',len(data['shells']),'pitched roofs and',len(data['canopy']),'tree crowns.')
