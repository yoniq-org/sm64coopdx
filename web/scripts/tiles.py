"""Rasterize geographic ground materials and cartography in world space."""
import json
import math
import os
import multiprocessing
from collections import defaultdict
from pathlib import Path

from PIL import Image, ImageDraw
import shapely

from stage import OUT, W, H, X0, Z0, X1, Z1, WALKS, poly

# Colour ranges also distinguish substrate for the close-up material shader.
LAWN = '82b455'
TURF = '71ad4e'
EDGE = 'abaa99'
WALK = 'd9d6c9'
WHITE = 'f9f8ef'
BRICK = 'b5755b'
PAVERS = 'c78c6c'
TARMAC = '636875'
WATER = '429ead'
GOLD = 'f8ca50'
NAVY = '193659'
TILE = 160
BANK = []
PALETTE = []
BINS = defaultdict(list)


def idx(rgb):
    color = tuple(bytes.fromhex(rgb))
    if color not in PALETTE: PALETTE.append(color)
    return PALETTE.index(color)


def emit(kind, pts, rgb, width=0):
    if not pts: return
    rec = kind, pts, idx(rgb), width
    BANK.append(rec)
    xs,zs=zip(*pts)
    pad=width*.5+1
    for a in range(math.floor((min(xs)-pad)/TILE),math.floor((max(xs)+pad)/TILE)+1):
        for b in range(math.floor((min(zs)-pad)/TILE),math.floor((max(zs)+pad)/TILE)+1):
            BINS[a,b].append(rec)


def fill(points,color):
    if len(points)>2: emit('poly',points,color)


def line(points,color,width,roundcap=False):
    if len(points)>=2:
        emit('round' if roundcap else 'line',points,color,width)


def spot(x,z,r,color):
    emit('disc',[(x-r,z-r),(x+r,z+r)],color)


def ring(x,z,r,color,size):
    emit('arc',[(x-r,z-r),(x+r,z+r)],color,size)


def coords(a):
    return [(x*.1,z*.1) for x,z in a]


def path_axes(p,q):
    x,z=q[0]-p[0],q[1]-p[1]
    length=max(.001,math.hypot(x,z))
    return length,x/length,z/length


def offset(path,side):
    # Average adjacent normals at a corner for continuous lane-edge lines.
    if not side: return path
    ns=[]
    for p,q in zip(path,path[1:]):
        l,u,v=path_axes(p,q)
        ns.append((-v,u))
    out=[]
    for i,(x,z) in enumerate(path):
        a,b=ns[max(0,i-1)],ns[min(i,len(ns)-1)]
        f=side/max(.8,1+a[0]*b[0]+a[1]*b[1])
        out.append((x+f*(a[0]+b[0]),z+f*(a[1]+b[1])))
    return out


def dashed(path,col,width,dash=3,gap=5):
    phase=0
    for p,q in zip(path,path[1:]):
        length,u,v=path_axes(p,q)
        t=-phase
        while t<length:
            a=max(0,t)
            b=min(length,t+dash)
            if b>a: line([(p[0]+a*u,p[1]+a*v),(p[0]+b*u,p[1]+b*v)],col,width)
            t+=dash+gap
        phase=(phase+length)%(dash+gap)


def stripes(path,col,wide,step,thick):
    for p,q in zip(path,path[1:]):
        d,u,v=path_axes(p,q)
        n=max(1,round(d/step))
        for i in range(n):
            x=p[0]+d*u*(i+.5)/n
            z=p[1]+d*v*(i+.5)/n
            line([(x-v*wide*.5,z+u*wide*.5),(x+v*wide*.5,z-u*wide*.5)],col,thick)


def walkcolor(r):
    s=r.get('s')
    if s in ('paving_stones','cobblestone','sett','tiles'): return BRICK
    if s in ('dirt','ground','gravel','fine_gravel','unpaved','compacted'): return 'bca478'
    if s=='wood': return 'bc926f'
    if s in ('grass','turf'): return LAWN
    if s=='asphalt': return '8a8e96'
    return WALK


