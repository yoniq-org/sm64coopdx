"""Compile the topography, land cover, structures, streets and furnishings for one level."""

import json
import math
import random
import re
from concurrent.futures import ThreadPoolExecutor
from itertools import pairwise
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import gaussian_filter
from shapely import STRtree, contains_xy, segmentize
from shapely.geometry import LineString, Point, Polygon, box, shape

out = Path("public/gt")
out.mkdir(exist_ok=True, parents=True)
cache = Path(".cache")
rng = random.Random(64)
survey = np.load(cache / "survey.npz")
dem = survey["ground"]
roof = survey["roof"]


def altitude(x, z):
    return float(
        dem[min(2000, max(0, round(z) + 1000)), min(2800, max(0, round(x) + 1400))]
    )


def num(s, default=0):
    match = re.match("[0-9.]+", s or "")
    return float(match.group()) if match else default


def inmap(x, z):
    return abs(x) < 1400 and abs(z) < 1000


def coords(g):
    return np.array(g.coords).round(2).tolist()


def style(t, p, h):
    n = t.get("name", "").lower()
    kind = t["building"]
    if "parking" in kind or "parking deck" in n or t.get("amenity") == "parking":
        return 5
    if "evans administration" in n:
        return 8
    if "clough" in n:
        return 9
    if "mccamish" in n:
        return 10
    if "kendeda" in n:
        return 11
    if "klaus" in n:
        return 12
    if "john lewis" in n:
        return 13
    if "campus recreation center" in n:
        return 14
    if "crosland" in n or "price gilbert" in n:
        return 3
    if "dining commons" in n or "marcus nano" in n or "biosystem" in n or "coda" == n:
        return 4
    if "residence hall" in n or "dormitory" in kind:
        return 1
    if kind in ("house", "detached", "church") or (h < 12 and p.area < 420):
        return 6
    if kind in ("service", "shed", "garage") or p.area < 60:
        return 7
    if kind in ("office", "commercial", "hotel", "apartments") or h > 39:
        return rng.choice([2, 3, 4, 4])
    if p.centroid.y > 300 and p.centroid.x > 50:
        return 0
    return rng.choice([0, 0, 1, 2, 2, 3])


features = [(t, shape(g)) for t, g in json.loads((cache / "osm.json").read_text())]
areas = [(t, p) for t, p in features if p.geom_type == "Polygon"]
points = [(t, p) for t, p in features if p.geom_type == "Point"]
lines = [(t, p) for t, p in features if p.geom_type == "LineString"]
buildings = []
trees = []
props = []
roads = []
fences = []
labels = []

# Match actual entrances and the ends of paths to the closest exterior wall.
# Some buildings have several entrances on opposite sides of the block.
access = [p for t, p in points if t.get("entrance") in ("yes", "main", "exit")]
mapped = len(access)
for t, g in lines:
    if (
        t.get("highway") in ("footway", "pedestrian", "steps", "path")
        and t.get("indoor") != "yes"
        and g.length >= 2
    ):
        access += [Point(g.coords[0]), Point(g.coords[-1])]
entrances = STRtree(access)


def portals(p, name, kind):
    edges = []
    for a, b in pairwise(p.exterior.coords):
        length = math.dist(a, b)
        if length < 4.8:
            continue
        dx, dz = (b[0] - a[0]) / length, (b[1] - a[1]) / length
        u, v = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        if p.contains(Point(u - dz * 0.1, v + dx * 0.1)):
            dx, dz = -dx, -dz
        edges.append((length, u, v, dx, dz))
    if not edges:
        return

    candidates = []
    for index in entrances.query(p.exterior, predicate="dwithin", distance=1.6):
        point = access[index]
        for length, u, v, dx, dz in edges:
            a, b = point.x - u, point.y - v
            offset = a * dx + b * dz
            gap = abs(a * dz - b * dx)
            if abs(offset) > length / 2 + 0.1 or gap > 1.6:
                continue
            offset = min(length / 2 - 2.3, max(2.3 - length / 2, offset))
            candidates.append(
                (index >= mapped, gap, u + dx * offset, v + dz * offset, dx, dz)
            )
    if not candidates and name and p.area > 360:
        _, u, v, dx, dz = max(edges)
        candidates.append((True, 0, u, v, dx, dz))
    placed = []
    for _, _, u, v, dx, dz in sorted(candidates):
        if any(math.hypot(x - u, z - v) < 7 for x, z in placed):
            continue
        if kind == 8 and v > 452:
            continue  # Hand-built arched portal on the tower's south side.
        angle = math.atan2(-dz, dx)
        props.append(["door", round(u, 2), round(v, 2), round(angle, 3), name])
        placed.append((u, v))
        if len(placed) == 6:
            break


