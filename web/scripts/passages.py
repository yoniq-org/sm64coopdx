"""Cut back the ground floor where pedestrian routes cross building outlines."""
import shapely

# Open an arcade in the plinth, with the upper stories following the original
# footprint. Distances are decimetres. A few surveyed paths end just inside a
# facade rather than crossing its exact edge, so include a short extension.
PORTALS = {
    'w42706123': [(125, -253.43), (146, -253.43)],
    'w42706132': [(1.6, -119.5), (47.6, -119.5)],
    'r302115': [(94, 84), (93.4, 150)],
    'w42829998': [(148, -157), (148, -169)],
    'w179223077': [(-79, -191), (-78.7, -228)],
    'r3178630': [(173.7, 47.5), (174, 34)],
    'w42706715': [(316.1, 378), (316.1, 429.4), (295, 429.4)],
    'w269845786': [(-821,-491.9),(-828,-491.9)],
    'w42872564': [(-762.6,-418),(-762.4,-431)],
    'w42706743': [(543.5,284.3),(543.6,272.4)],
}
# West- and south-facing entrance bays. The road survey terminates under
# the upper floors, so preserve each recessed landing in the lower wall.
# Coordinates in decimetres, with one through passage beside Floyd Field.
RECESSES = {
    'w43330481': [(-6718,-6776,-6670,-6729)],
    'w42706743': [(5098,2756,5146,2790)],
    'w42706752': [(5165,1903,5202,1923)],
    'r4041026': [(5228,3928,5275,4089)],
    'w269885921': [(5223,252,5299,284)],
}
# Extra covered walks cross the ground floor of a mapped building or link
# the upper level of an outdoor walkway to the next courtyard.
CONCOURSES = {
    'w42829998': ['w43613836','w43613838','w44116561','w43613834'],
    'w179224195': ['w693549004','w693549006'],
    'w42706826': ['w42791233','w42791235'],
    'r3321073': ['w42792367'],
    'w1258398253': ['w1258398255','w1258398256'],
    'w42796800': ['w1258398257','w1258398258','w1258398259','w1258398260'],
}
WIDTH = {'w42706715': 82, 'w42706123': 131, 'r302115': 65, 'w42706132': 48}
BASE = {'w43330481':121, 'w42706752':46, 'r4041026':130, 'w269885921':34,
        'w42706715': 172, 'w1258398253': 71, 'w42796800': 78,
        'w42706826': 159, 'w179224195': 186, 'w42706123': 38, 'r302115': 124, 'w42706132': 54}


def record(geom):
    def ring(c):
        return [[round(x), round(z)] for x,z in list(c.coords)[:-1]]
    d={'xy':ring(geom.exterior)}
    if geom.interiors:
        d['holes']=[ring(h) for h in geom.interiors]
    return d


def arcades(world,grid,poly,elev):
    ways=[w for w in world['roads'] if w['k'] in ('path','footway','pedestrian','steps') and
          not w.get('deck') and not w.get('ly') and len(w['xy'])>1]
    roads={w['id']:w for w in world['roads']}
    lines=[shapely.LineString(w['xy']) for w in ways]
    idx=shapely.STRtree(lines)
    total=0
    for b in world['buildings']:
        name=b['id']
        if not b.get('cp') or b.get('mh') or name in ('w42706712','w42726481','w1280334945'):
            continue
        footprint=poly(b)
        if footprint.geom_type!='Polygon':continue
        shapes=[shapely.box(*rect) for rect in RECESSES.get(name,())]
        if name in PORTALS:
            path=shapely.LineString([(x*10,z*10) for x,z in PORTALS[name]])
            shapes.append(path.buffer(WIDTH.get(name,52)/2,cap_style='square'))
        for way in CONCOURSES.get(name,[]):
            line=shapely.LineString(roads[way]['xy'])
            shapes.append(line.buffer(26,cap_style='square',join_style='mitre'))
        if name=='w42796800':
            # Link the two colonnades at the rounded lecture hall.
            shapes.append(shapely.LineString([(1111,-4777),(1095,-4555)]).buffer(26,cap_style='square'))
        if name not in ('r302115','w42706132','w42706123'):
            for i in sorted(idx.query(footprint,predicate='intersects')):
                w=ways[i]
                p=lines[i]
                section=p.intersection(footprint)
                if section.length<43 or p.distance(footprint.buffer(-9))>.1:continue
                # Avoid adding a tunnel to a short path terminating at a door.
                if not w.get('tn') and section.intersection(footprint.boundary).is_empty:continue
                if not w.get('tn') and section.length<96 and section.boundary is not None and (
                    shapely.get_num_geometries(section.intersection(footprint.boundary))<2):continue
                shapes.append(p.buffer(w['w']*.5+11,cap_style='square',join_style='mitre'))
        if not shapes:continue
        cut=shapely.union_all(shapes,grid_size=1)
        # A porch may share an edge with another part of the footprint.
        # Subtract the rectangles themselves so coincident line segments
        # in the intersection never enter a polygon difference.
        open_area=cut.intersection(footprint)
        body=shapely.difference(footprint,cut,grid_size=1)
        parts=[part for part in shapely.get_parts(body) if part.geom_type=='Polygon' and part.area>60]
        if not parts or open_area.area<215: continue
        levels=[elev(grid,x*.1,z*.1) for x,z in shapely.get_coordinates(shapely.segmentize(open_area,32))]
        ceil=BASE.get(name,round(max(levels)*10)+37)
        if ceil>=b['top']-7:continue
        b['lower']=[record(p) for p in parts]
        b['soffit']=ceil
        total+=1
    print('Buildings with ground-floor walkways',total)


