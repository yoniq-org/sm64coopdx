#!/usr/bin/env python3
"""Build a Super Mario 64 collision stream and vertex-color mesh of the
Georgia Tech campus from the GT Simulator world and terrain packs.

Coordinates in those packs are decimeters. Heights in the terrain pack are
meters relative to a local zero. This tool keeps that geometry, clips it to
the campus rings, and rescales it to 32 SM64 units per meter so the whole
campus fits in a signed 16-bit collision field.
"""

import json
import struct
import sys
from collections import defaultdict

import numpy as np
from shapely import Point, Polygon, unary_union
from shapely.prepared import prep
from shapely import constrained_delaunay_triangles

WORLD_PATH = "/tmp/gtjs/world.bin"
TERRAIN_PATH = "/tmp/gtjs/terrain.bin"
OUT_MESH = "gt-campus/campus.mesh"
OUT_COL = "gt-campus/campus.col"

UNITS = 32.0
TERRAIN_STEP = 10.0
BATCH_VERTS = 56
COL_MAX_VERTS = 30000
COL_MAX_TRIS = 30000
S16_LIM = 32760

SURF_DEFAULT = 0x0000
SURF_DEATH = 0x000A
SURF_NOT_SLIPPERY = 0x0015
SURF_NOISE = 0x0029

BRICK = (176, 92, 64, 255)
LIMESTONE = (232, 224, 206, 255)
CONCRETE = (196, 196, 192, 255)
GLASS = (140, 176, 196, 255)
NAVY = (0, 48, 87, 255)
GOLD = (234, 170, 0, 255)
GRASS = (86, 140, 62, 255)
ASPHALT = (74, 76, 80, 255)
SIDEWALK = (190, 186, 178, 255)
WATER = (48, 112, 158, 255)
ROOF = (96, 98, 104, 255)
TRUNK = (92, 64, 40, 255)
CANOPY = (46, 110, 48, 255)
WINDOW = (78, 118, 148, 255)
DIRT = (142, 116, 74, 255)
PLAZA = (198, 192, 176, 255)
PITCH = (64, 130, 70, 255)
TRACK = (176, 92, 64, 255)
HEDGE = (54, 112, 52, 255)
FENCE = (150, 150, 146, 255)
WALLC = (168, 164, 156, 255)
RETAIN = (120, 116, 110, 255)


def zigzag_decode(data: bytes) -> np.ndarray:
    count = len(data) // 3
    b0 = np.frombuffer(data, dtype=np.uint8)
    raw = (
        b0[:count].astype(np.int32)
        | (b0[count : 2 * count].astype(np.int32) << 8)
        | (b0[2 * count : 3 * count].astype(np.int32) << 16)
    )
    sign = raw & 1
    out = (raw >> 1) ^ -sign
    return out.astype(np.int64)


def decode_world(path):
    blob = open(path, "rb").read()
    n = struct.unpack_from("<I", blob, 0)[0]
    meta = json.loads(blob[4 : 4 + n])
    coords = zigzag_decode(blob[4 + n :]).astype(np.int64)
    # Pairwise delta: even and odd streams are independent prefix sums.
    if coords.size >= 2:
        coords[0::2] = np.cumsum(coords[0::2])
        coords[1::2] = np.cumsum(coords[1::2])
    cursor = [0]

    def take(m):
        s = cursor[0]
        cursor[0] += int(m)
        return coords[s : s + int(m)]

    for b in meta["buildings"]:
        b["ring"] = take(b["r"])
        if "hl" in b:
            b["holes"] = [take(h) for h in b["hl"]]
    for rd in meta["roads"]:
        rd["pts"] = take(rd["p"])
    for a in meta["areas"]:
        a["ring"] = take(a["r"])
        if "hl" in a:
            a["holes"] = [take(h) for h in a["hl"]]
    for bar in meta["barriers"]:
        bar["pts"] = take(bar["p"])
    trees = take(meta["trees"])
    campus = [take(m) for m in meta["campus"]]
    if cursor[0] != len(coords):
        raise SystemExit(f"coord cursor {cursor[0]} != {len(coords)}")
    meta["trees_pts"] = trees
    meta["campus_rings"] = campus
    return meta