# Bare earth omits highway overpasses. Raise the complete Fifth Street and North
# Avenue crossings, blending shoulders down the banks outside the bridge deck.
Z, X = np.mgrid[-1000:1001, -1400:1401]


def blend(level, distance, feather):
    global dem
    k = np.clip(1 - distance / feather, 0, 1)
    dem += (level - dem) * k * k * (3 - 2 * k)


for x, z, w, d in [(566, -39, 72, 21), (626, 578, 55, 14), (551, -558, 53, 11)]:
    # Fifth Street's precise centerline is set from OSM below.
    if z == -39:
        street = [
            g
            for t, g in lines
            if "Fifth Street" in t.get("name", "")
            and g.distance(Point(x, z)) < 80
            and t.get("highway") != "footway"
        ]
        if street:
            road = min(street, key=lambda g: g.distance(Point(x, z)))
            z = round(road.interpolate(road.project(Point(x, z))).y)
    h0, h1 = altitude(x - w, z), altitude(x + w, z)
    blend(
        h0 + (h1 - h0) * (X - x + w) / (2 * w),
        np.maximum(abs(X - x) - w, abs(Z - z) - d),
        8,
    )
blend(-5.73, np.maximum(abs(X - 383.6) - 34, abs(Z - 443.7) - 58), 7)
blend(-10, np.maximum(abs(X - 230) - 56, abs(Z + 137) - 55), 5)
blend(0.7, np.maximum(abs(X + 30) - 36, abs(Z - 203) - 52), 8)
# Smooth retaining walls where the pedestrian approaches meet the lawn.
soft = gaussian_filter(dem, 3.5)
blend(soft, np.maximum(abs(X - 216) - 38, abs(Z - 489) - 11), 6)
del X, Z, soft
np.rint(dem[::2, ::2] * 100).astype("<i2").tofile(out / "terrain.dat")

P = 4
W, H = 2800 * P, 2000 * P


def pixel(x, z):
    return (round((x + 1400) * P), round((z + 1000) * P))


def path(line):
    return [pixel(*pt) for pt in line.coords]


def poly(draw, p, color):
    draw.polygon(path(p.exterior), fill=color)


def disk(draw, x, z, r, color):
    draw.ellipse((*pixel(x - r, z - r), *pixel(x + r, z + r)), fill=color)


def line(draw, g, color, width):
    draw.line(path(g), fill=color, width=max(1, round(width * P)), joint="curve")


def inside(p):
    return inmap(p.centroid.x, p.centroid.y)


