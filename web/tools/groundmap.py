"""Bake pedestrian paving, markings and sunlight in bordered ground tiles."""
from collections import defaultdict
import math
from multiprocessing import get_context
import os
import random
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
import shapely as S
from survey import X,Z,W,D,TILE,OUT

SCALE = 6
DIR = OUT/'tiles'
LAYERS = defaultdict(list)
INDEX = {}
COLS = W//TILE
ROWS = D//TILE


def setup(fields,roads,walks,blds,masks,trees,props,stalls):
    for id,p,t in fields:
        if 'building' in t or 'building:part' in t: continue
        kind = None
        if t.get('landuse') in ('industrial','construction','commercial','railway','retail'):
            kind = '#b3ac9a'
        if t.get('landuse') in ('grass','meadow') or t.get('leisure') in ('garden','park','common'):
            kind = '#85bd52'
        if t.get('natural') in ('wood','scrub') or t.get('landuse')=='forest':
            kind = '#5b984c'
        if t.get('amenity')=='parking' or t.get('area:highway') in ('residential','service'):
            kind = '#88898b'
        if t.get('natural')=='water' or t.get('leisure')=='swimming_pool' or t.get('amenity')=='fountain':
            kind = '#4ec5d3'
        if t.get('highway')=='pedestrian' or t.get('area:highway') in ('footway','pedestrian'):
            kind = '#ddc6aa' if t.get('surface')!='brick' else '#c18060'
        if t.get('leisure')=='track':
            kind = '#b96349'
        if t.get('leisure')=='pitch':
            kind = '#53a25b'
            sport=t.get('sport','')
            if 'tennis' in sport:kind = '#478aaf'
            if 'volleyball' in sport:kind = '#ecd198'
            if 'basketball' in sport:kind = '#b66651'
            if sport in ('baseball','softball'):kind = '#66af54'
            LAYERS['pitch'].append((p,sport,id))
        if kind:LAYERS['land'].append((p,kind))
    LAYERS['land'].sort(key=lambda v:-v[0].area)
    for g in walks:
        LAYERS['path'].append((g,))
    for l,kind,w,t in roads:
        if kind in ('walk','brick','steps','bike','road','cross','rail'):
            if kind=='road':
                rank = 0 if t.get('highway')=='service' else 1
                LAYERS['road'].append((l,w,rank,t.get('oneway')=='yes',t.get('highway')))
            else:
                LAYERS[kind].append((l,w))
    for spot in stalls:LAYERS["stall"].append((spot,))
    for b,p in zip(blds,masks):
        LAYERS['building'].append((p,b['top']-b['base'],b['style']))
    for x,z,h,r,db,k in trees:
        LAYERS['tree'].append((S.Point(x,z),h,r,db,k))
    for kind,x,z,a in props:
        if kind in ('lamp','street','street_lamp','bench','bus_stop'):
            LAYERS['prop'].append((S.Point(x,z),kind,a))
    for z in range(-40,53,16):
        for x in (35.6,45.8):
            LAYERS['prop'].append((S.Point(x-z*.015,z),'lamp',0))
    for key,rows in LAYERS.items():
        INDEX[key] = S.STRtree([r[0] for r in rows])


