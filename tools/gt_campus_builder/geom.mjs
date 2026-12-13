/**
 * Geometry, Earcut triangulation, 3D architectural primitives,
 * chunked WebGL2 GPU binary packer (gt_campus_gfx.bin),
 * and 32-bit float spatial-grid collision packer (gt_campus_col.bin).
 *
 * Units: Input coordinates are in real-world meters (Y up, origin = Tech Green).
 * Packed output coordinates are scaled by GT_SCALE (80.0 SM64 units / meter).
 */
import fs from 'fs';

export const GT_SCALE = 80.0;

// Material IDs matching gt_renderer.c GLSL shader
export const MAT = {
  GRASS:        0,
  CONCRETE:     1,
  ASPHALT:      2,
  ROAD_MARKING: 3,
  BRICK_WALK:   4,
  FACADE_BRICK: 5,
  FACADE_GLASS: 6,
  FACADE_STONE: 7,
  FACADE_METAL: 8,
  ROOF:         9,
  TURF:        10,
  TENNIS:      11,
  WATER:       12,
  FOLIAGE:     13,
  SOLID:       14,
  EMISSIVE:    15,
  WOOD:        16,
  DIRT_TRACK:  17,
  ATLAS:       18, // Textured from 1024x1024 signage/field atlas!
};

// SM64 surface type tags for collision
export const SURF = {
  DEFAULT:  0, // concrete/stone/roof
  GRASS:    1, // grass / turf
  WATER:    2, // water
  SLIPPERY: 3, // steep roofs / glass
  SAND:     4, // dirt / track
};

// Parse hex color string or integer -> [r, g, b] 0..255
export function rgb(hex) {
  if (Array.isArray(hex)) return hex;
  if (typeof hex === 'string') {
    const h = hex.startsWith('#') ? hex.slice(1) : hex;
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return [180, 175, 165];
  }
  return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
}

// ============================================================================
// Pure-JS Earcut polygon triangulation (supports holes cleanly!)
// ============================================================================
function signedArea(data, start, end, dim) {
  let sum = 0;
  for (let i = start, j = end - dim; i < end; i += dim) {
    sum += (data[j] - data[i]) * (data[i + 1] + data[j + 1]);
    j = i;
  }
  return sum;
}

function area2(p, q, r) {
  return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
}

function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
  return (cx - px) * (ay - py) >= (ax - px) * (cy - py) &&
         (ax - px) * (by - py) >= (bx - px) * (ay - py) &&
         (bx - px) * (cy - py) >= (cx - px) * (by - py);
}

function equalsNode(p1, p2) { return p1.x === p2.x && p1.y === p2.y; }

function insertNode(i, x, y, last) {
  const p = { i, x, y, prev: null, next: null };
  if (!last) { p.prev = p; p.next = p; }
  else { p.next = last.next; p.prev = last; last.next.prev = p; last.next = p; }
  return p;
}

function removeNode(p) {
  p.next.prev = p.prev;
  p.prev.next = p.next;
}

function linkedList(data, start, end, dim, clockwise) {
  let last = null;
  if (clockwise === (signedArea(data, start, end, dim) > 0)) {
    for (let i = start; i < end; i += dim) last = insertNode(i / dim, data[i], data[i + 1], last);
  } else {
    for (let i = end - dim; i >= start; i -= dim) last = insertNode(i / dim, data[i], data[i + 1], last);
  }
  if (last && equalsNode(last, last.next)) { removeNode(last); last = last.next; }
  return last;
}

function filterPoints(start, end) {
  if (!start) return start;
  if (!end) end = start;
  let p = start, again;
  do {
    again = false;
    if (equalsNode(p, p.next) || area2(p.prev, p, p.next) === 0) {
      removeNode(p);
      p = end = p.prev;
      if (p === p.next) break;
      again = true;
    } else {
      p = p.next;
    }
  } while (again || p !== end);
  return end;
}

function locallyInside(a, b) {
  return area2(a.prev, a, a.next) < 0
    ? area2(a, b, a.next) >= 0 && area2(a, a.prev, b) >= 0
    : area2(a, b, a.prev) < 0 || area2(a, a.next, b) < 0;
}

function findHoleBridge(hole, outerNode) {
  let p = outerNode;
  const hx = hole.x, hy = hole.y;
  let qx = -Infinity, m = null;
  do {
    if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
      const x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
      if (x <= hx && x > qx) {
        qx = x;
        m = p.x < p.next.x ? p : p.next;
        if (x === hx) return m;
      }
    }
    p = p.next;
  } while (p !== outerNode);
  if (!m) return null;
  const stop = m;
  const mx = m.x, my = m.y;
  let tanMin = Infinity;
  p = m;
  do {
    if (hx >= p.x && p.x >= mx && hx !== p.x &&
        pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
      const tan = Math.abs(hy - p.y) / (hx - p.x);
      if (locallyInside(p, hole) && (tan < tanMin || (tan === tanMin && p.x > m.x))) {
        m = p; tanMin = tan;
      }
    }
    p = p.next;
  } while (p !== stop);
  return m;
}

function splitPolygon(a, b) {
  const a2 = { i: a.i, x: a.x, y: a.y, prev: null, next: null };
  const b2 = { i: b.i, x: b.x, y: b.y, prev: null, next: null };
  const an = a.next, bp = b.prev;
  a.next = b; b.prev = a;
  a2.next = an; an.prev = a2;
  b2.next = a2; a2.prev = b2;
  bp.next = b2; b2.prev = bp;
  return b2;
}

function eliminateHoles(data, holeIndices, outerNode, dim) {
  const queue = [];
  for (let i = 0, len = holeIndices.length; i < len; i++) {
    const start = holeIndices[i] * dim;
    const end = i < len - 1 ? holeIndices[i + 1] * dim : data.length;
    const list = linkedList(data, start, end, dim, false);
    if (!list) continue;
    let p = list, leftmost = list;
    do {
      if (p.x < leftmost.x || (p.x === leftmost.x && p.y < leftmost.y)) leftmost = p;
      p = p.next;
    } while (p !== list);
    queue.push(leftmost);
  }
  queue.sort((a, b) => a.x - b.x);
  for (const h of queue) {
    const bridge = findHoleBridge(h, outerNode);
    if (bridge) {
      const b = splitPolygon(bridge, h);
      filterPoints(bridge, bridge.next);
      filterPoints(b, b.next);
    }
  }
  return outerNode;
}

function isEar(ear) {
  const a = ear.prev, b = ear, c = ear.next;
  if (area2(a, b, c) >= 0) return false;
  const ax = a.x, ay = a.y, bx = b.x, by = b.y, cx = c.x, cy = c.y;
  const x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy);
  const x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
  let p = c.next;
  while (p !== a) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 &&
        pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) &&
        area2(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}

