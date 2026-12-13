#!/usr/bin/env node
/**
 * Georgia Tech Campus Map Compiler for SM64CoopDX WebGL2 Port
 * Builds the entire Georgia Tech campus + Tech Square + Midtown/Atlanta skyline
 * from OpenStreetMap + USGS 3DEP DEM geodata + handcrafted landmark builders.
 *
 * Outputs:
 *   - gt_campus_gfx.bin (spatial-chunked GPU vertex buffers + 1024x1024 texture atlas)
 *   - gt_campus_col.bin (5m terrain heightfield + 32-bit float 8m spatial-grid collision)
 *   - gt_landmarks.json (landmark warps & named campus buildings for live HUD)
 */
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { CampusBuilder, MAT, SURF, GT_SCALE, earcut } from './geom.mjs';
import { buildTextureAtlas } from './atlas.mjs';
import { buildAllLandmarks } from './landmarks.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const DATA_DIR = args[0] || path.join(__dirname, 'data');
const OUT_DIR  = args[1] || path.resolve(__dirname, '../../web/assets');
fs.mkdirSync(OUT_DIR, { recursive: true });

console.log('Loading OpenStreetMap + USGS 3DEP terrain geodata from:', DATA_DIR);
const tStart = Date.now();

// ============================================================================
// 1. Decode OSM World + USGS 3DEP Terrain Heightfield
// ============================================================================
function decodeZigZag24(buf) {
  const n = buf.length / 3;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const v = buf[i] | (buf[n + i] << 8) | (buf[2 * n + i] << 16);
    out[i] = (v >>> 1) ^ -(v & 1);
  }
  return out;
}

const worldRaw = zlib.gunzipSync(fs.readFileSync(path.join(DATA_DIR, 'world-31fc07fc.v2.bin.gz')));
const hdrLen = worldRaw.readUInt32LE(0);
const world = JSON.parse(worldRaw.subarray(4, 4 + hdrLen).toString('utf8'));
const coords = decodeZigZag24(worldRaw.subarray(4 + hdrLen));
for (let i = 2; i < coords.length; i++) coords[i] += coords[i - 2];

let ptr = 0;
const takeMeters = (cnt) => {
  const res = new Float32Array(cnt);
  for (let i = 0; i < cnt; i++) res[i] = coords[ptr++] * 0.1;
  return res;
};
for (const [list, key] of [[world.buildings, 'r'], [world.roads, 'p'], [world.areas, 'r'], [world.barriers, 'p']]) {
  for (const item of list) {
    item[key] = takeMeters(item[key]);
    if (item.hl) item.hl = item.hl.map(takeMeters);
  }
}
if (world.decks) {
  world.decks.rings = world.decks.rings.map(takeMeters);
  world.decks.h = takeMeters(world.decks.h);
}
world.trees = takeMeters(world.trees);
world.campus = world.campus.map(takeMeters);

// Decode 5m USGS 3DEP terrain DEM
const terrRaw = zlib.gunzipSync(fs.readFileSync(path.join(DATA_DIR, 'terrain-a8b95f59.v2.bin.gz')));
const terrVals = decodeZigZag24(terrRaw);
const tNx = world.terrain.nx, tNz = world.terrain.nz;
const tX0 = world.terrain.x0, tZ0 = world.terrain.z0, tDx = world.terrain.dx;
for (let i = tNx; i < terrVals.length; i++) terrVals[i] += terrVals[i - tNx];
for (let i = 0, s = 0; i < terrVals.length; i++) {
  s = (i % tNx ? s : 0) + terrVals[i];
  terrVals[i] = s * 0.1;
}

// Apply campus terrain grading (Bobby Dodd sunken bowl at -4.85m!)
for (let z = 165; z <= 315; z += tDx) {
  for (let x = 370; x <= 458; x += tDx) {
    const ix = Math.round((x - tX0) / tDx), iz = Math.round((z - tZ0) / tDx);
    if (ix >= 0 && ix < tNx && iz >= 0 && iz < tNz) {
      terrVals[iz * tNx + ix] = Math.min(terrVals[iz * tNx + ix], -4.85);
    }
  }
}

// Extract cropped playable heightfield covering [-1400..1400] x [-1300..1100] (561 x 481)
const C_MINX = -1400, C_MAXX = 1400, C_MINZ = -1300, C_MAXZ = 1100;
const cNx = Math.round((C_MAXX - C_MINX) / tDx) + 1;
const cNz = Math.round((C_MAXZ - C_MINZ) / tDx) + 1;
const cropH = new Float32Array(cNx * cNz);
const groundSurf = new Uint8Array(cNx * cNz); // default SURF.DEFAULT -> fill campus with grass!

const heightAtFull = (x, z) => {
  let fx = (x - tX0) / tDx, fz = (z - tZ0) / tDx;
  fx = Math.max(0, Math.min(tNx - 1.0001, fx));
  fz = Math.max(0, Math.min(tNz - 1.0001, fz));
  const ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz;
  const idx = iz * tNx + ix;
  const h00 = terrVals[idx], h10 = terrVals[idx + 1], h01 = terrVals[idx + tNx], h11 = terrVals[idx + tNx + 1];
  return tx + tz <= 1 ? h00 + (h10 - h00) * tx + (h01 - h00) * tz : h11 + (h01 - h11) * (1 - tx) + (h10 - h11) * (1 - tz);
};