# Centimetres above the map datum at each survey vertex. Adjustments at
# landings marry the lidar returns on bridges to the 5 m ground grid. Roof
# returns over covered passages are several metres above the walking deck.
WALKS = {
    # Over North Avenue to Burge
    'w241193241': ('raised',32,[1031,1291]),
    'w241039476': ('raised',32,[1291,1300]),
    'w30455708': ('burge',32,[1307,1300]),
    # Bio quad, Robinson to Ford
    'w43338286': ('raised',32,[333,333,335]),
    'w1258398255': ('raised',32,[358,335]),
    'w1258398256': ('floor',32,[358,359,359]),
    'w1258398254': ('floor',32,[368,368,358]),
    'w1258398257': ('floor',32,[368,370,370,370]),
    'w1258398258': ('floor',28,[370,370]),
    'w1258398259': ('floor',32,[371,371,370,368]),
    # The elevated gallery beside Caddell and its northern approach
    'w1026024027': ('raised',30,[226,328,385]),
    'w43613899': ('covered',30,[385,385,385]),
    'w43341748': ('enclosed',36,[1479,1479]),
    # Williams Street sidewalk along the west retaining wall
    'w1430792574': ('ledge',31,[-218,61,314,586,813,868,873]),
    # West campus
    'w516716652': ('enclosed',34,[1035,1035]),
    'w516716651': ('raised',24,[819,939,942,948,948]),
    'w516716650': ('floor',24,[948,948]),
    'w578929135': ('approach',30,[549,884,940]),
    'w578929136': ('raised',30,[949,943]),
    'w88636683': ('approach',31,[1040,970,953,943]),
    # Middle gallery between the gym and the pavilion at North Avenue
    'w303454563': ('floor',39,[603,603]),
    # Centergy public terrace across Sixth Street
    'w1268388996': ('raised',36,[1217,1277]),
    'w1268388993': ('approach',36,[1147,1162,1217]),
    'w1268389000': ('approach',36,[1277,1301,1354,1356]),
}

def bridges(world):
    # The Stamps Field fence has three access points on mapped paths.
    gates=shapely.union_all([shapely.Point(x,z).buffer(17) for x,z in
                             [(-6926,-2011),(-4876,-2452),(-6906,-1946)]])
    for row in world['barriers']:
        if row['k']!='fence' or row['xy'][0]!=[-4913,-1894]:continue
        fence=shapely.LineString(row['xy'])
        row['runs']=[[[round(x),round(z)] for x,z in piece.coords]
                     for piece in shapely.get_parts(fence.difference(gates))]
    for r in world['roads']:
        if r['id']=='w1430792574':
            # The last segment touches the platform at the north edge
            # of the park. The rest of that path is already on the bridge.
            r['xy'][-1:-1]=[[6290,-2951],[6313,-2776]]
        if r['id'] in WALKS:
            profile,width,deck=WALKS[r['id']]
            assert len(r['xy'])==len(deck),r['id']
            r.update(span=profile,w=width,deck=deck)
        if r['id']=='w38976991':r['deck']=[1210,1404]
        if r['id']=='w42106698':r['deck']=[157,-146]
