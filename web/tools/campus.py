"""Build metric footprints, street furniture and paths in a local east/south frame."""
import json
import math
import random
import re
from collections import Counter

import numpy as np
import osmium
import shapely as S
import shapely.geometry
from scipy.spatial import cKDTree
from survey import CACHE, OUT, X, Z, W, D, TILE, elevation, to_local

boundary = S.box(X,Z,X+W,Z+D)
rng = random.Random(35)
ROAD = {'motorway':10, 'motorway_link':5, 'trunk':16, 'trunk_link':6,
        'primary':13, 'primary_link':5, 'secondary':11, 'secondary_link':5,
        'tertiary':8.2, 'tertiary_link':5, 'residential':7, 'unclassified':6,
        'living_street':5, 'service':4.2}
PATH = {'steps':2.7, 'footway':1.85,'path':2.3,'cycleway':2.3,
        'pedestrian':5.5, 'track':3, 'bridleway':2}
SHORT = {42706709:'Tech Tower',3178622:'Clough Commons',3178621:'Student Center',
         3178620:'Crosland Tower',3178630:'Price Gilbert Library',42706123:'Klaus',
         179224195:'Campus Recreation Center',42726641:'McCamish Pavilion',
         43332730:'Ferst Center',42706125:'College of Computing',977377065:'Kendeda Building',
         42796835:'Marcus Nanotechnology',560915363:'Engineered Biosystems',
         42796745:'Petit Biotechnology',42796800:'Ford Environmental Science',
         178721865:'Tech Green', 42793716:'Bobby Dodd Stadium',42877981:'Stamps Field',
         1353552290:'Russ Chandler Stadium',302115:'Skiles',42877899:'Rose Bowl Field',
         42706659:'Peters Parking Deck',42706824:'Technology Square Research',
         43330481:'Paper Science',42872689:'MRDC',714119667:'CODA'}
# Explicit multi-level landmarks. The enclosing stadium footprints would
# otherwise put a roof across the playing surface.
CUSTOM = {28951319,42706712,245699027,884952820,3156682}
FLOORS = {42706709:4,3178622:5,3178620:9,3178630:4,42706123:4,42726641:3,
          42706125:3,42706659:4,977377065:2,43332730:3,3178621:3,179224195:5}
HEIGHTS = {42706709:16.1,3178622:21.5,3178620:36,3178630:15,42706123:17.3,
           42726641:12,42706125:13.5,42706659:12,977377065:10.2,43332730:14,
           3178621:15,179224195:21,837935643:11,516716114:10,516716115:13,
           1355836113:30,560915363:23}
HISTORIC = {42706709,42706710,42706705,42706702,42706703,42830610,42830543,
            42830641,42830677,42706678,42706679,42831047,42706690,42831083}
GLASS = {3178630,3178620,3178622,714119667,560915363,516716115,516716114,
         42796835,977377065,1355836113}
BRIDGES = [(488,-244,638,-241,40),(512,-758,629,-758,25),
           (591,376,716,379,25),(-6,-265,60,-264,5.4)]


def num(v, fallback=0):
    m = re.match(r'[-\d.]+',str(v))
    try:
        return float(m.group()) if m else fallback
    except ValueError:
        return fallback


def inside(x,z):
    return X<x<X+W and Z<z<Z+D