for (let iz = 0; iz < cNz; iz++) {
  const z = C_MINZ + iz * tDx;
  for (let ix = 0; ix < cNx; ix++) {
    const x = C_MINX + ix * tDx;
    cropH[iz * cNx + ix] = heightAtFull(x, z);
    // Default campus ground is lush grass; outer Midtown is concrete/urban
    groundSurf[iz * cNx + ix] = (x > -960 && x < 630 && z > -980 && z < 690) ? SURF.GRASS : SURF.DEFAULT;
  }
}

const heightAt = (x, z) => {
  if (x >= C_MINX && x <= C_MAXX && z >= C_MINZ && z <= C_MAXZ) {
    let fx = (x - C_MINX) / tDx, fz = (z - C_MINZ) / tDx;
    fx = Math.max(0, Math.min(cNx - 1.0001, fx));
    fz = Math.max(0, Math.min(cNz - 1.0001, fz));
    const ix = fx | 0, iz = fz | 0, tx = fx - ix, tz = fz - iz;
    const idx = iz * cNx + ix;
    const h00 = cropH[idx], h10 = cropH[idx + 1], h01 = cropH[idx + cNx], h11 = cropH[idx + cNx + 1];
    return tx + tz <= 1 ? h00 + (h10 - h00) * tx + (h01 - h00) * tz : h11 + (h01 - h11) * (1 - tx) + (h10 - h11) * (1 - tz);
  }
  return heightAtFull(x, z);
};

const B = new CampusBuilder(200);

// Helper: point-in-polygon test
function pointInPoly(px, pz, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i], zi = ring[i + 1], xj = ring[j], zj = ring[j + 1];
    if (((zi > pz) !== (zj > pz)) && (px < (xj - xi) * (pz - zi) / (zj - zi + 1e-12) + xi)) inside = !inside;
  }
  return inside;
}
function isOnCampus(x, z) {
  for (const poly of world.campus) if (pointInPoly(x, z, poly)) return true;
  return false;
}

// ============================================================================
// 2. Build Terrain Mesh (High-res 10m step inside campus+Midtown, 40m outer horizon!)
//    (Note: Collision uses the FULL 5m exact heightfield directly in C!)
// ============================================================================
console.log('Building terrain mesh...');
{
  const stepM = 10; // 10m mesh step inside playable area (smooth hills, crisp vertex normals, fast GPU!)
  const minX = -1360, maxX = 1360, minZ = -1260, maxZ = 1060;
  const gnx = Math.round((maxX - minX) / stepM);
  const gnz = Math.round((maxZ - minZ) / stepM);
  const getNorm = (x, z) => {
    const e = 5.0;
    const gx = heightAt(x + e, z) - heightAt(x - e, z);
    const gz = heightAt(x, z + e) - heightAt(x, z - e);
    const l = Math.hypot(gx, 2 * e, gz);
    return [-gx / l, (2 * e) / l, -gz / l];
  };
  for (let iz = 0; iz < gnz; iz++) {
    const z0 = minZ + iz * stepM, z1 = z0 + stepM;
    for (let ix = 0; ix < gnx; ix++) {
      const x0 = minX + ix * stepM, x1 = x0 + stepM;
      const cx = (x0 + x1) * 0.5, cz = (z0 + z1) * 0.5;
      // Skip directly inside sunken Bobby Dodd grass field (rendered by stadium landmark!)
      if (cx > 372 && cx < 456 && cz > 168 && cz < 310) continue;

      const y00 = heightAt(x0, z0), y10 = heightAt(x1, z0), y01 = heightAt(x0, z1), y11 = heightAt(x1, z1);
      const n00 = getNorm(x0, z0), n10 = getNorm(x1, z0), n01 = getNorm(x0, z1), n11 = getNorm(x1, z1);

      const onCamp = isOnCampus(cx, cz) || (cx > -940 && cx < 610 && cz > -940 && cz < 660);
      const isHighwayCut = (cx > 580 && cx < 680 && cz > -900 && cz < 700);
      let mat = MAT.GRASS, col = 0x5ca63a;
      if (isHighwayCut) { mat = MAT.CONCRETE; col = 0x767c78; }
      else if (!onCamp) { mat = MAT.GRASS; col = 0x6b944e; }
      else {
        // Subtle lush Georgia Tech green modulation across Tech Green & campus lawns
        const warm = Math.sin(cx * 0.015) * Math.cos(cz * 0.015);
        col = warm > 0.25 ? 0x62ae3c : (warm < -0.25 ? 0x529b36 : 0x5ba53a);
      }

      // Two upward-facing triangles (CCW from +Y): (00 -> 01 -> 11) and (00 -> 11 -> 10)
      B.addTri(x0, y00, z0, x0, z0,  x0, y01, z1, x0, z1,  x1, y11, z1, x1, z1, col, mat, 0, 0, 0, { n0: n00, n1: n01, n2: n11 });
      B.addTri(x0, y00, z0, x0, z0,  x1, y11, z1, x1, z1,  x1, y10, z0, x1, z0, col, mat, 0, 0, 0, { n0: n00, n1: n11, n2: n10 });
    }
  }

  // Outer horizon skirt (40m step from playable edge out to [-2400..2800, -2400..2400] so Atlanta hills continue to the fog!)
  const oStep = 60;
  for (let z0 = -2400; z0 < 2400; z0 += oStep) {
    for (let x0 = -2400; x0 < 2800; x0 += oStep) {
      const x1 = x0 + oStep, z1 = z0 + oStep;
      const cx = (x0 + x1) * 0.5, cz = (z0 + z1) * 0.5;
      if (cx > minX && cx < maxX && cz > minZ && cz < maxZ) continue;
      const y00 = heightAtFull(x0, z0), y10 = heightAtFull(x1, z0), y01 = heightAtFull(x0, z1), y11 = heightAtFull(x1, z1);
      B.addTri(x0, y00, z0, x0, z0,  x0, y01, z1, x0, z1,  x1, y11, z1, x1, z1, 0x769464, MAT.GRASS);
      B.addTri(x0, y00, z0, x0, z0,  x1, y11, z1, x1, z1,  x1, y10, z0, x1, z0, 0x769464, MAT.GRASS);
    }
  }
}