def render(job):
    col,row,scale,mini = job
    margin = 14 if not mini else 0
    x0,z0 = X+col*TILE-margin,Z+row*TILE-margin
    w,d = (W,D) if mini else (TILE+margin*2,)*2
    size = int(w*scale),int(d*scale)
    land = Image.new("RGB",size,'#82b955' if not mini else '#8fc488')
    draw = ImageDraw.Draw(land)
    def pix(x,z):
        return round((x-x0)*scale),round((z-z0)*scale)
    def around(key,pad=3):
        if key not in INDEX:return
        rect = S.box(x0-pad,z0-pad,x0+w+pad,z0+d+pad)
        for i in sorted(INDEX[key].query(rect)):
            yield LAYERS[key][i]
    def width(a):return max(1,round(a*scale))
    def poly(p,fill,target=draw,offset=(0,0),hole=None):
        dx,dz=offset
        target.polygon([pix(x+dx,z+dz) for x,z in p.exterior.coords],fill)
        if hole is not None:
            for ring in p.interiors:
                target.polygon([pix(x+dx,z+dz) for x,z in ring.coords],hole)
    def stroke(l,fill,t=1):
        draw.line([pix(x,z) for x,z in l.coords],fill,width(t),joint="curve")
    def dash(l,length,space,t,fill):
        for distance in np.arange(0,l.length,length+space):
            a,b = l.interpolate(distance),l.interpolate(distance+length)
            draw.line([pix(a.x,a.y),pix(b.x,b.y)],fill,width(t))
    def perpendicular(l,step,t,fill,thickness):
        for a,b in zip(l.coords,list(l.coords)[1:]):
            x,z = a
            dx,dz = b[0]-x,b[1]-z
            length = math.hypot(dx,dz)
            if length<.1:continue
            u,v = dx/length,dz/length
            for j in range(round(length/step)):
                cx,cz=x+u*(j+.5)*step,z+v*(j+.5)*step
                draw.line([pix(cx-v*t/2,cz+u*t/2),pix(cx+v*t/2,cz-u*t/2)],fill,width(thickness))
    for p,c in around('land'):
        poly(p,c,hole='#83b756')
    for p,sport,id in around('pitch'):
        P = p.minimum_rotated_rectangle
        a,b,c,*_ = np.asarray(P.exterior.coords)
        if np.linalg.norm(b-a)>np.linalg.norm(c-b):a,c=c,a
        u,v = b-a,c-b
        def at(i,j):return pix(*(a+u*i+v*j))
        if sport in ('tennis','basketball','american_football','athletics;soccer','beachvolleyball'):
            if sport=='american_football':
                for k in range(24):
                    if k%2==0:draw.polygon([at(0,k/24),at(1,k/24),at(1,(k+1)/24),at(0,(k+1)/24)],'#489752')
                    if 2<=k<=22:
                        draw.line([at(0,k/24),at(1,k/24)],'#fff5dc',width(.22))
            draw.line([at(0,0),at(1,0),at(1,1),at(0,1),at(0,0)],'#fffdea',width(.17))
            draw.line([at(0,.5),at(1,.5)],'#fffdea',width(.16))
            if sport=='tennis':
                for i in (.12,.88):draw.line([at(i,0),at(i,1)],'white',width(.13))
                for j in (.23,.77):draw.line([at(.12,j),at(.88,j)],'white',width(.13))
                draw.line([at(.5,.23),at(.5,.77)],'white',width(.13))
            if sport=='athletics;soccer':
                for j in (.16,.84):
                    draw.line([at(.21,0 if j<.5 else 1),at(.21,j),at(.79,j),at(.79,0 if j<.5 else 1)],'white',width(.18))
                draw.line([at(.5+math.sin(k*.06283)*.11,.5+math.cos(k*.06283)*.075) for k in range(101)],'white',width(.2))
    for stall, in around('stall'):
        stroke(stall.exterior,'#e7dfc7',.14)
    for l,t in around('rail'):
        stroke(l,'#827669',3)
        perpendicular(l,.8,2.4,'#584b40',.24)
    for l,t in around('walk'):
        stroke(l,'#7d945d',t+.34)
    for p, in around('path'):
        poly(p,'#ddd2bd' if not mini else '#f0e9cc',hole='#84b757')
    for key,color in [('walk','#ddd2bd'),('bike','#abb4a6'),('brick','#bc7757'),('steps','#b7ad9c')]:
        for l,t in around(key):
            stroke(l,color if not mini else '#f3ecd8',t)
            if not mini and key=='steps': perpendicular(l,.48,t,'#746e65',.13)
    road = list(around('road',20))
    for l,t,r,one,typ in road:
        stroke(l,'#989483',t+.85)
        stroke(l,'#dfd9c8',t+.55)
    for l,t,r,one,typ in road:stroke(l,'#656975' if r else '#85858a',t)
    for l,t,r,one,typ in road:
        if mini or not r:continue
        if one:
            if t>5.5:dash(l,3.2,4.5,.16,'#e4e0cf')
        elif t>6.8:
            stroke(l,'#efbf59',.28)
        if t>10 and not one:
            for sign in [-1,1]:
                for path in S.get_parts(l.offset_curve(t*.245*sign)):
                    dash(path,3.2,4.5,.15,'#f6efde')
    for l,t in around('cross'):
        perpendicular(l,.87,max(t,2.7),'#f8f3e5',.45)
    if x0 < 48 and x0+w > 35 and z0 < 58 and z0+d > -48:
        # Brick banding and concrete panels on the Tech Green promenade.
        def path(u,v): return pix(40.8+u-v*.014,v)
        def strip(a,b,c,e,tint):
            draw.polygon([path(a,c),path(b,c),path(b,e),path(a,e)],tint)
        strip(-4.82,4.82,-46,54,'#ded3bc')
        strip(-1.34,1.34,-46,54,'#bebfb0')
        for u in (-4.66,-1.49,1.49,4.66):strip(u-.12,u+.12,-46,54,'#b5704e')
        for v in range(-44,54,4):
            for side in (-1,1):
                strip(side*1.41,side*4.76,v-.097,v+.1,'#b87353')
        for v in range(-43,53,3):
            strip(-.064,.064,v,v+.91,'#f4ead4')
    if x0<493 and x0+w>466 and z0<-705 and z0+d>-734:
        draw.polygon([pix(*p) for p in [(467,-716),(476,-727),(486,-733),
                      (493,-727),(484,-712),(477,-705)]],'#b27558')
    if x0<-350 and x0+w>-425 and z0<56 and z0+d>31:
        draw.polygon([pix(*p) for p in [(-422,37),(-364,36),(-365,49),
                      (-383,49),(-387,54),(-401,53),(-404,48),(-420,49)]],'#b77757')
        for i in range(-422,-365,6):
            draw.line([pix(i,37),pix(i,48)],'#dab69b',width(.18))
    # Entrance plazas follow the same grade as the adjoining footpaths.
    for a,b,s,t,span in [(-537,-105,-504,-102.1,6.1),(-157,-20.4,-133,-19.4,4.5)]:
        if a>x0+w+span or s<x0-span or b>z0+d+span or t<z0-span:continue
        line=S.LineString([(a,b),(s,t)])
        stroke(line,'#b6795a',span+.46)
        stroke(line,'#ded0b7',span)
        perpendicular(line,3.2,span,'#b88765',.2)
    if mini:
        for p,ht,style in around('building'):
            poly(p,'#b9b7ad' if style in ['house','city','industrial'] else '#c6906e',hole='#94c283')
            draw.line([pix(x,z) for x,z in p.exterior.coords],'#94786c',1)
        rgb = np.asarray(land).astype('i2')
        pavement = rgb[:,:,1]-rgb[:,:,0]<16
        np.packbits(pavement,bitorder='little').tofile(OUT/'surface.bin')
        land.save(OUT/'atlas.webp',quality=88)
        return
    light = Image.new('L',size,255)
    shade = ImageDraw.Draw(light)
    for p,ht,style in around('building',140):
        dx,dz = ht*.45,-ht*.41
        poly(p,166,shade,(dx,dz))
        for a,b in zip(p.exterior.coords,list(p.exterior.coords)[1:]):
            shade.polygon([pix(*a),pix(*b),pix(b[0]+dx,b[1]+dz),pix(a[0]+dx,a[1]+dz)],166)
        shade.line([pix(x,z) for x,z in p.exterior.coords],133,width(.82))
    soft = Image.new('L',size,255)
    ao = ImageDraw.Draw(soft)
    for spot, in around('stall'):
        poly(spot.buffer(-.43),202,ao)
    for p,h,r,db,k in around('tree',38):
        x,z=p.x,p.y
        cx,cz=x+h*.33,z-h*.30
        shade.line([pix(x,z),pix(cx,cz)],164,width(max(.21,db)))
        randomizer = random.Random(x*1.7+z)
        for n in range(8):
            a=n*2.4
            radius=r*randomizer.uniform(.35,.7)
            u,v=cx+r*math.sin(a)*.5,cz+r*math.cos(a)*.5
            shade.ellipse((pix(u-radius,v-radius),pix(u+radius,v+radius)),157)
            for k in range(9):
                off=randomizer.random()*math.tau
                ax=u+math.cos(off)*radius
                az=v+math.sin(off)*radius
                j=radius*randomizer.uniform(.09,.24)
                shade.ellipse((pix(ax-j,az-j),pix(ax+j,az+j)),180)
        rr = r*.66+.35
        ao.ellipse((pix(x-rr,z-rr),pix(x+rr,z+rr)),191)
        if db>.17:
            rad=min(.91,.32+db*.74)
            draw.ellipse([pix(x-rad,z-rad),pix(x+rad,z+rad)],'#775532')
    for p,kind,angle in around('prop',7):
        h=6.8 if kind=='street' else 4.8 if kind!='bench' else .9
        shade.line([pix(p.x,p.y),pix(p.x+.45*h,p.y-.41*h)],140,width(.18 if h>2 else .87))
        sx,sz=p.x+.45*h,p.y-.41*h
        shade.ellipse([pix(sx-.31,sz-.31),pix(sx+.31,sz+.31)],154)
        ao.ellipse([pix(p.x-.64,p.y-.64),pix(p.x+.64,p.y+.64)],113)
    for x,z in [(34,17),(231,279),(-64,56), (36,-258),(-508,-106),(807,-86),(-259,14),(-15,-263)]:
        shade.polygon([pix(x-1.7,z+.4),pix(x+1.7,z-.12),pix(x+2.63,z-1.39),pix(x-.73,z-.68)],143)
    a = np.asarray(land,dtype='f4')
    s = np.asarray(light.filter(ImageFilter.GaussianBlur(.84)),dtype='f4')/255
    o = np.asarray(soft.filter(ImageFilter.GaussianBlur(5.6)),dtype='f4')/255
    # Soft, cool shadows. Gradients and surface microtexture are added on GPU.
    a *= ((s*o)[:,:,None]*[.95,.88,.78]+[.05,.12,.22])
    t = Image.fromarray(np.clip(a,0,255).astype('u1'))
    # The two-pixel gutter is sampled at shared tile edges.
    border = margin*scale-2
    t = t.crop((border,border,size[0]-border,size[1]-border))
    t.save(DIR/f"{row*COLS+col}.webp",quality=91,method=3)
    t.resize((289,289),Image.Resampling.LANCZOS).save(DIR/f"{1000+row*COLS+col}.webp",quality=77)


def paint(*args):
    DIR.mkdir(exist_ok=True)
    setup(*args)
    render((0,0,1,True))
    jobs = [(c,r,SCALE,False) for r in range(ROWS) for c in range(COLS)]
    with get_context("fork").Pool(int(os.environ.get("JOBS","10"))) as pool:
        for i,_ in enumerate(pool.imap_unordered(render,jobs),1):
            if i%32==0: print('Paved',i,'of',len(jobs),'tiles',flush=True)