image = Image.new("RGB", (W, H), "#8fbd54")
art = ImageDraw.Draw(image)
# A categorical surface map also keeps foliage out of paths and houses.
mask = Image.new("L", (W, H))
exclude = ImageDraw.Draw(mask)
shadows = Image.new("L", (W, H))
shade = ImageDraw.Draw(shadows)
for t, p in sorted(areas, key=lambda pair: -pair[1].area):
    land = t.get("landuse")
    nat = t.get("natural")
    leisure = t.get("leisure")
    color = None
    if land in ("commercial", "industrial", "retail", "construction", "brownfield"):
        color = "#c4c1af"
    if land in ("grass", "greenery", "recreation_ground") or leisure == "park":
        color = "#95c651"
    if land == "flowerbed" or nat == "shrubbery":
        color = "#54843e"
    if nat == "wood":
        color = "#679841"
    if nat == "water" or leisure == "swimming_pool":
        color = "#39bacc"
    if t.get("amenity") == "parking":
        color = "#828487"
    if t.get("area:highway") or (t.get("area") == "yes" and "highway" in t):
        color = "#d9c9ac"
    if leisure == "pitch":
        sport = t.get("sport", "")
        color = "#bc724a" if "ball" in sport and "foot" not in sport else "#62af52"
        if sport == "tennis":
            color = "#4c9d99"
        if sport in ("baseball", "softball"):
            color = "#4c9e47"
        if sport == "basketball":
            color = "#b98264"
        poly(exclude, p, 255)
    if color:
        poly(art, p, color)
    if leisure == "track" and p.area < 10000:
        line(art, p.exterior, "#bd6553", 2)
        if len(p.interiors):
            poly(art, p, "#b65848")
            inner = p.interiors[0]
            art.polygon(path(inner), fill="#77b24e")
            for i in range(8):
                ring = Polygon(inner).buffer(i * 1.18)
                line(art, ring.exterior, "#f4dec0", 0.14)
        poly(exclude, p, 255)
    if t.get("amenity") == "parking" and p.area > 250:
        for x in np.arange(p.bounds[0] + 3, p.bounds[2], 2.7):
            for z in np.arange(p.bounds[1] + 4, p.bounds[3], 16):
                if p.contains(box(x - 1.4, z - 2.6, x + 1.4, z + 2.6)):
                    art.line(
                        (pixel(x - 1.35, z - 2.6), pixel(x - 1.35, z + 2.6)),
                        fill="#d4d0b7",
                        width=1,
                    )
                    if rng.random() < 0.38:
                        props.append(["car", round(x, 1), round(z, 1), 0])
for t, p in areas:
    if (
        "building" not in t
        or p.area < 6
        or t["building"] in ("roof", "grandstand", "no", "bridge")
    ):
        continue
    x, z = p.centroid.coords[0]
    if abs(x) > 1520 or abs(z) > 1120:
        continue
    p = p.simplify(0.29)
    if not p.is_valid:
        p = p.buffer(0)
    if p.geom_type != "Polygon" or p.is_empty:
        continue
    n = t.get("name", "")
    lo, hi = max(0, int(p.bounds[0]) + 1400), min(2800, int(p.bounds[2]) + 1400)
    top, end = max(0, int(p.bounds[1]) + 1000), min(2000, int(p.bounds[3]) + 1000)
    samples = np.array([altitude(*v) for v in segmentize(p.exterior, 4).coords])
    base = float(np.median(samples))
    levels = num(t.get("building:levels"))
    h = num(t.get("height"))
    if not h and hi > lo and end > top:
        zz, xx = np.mgrid[top:end, lo:hi]
        local = roof[top:end, lo:hi][contains_xy(p, xx - 1400, zz - 1000)]
        peaks = local[local > base + 2.7]
        if len(peaks) > len(local) * 0.17:
            h = float(np.percentile(peaks, 72) - base)
    if levels and (h < levels * 2.6 or h > levels * 6.5):
        h = levels * 3.85
    if h < 3:
        h = 6 if p.area < 350 else 11 if p.area < 1250 else 17
    k = style(t, p, h)
    h = {8: 15.5, 9: 23, 10: 14, 11: 10.8, 12: 16, 13: 14.5, 14: 22}.get(k, h)
    if k == 8:
        n = "Tech Tower"
    if k == 13:
        n = "John Lewis Student Center"
    contours = [coords(p.exterior)[:-1]] + [
        coords(r)[:-1] for r in p.interiors if Polygon(r).area > 6
    ]
    buildings.append(
        [contours, round(base, 2), round(h, 2), k, n, round(min(samples) - 0.5, 2)]
    )
    poly(exclude, p, 255)
    line(exclude, p.exterior, 255, 2)
    for r in p.interiors:
        exclude.polygon(path(r), fill=0)
    # Baked ambient occlusion and sun cast from the upper left.
    for i in range(0, min(78, math.ceil(h)), 2):
        shade.polygon(
            [pixel(a + i * 0.48, b - i * 0.29) for a, b in p.exterior.coords], fill=93
        )
    line(shade, p.exterior, 123, 1.6)
    if n and inmap(x, z) and p.area > 180:
        labels.append([round(x), round(z), n])
    if p.area > 100 and h >= 4 and inmap(x, z):
        portals(p, n, k)