// ============================================================================
// 3. Drape Ground Areas (Plazas, Parking Lots, Grass Lawns, Fields, Tracks, Water!)
// ============================================================================
console.log('Draping campus plazas, lawns, fields & parking areas...');
const inPlay = (pts) => {
  for (let i = 0; i < pts.length; i += 2) {
    if (pts[i] >= -1340 && pts[i] <= 1340 && pts[i + 1] >= -1240 && pts[i + 1] <= 1040) return true;
  }
  return false;
};

const areaPriority = {
  lu_commercial: 1, lu_industrial: 1, lu_residential: 1, lu_retail: 1, lu_education: 1, lu_religious: 1,
  campus: 2, wood: 3, grass: 4, dirt: 4, sand: 4, parking: 5, plaza: 6,
  track: 7, pitch: 8, sports: 8, playground: 8, water: 9
};
const sortedAreas = world.areas.filter(ar => inPlay(ar.r)).sort((a, b) => (areaPriority[a.k] || 0) - (areaPriority[b.k] || 0));

const woodPolys = [];
for (const ar of sortedAreas) {
  const k = ar.k;
  // Skip giant campus/landuse blankets (already covered cleanly by our high-res 10m terrain mesh!)
  if (k === 'stadium' || k === 'bridge' || k === 'campus' || k.startsWith('lu_')) continue;
  // Compute centroid
  let cx = 0, cz = 0, m = ar.r.length / 2;
  for (let i = 0; i < ar.r.length; i += 2) { cx += ar.r[i]; cz += ar.r[i + 1]; }
  cx /= m; cz /= m;
  // Skip areas overlapping detailed handcrafted landmarks (Bobby Dodd, Stamps Field, Peters Deck, Campanile, Tech Green)
  if (cx > 358 && cx < 470 && cz > 145 && cz < 330) continue;
  if (cx > -700 && cx < -480 && cz > -295 && cz < -180 && (k === 'pitch' || k === 'track' || k === 'grass')) continue;
  if (cx > 300 && cx < 400 && cz > -135 && cz < 68 && (k === 'pitch' || k === 'parking' || k === 'grass')) continue;
  if (cx > -46 && cx < 46 && cz > -58 && cz < 58 && k === 'grass') continue;
  if (Math.hypot(cx + 78.9, cz - 39.3) < 22 && k === 'water') continue;

  if (k === 'wood') { woodPolys.push(ar.r); continue; }
  let mat = MAT.CONCRETE, col = 0xc8c4ba, yOff = 0.05, surf = SURF.DEFAULT, alpha = 255;
  if (k === 'grass') {
    mat = MAT.GRASS; col = 0x5aa838; yOff = 0.03; surf = SURF.GRASS;
  } else if (k === 'plaza') {
    const isBrick = ar.tg === 'brick' || ar.tg === 'paving_stones';
    mat = isBrick ? MAT.BRICK_WALK : MAT.CONCRETE;
    col = isBrick ? 0xb45c44 : 0xd4cfc4;
    yOff = 0.08;
  } else if (k === 'parking') {
    mat = MAT.ASPHALT; col = 0x4b4e54; yOff = 0.05;
  } else if (k === 'pitch' || k === 'sports') {
    const tg = (ar.tg || ar.n || '').toLowerCase();
    if (tg.includes('tennis') || tg.includes('basketball')) {
      mat = MAT.TENNIS; col = 0x3068aa; yOff = 0.10;
    } else if (tg.includes('baseball') || tg.includes('softball')) {
      mat = MAT.DIRT_TRACK; col = 0xb8764a; yOff = 0.08; surf = SURF.SAND;
    } else {
      mat = MAT.TURF; col = 0x428f3a; yOff = 0.09; surf = SURF.GRASS;
    }
  } else if (k === 'track') {
    mat = MAT.DIRT_TRACK; col = 0xa84634; yOff = 0.08; surf = SURF.SAND;
  } else if (k === 'dirt' || k === 'sand' || k === 'playground') {
    mat = MAT.DIRT_TRACK; col = 0xc8a476; yOff = 0.06; surf = SURF.SAND;
  } else if (k === 'water') {
    mat = MAT.WATER; col = 0x2c9ec0; yOff = 0.10; alpha = 205; surf = SURF.WATER;
  } else continue;

  B.addDrapedPoly(ar.r, ar.hl, heightAt, yOff, col, mat, { alpha, col: false, surf });

  // Mark groundSurf grid for authentic Mario footsteps
  if (surf !== SURF.DEFAULT) {
    let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
    for (let i = 0; i < ar.r.length; i += 2) {
      if (ar.r[i] < minx) minx = ar.r[i]; if (ar.r[i] > maxx) maxx = ar.r[i];
      if (ar.r[i + 1] < minz) minz = ar.r[i + 1]; if (ar.r[i + 1] > maxz) maxz = ar.r[i + 1];
    }
    const ix0 = Math.max(0, Math.floor((minx - C_MINX) / tDx));
    const ix1 = Math.min(cNx - 1, Math.ceil((maxx - C_MINX) / tDx));
    const iz0 = Math.max(0, Math.floor((minz - C_MINZ) / tDx));
    const iz1 = Math.min(cNz - 1, Math.ceil((maxz - C_MINZ) / tDx));
    for (let iz = iz0; iz <= iz1; iz++) {
      const gz = C_MINZ + iz * tDx;
      for (let ix = ix0; ix <= ix1; ix++) {
        const gx = C_MINX + ix * tDx;
        if (pointInPoly(gx, gz, ar.r)) groundSurf[iz * cNx + ix] = surf;
      }
    }
  }
}