def features():
    factory = osmium.geom.WKBFactory()
    fields = []
    roads = []
    sites = []
    for item in osmium.FileProcessor(CACHE/'gt.osm.pbf').with_locations().with_areas():
        if not item.tags:
            continue
        t = dict(item.tags)
        if item.is_node():
            x,z = to_local(np.array([item.lon,item.lat]))
            if inside(x,z):
                typ = t.get('highway',t.get('amenity',t.get('barrier',t.get('natural'))))
                if typ in ['traffic_signals','stop','bus_stop','street_lamp','bench','bollard',
                           'waste_basket','bicycle_parking','tree','fountain','flagpole','drinking_water']:
                    sites.append((typ,x,z))
        elif item.is_way() and ('highway' in t or 'barrier' in t or 'railway' in t):
            if len(item.nodes)<2 or t.get('indoor') or t.get('area')=='yes':
                continue
            line = S.LineString(to_local(np.array([(p.lon,p.lat) for p in item.nodes])))
            if not line.intersects(boundary):
                continue
            kind = t.get('highway')
            if kind in ROAD:
                width = num(t.get('width'),max(ROAD[kind],num(t.get('lanes'))*3.25))
                if t.get('oneway')=='yes' and 'lanes' not in t:
                    width = max(4,width*.65)
                if t.get('service')=='parking_aisle':
                    width = 4
                layer = 'road'
            elif kind in PATH:
                width = num(t.get('width'), PATH[kind])
                layer = 'walk'
                if t.get('footway')=='crossing':
                    layer = 'cross'
                elif t.get('surface') in ('bricks','paving_stones','brick','sett'):
                    layer = 'brick'
                elif kind=='steps':
                    layer = 'steps'
                elif kind=='cycleway':
                    layer = 'bike'
            elif t.get('barrier') in ['wall','fence','hedge','retaining_wall','guard_rail','handrail']:
                layer = t['barrier']
                width = num(t.get('height'),1.55 if layer=='fence' else .92)
            elif t.get('railway')=='rail':
                layer,width = 'rail',2
            else:
                continue
            if t.get('tunnel')=='yes' and layer!='road':
                continue
            for piece in S.get_parts(line.intersection(boundary)):
                if piece.geom_type=='LineString' and piece.length>.25:
                    roads.append((piece.simplify(.1),layer,min(30,max(.4,width)),t))
        elif item.is_area():
            try:
                geo = S.transform(S.from_wkb(factory.create_multipolygon(item)),to_local)
            except (RuntimeError,ValueError):
                continue
            if not geo.is_valid:
                geo = geo.buffer(0)
            for poly in S.get_parts(geo):
                if poly.area>1 and poly.intersects(boundary) and poly.area<2e6:
                    fields.append((item.orig_id(),poly,t))
    sidewalks = []
    for f in json.loads((CACHE/'walks.geojson').read_text())['features']:
        if f['geometry']:
            shape = S.transform(S.geometry.shape(f['geometry']),to_local).buffer(0)
            sidewalks.extend([g.simplify(.14) for g in S.get_parts(shape) if g.area>.3])
    return fields, roads, sites, sidewalks


def local_heights(geo, grid):
    x,z,r,b = geo.bounds
    x0,z0 = max(0,math.floor(x-X)),max(0,math.floor(z-Z))
    x1,z1 = min(W,math.ceil(r-X)),min(D,math.ceil(b-Z))
    if x1<=x0 or z1<=z0:
        return np.array([])
    xx,zz = np.meshgrid(np.arange(x0,x1)+X,np.arange(z0,z1)+Z)
    values = grid[z0:z1,x0:x1][S.contains_xy(geo,xx,zz)]
    return values[np.isfinite(values)]


def coordinates(ring):
    return np.round(np.asarray(ring.coords)[:-1],2).tolist()


def buildings(fields,roof,h):
    parts = [p for id,p,t in fields if 'building:part' in t and id not in CUSTOM]
    tree = S.STRtree(parts)
    buildings, masks = [],[]
    for id, shape, t in fields:
        name = t.get('name','')
        if id in CUSTOM or not ('building' in t or 'building:part' in t) or t.get('building')=='no':
            continue
        x,z = shape.centroid.coords[0]
        if not inside(x,z) or shape.area<4 or t.get('location')=='underground':
            continue
        if 'building:part' not in t:
            overlaps = tree.query(shape,predicate='intersects')
            if len(overlaps) and S.union_all([parts[i] for i in overlaps]).intersection(shape).area>shape.area*.70:
                continue
        shape = shape.simplify(.26 if shape.area>250 else .12)
        if not shape.is_valid or len(shape.exterior.coords)<4:
            continue
        kind = t.get('building',t.get('building:part','yes'))
        short = SHORT.get(id,t.get('short_name',name))
        levels = round(num(t.get('building:levels')))
        baseLimit = max(num(t.get('min_height')),num(t.get('building:min_level'))*3.3)
        home = kind in ('bungalow','house','detached','semidetached_house','residential') or shape.area<240
        campus = 'gatech:BLDG_NUM' in t or id in SHORT or -820<x<610 and -770<z<390
        ground = [h(a,b) for a,b in shape.exterior.coords]
        base = np.median(ground)
        if id == 42706709:
            base = h(241,265)
        low = min(ground)
        samples = local_heights(shape,roof)
        raw = np.percentile(samples,66)-base if len(samples)>10 else 0
        height = num(t.get('height'))
        if height<2 and 2.8<raw<220 and (not levels or 2.35 < raw/levels < 6.8):
            height = raw
        if height<2:
            height = (levels or (1 if shape.area<100 else 2 if home else 3 if campus else 2))*3.75
        if id in HISTORIC and id!=42706709:
            height = max(8,height-2)
        height = HEIGHTS.get(id,height)
        height = min(234,max(height,max(ground)-base+2.7,baseLimit+2.5))
        levels = FLOORS.get(id,levels or max(1,round(height/(4.1 if campus else 3.52))))
        style = 'campus' if campus else 'city'
        if kind=='grandstand':
            style = 'stands'
        elif kind=='parking' or any(s in name for s in ['Parking','Garage','Deck']) and id!=1280334945:
            style = 'deck'
        elif kind in ['warehouse','industrial','retail','shed','garage','garages','hangar']:
            style = 'industrial'
        elif kind in ('dormitory','apartments','hotel') or levels>=4 and kind=='residential' or 'Residence' in name:
            style = 'dorm'
        elif home or kind in ('house','church') or t.get('roof:shape') in ('hipped','gabled','onion'):
            style = 'house'
        elif id in GLASS or height>42 and kind not in ['apartments','hotel']:
            style = 'glass'
        elif id in HISTORIC:
            style = 'old'
        elif id in (42706123,3178621,179224195,42796800,42796745,43332682,837935643):
            style = 'modern'
        elif not campus and shape.area<750 and levels<=3:
            style = 'house'
        if kind in ('roof','carport'):
            style = 'canopy'
            baseLimit = height-.55
        if short and ('gatech:' in str(t.keys()) or id in SHORT or campus and len(short)<60):
            if ';' in short: short = short.split(';')[0]
        else:
            short = ''
        bottom = base+baseLimit if baseLimit else min(low-1,base-1)
        shape = S.orient_polygons(shape)
        rings = [coordinates(shape.exterior)]+[coordinates(r) for r in shape.interiors if S.Polygon(r).area>2]
        if short and not shape.contains(S.Point(x,z)):
            x,z=shape.representative_point().coords[0]
        buildings.append(dict(id=id,name=short, x=round(x,2),z=round(z,2),style=style,
                     base=round(float(base),2),low=round(float(bottom),2),
                     top=round(float(base+height),2),floors=levels,rings=rings))
        masks.append(shape)
    return buildings, masks