def ways(roads):
    ways=[(r,coords(r['xy']),r['w']*.1) for r in roads if 'deck' not in r and (not r.get('tn') or r['k']=='motorway' or r['id'] in ('w1268389005','w1268389007','w1268389009')) and len(r['xy'])>=2]
    main=[rec for rec in ways if rec[0]['k'] not in WALKS and rec[0]['k']!='rail']
    walk=[rec for rec in ways if rec[0]['k'] in WALKS and rec[0].get('fw')!='crossing']
    # Kerbs, expansion joints, paths and the wide central brick walks.
    for r,pts,w in walk:
        line(pts,'a79a84' if walkcolor(r)==BRICK else EDGE,w+.29,True)
    for r,pts,w in sorted(walk,key=lambda rec:rec[2]):
        color=walkcolor(r)
        line(pts,color,w,True)
        if w>=3.5 or color==BRICK:
            for off in (-1,1):
                line(offset(pts,off*(w*.5-.21)),'e2c4a5' if color==BRICK else 'b7b4a8',.17)
        if r['k']=='steps': stripes(pts,'a3a29b',w,.37,.088)
        elif w>=4 and (color==BRICK or r.get('k')=='cycleway'):
            stripes(pts,'d9bc9a' if color==BRICK else BRICK,w,5.75,.26)
    for r,pts,w in main: line(pts,'c7c8bf',w+.67,True)
    for r,pts,w in main: line(pts,TARMAC if r['k']!='service' else '767a85',w,True)
    for r,pts,w in main:
        k=r['k']
        if k in ('service','living_street'): continue
        lanes=max(1,min(9,int(r.get('ln',max(2,round(w/3.6))))))
        if k.startswith('motorway') or w>=9:
            for a in (-1,1):
                line(offset(pts,(w*.5-.35)*a),GOLD if a<0 and r.get('ow') else WHITE,.145)
        if not r.get('ow') and lanes>=2 and k not in ('unclassified','residential'):
            for a in (-.15,.15): line(offset(pts,a),GOLD,.13)
        for a in range(1,lanes):
            if a*2==lanes and not r.get('ow'): continue
            dashed(offset(pts,(a/lanes-.5)*(w-.75)),WHITE,.15)
        if 'cy' in r or 'bl' in r:
            for a in (-1,1):
                line(offset(pts,(w*.5-1.6)*a),WHITE,.12)
    for r,pts,w in ways:
        if r['k']=='rail':
            line(pts,'888780',3.2)
            stripes(pts,'514b47',2.4,.77,.25)
            for a in (-.74,.74):
                line(offset(pts,a),'464244',.18)
                line(offset(pts,a+.035),'9c9a92',.09)
        if r.get('fw')=='crossing':
            stripes(pts,WHITE,max(2.65,w),.88,.42)
            for off in (-1,1):
                line(offset(pts,off*(w*.5+.26)),WHITE,.12)


# Athletic field type, drawn in physical yards and metres so line work stays
# legible both from an airborne camera and when standing at midfield.
FONT={
 '0':'11111 10001 10001 10001 10001 10001 11111','1':'00100 01100 00100 00100 00100 00100 01110',
 '2':'11111 00001 00001 11111 10000 10000 11111','3':'11111 00001 00001 01111 00001 00001 11111',
 '4':'10001 10001 10001 11111 00001 00001 00001','5':'11111 10000 10000 11111 00001 00001 11111',
 'A':'01110 11011 10001 11111 10001 10001 10001','C':'01111 10001 10000 10000 10000 10001 01111',
 'E':'11111 10000 10000 11110 10000 10000 11111','G':'01111 10001 10000 10111 10001 10001 01111',
 'H':'10001 10001 10001 11111 10001 10001 10001','I':'11111 00100 00100 00100 00100 00100 11111',
 'J':'11111 00010 00010 00010 00010 10010 01110','K':'10001 10010 10100 11000 10100 10010 10001',
 'L':'10000 10000 10000 10000 10000 10000 11111','O':'01110 10001 10001 10001 10001 10001 01110',
 'R':'11110 10001 10001 11110 10100 10010 10001','S':'01111 10000 10000 01110 00001 00001 11110',
 'T':'11111 00100 00100 00100 00100 00100 00100','W':'10001 10001 10001 10101 10101 10101 01010',
 'Y':'10001 10001 01010 00100 00100 00100 00100',
}


def lettering(text,cx,cz,w,h,col,angle=0):
    dx,dz=w/(6*len(text)-1),h/7
    u,v=math.cos(angle),math.sin(angle)
    for i,ch in enumerate(text):
        for j,row in enumerate(FONT.get(ch,'').split()):
            for k,c in enumerate(row):
                if c=='0': continue
                x,z=-w*.5+dx*(6*i+k),-h*.5+dz*j
                fill([(cx+a*u-b*v,cz+a*v+b*u) for a,b in [(x,z),(x+dx,z),(x+dx,z+dz),(x,z+dz)]],col)


