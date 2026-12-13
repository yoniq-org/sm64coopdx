"""Compile the shared survey, navigation and gameplay database."""
import gzip
import json
import math
import random
from collections import defaultdict

import numpy as np
from scipy import ndimage
import shapely
from PIL import Image, ImageDraw, ImageFilter

from mapdata import OUT, GEO, WORK, encode, gz, load
from passages import arcades, bridges as surveyed_bridges

# The campus grid and all vertices use metres with +z pointing south. The
# packed database stores decimetres to keep both downloads and save files small.
X0,Z0,X1,Z1 = -2400,-2720,3680,2640
W,H = X1-X0,Z1-Z0
# Top of main parapet above the elevation datum, before towers and roof features.
TOPS = {
    'w42706709':33.5, 'w28951319':47.5, 'r3178622':24.2, 'r3178630':26.6,
    'r3178620':39.8, 'r3178621':21.7, 'w42706123':15.2, 'w42706132':16.0,
    'w43332730':18.5, 'r302115':21.6, 'w977377065':10.3, 'w42726641':3.5,
    # CRC first floor only. Model the higher gym and pool roofs separately.
    'w714119667':132.3, # Coda was under construction during the lidar flight.
    'w179224195':22.1, 'w1280334945':13.6, 'w42706712':20.5, 'w245699027':14.0, 'w42706714':10.5,
    'w42706711':24.5, 'w837935643':27.0, 'w974793133':21.8, 'w974793134':21.2,
    'w43890921':15.82,'r4041026':17.9, 'w43890922':12.71,
    'r3321072':21.7,  # hotel podium, upper floors are stepped back
    # The map gives overall heights. Keep the upper terraces, lattice
    # crown and spires out of the main facade (see model/skyline.ts).
    'w39449840':265.2, 'w41390676':234.6, 'w261043963':244.5,
    'w39450314':202.4, 'w26800371':205.1,
    'w1355836113':25.4, 'w42726485':1.53, 'w43332687':1.53,
}
WALKS = {'footway','path','steps','pedestrian','track','cycleway'}
FIELDS = {'w42793716':-4.8, 'w42877899':-9.1, 'w42877981':10.4, 'w43335356':-7.6,
          'r301882':-9.1, 'w42789686':-10.9, 'w42877896':-1.45}


def read_geo(name):
    return json.loads(gzip.decompress((GEO / name).read_bytes()))


def poly(row):
    p=shapely.Polygon(row['xy'],row.get('holes'))
    return shapely.make_valid(p) if not p.is_valid else p


def flatten(height, shape, y, falloff):
    ax,az,bx,bz=shape.bounds
    x1,z1=max(0,int((ax/10-falloff-X0)/5)),max(0,int((az/10-falloff-Z0)/5))
    x2,z2=min(height.shape[1],int((bx/10+falloff-X0)/5)+1),min(height.shape[0],int((bz/10+falloff-Z0)/5)+1)
    zz,xx=np.mgrid[z1:z2,x1:x2]
    pts=shapely.points((xx*5+X0)*10,(zz*5+Z0)*10)
    blend=np.clip(1-shapely.distance(shape,pts)/(falloff*10),0,1)
    blend=blend*blend*(3-2*blend)
    section=height[z1:z2,x1:x2]
    section[:]=section+(y-section)*blend