// ============================================================================
// 4. Drape Roads, Streets, Sidewalks, Footways, Steps & I-75/I-85 Connector!
// ============================================================================
console.log('Draping 6,800+ roads, walkways, brick paths & crosswalks...');
const roadOrder = {
  motorway: 1, trunk: 1, motorway_link: 1, trunk_link: 1,
  primary: 2, secondary: 2, tertiary: 2, tertiary_link: 2,
  residential: 3, unclassified: 3, service: 3,
  cycleway: 4, pedestrian: 5, footway: 5, path: 5, steps: 6
};
const playRoads = world.roads.filter(rd => inPlay(rd.p) && !rd.tn).sort((a, b) => (roadOrder[a.k] || 3) - (roadOrder[b.k] || 3));

for (const rd of playRoads) {
  const k = rd.k;
  if (k === 'rail') continue;
  let w = Math.max(1.4, (rd.w || 30) * 0.1);
  let mat = MAT.ASPHALT, col = 0x3b3e44, yOff = 0.12, p1 = 0;

  if (k === 'footway' || k === 'path' || k === 'pedestrian') {
    w = Math.min(4.2, Math.max(1.8, w));
    const s = (rd.s || '').toLowerCase();
    if (s === 'brick' || s === 'paving_stones' || s === 'cobblestone') {
      mat = MAT.BRICK_WALK; col = 0xb4563d; yOff = 0.15;
    } else {
      mat = MAT.CONCRETE; col = 0xd6d2c8; yOff = 0.14;
    }
  } else if (k === 'steps') {
    w = Math.min(4.0, Math.max(1.8, w));
    mat = MAT.CONCRETE; col = 0xe0dcd2; yOff = 0.16; p1 = 1;
  } else if (k === 'cycleway') {
    w = Math.max(2.0, Math.min(3.5, w));
    mat = MAT.ASPHALT; col = 0x3e524a; yOff = 0.14;
  } else if (k === 'service') {
    w = Math.min(6.0, Math.max(3.2, w));
    mat = MAT.ASPHALT; col = 0x474b52; yOff = 0.11;
  } else if (k === 'motorway' || k === 'trunk' || k === 'motorway_link') {
    w = Math.max(w, k === 'motorway' ? 14.0 : 8.0);
    mat = MAT.ASPHALT; col = 0x35383e; yOff = 0.10; p1 = 2; // multi-lane dashed highway!
  } else {
    // Primary / secondary / tertiary / residential campus streets (Ferst Dr, Techwood Dr, North Ave, Hemphill, 5th St, 10th St)
    w = Math.max(6.2, Math.min(16.0, w));
    mat = MAT.ASPHALT; col = 0x3a3d44; yOff = 0.12; p1 = 1; // double-yellow centerline!
  }

  // Skip road segments directly on top of Fifth Street Bridge / Bobby Dodd field
  const midIdx = ((rd.p.length / 2) | 0) & ~1;
  const mx = rd.p[midIdx], mz = rd.p[midIdx + 1];
  if (mx > 382 && mx < 446 && mz > 176 && mz < 302) continue;
  if (rd.br && mx > 550 && mx < 705 && (Math.abs(mz + 246) < 35 || Math.abs(mz - 373) < 25 || Math.abs(mz + 760) < 25)) continue;

  B.addRibbon(rd.p, w, heightAt, yOff, col, mat, { p1, col: false, maxSegLen: 10.0 });

  // Add concrete curb/sidewalk edge on main campus streets (Ferst, Techwood, Fowler, North Ave, 5th St)
  if (p1 === 1 && w >= 6.5 && mx > -950 && mx < 980 && mz > -950 && mz < 680) {
    B.addRibbon(rd.p, w + 2.8, heightAt, yOff - 0.03, 0xd4d0c6, MAT.CONCRETE, { col: false, maxSegLen: 10.0 });
  }
}