def football(cx,cz,length=109.728,width=48.77,feature=False):
    a,b=length/120,width/2
    def box(x0,x1,z0,z1,color):
        fill([(cx+x0,cz+z0*a),(cx+x1,cz+z0*a),(cx+x1,cz+z1*a),(cx+x0,cz+z1*a)],color)
    box(-b-.9,b+.9,-61,61,WHITE)
    box(-b,b,-60,60,NAVY)
    for n in range(-50,50,5): box(-b,b,n,n+5,'569c52' if n%10 else '62a651')
    for n in range(-50,51):
        z=cz+n*a
        if n%5==0:line([(cx-b,z),(cx+b,z)],WHITE,.155)
        else:
            for f in (-1,1):
                for k in (5.7,b-.85):
                    line([(cx+f*k,z),(cx+f*(k+.62),z)],WHITE,.13)
    if feature:
        for n in range(-40,41,10):
            for edge in [-1,1]:
                lettering(str(50-abs(n)),cx+edge*15.2,cz+n*a,2.6,1.9,WHITE,-edge*math.pi/2)
        lettering('GEORGIA TECH',cx,cz-55*a,39,5.6,'f3d286')
        lettering('YELLOW JACKETS',cx,cz+55*a,41,5.6,'f3d286',math.pi)
        # Outlined block initials at midfield.
        for color,dx in [(WHITE,.5),(NAVY,.24),('e4bd66',0)]:
            for x,z,wide,long in [(-1.6,-4.8,6,1.35),(-4.5,-1.2,1.4,7.8),(-1.6,2.36,6.2,1.3),
                (1.1,1.1,1.32,2.6),(-.18,-.6,3.9,1.27),(1.06,-4.02,1.37,1.6),
                (2.98,1.21,1.46,7.5),(2.98,-2.75,8.08,1.36),(2.98,5.36,4,1.28)]:
                box(x-wide/2-dx,x+wide/2+dx,(z-long/2-dx)/a,(z+long/2+dx)/a,color)


def court(a,pts):
    kind=a.get('tg')
    if kind not in ('tennis','pickleball','basketball','volleyball','beachvolleyball','soccer','athletics;soccer'):return
    shape=poly(a).minimum_rotated_rectangle
    if shape.geom_type!='Polygon':return
    center=shape.centroid
    cx,cz=center.x*.1,center.y*.1
    edges=list(shape.exterior.coords)
    axes=sorted([path_axes(p,q) for p,q in zip(edges,edges[1:])])
    long,u,v=axes[-1]
    long*=.1
    wide=axes[0][0]*.1
    if long<=3 or wide<=2:return
    def pos(s,t):
        return cx+s*u-t*v,cz+s*v+t*u
    def stripe(s,t,a,b,col=WHITE,w=.115):
        line([pos(s,t),pos(a,b)],col,w)
    def rect(x0,z0,x1,z1,col=None):
        p=[pos(x0,z0),pos(x1,z0),pos(x1,z1),pos(x0,z1),pos(x0,z0)]
        if col:fill(p,col)
        line(p,WHITE,.13)
    half,side=long*.495,wide*.495
    if kind in ('tennis','pickleball'):
        half=min(half,11.9 if kind=='tennis' else 6.7)
        side=min(side,5.5 if kind=='tennis' else 3.05)
        rect(-half,-side,half,side,'244c74' if 230<cx<324 and -701<cz< -624 else '3877a1')
        for k in [-1,1]:
            if kind=='tennis':stripe(-half,side*.74*k,half,side*.74*k)
            stripe(half*.54*k,-side*.74,half*.54*k,side*.74)
        stripe(-half*.54,0,half*.54,0)
    elif kind=='basketball':
        half=min(14.3,half)
        side=min(7.6,side)
        rect(-half,-side,half,side,'b37254')
        for k in (-1,1):
            start=k*(half-5.6)
            rect(start,-2.35,half*k,2.35,NAVY)
            ring(*pos(start,0),1.8,WHITE,.125)
            line([pos((half-1.4-6.6*math.cos(i*math.pi/48))*k,6.6*math.sin(i*math.pi/48)) for i in range(-24,25)],WHITE,.12)
        ring(cx,cz,1.85,WHITE,.12)
    elif 'volleyball' in kind:
        side=min(4.5,side)
        half=min(9,half)
        rect(-half,-side,half,side,'ead9a6')
    else:
        half=min(half,54)
        side=min(side,34)
        s=min(half/51,side/30)
        n=2 if long>155 else 1
        for i in range(n):
            bias=(long/n)*(i+.5)-long*.5
            h=half if n==1 else long*.237
            rect(bias-h,-side,bias+h,side)
            stripe(bias,-side,bias,side)
            ring(*pos(bias,0),s*9.15,WHITE,.14)
            spot(*pos(bias,0),.24,WHITE)
            for f in [-1,1]:
                rect(bias+f*h,-s*20,bias+f*(h-16.5*s),s*20)
                rect(bias+f*h,-s*9.15,bias+f*(h-5.5*s),s*9.15)
                spot(*pos(bias+f*(h-11*s),0),.2,WHITE)
        return
    stripe(0,-side,0,side)