widths = {
    "motorway": 12,
    "motorway_link": 6,
    "trunk": 9,
    "trunk_link": 6,
    "primary": 11,
    "secondary": 9,
    "tertiary": 8,
    "residential": 6.7,
    "service": 4.6,
    "unclassified": 6,
    "living_street": 5,
    "cycleway": 2.5,
    "footway": 2.2,
    "pedestrian": 5,
    "path": 2,
    "steps": 2.5,
}
for t, g in lines:
    typ = t.get("highway")
    if t.get("barrier") in ("fence", "hedge", "wall") and g.length > 4:
        fences.append([t["barrier"], coords(g)])
    if typ not in widths or t.get("tunnel") == "yes" or t.get("indoor") == "yes":
        continue
    walk = typ in ("steps", "cycleway", "pedestrian", "path", "footway")
    w = num(t.get("width"), widths[typ])
    if not walk:
        w = max(w, num(t.get("lanes")) * 3.1)
    if (
        t.get("name", "").startswith(("Ferst", "Atlantic", "Techwood", "Fowler"))
        and not walk
    ):
        w = max(w, 8)
    if walk and (t.get("surface") == "paving_stones" or "Mall" in t.get("name", "")):
        w = max(w, 3.8)
    if g.length > 1:
        roads.append((walk, g, t, min(w, 28)))
for walking in [True, False]:
    for border in [True, False]:
        for walk, g, t, w in roads:
            if walk != walking:
                continue
            surf = t.get("surface")
            if walk:
                col = "#d9a281" if surf in ("paving_stones", "brick") else "#e2d8bf"
                if t.get("highway") == "cycleway":
                    col = "#a0aca6"
                if surf == "asphalt":
                    col = "#a7a5a0"
                if t.get("footway") == "crossing":
                    continue
            else:
                col = "#696e78" if t.get("highway") != "service" else "#84858a"
            if border:
                line(
                    art,
                    g,
                    "#baa78d" if walk else "#d4cfc2",
                    w + (0.42 if walk else 0.85),
                )
                line(exclude, g, 255, w + 1.25)
            else:
                line(art, g, col, w)


def stripe(g, s, w, thick, offset, color):
    x, z = g.interpolate(s).coords[0]
    a, b = g.interpolate(s + 0.25).coords[0]
    th = math.atan2(b - z, a - x)
    dx, dz = math.cos(th), math.sin(th)
    x, z = x - dz * offset, z + dx * offset
    art.polygon(
        [
            pixel(x + dx * u - dz * v, z + dz * u + dx * v)
            for u, v in [
                (-thick / 2, -w / 2),
                (thick / 2, -w / 2),
                (thick / 2, w / 2),
                (-thick / 2, w / 2),
            ]
        ],
        fill=color,
    )
    return x, z, -th


for walk, g, t, w in roads:
    typ = t["highway"]
    if not walk and typ != "service":
        if typ not in ("motorway", "motorway_link") and t.get("oneway") != "yes":
            line(art, g, "#ffcd59", 0.20)
        if typ in ("primary", "motorway", "trunk", "secondary"):
            for s in np.arange(3, g.length - 2, 8):
                for side in [-1, 1]:
                    stripe(g, s, 0.18, 3, w * 0.24 * side, "#fffadf")
        for s in np.arange(7, g.length - 2, 32):
            x, z, angle = stripe(g, s, 0.15, 2, w * 0.43, "#ece4cd")
            if inmap(x, z):
                props.append(
                    [
                        "street",
                        round(x + math.sin(angle) * (w * 0.07 + 0.8), 1),
                        round(z + math.cos(angle) * (w * 0.07 + 0.8), 1),
                        round(angle, 3),
                    ]
                )
    if (
        t.get("footway") == "crossing"
        and (t.get("crossing") != "unmarked")
        and g.length < 34
    ):
        for s in np.arange(0.5, g.length, 0.95):
            stripe(g, s, 2.65, 0.46, 0, "#f7f1dd")
    elif typ == "steps":
        for s in np.arange(0.2, g.length, 0.5):
            stripe(g, s, w, 0.11, 0, "#a69883")
    elif walk and g.length > 15 and w >= 2 and t.get("footway") != "sidewalk":
        for s in np.arange(9, g.length - 2, 31):
            x, z = g.interpolate(s).coords[0]
            a, b = g.interpolate(s + 1).coords[0]
            angle = math.atan2(z - b, a - x)
            xx, zz = (
                x + math.sin(angle) * (w / 2 + 0.77),
                z + math.cos(angle) * (w / 2 + 0.77),
            )
            if (
                inmap(xx, zz)
                and not mask.getpixel(pixel(xx, zz))
                and abs(xx) < 980
                and abs(zz) < 670
            ):
                props.append(["lamp", round(xx, 1), round(zz, 1), round(angle, 3)])
                if rng.random() < 0.22:
                    props.append(
                        [
                            "bench",
                            round(xx + 3 * math.cos(angle), 1),
                            round(zz - 3 * math.sin(angle), 1),
                            round(angle + math.pi, 3),
                        ]
                    )