export function earcut(data, holeIndices = null, dim = 2) {
  const hasHoles = holeIndices && holeIndices.length;
  const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
  let outerNode = linkedList(data, 0, outerLen, dim, true);
  const triangles = [];
  if (!outerNode || outerNode.next === outerNode.prev) return triangles;
  if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
  outerNode = filterPoints(outerNode);
  if (!outerNode) return triangles;

  let ear = outerNode, stop = ear;
  let guard = 0, maxIter = (data.length / dim) * 4 + 64;
  while (ear.prev !== ear.next && guard++ < maxIter) {
    const prev = ear.prev, next = ear.next;
    if (isEar(ear)) {
      triangles.push(prev.i, ear.i, next.i);
      removeNode(ear);
      ear = next.next;
      stop = next.next;
      continue;
    }
    ear = next;
    if (ear === stop) {
      // fallback: force ear on sharpest convex vertex to avoid infinite loop on degenerate OSM rings
      let best = ear, bestArea = Infinity, p = ear;
      do {
        const a = area2(p.prev, p, p.next);
        if (a < 0 && -a < bestArea) { bestArea = -a; best = p; }
        p = p.next;
      } while (p !== ear);
      triangles.push(best.prev.i, best.i, best.next.i);
      removeNode(best);
      ear = stop = best.next;
    }
  }
  return triangles;
}

// ============================================================================
// World Geometry + Collision Accumulator
// ============================================================================
export class CampusBuilder {
  constructor(chunkSizeMeters = 128) {
    this.chunkSize = chunkSizeMeters;
    this.opaqueChunks = new Map();  // key -> { cx, cz, verts: [], aabb: [minx,miny,minz,maxx,maxy,maxz] }
    this.transChunks = new Map();   // key -> translucent/water chunks
    this.colTris = [];              // flat array of collision triangles (meters -> converted on write)
    this.waterBoxes = [];           // { minX, maxX, minZ, maxZ, y } in meters
    this.stats = { opaqueTris: 0, transTris: 0, colTris: 0 };
  }

  _getChunk(map, x, z) {
    const cx = Math.floor(x / this.chunkSize);
    const cz = Math.floor(z / this.chunkSize);
    const key = `${cx},${cz}`;
    let ch = map.get(key);
    if (!ch) {
      ch = { cx, cz, v: [], minx: 1e9, miny: 1e9, minz: 1e9, maxx: -1e9, maxy: -1e9, maxz: -1e9 };
      map.set(key, ch);
    }
    return ch;
  }

  // Add a single render triangle (coordinates in METERS, Y-up, CCW winding viewed from outside!)
  // Optionally also add to collision (colSurf >= 0)
  addTri(
    x0, y0, z0, u0, v0,
    x1, y1, z1, u1, v1,
    x2, y2, z2, u2, v2,
    color, matId, p1 = 0, p2 = 0, p3 = 0,
    { alpha = 255, col = false, surf = SURF.DEFAULT, n0 = null, n1 = null, n2 = null, doubleSided = false } = {}
  ) {
    const ux = x1 - x0, uy = y1 - y0, uz = z1 - z0;
    const vx = x2 - x0, vy = y2 - y0, vz = z2 - z0;
    let nx = uy * vz - uz * vy;
    let ny = uz * vx - ux * vz;
    let nz = ux * vy - uy * vx;
    const nl = Math.hypot(nx, ny, nz);
    if (nl < 1e-7) return;
    nx /= nl; ny /= nl; nz /= nl;

    const [r, g, b] = rgb(color);
    const cx = (x0 + x1 + x2) / 3;
    const cz = (z0 + z1 + z2) / 3;
    const isTrans = alpha < 250 || matId === MAT.WATER;
    const ch = this._getChunk(isTrans ? this.transChunks : this.opaqueChunks, cx, cz);

    const pushV = (x, y, z, N, u, v) => {
      const sx = x * GT_SCALE, sy = y * GT_SCALE, sz = z * GT_SCALE;
      if (sx < ch.minx) ch.minx = sx; if (sx > ch.maxx) ch.maxx = sx;
      if (sy < ch.miny) ch.miny = sy; if (sy > ch.maxy) ch.maxy = sy;
      if (sz < ch.minz) ch.minz = sz; if (sz > ch.maxz) ch.maxz = sz;
      ch.v.push(sx, sy, sz, N[0], N[1], N[2], u, v, r, g, b, alpha, matId, p1, p2, p3);
    };

    const N0 = n0 || [nx, ny, nz];
    const N1 = n1 || [nx, ny, nz];
    const N2 = n2 || [nx, ny, nz];
    pushV(x0, y0, z0, N0, u0, v0);
    pushV(x1, y1, z1, N1, u1, v1);
    pushV(x2, y2, z2, N2, u2, v2);
    if (isTrans) this.stats.transTris++; else this.stats.opaqueTris++;

    if (doubleSided) {
      const M0 = [-N0[0], -N0[1], -N0[2]];
      const M1 = [-N1[0], -N1[1], -N1[2]];
      const M2 = [-N2[0], -N2[1], -N2[2]];
      pushV(x0, y0, z0, M0, u0, v0);
      pushV(x2, y2, z2, M2, u2, v2);
      pushV(x1, y1, z1, M1, u1, v1);
      if (isTrans) this.stats.transTris++; else this.stats.opaqueTris++;
    }

    if (col) {
      this.addColTri(x0, y0, z0, x1, y1, z1, x2, y2, z2, surf);
    }
  }

  addColTri(x0, y0, z0, x1, y1, z1, x2, y2, z2, surf = SURF.DEFAULT) {
    const ux = x1 - x0, uy = y1 - y0, uz = z1 - z0;
    const vx = x2 - x0, vy = y2 - y0, vz = z2 - z0;
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    if (nx * nx + ny * ny + nz * nz < 1e-8) return;
    this.colTris.push(
      x0 * GT_SCALE, y0 * GT_SCALE, z0 * GT_SCALE,
      x1 * GT_SCALE, y1 * GT_SCALE, z1 * GT_SCALE,
      x2 * GT_SCALE, y2 * GT_SCALE, z2 * GT_SCALE,
      surf
    );
    this.stats.colTris++;
  }

  addColQuad(x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, surf = SURF.DEFAULT) {
    this.addColTri(x0, y0, z0, x1, y1, z1, x2, y2, z2, surf);
    this.addColTri(x0, y0, z0, x2, y2, z2, x3, y3, z3, surf);
  }

  addWaterBox(minX, maxX, minZ, maxZ, y) {
    this.waterBoxes.push({
      minX: minX * GT_SCALE, maxX: maxX * GT_SCALE,
      minZ: minZ * GT_SCALE, maxZ: maxZ * GT_SCALE,
      y: y * GT_SCALE
    });
  }

  // Quad with 4 corners CCW: p0 -> p1 -> p2 -> p3
  addQuad(
    x0, y0, z0, u0, v0,
    x1, y1, z1, u1, v1,
    x2, y2, z2, u2, v2,
    x3, y3, z3, u3, v3,
    color, matId, p1 = 0, p2 = 0, p3 = 0, opts = {}
  ) {
    this.addTri(x0, y0, z0, u0, v0, x1, y1, z1, u1, v1, x2, y2, z2, u2, v2, color, matId, p1, p2, p3, opts);
    this.addTri(x0, y0, z0, u0, v0, x2, y2, z2, u2, v2, x3, y3, z3, u3, v3, color, matId, p1, p2, p3, opts);
  }