def baseball():
    # Russ Chandler Stadium, home plate to center field.
    a,b=221.4,-302
    angle=-.722
    def pos(x,z):
        return a+x*math.cos(angle)-z*math.sin(angle),b+x*math.sin(angle)+z*math.cos(angle)
    for r,c in [(33.6,'c88a5e'),(29.4,'5ca157')]:
        fill([pos(0,0)]+[pos(19.4+r*math.cos(i*.04),r*math.sin(i*.04)) for i in range(-30,31)],c)
    for s in [-1,1]:
        line([pos(0,0),pos(19.4,19.4*s),pos(38.8,0)],'c88a5e',4.65)
        line([pos(0,0),pos(67,67*s)],WHITE,.19)
        spot(*pos(19.4,19.4*s),.7,WHITE)
    spot(*pos(38.8,0),.7,WHITE)
    spot(*pos(18.4,0),2.95,'c88a5e')
    spot(a,b,3.15,'c88a5e')
    spot(a,b,.51,WHITE)


def softball():
    # Local axes run along each foul line from home plate. The playable
    # diamond has 60 foot base paths and a 43 foot pitching distance.
    angle=.219
    def p(s,t):
        return 383.31+s*math.cos(angle)-t*math.sin(angle),-498.84+s*math.sin(angle)+t*math.cos(angle)
    clay='bf7951'
    d=18.288
    corner=[p(22.2*math.cos(i*.01)+8,22.2*math.sin(i*.01)+8) for i in range(-55,215)]
    fill([p(-4,-4)]+corner,clay)
    for s,t in [(1,0),(0,1)]:
        line([p(0,0),p(58.7*s,58.7*t)],clay,1.12)
        line([p(0,0),p(58.7*s,58.7*t)],WHITE,.145)
    for s,t in [(0,0),(d,0),(d,d),(0,d)]:
        fill([p(s+u,t+v) for u,v in [(-.246,-.246),(.246,-.246),(.246,.246),(-.246,.246)]],WHITE)
    spot(*p(9.25,9.25),2.3,'cb8756')
    ring(*p(9.25,9.25),2.43,WHITE,.103)
    line([p(9.05,9.45),p(9.45,9.05)],WHITE,.209)
    for i in range(5):
        arc=[]
        for j in range(79):
            a=.02*j
            arc.append(p((32+i*5.4)*math.sin(a),(32+i*5.4)*math.cos(a)))
        if i%2==0:line(arc,'75ad54',4.75)


def field(a,pts):
    k=a.get('tg','')
    if k=='athletics':
        # Throwing sectors are annotated as pitches in OSM. The grass still
        # shows through the sector, with only its boundary painted.
        if poly(a).area>109000:
            line(pts+[pts[0]],'c2d09e',.098)
        else:
            fill(pts,'b36549')
        return
    fill(pts,{'tennis':'529688','pickleball':'57978c','basketball':'aa6849','volleyball':'dfc389',
              'beachvolleyball':'dfc389','athletics':'b36549'}.get(k,'65a754'))
    if a['id']=='w42793716':football(414,238.85,feature=True)
    elif a['id']=='w42877899':football(294.4,-459.9,99,47)
    elif a['id']=='w43335356':baseball()
    elif a['id']=='w42877896':softball()
    else:court(a,pts)