def rect(x, z, w, d, col):
    art.rectangle(
        (*pixel(x - w / 2, z - d / 2), *pixel(x + w / 2, z + d / 2)), fill=col
    )


# Court boundaries and service boxes.
for t, p in areas:
    if t.get("sport") == "tennis" and t.get("leisure") == "pitch":
        a, z, b, v = p.bounds
        x = (a + b) / 2
        if v - z > 20 and b - a > 9:
            art.rectangle(
                (*pixel(x - 5.49, z), *pixel(x + 5.49, v)),
                fill="#5586a1",
                outline="white",
                width=1,
            )
            for dx in [-4.12, 4.12]:
                rect(x + dx, (z + v) / 2, 0.16, v - z, "white")
            for dz in [-6.4, 0, 6.4]:
                rect(x, (z + v) / 2 + dz, 8.23, 0.16, "white")
            rect(x, (z + v) / 2, 0.16, 12.8, "white")
            props.append(["net", round(x, 2), round((z + v) / 2, 2), 0])
for t, p in points:
    x, z = p.coords[0]
    if not inmap(x, z):
        continue
    typ = t.get("amenity", t.get("highway"))
    if typ in (
        "bench",
        "waste_basket",
        "bus_stop",
        "bicycle_parking",
        "traffic_signals",
        "stop",
    ):
        props.append([typ, round(x, 1), round(z, 1), 0])


# Athletic markings, Atlanta-axis Grant Field and the practice fields.
def field(x, z, main):
    navy = "#153557"
    for i in range(12):
        rect(
            x,
            z + (i - 5.5) * 9.14,
            48.9,
            9.14,
            navy if i in (0, 11) else ["#50994a", "#59a752"][i % 2],
        )
    for u in [-24.4, 24.4]:
        rect(x + u, z, 0.42, 110, "#fffbe4")
    for i in range(-50, 51):
        v = z + i * 0.914
        full = i % 5 == 0
        if full:
            rect(x, v, 49, 0.23, "white")
        else:
            for u in [-23, -5.7, 5.7, 23]:
                rect(x + u, v, 0.7, 0.12, "white")
    if main:
        big = ImageFont.truetype("DejaVuSerif-Bold.ttf", 18)
        for i in [-1, 1]:
            art.text(
                pixel(x, z + 50 * i),
                "GEORGIA TECH",
                font=big,
                anchor="mm",
                fill="#edd486",
            )
        disk(art, x, z, 5.8, navy)
        art.text(
            pixel(x, z),
            "GT",
            font=ImageFont.truetype("DejaVuSerif-Bold.ttf", 22),
            anchor="mm",
            fill="#f3d783",
        )
        small = ImageFont.truetype("DejaVuSans-Bold.ttf", 9)
        for n in range(-4, 5):
            for dx in [-15, 15]:
                art.text(
                    pixel(x + dx, z + n * 9.14),
                    str(50 - abs(n) * 10),
                    font=small,
                    anchor="mm",
                    fill="white",
                )