def decode_terrain(path, terrain_meta):
    blob = open(path, "rb").read()
    nx, nz = int(terrain_meta["nx"]), int(terrain_meta["nz"])
    h = zigzag_decode(blob).astype(np.int64)
    if h.size != nx * nz:
        raise SystemExit(f"terrain samples {h.size} != {nx * nz}")
    grid = h.reshape(nz, nx)
    # Vertical delta down each column, then a horizontal prefix along the row.
    grid = np.cumsum(grid, axis=0)
    grid = np.cumsum(grid, axis=1)
    return grid.astype(np.float64) * 0.1


def pairs_m(flat):
    flat = list(flat)
    if len(flat) % 2:
        flat = flat[:-1]
    return [(float(flat[i]) / 10.0, float(flat[i + 1]) / 10.0) for i in range(0, len(flat), 2)]


def stable_hash(text):
    h = 2166136261
    for ch in str(text).encode():
        h ^= ch
        h = (h * 16777619) & 0xFFFFFFFF
    return h


def darken(color, factor):
    r, g, b, a = color
    return (max(0, min(255, int(r * factor))), max(0, min(255, int(g * factor))), max(0, min(255, int(b * factor))), a)


class Mesh(object):
    def __init__(self):
        self.by_color = defaultdict(list)

    def add(self, color, tri):
        self.by_color[color].append(tri)

    def batches(self):
        out = []
        for color, tris in self.by_color.items():
            verts = []
            vmap = {}
            idxs = []

            def flush():
                if idxs:
                    out.append((color, verts[:], idxs[:]))

            for tri in tris:
                extra = 0
                for v in tri:
                    if v not in vmap:
                        extra += 1
                if verts and len(verts) + extra > BATCH_VERTS:
                    flush()
                    verts = []
                    vmap = {}
                    idxs = []
                local = []
                for v in tri:
                    slot = vmap.get(v)
                    if slot is None:
                        slot = len(verts)
                        vmap[v] = slot
                        verts.append(v)
                    local.append(slot)
                idxs.append(local)
            flush()
        return out


class Collision(object):
    def __init__(self):
        self.tris = []

    def add(self, surf, tri):
        self.tris.append((surf, tri[0], tri[1], tri[2]))

    def pack(self):
        out = []
        i = 0
        n = len(self.tris)
        while i < n:
            vmap = {}
            verts = []
            groups = defaultdict(list)
            while i < n:
                surf, a, b, c = self.tris[i]
                fresh = [v for v in (a, b, c) if v not in vmap]
                if verts and len(verts) + len(fresh) > COL_MAX_VERTS:
                    break
                if groups[surf] and len(groups[surf]) >= COL_MAX_TRIS:
                    break
                local = []
                for v in (a, b, c):
                    slot = vmap.get(v)
                    if slot is None:
                        slot = len(verts)
                        vmap[v] = slot
                        verts.append(v)
                    local.append(slot)
                groups[surf].append(local)
                i += 1
            if not verts:
                i += 1
                continue
            out.append(0x0040)
            out.append(len(verts))
            for x, y, z in verts:
                out.extend((x, y, z))
            for surf, tlist in groups.items():
                out.append(int(surf))
                out.append(len(tlist))
                for tri in tlist:
                    out.extend(tri)
        out.append(0x0042)
        return out


def clamp_s16(v):
    v = int(v)
    if v < -S16_LIM:
        return -S16_LIM
    if v > S16_LIM:
        return S16_LIM
    return v


def cross_components(a, b, c):
    nx = (b[1] - a[1]) * (c[2] - b[2]) - (b[2] - a[2]) * (c[1] - b[1])
    ny = (b[2] - a[2]) * (c[0] - b[0]) - (b[0] - a[0]) * (c[2] - b[2])
    nz = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
    return nx, ny, nz


def orient_floor(tri):
    a, b, c = tri
    _, ny, _ = cross_components(a, b, c)
    if ny < 0:
        a, c = c, a
        _, ny, _ = cross_components(a, b, c)
    if ny <= 0:
        return None
    nx, ny, nz = cross_components(a, b, c)
    if nx * nx + ny * ny + nz * nz < 4:
        return None
    return (a, b, c)


def orient_wall(tri, cx, cz):
    a, b, c = tri
    nx, ny, nz = cross_components(a, b, c)
    if nx * nx + ny * ny + nz * nz < 4:
        return None
    mx = (a[0] + b[0] + c[0]) / 3.0
    mz = (a[2] + b[2] + c[2]) / 3.0
    if nx * (cx - mx) + nz * (cz - mz) > 0:
        a, c = c, a
    return (a, b, c)