def track(a,pts):
    fill(pts,'b85c49')
    for hole in a.get('holes',[]):
        fill(coords(hole),TURF)
    if a['id']!='r301882':
        if 140<pts[0][0]<330 and -610<pts[0][1]<-514:
            line(pts+[pts[0]],WHITE,.126)
        return
    def at(x,z):
        return (235.8+x-.025*z,-561.6+z+.025*x)
    for lane in range(9):
        r=36.5+lane*1.155
        arc=[]
        for f in [1,-1]:
            for step in range(-32,33):
                x=f*(42.15+r*math.cos(math.pi*step/64))
                z=f*r*math.sin(math.pi*step/64)
                arc.append(at(x,z))
        line(arc+[arc[0]],WHITE,.13)
    for s in [-1,1]:
        line([at(42.15*s,36.5*s),at(42.15*s,45.74*s)],WHITE,.21)
        for i in range(8):
            r=37.1+i*1.155
            ang=i*.115
            def p(offset):
                return at(s*(42.15+(r+offset)*math.sin(ang)),s*(r+offset)*math.cos(ang))
            line([p(-.56),p(.56)],WHITE,.16)
            for j in range(-4,5):
                line([at(s*(10*j-.35),s*r),at(s*(10*j+.35),s*r)],GOLD,.165)
    for i in range(-2,3):
        spot(*at(i*13,-29.8),.789,'e8d5ad')
        ring(*at(i*13,-29.8),.848,WHITE,.13)
    lettering('GEORGIA TECH',235.8,-561.6,44.2,6.8,'cfdfae',.025)


def parking(a,pts,world):
    fill(pts,'858895')
    line(pts+[pts[0]],'c5c3b8',.27)
    lots=poly(a)
    if lots.area<26000:return
    # Paint paired rows where an entire bay fits inside the parking polygon.
    box=lots.minimum_rotated_rectangle
    if box.geom_type!='Polygon':return
    edges=coords(list(box.exterior.coords))
    axes=sorted([path_axes(p,q) for p,q in zip(edges,edges[1:])])
    l,u,v=axes[-1]
    wide=axes[0][0]
    if l>360 or wide>255:return
    x,z=box.centroid.x*.1,box.centroid.y*.1
    def point(p,q):return x+u*p-v*q,z+v*p+u*q
    shapely.prepare(lots)
    for row in range(int((wide-2)/16)+1):
        for f in (-1,1):
            center=16*(row-(int((wide-2)/16))*.5)
            t=center+f*2.85
            for col in range(1,int(l/2.68)):
                s=2.68*col-l*.5
                p,q=point(s,t),point(s,t+4.9*f)
                if all(shapely.contains_xy(lots,c[0]*10,c[1]*10) for c in (p,q)):
                    line([p,q],WHITE,.11)
                    if (row+col+int(x+z))%3 and -1210<x<1490 and -1140<z<940:
                        z1,z2=point(s+1.34,t+2.5*f)
                        if shapely.contains_xy(lots,z1*10,z2*10):
                            world.append((round(z1*10),round(z2*10),round(math.atan2(-v*f,u*f)*180/math.pi)))