def commons(world,height):
    # The 2018 scan predates the park. Shape the outcrop at the slide
    # crest and grade the new outdoor classroom and gathering areas.
    rows,cols=np.mgrid[(-495-Z0)//5:(-420-Z0)//5,(-330-X0)//5:(-235-X0)//5]
    dx,dz=cols*5+X0+282.77,rows*5+Z0+456.83
    angle=math.pi+.396
    u,v=dx*math.cos(angle)-dz*math.sin(angle),dx*math.sin(angle)+dz*math.cos(angle)
    weight=np.clip(np.minimum.reduce([(20-np.abs(u))/10,(v+16)/10,(20-v)/5]),0,1)
    crest=3.86-.43*np.maximum(0,v+1.2)
    crest=np.maximum(-1.96,crest)
    height[rows,cols]+=weight*(crest-height[rows,cols])
    # The garden curves around the raised meadow beneath Unity Plaza.
    grove=[(-3389,-4960),(-3387,-4878),(-3405,-4816),(-3435,-4763),
           (-3484,-4710),(-3533,-4677),(-3593,-4655),(-3667,-4641),
           (-3742,-4649),(-3812,-4668),(-3890,-4703),(-3964,-4749),(-4028,-4797)]
    # Three mapped benches establish the axes of the memorial. The centre
    # one projects to (-388.7,-496.4) on the existing southwest footway.
    yaw=math.atan2(27.2,33.3)
    def local(u,v):
        return [round(-3887+10*(u*math.cos(yaw)+v*math.sin(yaw))),
                round(-4964+10*(v*math.cos(yaw)-u*math.sin(yaw)))]
    plaza=[local(16.02*math.cos(a),-22.68*math.sin(a)) for a in np.linspace(0,math.pi,38)]
    gallery=next(r['xy'][-4:][::-1] for r in world['roads'] if r['id']=='w934469400')
    world['commons']={'garden':grove,'plaza':plaza,'gallery':gallery}
    flatten(height,shapely.LineString(grove).buffer(57),-1.81,8.5)
    flatten(height,shapely.Polygon(plaza).buffer(59),-2.25,7.5)
    flatten(height,shapely.box(-2925,-5183,-2630,-5093),-3.79,6.35)
    for road in world['roads']:
        if road['id'] in ('w1119259559','w1119259558','w1453230969'):
            road['s']='wood'


def prepare_terrain(world,raw):
    g=world['terrain']
    height=np.frombuffer(raw,'<i2').reshape(g['nz'],g['nx'])*.1
    # Preserve the hilly campus. Take out isolated spikes and level only the
    # playing surfaces. The same piecewise-linear grid is sent to CoopDX.
    smoothed=ndimage.gaussian_filter(height,.47)
    height=np.where(np.abs(height-smoothed)>1.4,smoothed,.55*height+.45*smoothed)
    for a in world['areas']:
        if a['id'] in FIELDS:
            flatten(height,poly(a),FIELDS[a['id']],12)
    commons(world,height)
    # Replace the excavation between the two preserved facades with the
    # public plaza, rising from Spring towards West Peachtree.
    for x in range(800,896,5):
        for z in range(-125,-64,5):
            row,col=(z-Z0)//5,(x-X0)//5
            street=11.15-.012*(-z-115)
            y=street+(13.18-street)*min(1,(x-795)/31)
            height[row,col]=y+.0024*(z+91)+max(0,x-851)*.004
    # Mewborn Field's public aisle is a metre above the softball diamond.
    # Keep its two entries level with the platform and leave the turf low.
    access=shapely.union_all([shapely.LineString(r['xy']) for r in world['roads']
                             if r['id'] in ('w43674632','w43674635','w1051129855')])
    flatten(height,access.buffer(29),-.478,4.2)
    lower=next(shapely.LineString(r['xy']) for r in world['roads'] if r['id']=='w1051129864')
    flatten(height,lower.buffer(29),-1.033,2.7)
    # Shallow central entrance pads at the paired West Campus dorms.
    for cx in (-6845,-6665):
        flatten(height,shapely.Point(cx,-4708),9.05,5.15)
    flatten(height,shapely.box(3715,1690,4560,3105),-4.8,20)
    flatten(height,shapely.Point(-789,393).buffer(100),3.9,12)
    flatten(height,shapely.box(-354,-512,356,518),.25,12)
    flatten(height,shapely.box(2365,2490,2505,2660),16.9,10)
    # Reconnect the east library entrance to Cherry Street. The old
    # excavation in the height field creates a trough in the new plaza.
    flatten(height,shapely.box(1435,491,1731,750),13.03,10.5)
    flatten(height,shapely.box(-1048,757,-813,823),5.85,7.42)
    # The ramp through Klaus crosses the floor of the covered arcade.
    # Keep terrain just below the treads along the two stair runs.
    row,col=(-255-Z0)//5,(130-X0)//5
    height[row:row+2,col:col+5]=[-2.01,-3.01,-3.62,-4.65,-5.95]
    # The northeast abutment of Fifth Street Park meets the higher
    # sidewalk here. Preserve the cut for the freeway beneath the deck.
    flatten(height,shapely.box(6270,-3000,6334,-2900),7.92,4.63)
    # At North Avenue the original grid blends together three stacked
    # walks. Follow the lower lidar returns under the gazebo and stairs.
    # The independent pedestrian decks go back in after generating land.
    # Grid values in cm. Rows run south from 480 m and start at x=520 m.
    court=np.array([
        [ 954, 980, 982, 980, 981, 987, 988, 987, 985, 985],
        [ -54, -67, -68, 395, 573, 586, 592, 594, 840, 872],
        [ -73, -72, -71, -62, 261, 284, 597, 599, 712, 729],
        [ -77, -77, -75, -51, 239, 268, 598, 600, 634, 664],
        [ -73, -71, -68, -42, 258, 269, 587, 586, 598, 608],
        [ -58, -54, -54, 147, 264, 269, 425, 419, 597, 599],
        [ -53, -56, -48, 176, 267, 267, 416, 420, 593, 596],
        [ -55, -61, -62,  69, 257, 273, 303, 311, 553, 599],
        [ -64, -75, -72,  49, 271, 284, 289, 290, 418, 585],
        [ -68, -72, -63,  78, 257, 286, 287, 289, 299, 550],
        [ -16,   3, 100, 209, 266, 289, 289, 290, 299, 451],
        [ 112, 147, 240, 263, 279, 291, 292, 291, 298, 352],
    ])
    row,col=(480-Z0)//5,(520-X0)//5
    height[row:row+court.shape[0],col:col+court.shape[1]]=court*.01
    return np.round(height*100).astype('<i2')


def elev(grid,x,z):
    xi=(x-X0)/5
    zi=(z-Z0)/5
    ix=max(0,min(grid.shape[1]-2,int(xi)))
    iz=max(0,min(grid.shape[0]-2,int(zi)))
    fx=max(0,min(1,xi-ix))
    fz=max(0,min(1,zi-iz))
    a,b=grid[iz,ix:ix+2]
    c,d=grid[iz+1,ix:ix+2]
    if fx+fz<1:
        return (a+(b-a)*fx+(c-a)*fz)*.01
    return (d+(c-d)*(1-fx)+(b-d)*(1-fz))*.01


def building_heights(world,grid,survey):
    for b in world['buildings']:
        levels=sorted(elev(grid,x*.1,z*.1) for x,z in b['xy'])
        base=float(levels[len(levels)//2])
        ytop=base + b['h']*.1
        measured=survey['roof'].get(b['id'])
        if measured and not b.get('mh'):
            middle=measured[1]*.1
            # Disregard the 2018 scan when a new building of a quite different
            # height has replaced what was on site then.
            if max(2.7,b['h']*.043) < middle-base < max(b['h']*.23,32):
                ytop=middle
        ytop=max(ytop,float(levels[-1])+2.25)
        b['base']=round(base*10)
        shell=survey.get('shells',{}).get(b['id'])
        if shell and b['id'] not in TOPS:
            # Low porch returns and high ground at the back of a house
            # should not reduce occupied floors to a crawl space.
            minimum=base+max(3.0,min(5.66,b.get('lv',1)*2.61))
            ytop=max(float(levels[-1])+2.56,shell['eave']*.1,minimum,ytop-2.63)
            b['roof']={'nodes':shell['nodes'],'faces':shell['faces']}
        b['top']=round(TOPS.get(b['id'],ytop)*10)
        b['bottom']=round((min(levels)-1.4)*10)
        if b.get('mh'):
            b['bottom']=round(base*10)+b['mh']
        if b.get('t')=='roof' or b.get('am')=='shelter':
            b['bottom']=b['top']-5


def bridge_heights(world,grid):
    # An elevated section may be split into several OSM ways. Interpolate
    # deck height between abutments instead of following the road beneath.
    network=defaultdict(list)
    bridges=[]
    for r in world['roads']:
        if r.get('br') or r.get('y'):
            bridges.append(r)
            for p,q in zip(r['xy'],r['xy'][1:]):
                a,b=tuple(p),tuple(q)
                dist=max(.2,math.dist(a,b)*.1)
                network[a].append((b,dist))
                network[b].append((a,dist))
    base={p:elev(grid,p[0]/10,p[1]/10) for p in network}
    ht=dict(base)
    fixed={p for p in ht if len(network[p])==1}
    for r in bridges:
        if r.get('y') and len(r['y'])==len(r['xy']):
            for p,level in zip(r['xy'],r['y']):
                ht[tuple(p)] = level/10
                fixed.add(tuple(p))
    for _ in range(72):
        for p,edges in network.items():
            if p not in fixed:
                ht[p]=max(base[p],sum(ht[q]/d for q,d in edges)/sum(1/d for _,d in edges))
    for r in bridges:
        r['deck']=[round(ht[tuple(p)]*100) for p in r['xy']]
        if r['id']=='w42105298':
            r['deck']=[570,582]
            r['w']=37
        if r['id']=='w38976991':r['w']=231
        if r['id']=='w42106698':r['w']=258
    surveyed_bridges(world)
    # Sidewalks and roadway share the same deck at the freeway crossings.
    for k,ids in [('w38976991',('w924968756','w924968760')),('w42106698',('w636142454','w636142461'))]:
        road=next(r for r in bridges if r['id']==k)
        x1,x2=road['xy'][0][0],road['xy'][-1][0]
        y1,y2=road['deck'][0],road['deck'][-1]
        for r in bridges:
            if r['id'] in ids:
                r['deck']=[round(y1+(p[0]-x1)*(y2-y1)/(x2-x1))+11 for p in r['xy']]
    # The Fifth Street park is mapped above two tunnel ways. Add an explicit
    # deck so people can traverse both the street and the freeway below it.
    world['roads'].append(dict(id='fifth-park',n='Fifth Street Park',k='tertiary',br=1,
        w=675,xy=[[5480,-2465],[6480,-2443]],deck=[762,873],ln=3))


def vegetation(world,grid,survey,fixtures):
    # A half-metre occupancy grid prevents trunks and planted street furniture
    # from intruding into walks, buildings, athletic fields or traffic lanes.
    img=Image.new('L',(W*2,H*2))
    draw=ImageDraw.Draw(img)
    def point(p):
        return round((p[0]/10-X0)*2),round((p[1]/10-Z0)*2)
    for b in world['buildings']:
        pts=[point(p) for p in b['xy']]
        draw.polygon(pts,fill=3)
        for ring in b.get('holes',[]):
            draw.polygon([point(p) for p in ring],fill=0)
        draw.line(pts+[pts[0]],fill=3,width=4)
    for a in world['areas']:
        if a['k'] in ('track','pitch','stadium','water','playground','parking','sports','plaza','sand') or a['id']=='w178721865':
            draw.polygon([point(p) for p in a['xy']],fill=2)
    for road in world['roads']:
        if road.get('tn'): continue
        draw.line([point(p) for p in road['xy']],fill=1,width=round(road['w']/5)+2,joint='curve')
    for x,z,r in [(-78.9,39.3,15), (415,232,64), (244,281,14), (87,-6,32),(-59,137,12)]:
        px,pz=point((x*10,z*10))
        draw.ellipse((px-2*r,pz-2*r,px+2*r,pz+2*r),fill=2)
    rng=random.Random(1885)
    entries=[]
    garden=shapely.LineString(world['commons']['garden'])
    plaza=shapely.Polygon(world['commons']['plaza'])
    near=defaultdict(list)
    def plant(x,z,h,r,exact=False):
        ix,iz=point((x,z))
        if not (2<=ix<W*2-2 and 2<=iz<H*2-2):
            return
        occ=img.getpixel((ix,iz))
        if occ==3 or (occ and not exact): return
        if (x-2408)**2+(z-1634)**2 < 64**2: return  # Steam stack, not a lidar crown.
        if -401<x<405 and -579<z<580: return
        if 474<x<660 and -540<z<550:return
        if -60<x<670 and -2770<z<-2590:return
        if 553<x<640 and -2690<z<-2460:return
        if 1180<x<1570 and -2630<z<-2430:return
        if 772<x<1142 and 1131<z<1213 or 901<x<970 and 781<z<1597:return
        if 3980<x<4490 and -7450<z<-7040:return
        if 3180<x<4900 and 1050<z<3250:return
        if 1770<x<3190 and -3980<z<-2680:return
        if 3660<x<4440 and -5210<z<-4360:return
        if 2305<x<3260 and -7010<z<-6210:return
        if -7210<x<-4860 and -2950<z<-1900:return
        if -5410<x<-5220 and -960<z<-765:return  # Entry canopy.
        # The lidar predates the paved Exhibition Hall and cafe terraces.
        if -4400<x<-2820 and -290<z<-97:return
        if -1110<x<-775 and 660<z<830:return    # John Lewis entry.
        if 1500<x<1750 and 486<z<737:return    # Price Gilbert entrance.
        if 7900<x<9170 and -1320<z<-587:return  # CODA plaza and building pads.
        if 345<x<580 and -4805<z<-4470:return   # Petit atrium and adjacent lawn.
        if 5470<x<6490 and -2840<z<-2070:return
        if 3100<x<3210 and 3340<z<3820:return
        if 230<x<391 and -2540<z<-1950:return
        if -6830<x<-6690 and -5090<z<-4690:return
        if -3450<x<-3160 and -3250<z<-2910:return
        if -3040<x<-2610 and -4750<z<-4490:return
        if -2950<x<-2605 and -5190<z<-5084:return
        if -4150<x<-3280 and -5300<z<-4400:
            p=shapely.Point(x,z)
            if garden.distance(p)<75 or plaza.distance(p)<32:return
            if shapely.Polygon(world['commons']['garden']).contains(p):return
        if 6490<x<6900 and -2360<z<-2325:return
        if 2340<x<2510 and 2570<z<2910:return
        if 5220<x<5660 and 4840<z<5140:return
        if 5260<x<5350 and 5140<z<5320:return
        a,b=x//100,z//100
        for ai in range(a-1,a+2):
            for bi in range(b-1,b+2):
                for dx,dz,dr in near.get((ai,bi),()):
                    if (dx-x)**2+(dz-z)**2<max(26,.55*(dr+r))**2:
                        return
        near[(a,b)].append((x,z,r))
        entries.append([x,z,h,r])
    # Formal rows lining Tech Green and the south approach to the tower.
    for x in (-454,454):
        for z in range(-516,566,122):
            plant(x-round(.012*z),z,rng.randint(91,127),rng.randint(26,38),True)
    for sign in [-1,1]:
        for dz in [54,182,279]:
            plant(2436+sign*(153+dz//10),2660+dz,rng.randint(119,159),44,True)
    # Fifth Street street trees and planters leave the pedestrian paths clear.
    for i,x in enumerate([662,674,688,711,722,747,758,768,824,836,844,867,881]):
        if x<780:plant(10*x,round(-2523+(x-740)*.22),88+i%3*6,26+i%4,True)
        plant(10*x,round(-2330+(x-740)*.21),81+i%3*7,24+i%3,True)
    # Young trees in ranks between the long benches and on the curve
    # around the hammock garden were planted after the lidar flight.
    for u in (-9.42,-3.14,3.14,9.42):
        for j in range(3):
            v=-5.22-5.598*j
            x=round(-3887+10*(.7745*u+.6326*v))
            z=round(-4964+10*(-.6326*u+.7745*v))
            entries.append([x,z,58+j*6,19+j])
    for i,p in enumerate(world['commons']['garden'][1:-1]):
        a,b=world['commons']['garden'][i:i+3:2]
        dx,dz=b[0]-a[0],b[1]-a[1]
        d=math.hypot(dx,dz)
        for off in [-29,37]:
            if i==1 and off<0:continue
            x,z=round(p[0]-dz*off/d),round(p[1]+dx*off/d)
            entries.append([x,z,42+i%3*5,12+i%3])
    for i,x in enumerate([808.1,819.7,839.28,851.61,866.62]):
        entries.append([round(10*x),-889,66+i%3*4,18+i%3])
    for x,z in world['trees']+[(x,z) for k,x,z in fixtures['fixtures'] if k=='tree']:
        h=rng.randint(66,164)
        plant(x,z,h,int(h*.3),True)
    for x,z,h,r in sorted(survey['canopy'],key=lambda t:-t[2]):
        if not (-11600<x<14900 and -11300<z<8050):
            continue
        plant(x,z,h,r)
    # Additional crowns outside the six survey tiles and along tree-lined roads.
    for a in world['areas']:
        if a['k']!='wood' and a.get('tg') not in ('park','forest'): continue
        geom=poly(a)
        l,t,r,b=map(int,geom.bounds)
        n=min(2400,int((r-l)*(b-t)/5600))
        if n<1:continue
        xx=[rng.randint(l,r) for _ in range(n)]
        zz=[rng.randint(t,b) for _ in range(n)]
        for x,z,inside in zip(xx,zz,shapely.contains_xy(geom,xx,zz)):
            if not inside or (-11100<x<13400 and -10600<z<7700):continue
            h=rng.randint(85,224)
            plant(x,z,h,int(h*.30))
    for r in world['roads']:
        if r['k'] not in ('residential','secondary','tertiary','primary','unclassified') or 'deck' in r: continue
        for p,q in zip(r['xy'],r['xy'][1:]):
            length=math.dist(p,q)
            if length<90:continue
            for i in range(round(length/183)):
                side=rng.choice([-1,1])*(r['w']*.5+22)
                frac=rng.random()
                x=round(p[0]+(q[0]-p[0])*frac-(q[1]-p[1])*side/length)
                z=round(p[1]+(q[1]-p[1])*frac+(q[0]-p[0])*side/length)
                if -11000<x<12900 and -10400<z<7200:continue
                h=rng.randint(68,145)
                plant(x,z,h,int(h*.28))
    # Young trees and the remnant forest around the timber walks.
    trees=random.Random(2020)
    for i in range(340):
        x,z=trees.randint(-4130,-2380),trees.randint(-5300,-4350)
        if x<(-4130+(z+5300)*.744) or x>-2390:continue
        if z>-4890 and x>-3210:continue
        if not any(poly(b).contains(shapely.Point(x,z)) for b in world['areas']
                   if b['id']=='r303132'):continue
        h=trees.randint(45,121)
        plant(x,z,h,round(h*.279))
    world['canopy']=sorted(entries)
    print('Trees',len(entries))


def ground_shadows(world,grid):
    # Top-down ambient occlusion and long-distance directional shadows, sampled
    # by the ground shader. Near the player these blend into a real depth map.
    scale=1
    size=(W*scale,H*scale)
    shade=Image.new('L',size,255)
    contact=Image.new('L',size,255)
    draw,base=ImageDraw.Draw(shade),ImageDraw.Draw(contact)
    def pt(p,off=0):
        return round((p[0]*.1-X0+.5*off)*scale),round((p[1]*.1-Z0-.52*off)*scale)
    for b in world['buildings']:
        if b['id'] in ('w42706712','w245699027'): continue
        h=(b['top']-b['base'])*.1
        for ring in [b['xy']]+b.get('holes',[]):
            poly1=[pt(p) for p in ring]
            poly2=[pt(p,h) for p in ring]
            for i in range(len(poly1)):
                draw.polygon((poly1[i-1],poly2[i-1],poly2[i],poly1[i]),fill=146)
            base.line(poly1+poly1[:1],fill=72,width=3)
    for x,z,h,r in world['canopy']:
        v=h*.069
        a,b=pt((x,z),v)
        s=max(1,round(r*.113))
        draw.ellipse((a-s,b-s,a+s,b+s),fill=170)
        i,j=pt((x,z))
        base.ellipse((i-2,j-2,i+2,j+2),fill=125)
    shade=np.array(shade.filter(ImageFilter.GaussianBlur(1.1)),np.float32)
    base=np.array(contact.filter(ImageFilter.GaussianBlur(1.65)),np.float32)
    data=np.stack([shade,base],axis=2).reshape(H//2,2,W//2,2,2).mean(axis=(1,3))
    (OUT/'shade.bin').write_bytes(np.rint(data).astype('u1').tobytes())


def assemble():
    world,heights=load()
    survey=read_geo('survey.json.gz')
    extras=read_geo('fixtures.json.gz')
    world['roads']+=extras['roads']
    world['gardens']=extras['gardens']
    world['props'] += [dict(k=k,x=x,z=z) for k,x,z in extras['fixtures'] if k!='tree']
    grid=prepare_terrain(world,heights)
    building_heights(world,grid,survey)
    bridge_heights(world,grid)
    arcades(world,grid,poly,elev)
    vegetation(world,grid,survey,extras)
    OUT.mkdir(parents=True,exist_ok=True)
    ground_shadows(world,grid)
    (OUT/'land.bin').write_bytes(grid.tobytes())
    (OUT/'campus.json').write_bytes(encode(world))
    print('Land grid',grid.shape,'map objects',len(world['roads']),len(world['buildings']),len(world['props']))


if __name__=='__main__':
    assemble()
