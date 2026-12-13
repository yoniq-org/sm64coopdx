"""Refresh detailed campus fixtures using a Geofabrik Georgia extract.

Reads a local .osm.pbf snapshot, keeps only public cartographic features.
"""
import argparse
import math
from collections import Counter

import osmium

from mapdata import GEO, encode, gz, load


class Reader(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.points = []
        self.lines = []

    def node(self,n):
        if len(n.tags) and 33.749<n.location.lat<33.801 and -84.425<n.location.lon<-84.357:
            self.points.append((n.id,n.location.lon,n.location.lat,dict(n.tags)))

    def way(self,w):
        if len(w.tags) and len(w.nodes)>1 and w.nodes[0].location.valid():
            if 33.748<w.nodes[0].lat<33.802 and -84.426<w.nodes[0].lon<-84.356:
                xy = [(n.lon,n.lat) for n in w.nodes if n.location.valid()]
                self.lines.append((w.id,xy,dict(w.tags)))


def reduce_map(world, points, lines):
    lat0,lon0 = world['origin']
    def project(x,y):
        return (round((x-lon0)*1113200*math.cos(math.radians(lat0))),round((lat0-y)*1105740))

    fixtures = []
    types = {
        'emergency': {'fire_hydrant':'hydrant','phone':'callbox'},
        'natural': {'tree':'tree'},
        'barrier': {'bollard':'bollard','planter':'planter','lift_gate':'gate'},
        'highway': {'street_lamp':'lamp','traffic_signals':'signal','bus_stop':'bus'},
        'amenity': {'bench':'bench','bicycle_parking':'bikes','waste_basket':'bin',
                    'drinking_water':'water','fountain':'fountain','bicycle_repair_station':'bikepump'},
        'man_made': {'flagpole':'flagpole','manhole':'manhole','chimney':'chimney'}
    }
    # The base map already includes a subset of these points.
    old = {(p['x'],p['z']) for p in world['props']+world['busstops']}
    old.update(tuple(t) for t in world['trees'])
    for i,x,y,t in points:
        pos = project(x,y)
        if pos in old:
            continue
        for tag,values in types.items():
            k = values.get(t.get(tag))
            if k:
                fixtures.append([k,*pos])
                break
    old = {p['id'] for p in world['areas']+world['roads']+world['buildings']}
    garden = []
    add = []
    for i,coords,t in lines:
        if 'w'+str(i) in old:
            continue
        line = [project(*xy) for xy in coords]
        if len(line)<2:
            continue
        x,z = line[0]
        if not (-16500<x<15500 and -17500<z<13500):
            continue
        if t.get('natural') in ('scrub','shrubbery') or t.get('leisure') in ('garden','outdoor_seating'):
            if len(line)>=4:
                garden.append([t.get('natural', t.get('leisure')),line])
        if t.get('man_made') in ('chimney','cooling'):
            fixtures.append(['chimney' if t['man_made']=='chimney' else 'ac', x, z])
        if t.get('highway') in ('footway','pedestrian','path','cycleway','steps') and t.get('indoor')!='yes':
            if 'level' in t or t.get('area')=='yes' or t.get('access')=='private':
                continue
            if abs(x)<10800 and -10800<z<7200:
                add.append(dict(id='w'+str(i),xy=line,k=t['highway'],s=t.get('surface','concrete'),
                                fw=t.get('footway',''),w=24))
    print('Supplement',Counter(p[0] for p in fixtures),'gardens',len(garden),'paths',len(add))
    return dict(fixtures=fixtures,gardens=garden,roads=add)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('extract',help='Path to Georgia .osm.pbf from Geofabrik')
    args=parser.parse_args()
    w,_ = load()
    reader=Reader()
    reader.apply_file(args.extract,locations=True,idx='flex_mem')
    gz(GEO/'fixtures.json.gz',encode(reduce_map(w,reader.points,reader.lines)))
