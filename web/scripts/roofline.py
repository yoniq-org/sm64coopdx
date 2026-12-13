"""Fit pitched roofs to the measured roof returns during a survey refresh.

The lidar determines whether a roof is inclined, its eave datum and its
approximate rise. The projected outline supplies the hip and valley lines.
Stored vertices are centimetres so adjoining planes share identical edges.
"""
import math
import re

import numpy as np
from py_straight_skeleton import compute_skeleton
from scipy import ndimage
import shapely


GREEK = re.compile(r'\b(?:Alpha|Beta|Gamma|Delta|Sigma|Phi|Chi|Pi|Tau|Upsilon|Zeta|Epsilon|Kappa|Theta)\b')
# The central landmark roof structures, dining room, atrium and east towers
# have separate compositions or more than one elevation in a single record.
MANUAL = {'w42706709','w28951319','w42706712','w245699027','w1280334945',
          'w884952820','r3156682','w42726481','w42726485','w43332687',
          'r4041026','w43890921','w42877787','w1355836113','r3321072'}
# The low western-wing returns are not representative of the base of the
# pitched roof on the tall blocks.
EAVE = {'r4041025':39.78,'w43891014':42.62,'w43890894':27.55,'w43890968':27.3,
        'w42706760':13.19,'w42706762':13.46}


def measure(b,footprint,origin,hits,samples,inside,ground):
    name=b.get('n','')
    greek=b.get('cp') and GREEK.search(name)
    dorm=b.get('t')=='dormitory' or 'Residence Hall' in name or 'North Avenue Apartments' in name
    historic=name.startswith(('Brittain','Marion L. Brittain',"President's House"))
    if (b['id'] in MANUAL or b.get('part') or b.get('mh') or b.get('lower') or
            b.get('t') in ('roof','garage','parking','tower','shed','industrial') or
            not (30<footprint.area<5200) or len(b['xy'])>105 or footprint.geom_type!='Polygon'):
        return
    p10,p50,p85,p97=np.percentile(samples,[10,50,85,97])*.1
    if p85-p10<1.06 or p97-p50>12 or p50-ground>50:return
    # Regress roof height against inset distance. A positive relationship
    # helps distinguish a pitched roof from roof-mounted equipment.
    distance=ndimage.distance_transform_edt(inside)[hits]-.48
    keep=(distance<10)&(samples>=p10*10-3)&(samples<=p97*10+1)
    d=distance[keep]
    h=samples[keep]*.1
    if len(d)<21 or np.std(d)<.6 or np.std(h)<.15:return
    cov=float(np.mean((d-np.mean(d))*(h-np.mean(h))))
    corr=cov/(np.std(d)*np.std(h))
    slope=cov/np.var(d)
    if not (dorm or greek or historic):
        if corr<.68 or slope<.26 or slope>1.43 or p50-ground>23:return
    elif corr<.17 and b['id'] not in EAVE and not historic:
        return
    if p10-ground<2.21 or p85-ground>b.get('h',90)*.24+4:return
    eave=EAVE.get(b['id'],p10-.272)
    if eave<ground+2.55:return
    rise=min(7.41,max(1.46,p97-eave+.23))
    # Work in local metres, simplify sub-window-scale offsets, and include a
    # small overhang. Accept only complete, non-overlapping sets of faces.
    shifts=np.array(origin)
    def ring(c):return [tuple(p-shifts) for p in np.array(c.coords)[:-1]]
    for tolerance in (.161,.355,.65):
        outline=footprint.simplify(tolerance).buffer(.241,join_style='mitre',mitre_limit=2.4)
        if outline.geom_type!='Polygon' or outline.area/footprint.area>1.42:continue
        outline=shapely.orient_polygons(outline)
        try:
            sk=compute_skeleton(ring(outline.exterior),[ring(r) for r in outline.interiors])
            faces=[s[:-1] for s in sk.get_faces()]
            extent=max(v.time for v in sk.nodes)
            if not math.isfinite(extent) or extent<1.2:continue
            pitch=min(.818,max(.275,rise/extent))
            nodes=[[round(v.position.x*100),round(v.position.y*100),round(v.time*pitch*100)] for v in sk.nodes]
            shapes=[shapely.Polygon([nodes[i][:2] for i in f]) for f in faces]
        except (ValueError,IndexError,KeyError,RuntimeError,AssertionError,ZeroDivisionError,TypeError):
            continue
        if not all(f.is_valid and f.area>9 for f in shapes):continue
        if abs(sum(f.area for f in shapes)*.0001-outline.area)>.003*outline.area:continue
        if abs(shapely.union_all(shapes).area*.0001-outline.area)>.003*outline.area:continue
        return {'eave':round(eave*10),'nodes':nodes,'faces':faces}
