"""Two north-up navigation sheets from the exact geometry used by the level."""
import json
from PIL import Image, ImageDraw
from stage import OUT, X0,Z0,W,H,WALKS

LAND='#1f405b'
CAMPUS='#31556a'
TURF='#417e6c'
WATER='#3389b0'
GOLD='#e5c578'
STREET='#112d48'
BUILDING='#7894a6'


def paint(world,name,x0,z0,w,h,scale):
    image=Image.new('RGB',(round(w*scale),round(h*scale)),LAND)
    draw=ImageDraw.Draw(image)
    def path(pts):
        return [(round((x/10-x0)*scale),round((z/10-z0)*scale))for x,z in pts]
    def stroke(pts,col,width):
        draw.line(path(pts),fill=col,width=max(1,round(width*scale)),joint='curve')
    for ring in world['campus']:
        draw.polygon(path(ring),fill=CAMPUS)
    for a in world['areas']:
        kind=a['k']
        c={'wood':'#376a62','grass':TURF,'pitch':'#509978','sports':TURF,'water':WATER,
           'campus':CAMPUS,'parking':'#385269','track':'#768482','stadium':'#526879',
           'plaza':'#536e7a','playground':'#557d80','sand':'#96895d'}.get(kind)
        if not c:continue
        draw.polygon(path(a['xy']),fill=c)
        for ring in a.get('holes',[]):
            draw.polygon(path(ring),fill=TURF)
        if kind=='pitch':stroke(a['xy']+[a['xy'][0]],'#83b9a3',.82)
    for r in world['roads']:
        if r.get('tn') or 'deck' in r:continue
        if r['k'] in WALKS:
            if scale>1 or r['w']>=36:stroke(r['xy'],'#809592',r['w']*.071)
        else:stroke(r['xy'],'#61819a',r['w']*.10+1.59)
    for r in world['roads']:
        if r.get('tn') or 'deck' in r or r['k'] in WALKS:continue
        stroke(r['xy'],STREET if r['k']!='service' else '#28435a',r['w']*.099)
    for b in world['buildings']:
        pts=path(b['xy'])
        col=GOLD if b.get('cp') else BUILDING
        if b.get('n') and any(x in b['n'] for x in ('University','Georgia Tech','Residence Hall')):col=GOLD
        draw.polygon([(x+1,z+round(1.6*scale))for x,z in pts],fill='#132a41')
        draw.polygon(pts,fill=col,outline='#f4d690' if col==GOLD else '#98b1bc')
        for hole in b.get('holes',[]):draw.polygon(path(hole),fill=TURF)
    for r in world['roads']:
        if 'deck' in r and r['id']!='fifth-park':
            stroke(r['xy'],'#93a8a9',r['w']*.11+1)
            stroke(r['xy'],'#445d70',max(1,r['w']*.1-.35))
    image.quantize(colors=64,dither=Image.Dither.NONE).save(OUT/(name+'.png'))


if __name__=='__main__':
    world=json.loads((OUT/'campus.json').read_bytes())
    paint(world,'atlas',X0,Z0,W,H,.5)
    paint(world,'central',-1200,-1220,2600,2160,1.5)