field(383.6, 443.7, True)
field(264, -257, False)
for x in (-668, -571):
    art.rectangle(
        (*pixel(x - 45, -70), *pixel(x + 45, 1)),
        fill="#58a157",
        outline="white",
        width=2,
    )
    rect(x, -34.5, 0.2, 71, "white")
    art.ellipse((*pixel(x - 8, -42.5), *pixel(x + 8, -26.5)), outline="white", width=1)
    for dx in [-45, 33]:
        art.rectangle(
            (*pixel(x + dx, -51), *pixel(x + dx + 12, -18)), outline="white", width=1
        )
for x, z, s in [(183, -94, 1), (356, -286, -0.61)]:
    disk(art, x + 21 * abs(s), z - 21 * s, 23 * abs(s), "#ce9360")
    art.polygon(
        [
            pixel(x + dx * abs(s), z + dz * s)
            for dx, dz in [(3, -3), (3, -24), (24, -24), (24, -3)]
        ],
        fill="#62a855",
    )
    for dx, dz in [(0, 0), (27, 0), (27, -27), (0, -27)]:
        disk(art, x + dx * abs(s), z + dz * s, 0.8, "white")
    for dx, dz in [(90, 0), (0, -90)]:
        art.line([pixel(x, z), pixel(x + dx * abs(s), z + dz * s)], "white", 1)
# Tech Tower's approach, and the amphitheater around the Campanile.
# Paved terraces and radial walks around the campus center.
for a, b, w in [
    ((-101, 241), (-27, 262), 4.4),
    ((-106, 240), (-96, 176), 4),
    ((-78, 260), (10, 262), 6),
    ((15, 149), (14, 257), 6),
    ((-76, 139), (-78, 260), 5),
    ((-69, 141), (24, 142), 6),
    ((213, 463), (213, 520), 4.6),
    ((213, 520), (231, 525), 3),
    ((231, 525), (264, 568), 3),
]:
    g = LineString([a, b])
    line(art, g, "#ad8765", w + 0.55)
    line(art, g, "#dcc5a8", w)
    line(exclude, g, 255, w + 1)
    for s in np.arange(0, g.length, 2.5):
        stripe(g, s, w, 0.13, 0, "#c5af91")
for x, z in [(-104, 241)]:
    for i in range(9):
        disk(art, x, z, 19 - i * 1.2, ["#bfa88c", "#e1c6a1"][i % 2])
    disk(art, x, z, 8.2, "#4ec5d4")
    disk(exclude, x, z, 18, 255)

occupied = set()


def plant(x, z, h):
    if abs(x) >= 1398 or abs(z) >= 998 or mask.getpixel(pixel(x, z)):
        return
    if math.hypot(x + 85, z - 227) < 3:
        return
    if (
        (195 < x < 239 and 458 < z < 551 and abs(x - 215) < 14)
        or (293 < x < 456 and 318 < z < 525)
        or (-68 < x < 6 and 151 < z < 257)
    ):
        return
    cell = round(x / 4), round(z / 4)
    if cell in occupied:
        return
    occupied.add(cell)
    h = max(4, min(29, h))
    r = min(6.9, h * rng.uniform(0.2, 0.3))
    trees.append([round(x, 1), round(z, 1), round(h, 1), round(r, 1), rng.randrange(6)])
    disk(shade, x, z, r * 0.67, 66)
    disk(shade, x, z, r * 0.23, 163)
    shade.line(
        [pixel(x, z), pixel(x + h * 0.34, z - h * 0.2)],
        fill=121,
        width=max(2, int(r * 0.18 * P)),
    )
    disk(shade, x + h * 0.34, z - h * 0.2, r * 0.99, 119)
    for _ in range(6):
        ang = rng.uniform(0, math.tau)
        disk(
            shade,
            x + h * 0.34 + math.sin(ang) * r * 0.73,
            z - h * 0.2 + math.cos(ang) * r * 0.73,
            r * rng.uniform(0.36, 0.6),
            108,
        )


for t, p in points:
    if t.get("natural") == "tree":
        plant(p.x, p.y, num(t.get("height"), rng.uniform(6, 13)))
for x, z, h in survey["trees"]:
    plant(x, z, h)