def build(world):
    idx(LAWN)
    cars=[]
    colors={'lu_commercial':'b9b7a9','lu_industrial':'b4b3ab','lu_retail':'b8b6ab','lu_residential':'94af66',
            'lu_railway':'aba39a','campus':LAWN,'dirt':'bf9865','wood':'618f47','sports':'68946c',
            'playground':'d1a173','plaza':WALK,'grass':'80b555','sand':'e5d19d','water':WATER,
            'stadium':'c0bfb6','parking':None,'track':None,'pitch':None}
    for k,col in colors.items():
        for a in world['areas']:
            if a['k']!=k:continue
            pts=coords(a['xy'])
            if k=='pitch': field(a,pts)
            elif k=='track':track(a,pts)
            # The North Avenue parking structure has a pedestrian courtyard
            # on top. Its vehicle stalls are below the playable surface.
            elif a['id']=='w179206337':fill(pts,'d7c7ad')
            elif k=='parking':parking(a,pts,cars)
            elif a['id']=='w42789686':fill(pts,'607f76')
            elif k=='grass' and a['id']=='w178721865':
                fill(pts,'8cc451')
                line(pts+pts[:1],'78b34a',.56)
            elif k=='grass' and a.get('tg') in ['garden','flowerbed','shrubbery']: fill(pts,'638f44')
            elif k=='plaza' and a.get('tg') in ['paving_stones','paved']:fill(pts,PAVERS)
            else:fill(pts,col)
    for kind,pts in world['gardens']:
        fill(coords(pts),'587e42' if kind=='shrubbery' else WALK)
    # Cut-throughs under raised buildings have a hard floor, even where
    # the ground layer of the geographic survey ends at the facade.
    for building in world['buildings']:
        if not building.get('lower'):continue
        solid=shapely.union_all([poly(a) for a in building['lower']])
        for area in shapely.get_parts(poly(building).difference(solid)):
            if area.geom_type!='Polygon' or area.area<10:continue
            fill(coords(list(area.exterior.coords)), 'b9b7ab' if building['id']=='w42706715' else WALK)
    # Stone paving on the North Avenue complex's upper plaza.
    fill([(517,412),(582,412),(582,493),(566,500),(533,493),(519,487)],'d8cdbc')
    for x in range(520,581,8):
        line([(x,414),(x,487)],'b78e7b',.26)
    for z in range(416,489,8):
        line([(518,z),(580,z)],'b78e7b',.26)
    for x in range(528,579,16):
        for z in range(424,481,16):
            line([(x-4,z),(x,z-4),(x+4,z),(x,z+4),(x-4,z)],'ab8271',.27)
    line([(516,498),(527,494),(533,493),(566,501),(573,493)],WALK,3.39)
    line([(522,509),(566,509)],'dbceba',6.832)
    spot(512,509,5.872,'9f795b')
    ring(512,509,6.052,'d6c8af',.417)
    # Paved setbacks and brick strips on the blocks framing Fifth & Spring.
    for path in [[(651,-260),(778,-259),(781,-217),(652,-220)],
                 [(795,-256),(918,-254),(915,-219),(798,-217)],
                 [(765,-301),(805,-302),(805,-149),(771,-152)]]:
        fill(path,'cfbdae')
    for a,b in [((653,-254.5),(773,-252.6)),((653,-233.6),(775,-231.55)),
                ((805,-230.9),(915,-228.3)),((797.8,-222.4),(796.6,-156)),
                ((779.67,-223.5),(778,-156))]:
        line([a,b],BRICK,1.75)
    for x,z,h,r in world['canopy']:
        spot(x*.1,z*.1,min(r*.024,1.18),'876447')
    # Campus terraces and paved entrance courts.
    spot(-78.9,39.3,17.6,'d4c6ac')
    for radius in (11.2,13.8,16.9):
        ring(-78.9,39.3,radius,BRICK,.3)
    for i in range(12):
        a=i*math.pi/6
        line([(-78.9,39.3),(-78.9+17.4*math.sin(a),39.3+17.4*math.cos(a))],BRICK,.2)
    for x in [-42.1,42.2]:
        line([(x+.9,-57),(x-.9,57)],WALK,4)
        for z in range(-55,57,5):
            dx=x-z*.016
            line([(dx-2,z),(dx+2,z)],BRICK,.31)
    line([(-60.35,116.82),(-58.61,124.9),(-58.5,131)],'a17461',5.748)
    line([(-60.35,116.82),(-58.61,124.9),(-58.5,131)],'dfcfb3',5.31)
    for z in [-59,59]:
        line([(-43,z-.64),(43,z+.64)],WALK,4.25)
    # The gravel hammock garden curves around a taller meadow. A light
    # concrete gallery separates the meadow from the shaded Unity Plaza.
    garden=coords(world['commons']['garden'])
    plaza=coords(world['commons']['plaza'])
    fill(garden+[( -368.5,-506.2),(-351.8,-504.8)],'99ae58')
    line(garden,'dbd3c4',13.6,True)
    line(garden,'6e7374',10.04,True)
    line(offset(garden,4.94),'8a654d',.22)
    fill(plaza,'74736e')
    line(plaza,'e3dac0',2.26)
    line(coords(world['commons']['gallery']),'ddd6c9',6.512,True)
    line([(-343,-473),(-327.6,-465.1)],WALK,2.43,True)
    line([(-338.9,-496),(-346.4,-509.1)],WALK,2.68,True)
    line([(-402.8,-479.7),(-409.7,-479)],WALK,3.24,True)
    line([(-285.4,-457.27),(-290.99,-469.44)],'b99e77',14.83,True)
    spot(-292,-469.3,4.2,'bc9d72')
    line([(-294,-513.7),(-263.7,-513.7)],'507863',12.3,True)
    # Connect the Pathway to the recessed porch at Exhibition Hall,
    # the two open pavilions and the cafe opposite.
    fill([(-441,-25),(-418,-27),(-395,-26),(-368,-30),(-357,-30),(-357,27),(-441,28)],WALK)
    fill([(-404,-25.4),(-387,-26),(-366,-30),(-364,-12),(-403,-10)],BRICK)
    for x in range(-438,-402,5):
        line([(x,-30),(x,-14)],BRICK,.223)
    for x in [-429,-417,-406]:
        line([(x-3.7,-21.9),(x+3.7,-21.9)],'608448',1.14)
    fill([(-356,-31),(-343,-34),(-334,-36),(-306,-33.5),(-281,-34),(-278,-6),(-355,-8)],WALK)
    fill([(-316,-42),(-284,-42),(-285,-33),(-318,-33)],WALK)
    fill([(-322.8,-28),(-313,-29),(-314,-6),(-322,-6)],BRICK)
    for a,b in [((-350,-28.63),(-338,-29.02)),((-335,-29.13),(-322,-29.61)),
                ((-313,-28.3),(-282,-23.1)),((-296,-38.51),(-310,-40.96))]:
        line([a,b],BRICK,.47)
    # The library and student center bookend the campus walkway.
    fill([(114,46),(175,46),(175,76.8),(149.2,76.8),(148.4,57.2),
          (122.5,55.6),(121.,76.1),(113.5,76)],WALK)
    line([(115,55.2),(144.2,55.5),(173.6,55.75)],BRICK,.305)
    for x in (149.5,156.9,164.3,171.7):
        line([(x,49.2),(x-.27,74.4)],BRICK,.281)
    line([(149.5,67.7),(173,68)],BRICK,.292)
    fill([(-117.5,17.6),(-105.5,21.24),(-105.5,58),(-117.5,63.4)],WALK)
    fill([(-116.7,63.93),(-75.11,65.81),(-65,72),(-65,83.6),(-116.8,83.6)],WALK)
    for x in (-111,-100.84,-90.36,-79.74):
        line([(x,64.8),(x-.13,82.6)],BRICK,.279)
    line([(-112.9,2),(-114.12,37.5),(-114.12,73)],WALK,2.78)
    for a in [-104.5,-82.9]:
        line([(a,80.5),(a,74.2)],'997e6c',2.37)
    fill([(-191,-14.01),(-155,-14.01),(-155,-6.49),(-161.1,-2.71),
          (-180,1.44),(-188,-3.99)],BRICK)
    line([(-180.25,-11),(-180.33,3.13)],WALK,2.686)
    line([(-184.81,-4.72),(-164.16,-4.73)],WALK,2.33)
    # CODA pedestrian passage and the canopy walk at the CRC.
    fill([(796,-129),(913.9,-129),(913.9,-57.2),(794.3,-58.2)],'c9c6ba')
    for z in [-126.43,-119.94,-113.45,-106.96,-100.47,-93.98,-87.49,-81.0,-74.51,-68.02,-61.53]:
        line([(797,z),(910,z+.29)],'a59f90',.189)
    for x in range(801,913,8):line([(x,-129.44),(x-.06,-59.32)],'aaa797',.168)
    for x in [808.1,819.7,839.28,851.61,866.62]:spot(x,-88.9,1.08,'7a754b')
    line([(-536.72,-89.23),(-522.2,-88.44)],'d4cbb8',16.77)
    line([(-536.72,-89.23),(-491.96,-86.08)],'a1927e',6.482)
    line([(-536.72,-89.23),(-491.96,-86.08)],'dfd8c9',6.1)
    ways(world['roads'])
    line([(242.6,260.1),(242.9,268.2),(242.1,278.2),(242,291.4)],'b8ab93',3.8)
    line([(242.6,260.1),(242.9,268.2),(242.1,278.2),(242,291.4)],WALK,3.25)
    for x in (240.6,244.4):
        line([(x,262),(x-.36,278)],BRICK,.28)
    line([(-60.35,116.8),(-61.8,111.4),(-71.8,106.75)],WALK,3.22)
    # Gate plazas, terraced courtyards and covered walks.
    fill([(395,-712),(393.1,-723.8),(414,-733.5),(442.7,-727),(446,-711)],'cdbdad')
    for i in range(-4,5):
        line([(421+i*5.35,-715),(421+i*5.35,-726)],'9e9085',.143)
    for a,b in [((418,-727),(418,-746)),((424,-720),(439,-738))]:
        line([a,b],WALK,4.66)
    for a,b,w in [((94,84),(93.4,150),4.96),((69.3,116.4),(117.9,116.8),4.15),
                  ((83.9,107.4),(83.9,125.6),2.23),((105.8,107.4),(105.8,125.6),2.23),
                  ((83.9,107.4),(106,107.4),2.24),((83.9,125.6),(106,125.6),2.24)]:
        line([a,b],BRICK,w+.29)
        line([a,b],WALK,w-.159)
    ring(93.8,116.59,4.95,BRICK,.46)
    spot(93.8,116.59,4.66,'d7c8b6')
    for a,b,w in [((1.5,-119.53),(49,-119.48),4.56),((-79,-191),(-78.7,-228),4.68),
                  ((148,-157),(148,-169),4),((173.7,47.5),(174,34),4.33)]:
        line([a,b],WALK,w)
    line([(105,-253.5),(128,-253.46)],WALK,7.893)
    line([(140,-253.46),(156,-253.46)],PAVERS,14.792)
    line([(60.3,-262.77),(60,-247)],WALK,4.287)
    line([(-672.05,-514.11),(-673.22,-538.2)],WALK,5.496)
    line([(-687.5,-545.72),(-687.5,-538.57)],WALK,7.52)
    # Highway lanes beneath the park stay paved across the covered span.
    for r in world['roads']:
        if r.get('tn') and r.get('n')=='Downtown Connector':
            pts=coords(r['xy'])
            line(pts,TARMAC,r['w']*.1)
            n=r['ln']
            for lane in range(1,n):
                dashed(offset(pts,(lane/n-.5)*r['w']*.1),WHITE,.15)
    # Satellite navigation layer for far distances is baked from the same
    # ordered commands. Remove parking bays bisected by mapped drive aisles.
    drive=[shapely.LineString(r['xy']).buffer(r['w']*.49) for r in world['roads']
           if r['k'] not in WALKS and 'deck' not in r and len(r['xy'])>1]
    drive+= [poly(b) for b in world['buildings']]
    index=shapely.STRtree(drive)
    sidewalks=shapely.STRtree([shapely.LineString(r['xy']).buffer(r['w']*.46)
                               for r in world['roads'] if r['k'] in WALKS and len(r['xy'])>1])
    spaces=[]
    for x,z,yaw in cars:
        if len(index.query(shapely.Point(x,z),predicate='intersects')): continue
        angle=math.radians(yaw)
        u,v=math.sin(angle),math.cos(angle)
        axis=shapely.LineString([(x-14*u,z-14*v),(x+14*u,z+14*v)])
        if len(sidewalks.query(axis,predicate='dwithin',distance=10)):continue
        spaces.append([x,z,yaw])
    (OUT/'cars.json').write_text(json.dumps(spaces,separators=(',',':')))
    print('Parking',len(spaces),'spaces,',len(BANK),'paint strokes',len(PALETTE),'colours',flush=True)