  // Axis-aligned or Y-rotated box centered at (cx, y0..y1, cz) with width w (local X), depth d (local Z), yaw (radians)
  addBox(cx, y0, cz, w, h, d, color, matId, {
    yaw = 0, p1 = 0, p2 = 0, p3 = 0, alpha = 255, col = true, surf = SURF.DEFAULT,
    topColor = null, topMat = null, bottom = false, wallUVScale = 1.0,
    topP1 = 0, topP2 = 0, topP3 = 0
  } = {}) {
    const hw = w * 0.5, hd = d * 0.5, y1 = y0 + h;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const xf = (lx, lz) => [cx + lx * c - lz * s, cz + lx * s + lz * c];
    const [x0, z0] = xf(-hw, -hd); // NW
    const [x1, z1] = xf( hw, -hd); // NE
    const [x2, z2] = xf( hw,  hd); // SE
    const [x3, z3] = xf(-hw,  hd); // SW

    const opts = { alpha, col, surf };
    const ws = wallUVScale;
    // 4 walls CCW viewed from outside
    // North (-Z): x1->x0 bottom, x0->x1 top => outward normal (0,0,-1)
    this.addQuad(x1, y0, z1, 0, 0,  x0, y0, z0, w*ws, 0,  x0, y1, z0, w*ws, h*ws,  x1, y1, z1, 0, h*ws, color, matId, p1, p2, p3, opts);
    // South (+Z): x3->x2 bottom, x2->x3 top => outward normal (0,0,+1)
    this.addQuad(x3, y0, z3, 0, 0,  x2, y0, z2, w*ws, 0,  x2, y1, z2, w*ws, h*ws,  x3, y1, z3, 0, h*ws, color, matId, p1, p2, p3, opts);
    // East (+X): x2->x1 bottom => outward normal (+1,0,0)
    this.addQuad(x2, y0, z2, 0, 0,  x1, y0, z1, d*ws, 0,  x1, y1, z1, d*ws, h*ws,  x2, y1, z2, 0, h*ws, color, matId, p1, p2, p3, opts);
    // West (-X): x0->x3 bottom => outward normal (-1,0,0)
    this.addQuad(x0, y0, z0, 0, 0,  x3, y0, z3, d*ws, 0,  x3, y1, z3, d*ws, h*ws,  x0, y1, z0, 0, h*ws, color, matId, p1, p2, p3, opts);

    // Top (+Y): x0->x3->x2->x1 => normal (0,+1,0)
    const tc = topColor !== null ? topColor : color;
    const tm = topMat !== null ? topMat : matId;
    this.addQuad(x0, y1, z0, 0, 0,  x3, y1, z3, 0, d,  x2, y1, z2, w, d,  x1, y1, z1, w, 0, tc, tm, topP1, topP2, topP3, opts);

    if (bottom) {
      this.addQuad(x0, y0, z0, 0, 0,  x1, y0, z1, w, 0,  x2, y0, z2, w, d,  x3, y0, z3, 0, d, tc, tm, 0, 0, 0, opts);
    }
  }

  // Cylinder / tapered column (rBot -> rTop, y0 -> y1, segs sides)
  addCylinder(cx, y0, cz, rBot, rTop, h, segs, color, matId, {
    p1 = 0, p2 = 0, p3 = 0, col = true, surf = SURF.DEFAULT, capTop = true, topColor = null, topMat = null, alpha = 255
  } = {}) {
    const y1 = y0 + h;
    const step = (Math.PI * 2) / segs;
    const circ = Math.PI * (rBot + rTop);
    for (let i = 0; i < segs; i++) {
      const a0 = i * step, a1 = (i + 1) * step;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      const bx0 = cx + c0 * rBot, bz0 = cz + s0 * rBot;
      const bx1 = cx + c1 * rBot, bz1 = cz + s1 * rBot;
      const tx0 = cx + c0 * rTop, tz0 = cz + s0 * rTop;
      const tx1 = cx + c1 * rTop, tz1 = cz + s1 * rTop;
      const u0 = (i / segs) * circ, u1 = ((i + 1) / segs) * circ;
      // Outward CCW: b1 -> b0 -> t0 -> t1
      if (rTop > 1e-4) {
        this.addQuad(bx1, y0, bz1, u1, 0,  bx0, y0, bz0, u0, 0,  tx0, y1, tz0, u0, h,  tx1, y1, tz1, u1, h,
          color, matId, p1, p2, p3, { col, surf, alpha });
      } else {
        this.addTri(bx1, y0, bz1, u1, 0,  bx0, y0, bz0, u0, 0,  cx, y1, cz, (u0+u1)*0.5, h,
          color, matId, p1, p2, p3, { col, surf, alpha });
      }
      if (capTop && rTop > 1e-4) {
        this.addTri(cx, y1, cz, 0, 0,  tx1, y1, tz1, c1*rTop, s1*rTop,  tx0, y1, tz0, c0*rTop, s0*rTop,
          topColor ?? color, topMat ?? matId, 0, 0, 0, { col, surf, alpha });
      }
    }
  }