# Generate a clean, north-up map for the HUD before adding cast shadows.
plan = image.resize((2800, 2000), Image.Resampling.LANCZOS)
planart = ImageDraw.Draw(plan)
for rings, base, h, k, n, low in buildings:
    for i, r in enumerate(rings):
        planart.polygon(
            [(x + 1400, z + 1000) for x, z in r],
            fill=("#edd8b3" if not i else "#9dbb6c"),
            outline="#8e806e",
        )
plan.save(out / "plan.webp", quality=89)
data = {
    "buildings": buildings,
    "props": props,
    "trees": trees,
    "fences": fences,
    "labels": labels,
}
print({k: len(v) for k, v in data.items()}, "ways", len(roads), flush=True)
# Reject cars generated on service lanes or steep inclines, and equipment
# that would end up inside the open fountain or playing fields.
filtered = []
for obj in props:
    typ, x, z, a = obj[:4]
    if not inmap(x, z):
        continue
    if math.hypot(x + 104, z - 241) < 10:
        continue
    if typ == "car":
        if abs(z) > 996 or abs(x) > 1396:
            continue
        heights = [altitude(x + dx, z + dz) for dx in (-1, 1) for dz in (-2.2, 2.2)]
        if max(heights) - min(heights) > 0.43 or any(
            mask.getpixel(pixel(x + dx, z + dz))
            for dx in (-0.84, 0.84)
            for dz in (-1.7, 1.7)
        ):
            continue
        shade.rectangle(
            (*pixel(x - 0.96, z - 2.36), *pixel(x + 1.65, z + 2.08)), fill=155
        )
    if typ in ("lamp", "street", "bench", "stop", "bus_stop", "traffic_signals"):
        if typ == "bench":
            disk(shade, x, z, 1.06, 104)
        else:
            h = 4 if typ == "lamp" else 7 if typ == "street" else 3
            shade.line(
                [pixel(x, z), pixel(x + h * 0.48, z - h * 0.29)], fill=111, width=2
            )
            disk(shade, x + h * 0.48, z - h * 0.29, 0.47, 100)
            disk(shade, x, z, 0.47, 142)
    filtered.append(obj)
props = filtered
data["props"] = props
(out / "campus.json").write_text(json.dumps(data, separators=(",", ":")))
print("retained props", len(props))
shadows = shadows.filter(ImageFilter.GaussianBlur(1.45))
# Seeded low frequency lawn variation plus fine aggregate on paving.
noise = np.random.default_rng(64)


def noisefield(scale, sigma):
    arr = np.clip(noise.normal(128, sigma, (H // scale, W // scale)), 0, 255).astype(
        "uint8"
    )
    return Image.fromarray(arr).resize((W, H), Image.Resampling.BICUBIC)


broad = noisefield(39, 11)
speckle = noisefield(6, 6)


def draw_tile(pair):
    i, j = pair
    dim = 200 * P
    region = (i * dim, j * dim, (i + 1) * dim, (j + 1) * dim)
    tile = np.array(image.crop(region)).astype("f")
    grass = tile[:, :, 1] > tile[:, :, 0] + 12
    texture = (
        np.asarray(broad.crop(region), dtype="f")
        + np.asarray(speckle.crop(region), dtype="f")
        - 256
    )
    grains = np.random.default_rng(64 + i * 10 + j).normal(0, 5, grass.shape)
    tile += (texture * np.where(grass, 1, 0.21) + grains * np.where(grass, 1.4, 0.6))[
        :, :, None
    ]
    tile *= 1 - np.asarray(shadows.crop(region), dtype="f")[:, :, None] * np.array(
        [0.0048, 0.004, 0.0026]
    )
    result = Image.fromarray(np.clip(tile, 0, 255).astype("uint8"))
    result.save(out / f"{j * 14 + i}.webp", quality=83, method=3)
    return result.resize((100, 100), Image.Resampling.LANCZOS)


small = Image.new("RGB", (1400, 1000))
with ThreadPoolExecutor(8) as pool:
    for i, tile in enumerate(
        pool.map(draw_tile, [(i % 14, i // 14) for i in range(140)])
    ):
        small.paste(tile, (i % 14 * 100, i // 14 * 100))
small.save(out / "base.webp", quality=94)