def triangulate(poly):
    if poly is None or poly.is_empty:
        return []
    if poly.geom_type == "MultiPolygon":
        tris = []
        for part in poly.geoms:
            tris.extend(triangulate(part))
        return tris
    if poly.geom_type != "Polygon" or poly.area < 0.4:
        return []
    try:
        cdt = constrained_delaunay_triangles(poly)
    except Exception:
        return []
    geoms = list(cdt.geoms) if hasattr(cdt, "geoms") else []
    out = []
    for g in geoms:
        if g.geom_type != "Polygon":
            continue
        ring = list(g.exterior.coords)
        if len(ring) < 4:
            continue
        tri = ring[:3]
        if Polygon(tri).area < 0.05:
            continue
        out.append(tri)
    return out


def fix_poly(coords, holes=None):
    if len(coords) < 3:
        return None
    try:
        poly = Polygon(coords, holes or None)
    except Exception:
        return None
    if not poly.is_valid:
        poly = poly.buffer(0)
    if poly.is_empty:
        return None
    return poly


def main():
    print("decoding world", flush=True)
    meta = decode_world(WORLD_PATH)
    print("decoding terrain", flush=True)
    heights = decode_terrain(TERRAIN_PATH, meta["terrain"])
    tmeta = meta["terrain"]
    x0 = float(tmeta["x0"])
    z0 = float(tmeta["z0"])
    dx = float(tmeta["dx"])
    nx = int(tmeta["nx"])
    nz = int(tmeta["nz"])

    def sample(xm, zm):
        fx = (xm - x0) / dx
        fz = (zm - z0) / dx
        if fx < 0 or fz < 0 or fx > nx - 1 or fz > nz - 1:
            return 0.0
        x_i = int(fx)
        z_i = int(fz)
        tx = fx - x_i
        tz = fz - z_i
        x_j = min(x_i + 1, nx - 1)
        z_j = min(z_i + 1, nz - 1)
        h00 = heights[z_i, x_i]
        h10 = heights[z_i, x_j]
        h01 = heights[z_j, x_i]
        h11 = heights[z_j, x_j]
        return (h00 * (1 - tx) + h10 * tx) * (1 - tz) + (h01 * (1 - tx) + h11 * tx) * tz

    rings = []
    for flat in meta["campus_rings"]:
        pts = pairs_m(flat)
        poly = fix_poly(pts)
        if poly is not None and poly.area > 10:
            rings.append(poly)
    if not rings:
        raise SystemExit("no campus rings")
    campus = unary_union(rings)
    campus_pad = campus.buffer(18.0)
    campus_prep = prep(campus_pad)
    minx, minz, maxx, maxz = campus.bounds
    minx -= 8.0
    minz -= 8.0
    maxx += 8.0
    maxz += 8.0
    global_cx = (minx + maxx) * 0.5
    global_cz = (minz + maxz) * 0.5
    print(
        f"campus bounds m x {minx:.1f}..{maxx:.1f} z {minz:.1f}..{maxz:.1f} center {global_cx:.1f},{global_cz:.1f}",
        flush=True,
    )

    def sm(xm, ym, zm):
        return (
            clamp_s16(round((xm - global_cx) * UNITS)),
            clamp_s16(round(ym * UNITS)),
            clamp_s16(round((zm - global_cz) * UNITS)),
        )

    mesh = Mesh()
    col = Collision()

    def add_floor(color, surf, xm, ym, zm_tri):
        tri = orient_floor((sm(*xm), sm(*ym), sm(*zm_tri)))
        if tri is None:
            return
        mesh.add(color, tri)
        col.add(surf, tri)

    def add_visual(color, a, b, c):
        mesh.add(color, (a, b, c))

    def add_wall(color, tri_m, cx, cz, collide=True):
        raw = (sm(*tri_m[0]), sm(*tri_m[1]), sm(*tri_m[2]))
        nx, ny, nz = cross_components(*raw)
        if nx * nx + ny * ny + nz * nz < 4:
            return
        mesh.add(color, raw)
        if not collide:
            return
        # Both windings: a wall only blocks Mario from the side its normal faces.
        col.add(SURF_DEFAULT, raw)
        col.add(SURF_DEFAULT, (raw[0], raw[2], raw[1]))

    # Death floor under the whole playfield.
    death_y = -28.0
    corners = [
        sm(minx, death_y, minz),
        sm(maxx, death_y, minz),
        sm(maxx, death_y, maxz),
        sm(minx, death_y, maxz),
    ]
    for tri in (orient_floor((corners[0], corners[1], corners[2])), orient_floor((corners[0], corners[2], corners[3]))):
        if tri is not None:
            col.add(SURF_DEATH, tri)

    print("terrain grid", flush=True)
    xs = np.arange(minx, maxx + TERRAIN_STEP * 0.5, TERRAIN_STEP)
    zs = np.arange(minz, maxz + TERRAIN_STEP * 0.5, TERRAIN_STEP)
    inside = np.zeros((len(zs), len(xs)), dtype=bool)
    for iz, z in enumerate(zs):
        for ix, x in enumerate(xs):
            inside[iz, ix] = campus_prep.covers(Point(float(x), float(z)))
    terrain_tris = 0
    for iz in range(len(zs) - 1):
        for ix in range(len(xs) - 1):
            if not (inside[iz, ix] or inside[iz, ix + 1] or inside[iz + 1, ix] or inside[iz + 1, ix + 1]):
                continue
            x_a, x_b = float(xs[ix]), float(xs[ix + 1])
            z_a, z_b = float(zs[iz]), float(zs[iz + 1])
            p00 = (x_a, sample(x_a, z_a), z_a)
            p10 = (x_b, sample(x_b, z_a), z_a)
            p11 = (x_b, sample(x_b, z_b), z_b)
            p01 = (x_a, sample(x_a, z_b), z_b)
            before = len(col.tris)
            add_floor(GRASS, SURF_NOISE, p00, p10, p11)
            add_floor(GRASS, SURF_NOISE, p00, p11, p01)
            terrain_tris += len(col.tris) - before
    print(f"terrain tris {terrain_tris} grid {len(xs)}x{len(zs)}", flush=True)

    parent_ids = {b.get("of") for b in meta["buildings"] if b.get("of")}

    def building_color(b):
        bm = (b.get("bm") or "").lower()
        kind = b.get("t") or ""
        if "brick" in bm:
            return BRICK
        if "limestone" in bm or "marble" in bm or "granite" in bm or "stone" in bm:
            return LIMESTONE
        if "glass" in bm:
            return GLASS
        if "timber" in bm or "wood" in bm:
            return TRUNK
        if "concrete" in bm or "plaster" in bm or "cement" in bm:
            return CONCRETE
        h = stable_hash(b.get("id") or "")
        if kind in ("university", "dormitory") or b.get("cp") == 1:
            return BRICK if (h & 3) else LIMESTONE
        if kind in ("commercial", "office", "retail", "hotel", "apartments"):
            return GLASS if (h & 1) else CONCRETE
        if kind in ("house", "residential", "detached", "semidetached_house"):
            return BRICK if (h & 1) else (186, 140, 110, 255)
        if kind in ("garage", "parking", "roof"):
            return CONCRETE
        return BRICK if (h & 2) else CONCRETE

    print("buildings", flush=True)
    building_count = 0
    tech_anchor = None
    for b in meta["buildings"]:
        if b.get("id") in parent_ids and not b.get("of"):
            continue
        ring = pairs_m(b["ring"])
        holes = [pairs_m(h) for h in b.get("holes", [])]
        holes = [h for h in holes if len(h) >= 3]
        if len(ring) < 3:
            continue
        if not any(campus_prep.covers(Point(x, z)) for x, z in ring):
            cxr = sum(p[0] for p in ring) / len(ring)
            czr = sum(p[1] for p in ring) / len(ring)
            if not campus_prep.covers(Point(cxr, czr)):
                continue
        poly = fix_poly(ring, holes)
        if poly is None:
            continue
        if poly.geom_type == "MultiPolygon":
            parts = [g for g in poly.geoms if campus_pad.intersects(g)]
            if not parts:
                continue
        elif not campus_pad.intersects(poly):
            continue
        name = (b.get("n") or "").strip()
        height_m = float(b.get("h") or 40) / 10.0
        base_m = float(b.get("mh") or 0) / 10.0
        is_tower = name.lower() == "tech tower"
        if is_tower:
            height_m = max(height_m, 36.0)
        if height_m < 2.4:
            height_m = 2.4
        grounds = [sample(x, z) for x, z in ring]
        roof_y = max(grounds) + height_m
        if base_m > 0.2:
            bottoms = [sample(x, z) + base_m for x, z in ring]
        else:
            bottoms = [g - 0.45 for g in grounds]
        if min(bottoms) > roof_y - 0.3:
            continue
        cxr = sum(p[0] for p in ring) / len(ring)
        czr = sum(p[1] for p in ring) / len(ring)
        ccx, _, ccz = sm(cxr, 0, czr)
        wall = LIMESTONE if is_tower else building_color(b)
        roof_col = GOLD if is_tower else darken(wall, 0.55)
        if not is_tower and (b.get("rs") in ("dome", "round", "pyramidal", "cone")):
            roof_col = darken(GOLD, 0.85) if stable_hash(b.get("id")) & 1 else roof_col
        floors = b.get("lv")
        try:
            floors = int(round(float(floors))) if floors else 0
        except (TypeError, ValueError):
            floors = 0
        if floors <= 0:
            floors = max(1, int(round(height_m / 4.0)))
        bands = max(1, min(8, floors))
        if height_m < 5:
            bands = 1

        def extrude_ring(pts, closed=True):
            count = len(pts)
            last = count if closed else count - 1
            for i in range(last):
                x0, z0 = pts[i]
                x1, z1 = pts[(i + 1) % count]
                y0 = bottoms[i] if pts is ring else sample(x0, z0) + (base_m if base_m > 0.2 else -0.45)
                y1 = bottoms[(i + 1) % count] if pts is ring else sample(x1, z1) + (base_m if base_m > 0.2 else -0.45)
                if pts is not ring:
                    y0 = min(y0, roof_y - 0.2)
                    y1 = min(y1, roof_y - 0.2)
                span0 = roof_y - y0
                span1 = roof_y - y1
                if span0 < 0.25 and span1 < 0.25:
                    continue
                for band in range(bands):
                    t_a = band / bands
                    t_b = (band + 1) / bands
                    q0 = (x0, y0 + span0 * t_a, z0)
                    q1 = (x1, y1 + span1 * t_a, z1)
                    q2 = (x1, y0 + span0 * t_b if False else y1 + span1 * t_b, z1)
                    q3 = (x0, y0 + span0 * t_b, z0)
                    color = WINDOW if (bands > 1 and band % 2 == 1) else wall
                    add_wall(color, (q0, q1, q2), ccx, ccz)
                    add_wall(color, (q0, q2, q3), ccx, ccz)

        extrude_ring(ring, True)
        for hole in holes:
            extrude_ring(hole, True)

        roof_parts = poly.geoms if poly.geom_type == "MultiPolygon" else [poly]
        shape = b.get("rs")
        for part in roof_parts:
            tris2d = triangulate(part)
            if shape in ("gabled", "hipped", "side_hipped", "crosspitched") and len(ring) >= 4 and not holes:
                # Ridge along the longer footprint axis.
                xs_r = [p[0] for p in ring]
                zs_r = [p[1] for p in ring]
                span_x = max(xs_r) - min(xs_r)
                span_z = max(zs_r) - min(zs_r)
                rise = min(4.5, 0.18 * max(span_x, span_z, 1.0))
                for tri in tris2d:
                    lifted = []
                    for x, z in tri:
                        along = (x - cxr) if span_x >= span_z else (z - czr)
                        half = (span_x if span_x >= span_z else span_z) * 0.5
                        t = 1.0 - min(1.0, abs(along) / half) if half > 0.5 else 0.0
                        lifted.append((x, roof_y + rise * t, z))
                    add_floor(roof_col, SURF_NOT_SLIPPERY, lifted[0], lifted[1], lifted[2])
            elif shape in ("pyramidal", "dome", "round", "cone") or is_tower:
                rise = 14.0 if is_tower else min(6.0, 0.35 * (height_m + 2))
                apex = (cxr, roof_y + rise, czr)
                # Fan the roof edges up to the apex so the cap reads as a tower or dome.
                exterior = list(part.exterior.coords)
                for i in range(len(exterior) - 1):
                    x_a, z_a = exterior[i]
                    x_b, z_b = exterior[i + 1]
                    add_floor(
                        roof_col,
                        SURF_NOT_SLIPPERY,
                        (x_a, roof_y, z_a),
                        (x_b, roof_y, z_b),
                        apex,
                    )
            elif shape == "skillion" and len(ring) >= 4:
                xs_r = [p[0] for p in ring]
                span_x = max(xs_r) - min(xs_r) or 1.0
                for tri in tris2d:
                    lifted = []
                    for x, z in tri:
                        t = (x - min(xs_r)) / span_x
                        lifted.append((x, roof_y + 2.5 * t, z))
                    add_floor(roof_col, SURF_NOT_SLIPPERY, lifted[0], lifted[1], lifted[2])
            else:
                for tri in tris2d:
                    add_floor(
                        roof_col,
                        SURF_NOT_SLIPPERY,
                        (tri[0][0], roof_y, tri[0][1]),
                        (tri[1][0], roof_y, tri[1][1]),
                        (tri[2][0], roof_y, tri[2][1]),
                    )
        if is_tower:
            tech_anchor = (cxr, roof_y, czr)
            # Original gold needle above the shaft. Not the simulator's mesh.
            needle = 16.0
            half = 1.6
            base = [
                (cxr - half, roof_y + 12.0, czr - half),
                (cxr + half, roof_y + 12.0, czr - half),
                (cxr + half, roof_y + 12.0, czr + half),
                (cxr - half, roof_y + 12.0, czr + half),
            ]
            tip = (cxr, roof_y + 12.0 + needle, czr)
            for i in range(4):
                add_floor(GOLD, SURF_DEFAULT, base[i], base[(i + 1) % 4], tip)
        building_count += 1
    print(f"buildings kept {building_count} tech anchor {tech_anchor}", flush=True)

    print("areas", flush=True)
    area_colors = {
        "water": WATER,
        "parking": ASPHALT,
        "plaza": PLAZA,
        "pitch": PITCH,
        "dirt": DIRT,
        "wood": darken(CANOPY, 0.8),
        "track": TRACK,
        "stadium": NAVY,
        "sand": (214, 196, 140, 255),
        "playground": (196, 164, 96, 255),
        "bridge": CONCRETE,
        "sports": PITCH,
    }
    area_count = 0
    for area in meta["areas"]:
        kind = area.get("k") or ""
        if kind not in area_colors:
            continue
        ring = pairs_m(area["ring"])
        holes = [pairs_m(h) for h in area.get("holes", [])]
        poly = fix_poly(ring, [h for h in holes if len(h) >= 3])
        if poly is None or poly.area > 120000 or poly.area < 8:
            continue
        if not campus_pad.intersects(poly):
            continue
        clipped = poly.intersection(campus_pad)
        color = area_colors[kind]
        surf = SURF_NOT_SLIPPERY if kind == "water" else None
        lift = 0.35 if kind == "water" else 0.12
        for tri in triangulate(clipped):
            pts = []
            for x, z in tri:
                pts.append((x, sample(x, z) + lift, z))
            if surf is None:
                tri_i = orient_floor((sm(*pts[0]), sm(*pts[1]), sm(*pts[2])))
                if tri_i is not None:
                    add_visual(color, *tri_i)
            else:
                add_floor(color, surf, pts[0], pts[1], pts[2])
        area_count += 1
    print(f"areas kept {area_count}", flush=True)

    print("roads", flush=True)
    road_count = 0

    def road_color(kind, surface):
        if kind in ("footway", "path", "pedestrian", "steps", "cycleway", "corridor"):
            return SIDEWALK
        if surface in ("paving_stones", "concrete", "wood"):
            return SIDEWALK
        if kind == "rail":
            return (90, 70, 60, 255)
        return ASPHALT

    def decimate(pts, dist):
        if len(pts) < 3:
            return pts
        out = [pts[0]]
        for p in pts[1:]:
            dx_ = p[0] - out[-1][0]
            dz_ = p[1] - out[-1][1]
            if dx_ * dx_ + dz_ * dz_ >= dist * dist:
                out.append(p)
        if out[-1] != pts[-1]:
            out.append(pts[-1])
        return out

    for rd in meta["roads"]:
        pts = decimate(pairs_m(rd["pts"]), 2.0)
        if len(pts) < 2:
            continue
        if not any(campus_prep.covers(Point(x, z)) for x, z in pts[:: max(1, len(pts) // 6)]):
            continue
        kind = rd.get("k") or ""
        half = max(0.6, min(18.0, float(rd.get("w") or 40) / 10.0 * 0.5))
        color = road_color(kind, rd.get("s"))
        left = []
        right = []
        for i, (x, z) in enumerate(pts):
            if i == 0:
                dx_, dz_ = pts[1][0] - x, pts[1][1] - z
            elif i == len(pts) - 1:
                dx_, dz_ = x - pts[i - 1][0], z - pts[i - 1][1]
            else:
                dx_, dz_ = pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]
            length = (dx_ * dx_ + dz_ * dz_) ** 0.5 or 1.0
            nx_, nz_ = -dz_ / length, dx_ / length
            left.append((x + nx_ * half, z + nz_ * half))
            right.append((x - nx_ * half, z - nz_ * half))
        lift = 0.18 if kind not in ("footway", "path", "pedestrian", "steps") else 0.22
        for i in range(len(pts) - 1):
            y0 = sample(pts[i][0], pts[i][1]) + lift
            y1 = sample(pts[i + 1][0], pts[i + 1][1]) + lift
            q0 = (left[i][0], y0, left[i][1])
            q1 = (right[i][0], y0, right[i][1])
            q2 = (right[i + 1][0], y1, right[i + 1][1])
            q3 = (left[i + 1][0], y1, left[i + 1][1])
            t0 = orient_floor((sm(*q0), sm(*q1), sm(*q2)))
            t1 = orient_floor((sm(*q0), sm(*q2), sm(*q3)))
            if t0 is not None:
                add_visual(color, *t0)
            if t1 is not None:
                add_visual(color, *t1)
        road_count += 1
    print(f"roads kept {road_count}", flush=True)

    print("barriers", flush=True)
    barrier_h = {"fence": (1.6, FENCE), "wall": (2.4, WALLC), "retaining_wall": (3.8, RETAIN), "hedge": (1.5, HEDGE)}
    barrier_count = 0
    for bar in meta["barriers"]:
        kind = bar.get("k") or "fence"
        height, color = barrier_h.get(kind, (1.6, FENCE))
        pts = decimate(pairs_m(bar["pts"]), 1.5)
        if len(pts) < 2:
            continue
        if not any(campus_prep.covers(Point(x, z)) for x, z in pts):
            continue
        for i in range(len(pts) - 1):
            x0, z0 = pts[i]
            x1, z1 = pts[i + 1]
            g0 = sample(x0, z0)
            g1 = sample(x1, z1)
            mid_x = (x0 + x1) * 0.5
            mid_z = (z0 + z1) * 0.5
            ccx, _, ccz = sm(mid_x, 0, mid_z)
            q0 = (x0, g0 - 0.2, z0)
            q1 = (x1, g1 - 0.2, z1)
            q2 = (x1, g1 + height, z1)
            q3 = (x0, g0 + height, z0)
            add_wall(color, (q0, q1, q2), ccx, ccz)
            add_wall(color, (q0, q2, q3), ccx, ccz)
            if kind in ("wall", "retaining_wall"):
                cap = orient_floor((sm(*q3), sm(*q2), sm(x1, g1 + height + 0.05, z1)))
                if cap is not None:
                    col.add(SURF_NOT_SLIPPERY, cap)
                    mesh.add(darken(color, 0.8), cap)
        barrier_count += 1
    print(f"barriers kept {barrier_count}", flush=True)

    print("trees and props", flush=True)
    tree_flat = list(meta["trees_pts"])
    tree_count = 0
    for i in range(0, len(tree_flat) - 1, 2):
        x = float(tree_flat[i]) / 10.0
        z = float(tree_flat[i + 1]) / 10.0
        if not campus_prep.covers(Point(x, z)):
            continue
        y = sample(x, z)
        trunk_h = 4.2
        r = 0.35
        corners = [(x - r, z - r), (x + r, z - r), (x + r, z + r), (x - r, z + r)]
        ccx, _, ccz = sm(x, 0, z)
        for k in range(4):
            x0, z0 = corners[k]
            x1, z1 = corners[(k + 1) % 4]
            add_wall(TRUNK, ((x0, y, z0), (x1, y, z1), (x1, y + trunk_h, z1)), ccx, ccz)
            add_wall(TRUNK, ((x0, y, z0), (x1, y + trunk_h, z1), (x0, y + trunk_h, z0)), ccx, ccz)
        canopy_y = y + trunk_h
        cr = 3.2
        ch = 3.4
        canopy = [
            (x, canopy_y + ch, z),
            (x + cr, canopy_y + ch * 0.35, z),
            (x, canopy_y + ch * 0.35, z + cr),
            (x - cr, canopy_y + ch * 0.35, z),
            (x, canopy_y + ch * 0.35, z - cr),
            (x, canopy_y - 0.2, z),
        ]
        faces = [(0, 1, 2), (0, 2, 3), (0, 3, 4), (0, 4, 1), (5, 2, 1), (5, 3, 2), (5, 4, 3), (5, 1, 4)]
        for ia, ib, ic in faces:
            tri = orient_floor((sm(*canopy[ia]), sm(*canopy[ib]), sm(*canopy[ic])))
            if tri is None:
                tri = orient_wall((sm(*canopy[ia]), sm(*canopy[ib]), sm(*canopy[ic])), ccx, ccz)
            if tri is not None:
                add_visual(CANOPY, *tri)
        tree_count += 1

    prop_count = 0
    for prop in meta["props"]:
        x = float(prop.get("x", 0)) / 10.0
        z = float(prop.get("z", 0)) / 10.0
        if not campus_prep.covers(Point(x, z)):
            continue
        y = sample(x, z)
        kind = prop.get("k") or ""
        ccx, _, ccz = sm(x, 0, z)
        if kind == "lamp":
            size, height, color = 0.18, 7.5, (210, 200, 150, 255)
        elif kind == "signal":
            size, height, color = 0.16, 5.5, (40, 40, 44, 255)
        elif kind == "fountain":
            size, height, color = 1.6, 0.9, WATER
        elif kind == "bench":
            size, height, color = 0.8, 0.55, (120, 78, 48, 255)
        elif kind == "bikes" or kind == "bikeshare":
            size, height, color = 0.7, 1.1, (40, 90, 160, 255)
        else:
            size, height, color = 0.35, 1.0, CONCRETE
        collide = kind in ("lamp", "signal", "fountain")
        corners = [
            (x - size, z - size),
            (x + size, z - size),
            (x + size, z + size),
            (x - size, z + size),
        ]
        for k in range(4):
            x0, z0 = corners[k]
            x1, z1 = corners[(k + 1) % 4]
            add_wall(color, ((x0, y, z0), (x1, y, z1), (x1, y + height, z1)), ccx, ccz, collide)
            add_wall(color, ((x0, y, z0), (x1, y + height, z1), (x0, y + height, z0)), ccx, ccz, collide)
        top = orient_floor(
            (
                sm(corners[0][0], y + height, corners[0][1]),
                sm(corners[1][0], y + height, corners[1][1]),
                sm(corners[2][0], y + height, corners[2][1]),
            )
        )
        if top is not None:
            mesh.add(darken(color, 0.9), top)
            if collide:
                col.add(SURF_DEFAULT, top)
        prop_count += 1
    print(f"trees {tree_count} props {prop_count}", flush=True)

    # Spawn on Tech Green, the simulator origin, nudged out of any solid roof.
    spawn_x, spawn_z = 0.0, 0.0
    if not campus.covers(Point(spawn_x, spawn_z)):
        spawn_x = (campus.centroid.x)
        spawn_z = (campus.centroid.y)
    spawn_y = sample(spawn_x, spawn_z) + 2.0
    sx, sy, sz = sm(spawn_x, spawn_y, spawn_z)
    print(f"spawn sm {sx} {sy} {sz} from m {spawn_x:.1f} {spawn_y:.2f} {spawn_z:.1f}", flush=True)

    batches = mesh.batches()
    packed = col.pack()
    # Range check. s16 command words must fit.
    for value in packed:
        if value < -32768 or value > 32767:
            raise SystemExit(f"collision word out of range {value}")
    print(f"visual batches {len(batches)} collision words {len(packed)} tris {len(col.tris)}", flush=True)

    with open(OUT_MESH, "wb") as fh:
        fh.write(b"GTCM")
        fh.write(struct.pack("<IhhhhI", 1, sx, sy, sz, 0, len(batches)))
        for color, verts, idxs in batches:
            r, g, b, a = color
            fh.write(struct.pack("<BBBBHH", r, g, b, a, len(verts), len(idxs)))
            for x, y, z in verts:
                fh.write(struct.pack("<hhh", x, y, z))
            for tri in idxs:
                fh.write(struct.pack("<BBB", tri[0], tri[1], tri[2]))
    with open(OUT_COL, "wb") as fh:
        fh.write(b"GTCL")
        fh.write(struct.pack("<I", len(packed)))
        fh.write(struct.pack("<" + "h" * len(packed), *packed))
    import os

    print(
        f"wrote {OUT_MESH} {os.path.getsize(OUT_MESH)} bytes, {OUT_COL} {os.path.getsize(OUT_COL)} bytes",
        flush=True,
    )


if __name__ == "__main__":
    os_ok = True
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(1)