// ============================================================================
// 5. Build Handcrafted Iconic Georgia Tech Landmarks!
// ============================================================================
console.log('Building handcrafted Georgia Tech iconic landmarks...');
const buildingsById = new Map();
for (const b of world.buildings) {
  buildingsById.set(b.id, { ...b, ring: b.r, name: b.n || '' });
}
const { suppressedIds, landmarkMeta } = buildAllLandmarks(B, heightAt, buildingsById);
// Also suppress child parts whose parent is suppressed
for (const b of world.buildings) {
  if (b.of && suppressedIds.has(b.of)) suppressedIds.add(b.id);
}

// ============================================================================
// 6. Extrude ALL 2,293+ OSM Campus, Tech Square & Surrounding Atlanta Buildings!
// ============================================================================
console.log('Extruding campus & surrounding Atlanta buildings with procedural facade archetypes...');
const namedBuildingsForHud = [];
let bldgCount = 0;

// Deterministic hash from building ID
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) / 4294967296;
}

for (const b of world.buildings) {
  if (suppressedIds.has(b.id)) continue;
  // Skip parent shells if they have explicit parts? Actually in OSM world.bin, hp=1 parents often contain the footprint while parts are towers;
  // check GT Simulator's rule: skip `b.part && b.of` ONLY if parent exists & not tower? No, render parts on top!
  const ring = b.r;
  if (!ring || ring.length < 6) continue;

  let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
  for (let i = 0; i < ring.length; i += 2) {
    const x = ring[i], z = ring[i + 1];
    if (x < minx) minx = x; if (x > maxx) maxx = x;
    if (z < minz) minz = z; if (z > maxz) maxz = z;
  }
  const cx = (minx + maxx) * 0.5, cz = (minz + maxz) * 0.5;
  const inPlayBox = cx >= -1350 && cx <= 1350 && cz >= -1250 && cz <= 1050;
  const h = Math.max(3.2, (b.h || 80) * 0.1);
  const mh = (b.mh || 0) * 0.1;

  // Outside playable box, still keep tall Atlanta Midtown/Downtown skyline towers (>22m) out to 2.5km!
  if (!inPlayBox && (h < 22 || Math.abs(cx) > 2300 || Math.abs(cz) > 2300)) continue;

  // Sample terrain under building footprint (min for deep foundation seating, median for pad!)
  const ys = [];
  for (let i = 0; i < ring.length; i += 2) ys.push(heightAt(ring[i], ring[i + 1]));
  ys.sort((a, c) => a - c);
  const yMin = ys[0];
  const yPad = ys[ys.length >> 1];
  const yBot = mh > 0.5 ? (yPad + mh) : (yMin - 4.5);
  const yTop = yPad + h;
  if (yTop <= yBot + 0.5) continue;

  // Choose authentic Georgia Tech / Atlanta architectural style & color!
  const rnd = hashStr(b.id);
  const name = b.n || '';
  const matTag = (b.bm || '').toLowerCase();
  const typeTag = (b.t || '').toLowerCase();
  const isCampus = !!b.cp;
  const isTall = h >= 32;
  const isParking = /parking|deck/i.test(name) || b.ft === 'K';
  const isGlass = matTag.includes('glass') || b.bg || /biotech|nanotech|ebbs|krone|tsrb|centergy|hotel|tower|square|plaza/i.test(name) || (isTall && !isCampus && rnd > 0.35);
  const isHouse = typeTag === 'house' || typeTag === 'detached' || typeTag === 'residential' || /kappa|sigma|alpha|beta|phi|chi|theta|delta|pi |zeta|frat|sorority/i.test(name);
  const isDorm = /residence hall|apartments|living center|woodruff|glenn|towers|smith|brown|harris|field|hopkins|hanson|howell|caldwell|folk|montag|freeman|fitten|fulmer|hefner|armstrong|maulding|nelson-shell|crecine|zbar/i.test(name);

  let wallMat = MAT.FACADE_BRICK;
  let wallCol = 0xb8523c;
  let roofCol = 0x585d64;
  let roofMat = MAT.ROOF;
  let roofType = b.rs || 'flat';
  let roofH = (b.rh || 0) * 0.1;
  let p1 = 36, p2 = 24, p3 = 0; // floorHeight(dm), bayWidth(dm), windowStyle

  if (isParking) {
    wallMat = MAT.FACADE_STONE;
    wallCol = 0xb8b5ae;
    roofCol = 0x62666c;
    p1 = 32; p2 = 42; p3 = 2; // wide open parking deck bands
  } else if (isGlass) {
    wallMat = MAT.FACADE_GLASS;
    const glassTints = [0x5d89ad, 0x6a96b2, 0x4d7799, 0x769db4, 0x527d8e];
    wallCol = glassTints[Math.floor(rnd * glassTints.length)];
    roofCol = 0x4a525c;
    p1 = 38; p2 = 22; p3 = isTall ? 0 : 1;
  } else if (isHouse) {
    const houseCols = [0xc2543e, 0xd8d0c0, 0xceb892, 0xb64a38, 0xe2dfd4, 0xa85842];
    wallMat = rnd < 0.55 ? MAT.FACADE_BRICK : MAT.FACADE_STONE;
    wallCol = houseCols[Math.floor(rnd * houseCols.length)];
    roofCol = rnd < 0.5 ? 0x434850 : 0x5a463c;
    if (roofType === 'flat' || !roofType) roofType = rnd < 0.65 ? 'gabled' : 'hipped';
    if (roofH < 0.5) roofH = Math.min(4.2, Math.min(maxx - minx, maxz - minz) * 0.24);
    p1 = 32; p2 = 24; p3 = 2;
  } else if (isDorm) {
    const dormCols = [0xb94f3a, 0xc25c42, 0xad4836, 0xc66b4c];
    wallMat = MAT.FACADE_BRICK;
    wallCol = dormCols[Math.floor(rnd * dormCols.length)];
    roofCol = 0x4c5258;
    if (roofType === 'gabled' || roofType === 'hipped') {
      if (roofH < 0.5) roofH = 3.5;
    }
    p1 = 32; p2 = 22; p3 = 2;
  } else if (isCampus) {
    // Classic Georgia Tech academic halls: rich red brick, warm tan brick, or architectural precast limestone!
    if (matTag.includes('concrete') || matTag.includes('stone') || /skiles|architecture|howey|boggs|mason|bunger|love|mrdc|caddell|flag|instructional|hinman/i.test(name)) {
      wallMat = rnd < 0.55 ? MAT.FACADE_STONE : MAT.FACADE_BRICK;
      wallCol = wallMat === MAT.FACADE_STONE ? (rnd < 0.5 ? 0xd2cbc0 : 0xc4beb4) : 0xb8583e;
      p1 = 38; p2 = 28; p3 = 1;
    } else {
      const brickTints = [0xba4f3a, 0xc45e42, 0xb04836, 0xc86b48, 0xa84636];
      wallMat = MAT.FACADE_BRICK;
      wallCol = brickTints[Math.floor(rnd * brickTints.length)];
      p1 = 36; p2 = 26; p3 = rnd < 0.5 ? 0 : 1;
    }
    roofCol = 0x585d64;
  } else {
    // Midtown / West Midtown / Home Park urban buildings
    if (isTall) {
      wallMat = rnd < 0.5 ? MAT.FACADE_GLASS : MAT.FACADE_STONE;
      wallCol = wallMat === MAT.FACADE_GLASS ? 0x5c84a4 : (rnd < 0.75 ? 0xcac5bc : 0xa89888);
      p1 = 38; p2 = 24; p3 = 0;
    } else {
      wallMat = rnd < 0.45 ? MAT.FACADE_BRICK : MAT.FACADE_STONE;
      wallCol = wallMat === MAT.FACADE_BRICK ? 0xb45c46 : 0xc8c2b8;
      p1 = 34; p2 = 26; p3 = 1;
    }
    roofCol = 0x545960;
  }

  // Override with explicit OSM color if vibrant/clean
  if (b.bc && b.bc.startsWith('#') && b.bc.length === 7 && !isGlass) {
    wallCol = b.bc;
  }

  const shouldCol = inPlayBox && !b.part;
  const parapetH = (roofType === 'flat' && h > 7 && isCampus) ? 0.65 : 0;

  B.addExtrudedPoly(ring, b.hl, yBot, yTop, wallCol, wallMat, roofCol, roofMat, {
    p1, p2, p3, roofType, roofH, col: shouldCol, surf: SURF.DEFAULT, parapetH, padY: yPad
  });

  // Add realistic rooftop mechanical penthouse on larger flat-roofed academic & Midtown buildings
  const bw = maxx - minx, bd = maxz - minz;
  if (roofType === 'flat' && bw > 20 && bd > 20 && h > 9 && (!b.hl || b.hl.length === 0) && inPlayBox) {
    const pw = Math.min(bw * 0.34, 16), pd = Math.min(bd * 0.34, 14), ph = Math.min(3.4, h * 0.16);
    if (pointInPoly(cx, cz, ring)) {
      B.addBox(cx, yTop, cz, pw, ph, pd, 0x8a8f94, MAT.FACADE_METAL, { col: shouldCol, topColor: 0x62676d, topMat: MAT.ROOF });
    }
  }

  if (name && inPlayBox && isCampus && !b.part) {
    namedBuildingsForHud.push({ n: name, x: Math.round(cx), z: Math.round(cz), r: Math.round(Math.max(bw, bd) * 0.55) });
  }
  bldgCount++;
}