  // Walkable staircase: ascends along local +Z from (cx, y0, cz) over length len, width w, height h, yaw radians
  addStairs(cx, y0, cz, w, h, len, steps, yaw, color, matId = MAT.CONCRETE, { surf = SURF.DEFAULT } = {}) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const stepH = h / steps;
    const stepD = len / steps;
    for (let i = 0; i < steps; i++) {
      const ly = y0 + i * stepH;
      const lz = -len * 0.5 + (i + 0.5) * stepD;
      const wx = cx - lz * s;
      const wz = cz + lz * c;
      this.addBox(wx, y0, wz, w, (i + 1) * stepH, stepD + 0.02, color, matId, {
        yaw, col: false, surf
      });
    }
    // Smooth walkable ramp collision + solid side walls so Mario runs up stairs silky smooth!
    const hw = w * 0.5, hl = len * 0.5;
    const xf = (lx, lz) => [cx + lx * c - lz * s, cz + lx * s + lz * c];
    const [b0x, b0z] = xf(-hw, -hl);
    const [b1x, b1z] = xf( hw, -hl);
    const [t1x, t1z] = xf( hw,  hl);
    const [t0x, t0z] = xf(-hw,  hl);
    // Upward facing ramp (normal points +Y and -Z)
    this.addColQuad(b0x, y0, b0z,  t0x, y0 + h, t0z,  t1x, y0 + h, t1z,  b1x, y0, b1z, surf);
  }

  // Extrude 2D ring (flat Float32Array [x0,z0,x1,z1,...] in meters) with optional holes from y0 to y1
  addExtrudedPoly(ring, holes, y0, y1, wallColor, wallMat, roofColor, roofMat, {
    p1 = 36, p2 = 24, p3 = 0, roofType = 'flat', roofH = 0, col = true, surf = SURF.DEFAULT,
    parapetH = 0, padY = null
  } = {}) {
    if (!ring || ring.length < 6) return;
    const nPts = ring.length / 2;
    // Compute signed area in XZ (in XZ plane, if area > 0 it's CW or CCW; ensure outward wall normals!)
    let sa = 0;
    for (let i = 0; i < nPts; i++) {
      const j = (i + 1) % nPts;
      sa += ring[i * 2] * ring[j * 2 + 1] - ring[j * 2] * ring[i * 2 + 1];
    }
    // If sa > 0 in (x, z), going i -> j has right-hand outward normal (+dz, -dx)
    // Wait: let's compute outward normal explicitly!
    // In Three.js/SM64 (Y up, X right, Z south/toward viewer):
    // For CCW in (X, -Z) (i.e. mathematically CCW on map with North=-Z up), sa = sum(x_i*z_{i+1} - x_{i+1}*z_i) < 0.
    // Let's normalize orientation: ensure ring is traversed so that cross(p1-p0, (0,1,0)) points OUTWARD!
    // cross((dx,0,dz), (0,1,0)) = (-dz, 0, dx). For outward to match (-dz, 0, dx), we want sa > 0!
    // Verify with a unit square: (0,0)->(1,0)->(1,1)->(0,1):
    // sa = (0*0-1*0) + (1*1-1*0) + (1*1-0*1) + (0*0-0*1) = +2 > 0!
    // Edge (0,0)->(1,0): dx=1, dz=0. Quad (0,y0,0)->(1,y0,0)->(1,y1,0)->(0,y1,0):
    // e1=(1,0,0), e2=(0,1,0), e1 x e2 = (0,0,+1) -> points INWARD (+Z)!
    // So for outward normal (0,0,-1), quad order must be (1,y0,0)->(0,y0,0)->(0,y1,0)->(1,y1,0) when sa > 0!
    const flip = sa < 0;
    const vBase = padY !== null ? padY : y0;
    const addRingWalls = (r, isHole) => {
      const m = r.length / 2;
      let rArea = 0;
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        rArea += r[i * 2] * r[j * 2 + 1] - r[j * 2] * r[i * 2 + 1];
      }
      // For outer ring, outward needs reverse when rArea > 0; for hole, opposite!
      const rev = isHole ? (rArea < 0) : (rArea > 0);
      let uAcc = 0;
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        const ax = rev ? r[j * 2] : r[i * 2];
        const az = rev ? r[j * 2 + 1] : r[i * 2 + 1];
        const bx = rev ? r[i * 2] : r[j * 2];
        const bz = rev ? r[i * 2 + 1] : r[j * 2 + 1];
        const len = Math.hypot(bx - ax, bz - az);
        if (len < 0.05) continue;
        const v0 = y0 - vBase;
        const v1 = y1 - vBase;
        this.addQuad(
          ax, y0, az, uAcc, v0,
          bx, y0, bz, uAcc + len, v0,
          bx, y1, bz, uAcc + len, v1,
          ax, y1, az, uAcc, v1,
          wallColor, wallMat, p1, p2, p3, { col, surf }
        );
        if (parapetH > 0.05 && !isHole) {
          this.addQuad(
            ax, y1, az, uAcc, 0,
            bx, y1, bz, uAcc + len, 0,
            bx, y1 + parapetH, bz, uAcc + len, parapetH,
            ax, y1 + parapetH, az, uAcc, parapetH,
            roofColor, MAT.CONCRETE, 0, 0, 0, { col: false }
          );
        }
        uAcc += len;
      }
    };

    addRingWalls(ring, false);
    if (holes) for (const hl of holes) if (hl && hl.length >= 6) addRingWalls(hl, true);

    // Flatten ring + holes for earcut
    const flat = [];
    const holeIdx = [];
    for (let i = 0; i < ring.length; i++) flat.push(ring[i]);
    if (holes) {
      for (const hl of holes) {
        if (!hl || hl.length < 6) continue;
        holeIdx.push(flat.length / 2);
        for (let i = 0; i < hl.length; i++) flat.push(hl[i]);
      }
    }

    // Roof geometry!
    if ((roofType === 'gabled' || roofType === 'hipped' || roofType === 'pyramidal') && roofH > 0.4 && (!holes || holes.length === 0)) {
      // Compute oriented bounding box or centroid pyramid/ridge for pitched roof
      let cx = 0, cz = 0;
      for (let i = 0; i < nPts; i++) { cx += ring[i * 2]; cz += ring[i * 2 + 1]; }
      cx /= nPts; cz /= nPts;
      // Find longest edge for ridge direction if gabled/hipped & roughly rectangular
      let bestLen = 0, rx = 1, rz = 0;
      for (let i = 0; i < nPts; i++) {
        const j = (i + 1) % nPts;
        const dx = ring[j * 2] - ring[i * 2], dz = ring[j * 2 + 1] - ring[i * 2 + 1];
        const l = Math.hypot(dx, dz);
        if (l > bestLen) { bestLen = l; rx = dx / l; rz = dz / l; }
      }
      if (roofType === 'pyramidal' || nPts > 8) {
        const rev = !flip;
        for (let i = 0; i < nPts; i++) {
          const j = (i + 1) % nPts;
          const ax = rev ? ring[j * 2] : ring[i * 2];
          const az = rev ? ring[j * 2 + 1] : ring[i * 2 + 1];
          const bx = rev ? ring[i * 2] : ring[j * 2];
          const bz = rev ? ring[i * 2 + 1] : ring[j * 2 + 1];
          this.addTri(ax, y1, az, ax, az,  bx, y1, bz, bx, bz,  cx, y1 + roofH, cz, cx, cz,
            roofColor, MAT.ROOF, 1, 0, 0, { col, surf: SURF.SLIPPERY });
        }
      } else {
        // Pitched hipped/gabled roof using projection onto principal axis (rx, rz)
        let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
        for (let i = 0; i < nPts; i++) {
          const dx = ring[i * 2] - cx, dz = ring[i * 2 + 1] - cz;
          const u = dx * rx + dz * rz;
          const v = -dx * rz + dz * rx;
          if (u < minU) minU = u; if (u > maxU) maxU = u;
          if (v < minV) minV = v; if (v > maxV) maxV = v;
        }
        const halfSpan = (maxV - minV) * 0.5;
        const inset = roofType === 'hipped' ? Math.min(halfSpan * 0.75, (maxU - minU) * 0.35) : 0;
        const uA = minU + inset, uB = maxU - inset;
        const vMid = (minV + maxV) * 0.5;
        const toW = (u, v) => [cx + u * rx - v * rz, cz + u * rz + v * rx];
        const [rAx, rAz] = toW(uA, vMid);
        const [rBx, rBz] = toW(uB, vMid);
        const [c0x, c0z] = toW(minU, minV);
        const [c1x, c1z] = toW(maxU, minV);
        const [c2x, c2z] = toW(maxU, maxV);
        const [c3x, c3z] = toW(minU, maxV);
        // Flat base cap so no cracks on non-rectangular footprints
        const tris = earcut(flat, null, 2);
        for (let i = 0; i < tris.length; i += 3) {
          const a = tris[i]*2, b = tris[i+1]*2, c = tris[i+2]*2;
          this.addTri(flat[a], y1, flat[a+1], flat[a], flat[a+1], flat[c], y1, flat[c+1], flat[c], flat[c+1], flat[b], y1, flat[b+1], flat[b], flat[b+1],
            roofColor, MAT.ROOF, 0, 0, 0, { col: false });
        }
        // Two long roof slopes + two gable/hip ends (ensure upward normal!)
        const addSlope = (p0x, p0y, p0z, p1x, p1y, p1z, p2x, p2y, p2z, p3x, p3y, p3z, cCol, cMat) => {
          const ux = p1x - p0x, uy = p1y - p0y, uz = p1z - p0z;
          const vx = p2x - p0x, vy = p2y - p0y, vz = p2z - p0z;
          const ny = uz * vx - ux * vz;
          if (ny >= 0) {
            this.addQuad(p0x, p0y, p0z, 0, 0, p1x, p1y, p1z, 1, 0, p2x, p2y, p2z, 1, 1, p3x, p3y, p3z, 0, 1, cCol, cMat, 1, 0, 0, { col, surf });
          } else {
            this.addQuad(p0x, p0y, p0z, 0, 0, p3x, p3y, p3z, 0, 1, p2x, p2y, p2z, 1, 1, p1x, p1y, p1z, 1, 0, cCol, cMat, 1, 0, 0, { col, surf });
          }
        };
        addSlope(c0x, y1, c0z, c1x, y1, c1z, rBx, y1+roofH, rBz, rAx, y1+roofH, rAz, roofColor, MAT.ROOF);
        addSlope(c2x, y1, c2z, c3x, y1, c3z, rAx, y1+roofH, rAz, rBx, y1+roofH, rBz, roofColor, MAT.ROOF);
        // End triangles (if gabled, use wallColor; if hipped, roofColor)
        const endCol = roofType === 'gabled' ? wallColor : roofColor;
        const endMat = roofType === 'gabled' ? wallMat : MAT.ROOF;
        const addEnd = (ax, az, bx, bz, rx0, rz0) => {
          const ux = bx - ax, uz = bz - az, vx = rx0 - ax, vy = roofH, vz = rz0 - az;
          // Outward from centroid
          const nx = -uz * vy, nz = ux * vy;
          const dot = nx * ((ax+bx)/2 - cx) + nz * ((az+bz)/2 - cz);
          if (dot >= 0) this.addTri(ax, y1, az, 0, 0, bx, y1, bz, 1, 0, rx0, y1+roofH, rz0, 0.5, 1, endCol, endMat, 0, 0, 0, { col, surf });
          else this.addTri(bx, y1, bz, 0, 0, ax, y1, az, 1, 0, rx0, y1+roofH, rz0, 0.5, 1, endCol, endMat, 0, 0, 0, { col, surf });
        };
        addEnd(c3x, c3z, c0x, c0z, rAx, rAz);
        addEnd(c1x, c1z, c2x, c2z, rBx, rBz);
      }
      return;
    }

    // Flat roof via earcut
    const tris = earcut(flat, holeIdx.length ? holeIdx : null, 2);
    for (let i = 0; i < tris.length; i += 3) {
      const a = tris[i] * 2, b = tris[i + 1] * 2, c = tris[i + 2] * 2;
      const ax = flat[a], az = flat[a + 1];
      const bx = flat[b], bz = flat[b + 1];
      const cx0 = flat[c], cz0 = flat[c + 1];
      // Ensure upward normal (+Y): cross(p1-p0, p2-p0).y = (z1-z0)*(x2-x0) - (x1-x0)*(z2-z0)
      const ny = (bz - az) * (cx0 - ax) - (bx - ax) * (cz0 - az);
      if (ny >= 0) {
        this.addTri(ax, y1, az, ax, az, bx, y1, bz, bx, bz, cx0, y1, cz0, cx0, cz0, roofColor, roofMat, 0, 0, 0, { col, surf });
      } else {
        this.addTri(ax, y1, az, ax, az, cx0, y1, cz0, cx0, cz0, bx, y1, bz, bx, bz, roofColor, roofMat, 0, 0, 0, { col, surf });
      }
    }
  }

  // Draped ground polygon (Earcut + recursive midpoint subdivision so large plazas/lawns hug 5m hills!)
  addDrapedPoly(ring, holes, heightAt, yOff, color, matId, {
    p1 = 0, p2 = 0, p3 = 0, alpha = 255, col = false, surf = SURF.DEFAULT, uvScale = 1.0, maxEdge = 12.0
  } = {}) {
    if (!ring || ring.length < 6) return;
    const flat = [];
    const holeIdx = [];
    for (let i = 0; i < ring.length; i++) flat.push(ring[i]);
    if (holes) {
      for (const hl of holes) {
        if (!hl || hl.length < 6) continue;
        holeIdx.push(flat.length / 2);
        for (let i = 0; i < hl.length; i++) flat.push(hl[i]);
      }
    }
    const maxE2 = maxEdge * maxEdge;
    const emitSub = (ax, az, bx, bz, cx0, cz0, depth) => {
      if (depth < 4) {
        const d01 = (bx - ax) ** 2 + (bz - az) ** 2;
        const d12 = (cx0 - bx) ** 2 + (cz0 - bz) ** 2;
        const d20 = (ax - cx0) ** 2 + (az - cz0) ** 2;
        if (d01 > maxE2 || d12 > maxE2 || d20 > maxE2) {
          if (d01 >= d12 && d01 >= d20) {
            const mx = (ax + bx) * 0.5, mz = (az + bz) * 0.5;
            emitSub(ax, az, mx, mz, cx0, cz0, depth + 1);
            emitSub(mx, mz, bx, bz, cx0, cz0, depth + 1);
            return;
          } else if (d12 >= d20) {
            const mx = (bx + cx0) * 0.5, mz = (bz + cz0) * 0.5;
            emitSub(ax, az, bx, bz, mx, mz, depth + 1);
            emitSub(ax, az, mx, mz, cx0, cz0, depth + 1);
            return;
          } else {
            const mx = (cx0 + ax) * 0.5, mz = (cz0 + az) * 0.5;
            emitSub(ax, az, bx, bz, mx, mz, depth + 1);
            emitSub(mx, mz, bx, bz, cx0, cz0, depth + 1);
            return;
          }
        }
      }
      const ay = heightAt(ax, az) + yOff;
      const by = heightAt(bx, bz) + yOff;
      const cy0 = heightAt(cx0, cz0) + yOff;
      const ny = (bz - az) * (cx0 - ax) - (bx - ax) * (cz0 - az);
      if (ny >= 0) {
        this.addTri(ax, ay, az, ax*uvScale, az*uvScale, bx, by, bz, bx*uvScale, bz*uvScale, cx0, cy0, cz0, cx0*uvScale, cz0*uvScale,
          color, matId, p1, p2, p3, { alpha, col, surf });
      } else {
        this.addTri(ax, ay, az, ax*uvScale, az*uvScale, cx0, cy0, cz0, cx0*uvScale, cz0*uvScale, bx, by, bz, bx*uvScale, bz*uvScale,
          color, matId, p1, p2, p3, { alpha, col, surf });
      }
    };

    const tris = earcut(flat, holeIdx.length ? holeIdx : null, 2);
    for (let i = 0; i < tris.length; i += 3) {
      const a = tris[i] * 2, b = tris[i + 1] * 2, c = tris[i + 2] * 2;
      emitSub(flat[a], flat[a + 1], flat[b], flat[b + 1], flat[c], flat[c + 1], 0);
    }
  }

  // Draped road/walkway ribbon following polyline pts [x0,z0,x1,z1,...]
  addRibbon(pts, width, heightAt, yOff, color, matId, {
    p1 = 0, p2 = 0, p3 = 0, col = false, surf = SURF.DEFAULT, fixedY = null, thickness = 0, maxSegLen = 8.0
  } = {}) {
    if (!pts || pts.length < 4) return;
    // Subdivide long segments so ribbon hugs terrain hills cleanly!
    const sub = [];
    for (let i = 0; i < pts.length - 2; i += 2) {
      const x0 = pts[i], z0 = pts[i + 1], x1 = pts[i + 2], z1 = pts[i + 3];
      const d = Math.hypot(x1 - x0, z1 - z0);
      if (d < 0.05) continue;
      const steps = Math.max(1, Math.ceil(d / maxSegLen));
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        sub.push(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t);
      }
    }
    sub.push(pts[pts.length - 2], pts[pts.length - 1]);
    if (sub.length < 4) return;

    const hw = width * 0.5;
    const n = sub.length / 2;
    const leftX = new Float32Array(n), leftZ = new Float32Array(n);
    const rightX = new Float32Array(n), rightZ = new Float32Array(n);
    const uDist = new Float32Array(n);

    for (let i = 0; i < n; i++) {
      const x = sub[i * 2], z = sub[i * 2 + 1];
      if (i > 0) uDist[i] = uDist[i - 1] + Math.hypot(x - sub[(i - 1) * 2], z - sub[(i - 1) * 2 + 1]);
      let tx = 0, tz = 0;
      if (i < n - 1) {
        const dx = sub[(i + 1) * 2] - x, dz = sub[(i + 1) * 2 + 1] - z;
        const l = Math.hypot(dx, dz) || 1;
        tx += dx / l; tz += dz / l;
      }
      if (i > 0) {
        const dx = x - sub[(i - 1) * 2], dz = z - sub[(i - 1) * 2 + 1];
        const l = Math.hypot(dx, dz) || 1;
        tx += dx / l; tz += dz / l;
      }
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl; tz /= tl;
      // Right-hand perpendicular in XZ
      const px = -tz, pz = tx;
      leftX[i] = x - px * hw; leftZ[i] = z - pz * hw;
      rightX[i] = x + px * hw; rightZ[i] = z + pz * hw;
    }

    for (let i = 0; i < n - 1; i++) {
      const lx0 = leftX[i], lz0 = leftZ[i];
      const rx0 = rightX[i], rz0 = rightZ[i];
      const lx1 = leftX[i + 1], lz1 = leftZ[i + 1];
      const rx1 = rightX[i + 1], rz1 = rightZ[i + 1];
      const ly0 = (fixedY !== null ? fixedY : heightAt(lx0, lz0)) + yOff;
      const ry0 = (fixedY !== null ? fixedY : heightAt(rx0, rz0)) + yOff;
      const ly1 = (fixedY !== null ? fixedY : heightAt(lx1, lz1)) + yOff;
      const ry1 = (fixedY !== null ? fixedY : heightAt(rx1, rz1)) + yOff;
      const u0 = uDist[i], u1 = uDist[i + 1];
      // Ensure upward normal
      const ny = (rz0 - lz0) * (rx1 - lx0) - (rx0 - lx0) * (rz1 - lz0);
      if (ny >= 0) {
        this.addQuad(lx0, ly0, lz0, 0, u0,  rx0, ry0, rz0, 1, u0,  rx1, ry1, rz1, 1, u1,  lx1, ly1, lz1, 0, u1,
          color, matId, p1, p2, p3, { col, surf });
      } else {
        this.addQuad(lx0, ly0, lz0, 0, u0,  lx1, ly1, lz1, 0, u1,  rx1, ry1, rz1, 1, u1,  rx0, ry0, rz0, 1, u0,
          color, matId, p1, p2, p3, { col, surf });
      }
      if (thickness > 0.05) {
        this.addQuad(lx0, ly0 - thickness, lz0, 0, 0,  lx1, ly1 - thickness, lz1, 1, 0,  lx1, ly1, lz1, 1, 1,  lx0, ly0, lz0, 0, 1,
          0x9ea2a6, MAT.CONCRETE, 0, 0, 0, { col: false, doubleSided: true });
        this.addQuad(rx0, ry0 - thickness, rz0, 0, 0,  rx1, ry1 - thickness, rz1, 1, 0,  rx1, ry1, rz1, 1, 1,  rx0, ry0, rz0, 0, 1,
          0x9ea2a6, MAT.CONCRETE, 0, 0, 0, { col: false, doubleSided: true });
      }
    }
  }

  // Stylized multi-lobe Georgia Tech campus tree (matches GT Simulator look!)
  addTree(x, y, z, scale = 1.0, seed = 0) {
    const h1 = Math.sin(seed * 12.9898 + x * 0.37) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin(seed * 78.233 + z * 0.41) * 43758.5453;
    const r2 = h2 - Math.floor(h2);

    const trunkH = (2.6 + r1 * 1.4) * scale;
    const trunkR = (0.20 + r2 * 0.07) * scale;
    // Trunk (solid collision cylinder!)
    this.addCylinder(x, y - 0.3, z, trunkR * 1.3, trunkR * 0.85, trunkH + 0.6, 5, 0x5c4330, MAT.WOOD, {
      col: true, surf: SURF.DEFAULT, capTop: false
    });

    // Multi-lobe canopy (bright sunlit / emerald / yellow-green Georgia Tech palette)
    const greens = [0x3d7a32, 0x4b8a38, 0x356e2d, 0x58963c, 0x2f6428, 0x679e3b];
    const baseCol = greens[Math.floor(r1 * greens.length) % greens.length];
    const crownR = (2.1 + r2 * 1.1) * scale;
    const cy = y + trunkH + crownR * 0.45;
    // Add 3-4 faceted icosahedron-like lobes (low-poly stylized crisp canopy!)
    this._addCanopyLobe(x, cy, z, crownR, crownR * 0.88, baseCol);
    this._addCanopyLobe(x + crownR * 0.48 * Math.cos(r1 * 6.28), cy - crownR * 0.15, z + crownR * 0.48 * Math.sin(r1 * 6.28), crownR * 0.72, crownR * 0.65, greens[(Math.floor(r1*6)+1)%6]);
    this._addCanopyLobe(x - crownR * 0.45 * Math.cos(r2 * 6.28), cy + crownR * 0.25, z - crownR * 0.45 * Math.sin(r2 * 6.28), crownR * 0.68, crownR * 0.62, greens[(Math.floor(r2*6)+3)%6]);
  }

  _addCanopyLobe(cx, cy, cz, rx, ry, color) {
    // 6-sided diamond dome (18 tris per lobe, very crisp stylized volumetric silhouette)
    const segs = 6;
    const midY = cy;
    const topY = cy + ry;
    const botY = cy - ry * 0.72;
    const rMid = rx;
    const rUp = rx * 0.62;
    const upY = cy + ry * 0.56;
    const step = (Math.PI * 2) / segs;
    const [cr, cg, cb] = rgb(color);
    const colTop = [Math.min(255, cr + 24), Math.min(255, cg + 26), Math.min(255, cb + 14)];
    const colBot = [Math.max(0, cr - 22), Math.max(0, cg - 20), Math.max(0, cb - 14)];

    for (let i = 0; i < segs; i++) {
      const a0 = i * step, a1 = (i + 1) * step;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      // Lower skirt: bot -> mid0 -> mid1 (outward normal)
      this.addTri(cx, botY, cz, 0, 0,  cx + c0*rMid, midY, cz + s0*rMid, 1, 0,  cx + c1*rMid, midY, cz + s1*rMid, 0.5, 1, colBot, MAT.FOLIAGE, 1, 0, 0, { col: false });
      // Middle band: mid1 -> mid0 -> up0 -> up1
      this.addQuad(
        cx + c1*rMid, midY, cz + s1*rMid, 0, 0,
        cx + c0*rMid, midY, cz + s0*rMid, 1, 0,
        cx + c0*rUp, upY, cz + s0*rUp, 1, 1,
        cx + c1*rUp, upY, cz + s1*rUp, 0, 1,
        color, MAT.FOLIAGE, 1, 0, 0, { col: false }
      );
      // Top cap: up1 -> up0 -> top
      this.addTri(cx + c1*rUp, upY, cz + s1*rUp, 0, 0,  cx + c0*rUp, upY, cz + s0*rUp, 1, 0,  cx, topY, cz, 0.5, 1, colTop, MAT.FOLIAGE, 1, 0, 0, { col: false });
    }
  }

  // 3D raised block letters (for "TECH" on Tech Tower & "GT" signs!)
  addBlockText(text, cx, y0, cz, letterW, letterH, depth, yaw, color, matId = MAT.EMISSIVE) {
    // 5x7 pixel-block stroke definitions for crisp 3D architectural letters
    const strokes = {
      T: [[0,0.82,1,0.18], [0.38,0,0.24,0.85]],
      E: [[0,0,0.24,1], [0.24,0.82,0.76,0.18], [0.24,0.42,0.62,0.16], [0.24,0,0.76,0.18]],
      C: [[0,0,0.24,1], [0.24,0.82,0.76,0.18], [0.24,0,0.76,0.18]],
      H: [[0,0,0.24,1], [0.76,0,0.24,1], [0.24,0.42,0.52,0.16]],
      G: [[0,0,0.24,1], [0.24,0.82,0.76,0.18], [0.24,0,0.76,0.18], [0.76,0,0.24,0.50], [0.48,0.36,0.52,0.16]],
    };
    const gap = letterW * 0.22;
    const totalW = text.length * letterW + (text.length - 1) * gap;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    for (let idx = 0; idx < text.length; idx++) {
      const ch = text[idx].toUpperCase();
      const rects = strokes[ch];
      if (!rects) continue;
      const baseLX = -totalW * 0.5 + idx * (letterW + gap);
      for (const [rx, ry, rw, rh] of rects) {
        const lx = baseLX + (rx + rw * 0.5) * letterW;
        const wx = cx + lx * c;
        const wz = cz + lx * s;
        this.addBox(wx, y0 + ry * letterH, wz, rw * letterW, rh * letterH, depth, color, matId, {
          yaw, col: false, p1: 220
        });
      }
    }
  }

  // Write gt_campus_gfx.bin:
  // Header: magic "GTGF" (4B), version u32=1, atlasW u32, atlasH u32, numOpaqueChunks u32, numTransChunks u32
  // Followed by atlas RGBA bytes (atlasW * atlasH * 4)
  // Followed by chunks (opaque then transparent):
  //   aabb[6] f32, numVerts u32, verts[numVerts * 40B]
  //   Each vertex (40 bytes):
  //     f32 x, y, z, nx, ny, nz, u, v (32B)
  //     u8 r, g, b, a, matId, p1, p2, p3 (8B)
  writeGfxBinary(outPath, atlasRgba, atlasW, atlasH) {
    const opList = [...this.opaqueChunks.values()].filter(c => c.v.length > 0);
    const trList = [...this.transChunks.values()].filter(c => c.v.length > 0);
    const atlasBytes = atlasRgba ? atlasRgba.byteLength : 0;

    let totalBytes = 24 + atlasBytes;
    for (const ch of opList) totalBytes += 28 + (ch.v.length / 16) * 40;
    for (const ch of trList) totalBytes += 28 + (ch.v.length / 16) * 40;

    const buf = Buffer.allocUnsafe(totalBytes);
    let off = 0;
    buf.write('GTGF', 0, 'ascii'); off += 4;
    buf.writeUInt32LE(1, off); off += 4;
    buf.writeUInt32LE(atlasW || 0, off); off += 4;
    buf.writeUInt32LE(atlasH || 0, off); off += 4;
    buf.writeUInt32LE(opList.length, off); off += 4;
    buf.writeUInt32LE(trList.length, off); off += 4;

    if (atlasBytes > 0) {
      Buffer.from(atlasRgba.buffer, atlasRgba.byteOffset, atlasBytes).copy(buf, off);
      off += atlasBytes;
    }

    const writeChunkList = (list) => {
      for (const ch of list) {
        buf.writeFloatLE(ch.minx, off); off += 4;
        buf.writeFloatLE(ch.miny, off); off += 4;
        buf.writeFloatLE(ch.minz, off); off += 4;
        buf.writeFloatLE(ch.maxx, off); off += 4;
        buf.writeFloatLE(ch.maxy, off); off += 4;
        buf.writeFloatLE(ch.maxz, off); off += 4;
        const nv = ch.v.length / 16;
        buf.writeUInt32LE(nv, off); off += 4;
        const v = ch.v;
        for (let i = 0; i < v.length; i += 16) {
          buf.writeFloatLE(v[i],     off); off += 4;
          buf.writeFloatLE(v[i + 1], off); off += 4;
          buf.writeFloatLE(v[i + 2], off); off += 4;
          buf.writeFloatLE(v[i + 3], off); off += 4;
          buf.writeFloatLE(v[i + 4], off); off += 4;
          buf.writeFloatLE(v[i + 5], off); off += 4;
          buf.writeFloatLE(v[i + 6], off); off += 4;
          buf.writeFloatLE(v[i + 7], off); off += 4;
          buf[off++] = v[i + 8] & 255;
          buf[off++] = v[i + 9] & 255;
          buf[off++] = v[i + 10] & 255;
          buf[off++] = v[i + 11] & 255;
          buf[off++] = v[i + 12] & 255;
          buf[off++] = v[i + 13] & 255;
          buf[off++] = v[i + 14] & 255;
          buf[off++] = v[i + 15] & 255;
        }
      }
    };
    writeChunkList(opList);
    writeChunkList(trList);

    fs.writeFileSync(outPath, buf);
    return {
      bytes: totalBytes,
      opaqueChunks: opList.length,
      transChunks: trList.length,
      opaqueTris: this.stats.opaqueTris,
      transTris: this.stats.transTris
    };
  }

  // Write gt_campus_col.bin:
  // Header:
  //   magic "GTCL" (4B), version u32=1
  //   terrain: x0 f32, z0 f32, dx f32, nx u32, nz u32 (in SM64 units!)
  //   grid: gx0 f32, gz0 f32, cellSize f32, gnx u32, gnz u32 (in SM64 units!)
  //   numTris u32, numWaterBoxes u32
  // Payload:
  //   heights[nx * nz] f32 (in SM64 units!)
  //   groundSurf[nx * nz] u8 (SURF enum)
  //   tris[numTris] (each 40B: 9x f32 v0,v1,v2 + u8 surf + u8 kind(0=floor,1=ceil,2=wall) + u16 pad)
  //   waterBoxes[numWaterBoxes] (each 20B: 5x f32 minX,maxX,minZ,maxZ,y)
  //   gridOffsets[gnx * gnz + 1] u32
  //   gridIndices[totalCellEntries] u32
  writeColBinary(outPath, terrainGrid, groundSurfGrid) {
    const { x0, z0, dx, nx, nz, heights } = terrainGrid;
    const numTris = this.colTris.length / 10;

    // Spatial hash grid covering [-1500m..+1500m] x [-1400m..+1200m] at 8m cells (640 SM64 units)
    const cellM = 8.0;
    const gx0 = -1500 * GT_SCALE, gz0 = -1400 * GT_SCALE;
    const cellSize = cellM * GT_SCALE;
    const gnx = Math.ceil((3000) / cellM);
    const gnz = Math.ceil((2600) / cellM);
    const numCells = gnx * gnz;
    const cellLists = Array.from({ length: numCells }, () => []);

    const triMeta = new Uint8Array(numTris * 2); // [surf, kind]
    const ct = this.colTris;
    for (let t = 0; t < numTris; t++) {
      const b = t * 10;
      const x0t = ct[b], y0t = ct[b+1], z0t = ct[b+2];
      const x1t = ct[b+3], y1t = ct[b+4], z1t = ct[b+5];
      const x2t = ct[b+6], y2t = ct[b+7], z2t = ct[b+8];
      const surf = ct[b+9];

      const ux = x1t - x0t, uy = y1t - y0t, uz = z1t - z0t;
      const vx = x2t - x0t, vy = y2t - y0t, vz = z2t - z0t;
      const nx0 = uy * vz - uz * vy;
      const ny0 = uz * vx - ux * vz;
      const nz0 = ux * vy - uy * vx;
      const nl = Math.hypot(nx0, ny0, nz0) || 1;
      const ny = ny0 / nl;
      const kind = ny > 0.35 ? 0 : (ny < -0.35 ? 1 : 2); // 0=floor, 1=ceil, 2=wall
      triMeta[t * 2] = surf;
      triMeta[t * 2 + 1] = kind;

      const minX = Math.min(x0t, x1t, x2t) - 60;
      const maxX = Math.max(x0t, x1t, x2t) + 60;
      const minZ = Math.min(z0t, z1t, z2t) - 60;
      const maxZ = Math.max(z0t, z1t, z2t) + 60;
      const ix0 = Math.max(0, Math.min(gnx - 1, Math.floor((minX - gx0) / cellSize)));
      const ix1 = Math.max(0, Math.min(gnx - 1, Math.floor((maxX - gx0) / cellSize)));
      const iz0 = Math.max(0, Math.min(gnz - 1, Math.floor((minZ - gz0) / cellSize)));
      const iz1 = Math.max(0, Math.min(gnz - 1, Math.floor((maxZ - gz0) / cellSize)));
      // Skip pathological oversized triangles spanning > 64 cells
      if ((ix1 - ix0 + 1) * (iz1 - iz0 + 1) > 400) continue;
      for (let iz = iz0; iz <= iz1; iz++) {
        for (let ix = ix0; ix <= ix1; ix++) {
          cellLists[iz * gnx + ix].push(t);
        }
      }
    }

    let totalCellRefs = 0;
    for (let i = 0; i < numCells; i++) totalCellRefs += cellLists[i].length;

    const headerBytes = 56;
    const hBytes = nx * nz * 4;
    const sBytes = nx * nz;
    const sPad = (4 - (sBytes & 3)) & 3;
    const triBytes = numTris * 40;
    const wBytes = this.waterBoxes.length * 20;
    const gridOffBytes = (numCells + 1) * 4;
    const gridIdxBytes = totalCellRefs * 4;
    const totalBytes = headerBytes + hBytes + sBytes + sPad + triBytes + wBytes + gridOffBytes + gridIdxBytes;

    const buf = Buffer.allocUnsafe(totalBytes);
    let off = 0;
    buf.write('GTCL', 0, 'ascii'); off += 4;
    buf.writeUInt32LE(1, off); off += 4;
    buf.writeFloatLE(x0 * GT_SCALE, off); off += 4;
    buf.writeFloatLE(z0 * GT_SCALE, off); off += 4;
    buf.writeFloatLE(dx * GT_SCALE, off); off += 4;
    buf.writeUInt32LE(nx, off); off += 4;
    buf.writeUInt32LE(nz, off); off += 4;
    buf.writeFloatLE(gx0, off); off += 4;
    buf.writeFloatLE(gz0, off); off += 4;
    buf.writeFloatLE(cellSize, off); off += 4;
    buf.writeUInt32LE(gnx, off); off += 4;
    buf.writeUInt32LE(gnz, off); off += 4;
    buf.writeUInt32LE(numTris, off); off += 4;
    buf.writeUInt32LE(this.waterBoxes.length, off); off += 4;

    for (let i = 0; i < nx * nz; i++) {
      buf.writeFloatLE(heights[i] * GT_SCALE, off); off += 4;
    }
    for (let i = 0; i < nx * nz; i++) {
      buf[off++] = groundSurfGrid[i];
    }
    for (let i = 0; i < sPad; i++) buf[off++] = 0;

    for (let t = 0; t < numTris; t++) {
      const b = t * 10;
      for (let k = 0; k < 9; k++) { buf.writeFloatLE(ct[b + k], off); off += 4; }
      buf[off++] = triMeta[t * 2];
      buf[off++] = triMeta[t * 2 + 1];
      buf[off++] = 0;
      buf[off++] = 0;
    }

    for (const wb of this.waterBoxes) {
      buf.writeFloatLE(wb.minX, off); off += 4;
      buf.writeFloatLE(wb.maxX, off); off += 4;
      buf.writeFloatLE(wb.minZ, off); off += 4;
      buf.writeFloatLE(wb.maxZ, off); off += 4;
      buf.writeFloatLE(wb.y, off); off += 4;
    }

    let cursor = 0;
    for (let i = 0; i < numCells; i++) {
      buf.writeUInt32LE(cursor, off); off += 4;
      cursor += cellLists[i].length;
    }
    buf.writeUInt32LE(cursor, off); off += 4;

    for (let i = 0; i < numCells; i++) {
      const lst = cellLists[i];
      for (let j = 0; j < lst.length; j++) {
        buf.writeUInt32LE(lst[j], off); off += 4;
      }
    }

    fs.writeFileSync(outPath, buf);
    return { bytes: totalBytes, numTris, numCells, totalCellRefs, waterBoxes: this.waterBoxes.length };
  }
}