def render(commands,x0,z0,scale,width,height,pad=0):
    tile=Image.new('P',(width+pad*2,height+pad*2))
    tile.putpalette([c for rgb in PALETTE for c in rgb])
    draw=ImageDraw.Draw(tile)
    for kind,pts,col,w in commands:
        if scale<1 and (kind=='disc' or 0<w<.55):continue
        pix=[(round((x-x0)*scale+pad-.5),round((z-z0)*scale+pad-.5)) for x,z in pts]
        if kind=='poly':draw.polygon(pix,col)
        elif kind=='disc':draw.ellipse(pix,col)
        elif kind=='arc':draw.ellipse(pix,outline=col,width=max(1,round(w*scale)))
        else:
            stroke=max(1,round(w*scale))
            draw.line(pix,col,width=stroke,joint='curve')
            if kind=='round' and stroke>2:
                r=stroke//2
                for x,z in (pix[0],pix[-1]):
                    draw.ellipse((x-r,z-r,x-r+stroke-1,z-r+stroke-1),fill=col)
    return tile


def tile_job(key):
    a,b=key
    # Campus resolution is twelve pixels per metre plus a two-texel gutter.
    core=(-8<=a<=8 and -8<=b<=5)
    scale=12 if core else 5
    size=scale*TILE
    out=render(BINS[key],a*TILE,b*TILE,scale,size,size,2)
    out.save(OUT/'ground'/f'{a}_{b}.png',compress_level=6)


def tiles():
    (OUT/'ground').mkdir(parents=True,exist_ok=True)
    world=json.loads((OUT/'campus.json').read_bytes())
    build(world)
    far=render(BANK,X0,Z0,.5,W//2,H//2)
    far.save(OUT/'overview.png')
    keys=[(a,b) for a in range(X0//TILE,math.ceil(X1/TILE)) for b in range(Z0//TILE,math.ceil(Z1/TILE))]
    # The catalogue is immutable after build(). Share it without serialization.
    if 'fork' in multiprocessing.get_all_start_methods():
        with multiprocessing.get_context('fork').Pool(min(os.cpu_count() or 1,12)) as pool:
            pool.map(tile_job,keys)
    else:
        for key in keys:tile_job(key)
    print('Wrote',len(keys),'ground tiles.')


if __name__=='__main__':tiles()