// ============================================================================
// 7. Barriers (Retaining Walls, Brick Walls, Fences, Hedges!)
// ============================================================================
console.log('Adding campus walls, fences & hedges...');
for (const ba of world.barriers) {
  if (!inPlay(ba.p)) continue;
  const k = ba.k;
  const h = k === 'retaining_wall' ? 2.2 : (k === 'wall' ? 1.8 : (k === 'hedge' ? 1.2 : 1.5));
  const w = k === 'hedge' ? 0.9 : (k === 'fence' ? 0.18 : 0.45);
  const mat = k === 'hedge' ? MAT.FOLIAGE : (k === 'fence' ? MAT.SOLID : MAT.FACADE_STONE);
  const col = k === 'hedge' ? 0x3b7430 : (k === 'fence' ? 0x383e44 : 0xafa99c);
  for (let i = 0; i < ba.p.length - 2; i += 2) {
    const x0 = ba.p[i], z0 = ba.p[i + 1], x1 = ba.p[i + 2], z1 = ba.p[i + 3];
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (len < 0.3) continue;
    const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5;
    const yaw = Math.atan2(z1 - z0, x1 - x0);
    B.addBox(mx, heightAt(mx, mz) - 0.4, mz, len, h + 0.4, w, col, mat, { yaw, col: true });
  }
}