def plantings(sites,masks,ground,crown):
    trees = []
    index = S.STRtree(masks)
    seen = set()
    def tree(x,z,height,r,dbh,kind):
        if not inside(x,z) or len(index.query(S.Point(x,z),predicate='within')):
            return
        if (round(x,1),round(z,1)) in seen:
            return
        seen.add((round(x,1),round(z,1)))
        # Maintain the front steps and open playing fields.
        if (abs(x-241)<4.1 and 263<z<274) or (abs(x-411.6)<77 and abs(z-244)<78):
            return
        if abs(x+z+239)<15.1 and 465<x<480 and -723<z<-701:
            return  # McCamish northeast lobby and entrance steps
        trees.append([round(float(x),2),round(float(z),2),round(height,1),round(r,1),
                      round(dbh,2),kind])
    for f in json.loads((CACHE/'trees.geojson').read_text())['features']:
        if not f['geometry']:continue
        x,z = to_local(np.array(f['geometry']['coordinates']))
        if not inside(x,z):continue
        p = f['properties']
        name = (p.get('COMMONNAME') or '').lower()
        kind = 1 if any(k in name for k in ['pine','fir','cedar','cypress','spruce']) else 2 if any(k in name for k in ['dogwood','cherry','myrtle','pear','redbud']) else 0
        height = num(p.get("TOTHT"))*.3048
        radius = num(p.get("CanopyRadiusFT"))*.3048
        dbh = num(p.get("DBH1"))*.0254
        if not 2.4<height<42:
            height = min(28,max(3.4,3+dbh*30 if dbh else 3+radius*1.75))
        r = min(height*.57,max(.95,radius or height*.323))
        tree(x,z,height,r,min(.95,max(.12,dbh or height*.027)),kind)
    real = cKDTree(np.array([a[:2] for a in trees]))
    for typ,x,z in sites:
        if typ=='tree' and real.query((x,z))[0]>3.8:
            tree(x,z,rng.uniform(5,11),rng.uniform(1.8,3.4),.24,0)
    # Fill unmapped, off-campus canopy with local maxima of vegetation returns.
    from scipy import ndimage as nd
    grid = np.nan_to_num(crown,nan=-90)
    peaks = nd.maximum_filter(grid,11)
    zz,xx = np.where((grid==peaks)&(grid>-60))
    xy = np.array([xx+X,zz+Z]).T
    for i in np.where(real.query(xy)[0]>10)[0]:
        x,z = xy[i]
        ht = float(grid[zz[i],xx[i]]-ground[zz[i]//2,xx[i]//2])
        if 6<ht<35 and not (-800<x<625 and -770<z<390):
            tree(x,z,ht,min(5,ht*.29),ht*.026,0)
    return trees


def furniture(sites,roads,masks):
    props = []
    lines = []
    barriers = []
    index = S.STRtree(masks)
    positions = set()
    def place(kind,x,z,a=0):
        key=(round(x*.7),round(z*.7))
        if key in positions or not inside(x,z) or len(index.query(S.Point(x,z),predicate='within')):
            return
        props.append([kind,round(float(x),2),round(float(z),2),round(a,3)])
        positions.add(key)
    for kind,x,z in sites:
        if kind not in ('tree','fountain'):
            place(kind,x,z)
    for line,layer,width,t in roads:
        if layer in ('wall','fence','hedge','retaining_wall','guard_rail','handrail'):
            if line.length<1: continue
            barriers.append([layer,round(min(width,3),2),np.round(line.simplify(.3).coords,2).tolist()])
        if layer not in ('walk','brick','road'):continue
        street = layer=='road'
        if street and t.get('highway') in ('motorway','motorway_link','service'):continue
        stride = 27 if street else 32
        if line.length<stride*.72:continue
        for j,d in enumerate(np.arange(stride*.53,line.length-4,stride)):
            p = line.interpolate(d)
            dx,dz = np.array(line.interpolate(d+.2).coords[0])-np.array(p.coords[0])
            angle = math.atan2(-dz,dx)
            sign = -1 if j%2 else 1
            def along(what,along,offset):
                r = (width/2+offset)*sign
                place(what,p.x+r*math.sin(angle)+along*math.cos(angle),
                      p.y+r*math.cos(angle)-along*math.sin(angle),angle+(math.pi if sign>0 else 0))
            if street or rng.random()<.52:
                along("lamp" if not street else "street",0,.85)
            if not street and rng.random()<.29:
                along("bench",3,.85)
                if rng.random()<.44:along("waste_basket",4.8,.9)
    return props,barriers


def build():
    ground,roof,crown = elevation()
    def h(x,z):
        return float(ground[round(min(D,max(0,z-Z))/2),round(min(W,max(0,x-X))/2)])
    fields, roads, sites, walks = features()
    # Playing surfaces must be level, even where lidar included a stray grandstand.
    xx,zz = np.meshgrid(np.arange(X,X+W+1,2),np.arange(Z,Z+D+1,2))
    for x,z,rx,rz in [(411.6,244,32,60),(-591.8,-233.3,45,58)]:
        w = np.clip(1-np.maximum(abs(xx-x)-rx,abs(zz-z)-rz)/5,0,1)
        ground[:] = ground*(1-w)+h(x,z)*w
    blds, masks = buildings(fields,roof,h)
    trees = plantings(sites,masks,ground,crown)
    props, barriers = furniture(sites,roads,masks)
    # Keep the approach to the new lobby open.
    props = [p for p in props if not (p[0]=='lamp' and 483<p[1]<490 and -730<p[2]<-721)]
    # Populate mapped surface parking, keeping aisles and sidewalks clear.
    nearby = S.STRtree([l for l,layer,_,_ in roads if layer in ('road','walk','brick','steps')]+masks)
    stalls = []
    for id,p,t in fields:
        if t.get('amenity')!='parking' or t.get('parking') in ('multi-storey','underground') or p.area<170:
            continue
        a,b,c,*_ = np.array(p.minimum_rotated_rectangle.exterior.coords)
        if np.linalg.norm(c-b)>np.linalg.norm(b-a): a,c=c,a
        length,depth = np.linalg.norm(b-a),np.linalg.norm(c-b)
        u,v=(b-a)/length,(c-b)/depth
        for i in np.arange(2.5,length-1.25,2.85):
            for j in np.arange(3,depth-2.5,15.2):
                for offset in [0,5.32]:
                    center = a+u*i+v*(j+offset)
                    corners = [center+u*dx+v*dz for dx,dz in [(-1.35,-2.6),(1.35,-2.6),(1.35,2.6),(-1.35,2.6)]]
                    rect = S.Polygon(corners)
                    if not p.contains(rect) or len(nearby.query(rect,predicate='intersects')) or not inside(*center):continue
                    stalls.append(rect)
                    if rng.random()<.55:
                        x,z = center
                        yaw = np.arctan2(v[0],v[1])+(math.pi if rng.random()<.5 else 0)
                        props.append(['car',round(x,2),round(z,2),round(yaw,3)])
    print(len(stalls),'parking bays',flush=True)
    data = dict(x=X,z=Z,width=W,depth=D,tile=TILE,buildings=blds,trees=trees,
                objects=props,barriers=barriers,bridges=BRIDGES)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT/'campus.json').write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False))
    np.rint(ground*100).astype('<i2').tofile(OUT/'height.bin')
    print(len(blds),'footprints,',len(trees),'trees,',len(roads),'ways,',len(props),
          'props,',len(barriers),'barriers,',len(walks),'pavement shapes',flush=True)
    print(Counter(k['style'] for k in blds),flush=True)
    import groundmap
    groundmap.paint(fields,roads,walks,blds,masks,trees,props,stalls)


if __name__=='__main__':
    build()