// ============================================================================
// 8. Trees (All mapped campus trees + campus groves!)
// ============================================================================
console.log('Planting stylized Georgia Tech campus trees...');
let treeCount = 0;
// Avoid placing trees inside Bobby Dodd field, Stamps Field, Tech Green open center lawn, or I-75/85
const isTreeBlocked = (x, z) => {
  if (x > -34 && x < 40 && z > -48 && z < 48) return true; // Keep central Tech Green open lawn sunny & crisp!
  if (x > 335 && x < 495 && z > 105 && z < 350) return true; // Bobby Dodd Stadium
  if (x > -700 && x < -480 && z > -295 && z < -180) return true; // Stamps Field
  if (x > 575 && x < 670 && z > -800 && z < 600) return true; // Connector highway
  if (x > 190 && x < 320 && z > -400 && z < -275) return true; // Russ Chandler field
  return false;
};

for (let i = 0; i < world.trees.length; i += 2) {
  const x = world.trees[i], z = world.trees[i + 1];
  if (x < -1200 || x > 1150 || z < -1100 || z > 850) continue;
  if (isTreeBlocked(x, z)) continue;
  const s = 0.85 + (Math.sin(i * 1.7) * 0.5 + 0.5) * 0.45;
  B.addTree(x, heightAt(x, z), z, s, i);
  treeCount++;
}

// Plant signature rows of trees framing Tech Green & Skiles Walkway (matching ramblin_shot1.png!)
const techGreenBorderTrees = [
  // Along East side of Tech Green (facing CULC, visible in ramblin_shot1.png!)
  [44, -46], [45, -34], [46, -22], [45, -10], [45, 2], [46, 14], [45, 26], [45, 38], [44, 50],
  // Along West & North edge of Tech Green
  [-44, -40], [-44, -22], [-46, -4], [-44, 16], [-44, 34], [-42, 50],
  [-26, -54], [-8, -55], [10, -55], [28, -54],
  // Along Tech Tower lawn & Freshman Hill!
  [215, 274], [225, 282], [268, 280], [282, 268], [488, 210], [492, 240], [490, 272],
  [512, 165], [510, 190], [505, 115], [472, -10], [465, -45], [468, -85],
];
for (let i = 0; i < techGreenBorderTrees.length; i++) {
  const [tx, tz] = techGreenBorderTrees[i];
  B.addTree(tx, heightAt(tx, tz), tz, 0.9 + (i % 3) * 0.14, 5000 + i);
  treeCount++;
}

// Fill campus wooded areas with dense groves (deterministic grid jitter)
for (let wIdx = 0; wIdx < woodPolys.length; wIdx++) {
  const poly = woodPolys[wIdx];
  let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
  for (let i = 0; i < poly.length; i += 2) {
    if (poly[i] < minx) minx = poly[i]; if (poly[i] > maxx) maxx = poly[i];
    if (poly[i + 1] < minz) minz = poly[i + 1]; if (poly[i + 1] > maxz) maxz = poly[i + 1];
  }
  for (let gz = minz + 4; gz < maxz - 4; gz += 12) {
    for (let gx = minx + 4; gx < maxx - 4; gx += 12) {
      const jx = gx + Math.sin(gx * 0.7 + gz * 1.3) * 3.5;
      const jz = gz + Math.cos(gx * 1.1 - gz * 0.9) * 3.5;
      if (isTreeBlocked(jx, jz) || !pointInPoly(jx, jz, poly)) continue;
      B.addTree(jx, heightAt(jx, jz), jz, 0.85 + ((wIdx + gx) % 3) * 0.18, 9000 + treeCount);
      treeCount++;
    }
  }
}

// ============================================================================
// 9. Campus Streetscape Props (Lamp Posts, Benches, Traffic Signals, Flagpoles!)
// ============================================================================
console.log('Placing campus lamp posts, benches & traffic signals...');
let propCount = 0;
const addLampPost = (x, z) => {
  const y = heightAt(x, z);
  B.addCylinder(x, y, z, 0.14, 0.08, 4.4, 6, 0x22262c, MAT.SOLID, { col: true });
  B.addCylinder(x, y + 4.35, z, 0.24, 0.20, 0.55, 6, 0xfff2cc, MAT.EMISSIVE, { p1: 200, col: false });
  propCount++;
};

for (const pr of world.props) {
  const x = pr.x * 0.1, z = pr.z * 0.1;
  if (x < -1050 || x > 1050 || z < -1000 || z > 750) continue;
  const y = heightAt(x, z);
  if (pr.k === 'lamp') {
    addLampPost(x, z);
  } else if (pr.k === 'bench') {
    B.addBox(x, y + 0.42, z, 1.8, 0.12, 0.58, 0x8b5a2b, MAT.WOOD, { col: true });
    B.addBox(x, y + 0.68, z - 0.26, 1.8, 0.42, 0.10, 0x7c4e24, MAT.WOOD, { col: false });
    propCount++;
  } else if (pr.k === 'signal') {
    B.addCylinder(x, y, z, 0.16, 0.12, 5.8, 6, 0x2a2e34, MAT.SOLID, { col: true });
    B.addBox(x, y + 5.2, z, 0.42, 1.15, 0.42, 0x202428, MAT.SOLID, { col: false });
    B.addBox(x, y + 5.55, z + 0.22, 0.24, 0.24, 0.06, 0xff3b30, MAT.EMISSIVE, { p1: 230, col: false });
    B.addBox(x, y + 4.88, z + 0.22, 0.24, 0.24, 0.06, 0x34c759, MAT.EMISSIVE, { p1: 230, col: false });
    propCount++;
  } else if (pr.k === 'flagpole') {
    B.addCylinder(x, y, z, 0.14, 0.07, 13.5, 6, 0xdce0e4, MAT.SOLID, { p1: 200, col: true });
    B.addBox(x + 1.3, y + 11.4, z, 2.5, 1.5, 0.08, 0xeaaa00, MAT.SOLID, { col: false });
    propCount++;
  }
}

// Add iconic campus pedestrian lamp posts along Tech Green, Skiles Walkway & Tech Tower!
for (let lz = -48; lz <= 52; lz += 14) {
  addLampPost(42.5, lz);
  addLampPost(-42.5, lz);
}
for (let lx = 55; lx <= 215; lx += 18) addLampPost(lx, 68); // Skiles Walkway!
for (let lx = 210; lx <= 275; lx += 16) addLampPost(lx, 266); // Tech Tower front!

// ============================================================================
// 10. Generate 1024x1024 Texture Atlas & Pack Binary Outputs!
// ============================================================================
console.log('Generating 1024x1024 procedural campus atlas...');
const atlas = buildTextureAtlas();

console.log('Packing gt_campus_gfx.bin & gt_campus_col.bin...');
const gfxStats = B.writeGfxBinary(path.join(OUT_DIR, 'gt_campus_gfx.bin'), atlas.data, atlas.width, atlas.height);
const colStats = B.writeColBinary(
  path.join(OUT_DIR, 'gt_campus_col.bin'),
  { x0: C_MINX, z0: C_MINZ, dx: tDx, nx: cNx, nz: cNz, heights: cropH },
  groundSurf
);

// Write gt_landmarks.json for the web HUD (landmark fast-travel + live zone detection)
fs.writeFileSync(
  path.join(OUT_DIR, 'gt_landmarks.json'),
  JSON.stringify({
    scale: GT_SCALE,
    spawn: landmarkMeta[0],
    landmarks: landmarkMeta,
    buildings: namedBuildingsForHud
  }, null, 2)
);

const elapsed = ((Date.now() - tStart) / 1000).toFixed(2);
console.log(`\n=== Georgia Tech Campus Build Complete in ${elapsed}s ===`);
console.log(`  Buildings extruded: ${bldgCount} (+ ${suppressedIds.size} custom landmark overrides)`);
console.log(`  Trees planted:      ${treeCount}`);
console.log(`  Streetscape props:  ${propCount}`);
console.log(`  gt_campus_gfx.bin:  ${(gfxStats.bytes / 1048576).toFixed(2)} MB (${gfxStats.opaqueTris} opaque tris, ${gfxStats.transTris} trans tris, ${gfxStats.opaqueChunks}+${gfxStats.transChunks} chunks)`);
console.log(`  gt_campus_col.bin:  ${(colStats.bytes / 1048576).toFixed(2)} MB (${colStats.numTris} col tris, ${colStats.numCells} grid cells, ${colStats.totalCellRefs} cell refs, ${colStats.waterBoxes} water boxes)`);
console.log(`  gt_landmarks.json:  ${landmarkMeta.length} warp landmarks, ${namedBuildingsForHud.length} named buildings`);
