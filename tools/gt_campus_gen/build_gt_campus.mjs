import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT_BIN = path.resolve(DIR, '..', '..', 'assets', 'gt_campus_custom.bin');

// ============================================================================
// 1. Minimal Browser/Canvas Environment for Procedural GT Campus Builders
// ============================================================================
class MockCtx2D {
  constructor(canvas) {
    this.canvas = canvas;
    this.fillStyle = '#000';
    this.strokeStyle = '#000';
    this.font = '16px sans-serif';
    this.textAlign = 'left';
    this.textBaseline = 'alphabetic';
    this.lineWidth = 1;
    this.globalAlpha = 1;
    this.globalCompositeOperation = 'source-over';
  }
  save() {} restore() {} scale() {} translate() {} rotate() {} transform() {} setTransform() {}
  clearRect() {} fillRect() {} strokeRect() {} beginPath() {} closePath() {}
  moveTo() {} lineTo() {} arc() {} arcTo() {} ellipse() {} rect() {} roundRect() {}
  quadraticCurveTo() {} bezierCurveTo() {} fill() {} stroke() {} clip() {}
  fillText() {} strokeText() {}
  measureText(txt) { return { width: String(txt).length * 9, actualBoundingBoxAscent: 12, actualBoundingBoxDescent: 3 }; }
  createLinearGradient() { return { addColorStop() {} }; }
  createRadialGradient() { return { addColorStop() {} }; }
  getImageData(x, y, w, h) { return { data: new Uint8ClampedArray(w * h * 4), width: w, height: h }; }
  putImageData() {} drawImage() {}
}
class MockCanvas {
  constructor(w = 256, h = 256) { this.width = w; this.height = h; this.style = {}; this._ctx = null; }
  getContext(t) { return t === '2d' ? (this._ctx ||= new MockCtx2D(this)) : null; }
  addEventListener() {} removeEventListener() {}
}

globalThis.OffscreenCanvas = MockCanvas;
globalThis.HTMLCanvasElement = MockCanvas;
globalThis.window = globalThis;
globalThis.self = globalThis;
globalThis.innerWidth = 1280;
globalThis.innerHeight = 720;
globalThis.devicePixelRatio = 1;
globalThis.rbGone = (e) => { throw e; };
globalThis.location = new URL('https://ramblin-ten.vercel.app/?q=high');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.addEventListener = () => {};
globalThis.removeEventListener = () => {};
globalThis.requestAnimationFrame = () => 0;
globalThis.document = {
  hidden: false,
  body: { appendChild() {} },
  documentElement: { style: {} },
  createElement(tag) {
    if (tag === 'canvas') return new MockCanvas();
    return { style: {}, classList: { add() {}, remove() {}, toggle() {} }, appendChild() {}, setAttribute() {}, addEventListener() {}, remove() {} };
  },
  createElementNS(ns, tag) { return this.createElement(tag); },
  getElementById(id) {
    if (id === 'pack') return { textContent: JSON.stringify({ files: [{ name: 'world.bin.gz', bytes: 482206 }, { name: 'terrain.bin.gz', bytes: 474487 }] }) };
    return null;
  },
  addEventListener() {},
  removeEventListener() {},
};
globalThis.fetch = async (url) => {
  const s = String(url);
  if (s.includes('world') && s.endsWith('.gz')) return new Response(fs.readFileSync(path.join(DIR, 'world.bin.gz')), { status: 200 });
  if (s.includes('terrain') && s.endsWith('.gz')) return new Response(fs.readFileSync(path.join(DIR, 'terrain.bin.gz')), { status: 200 });
  throw new Error('Unexpected fetch: ' + s);
};

// ============================================================================
// 2. Procedural 64x64 RGBA32 Campus Architectural & Surface Detail Textures
// ============================================================================
// Material IDs:
// 0 = MAT_SOLID (untextured lit vertex color)
// 1 = MAT_GRASS
// 2 = MAT_TURF
// 3 = MAT_ROAD
// 4 = MAT_PAVING (brick/stone walkways)
// 5 = MAT_WATER
// 6 = MAT_FACADE_BRICK_WIN
// 7 = MAT_FACADE_CURTAIN_WALL
// 8 = MAT_FACADE_CONCRETE_WIN
// 9 = MAT_PARKING_DECK
const MAT_SOLID = 0;
const MAT_GRASS = 1;
const MAT_TURF = 2;
const MAT_ROAD = 3;
const MAT_PAVING = 4;
const MAT_WATER = 5;
const MAT_FACADE_BRICK_WIN = 6;
const MAT_FACADE_CURTAIN_WALL = 7;
const MAT_FACADE_CONCRETE_WIN = 8;
const MAT_PARKING_DECK = 9;
const NUM_TEXTURES = 9;

function hash2(x, y, seed = 1) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 2654435761);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function clampByte(v) { return v < 0 ? 0 : v > 255 ? 255 : (v | 0); }

function generateTextures() {
  const textures = [];
  for (let m = 1; m <= NUM_TEXTURES; m++) {
    const buf = new Uint8Array(64 * 64 * 4);
    for (let y = 0; y < 64; y++) {
      for (let x = 0; x < 64; x++) {
        const i = (y * 64 + x) * 4;
        const n1 = hash2(x, y, m * 17 + 3);
        const n2 = hash2(x >> 1, y >> 1, m * 31 + 7);
        const n3 = hash2(x >> 2, y >> 2, m * 53 + 11);
        let r = 255, g = 255, b = 255, a = 255;

        if (m === MAT_GRASS) {
          // Organic grass blades & soft clover patches (neutral-bright so vertex color sets exact green)
          const v = 0.88 + 0.14 * n1 + 0.08 * (n2 - 0.5) + 0.06 * (n3 - 0.5);
          r = clampByte(v * 246);
          g = clampByte(v * 255);
          b = clampByte(v * 236);
        } else if (m === MAT_TURF) {
          // Mowing stripes + synthetic turf grain
          const stripe = ((x >> 4) & 1) ? 1.04 : 0.92;
          const line = (y === 0 || y === 63) ? 1.25 : 1.0;
          const v = stripe * line * (0.94 + 0.10 * n1);
          r = clampByte(v * 245);
          g = clampByte(v * 255);
          b = clampByte(v * 242);
        } else if (m === MAT_ROAD) {
          // Asphalt aggregate grain + subtle center/edge lane wear
          const grain = 0.88 + 0.18 * n1 + 0.06 * (n2 - 0.5);
          r = clampByte(grain * 248);
          g = clampByte(grain * 248);
          b = clampByte(grain * 252);
        } else if (m === MAT_PAVING) {
          // Running-bond brick / stone pavers (8 rows of 8px, 16px bricks staggered)
          const row = y >> 3;
          const bx = (x + (row & 1 ? 8 : 0)) & 15;
          const by = y & 7;
          const isMortar = (by === 0 || bx === 0);
          if (isMortar) {
            r = 218; g = 212; b = 202;
          } else {
            const bVar = 0.90 + 0.16 * hash2((x + (row & 1 ? 8 : 0)) >> 4, row, 99) + 0.06 * (n1 - 0.5);
            r = clampByte(bVar * 255);
            g = clampByte(bVar * 246);
            b = clampByte(bVar * 240);
          }
        } else if (m === MAT_WATER) {
          // Shimmering water caustics
          const wave = Math.sin((x / 64) * Math.PI * 4 + Math.cos((y / 64) * Math.PI * 4) * 1.5) * 0.5 + 0.5;
          const wave2 = Math.cos(((x + y) / 64) * Math.PI * 6) * 0.5 + 0.5;
          const c = 0.82 + 0.22 * wave + 0.12 * wave2;
          r = clampByte(c * 215);
          g = clampByte(c * 242);
          b = clampByte(Math.min(255, c * 260));
        } else if (m === MAT_FACADE_BRICK_WIN) {
          // 1 bay (64x64 = 3.2m wide x 3.8m storey):
          // Brick running bond around a classic collegiate double-hung white-trimmed window!
          const inWinX = x >= 15 && x <= 48;
          const inWinY = y >= 13 && y <= 50;
          const isSill = (x >= 13 && x <= 50 && (y === 51 || y === 52));
          const isLintel = (x >= 13 && x <= 50 && (y >= 10 && y <= 12));
          if (isSill || isLintel) {
            // Cast limestone sill & lintel
            const sv = 0.94 + 0.08 * n1;
            r = clampByte(238 * sv); g = clampByte(232 * sv); b = clampByte(218 * sv);
          } else if (inWinX && inWinY) {
            const isFrame = (x <= 16 || x >= 47 || y <= 14 || y >= 49 || x === 31 || x === 32 || y === 31 || y === 32);
            if (isFrame) {
              // Crisp white/cream sash & mullions
              r = 240; g = 238; b = 230;
            } else {
              // Deep architectural glass pane with sky reflection gradient & subtle curtain warmth
              const gy = (y - 15) / 34;
              const skyRefl = 0.34 + 0.20 * (1.0 - gy) + 0.06 * n2;
              r = clampByte(skyRefl * 155);
              g = clampByte(skyRefl * 188);
              b = clampByte(skyRefl * 225);
            }
          } else {
            // Running-bond brick courses (16 courses per storey = 4px high, 12px wide)
            const row = y >> 2;
            const bx = (x + (row & 1 ? 6 : 0)) % 12;
            const by = y & 3;
            if (by === 0 || bx === 0) {
              // Mortar joint (tinted slightly lighter/neutral)
              r = 214; g = 208; b = 198;
            } else {
              const bv = 0.88 + 0.20 * hash2(Math.floor((x + (row & 1 ? 6 : 0)) / 12), row, 301) + 0.06 * (n1 - 0.5);
              r = clampByte(bv * 255);
              g = clampByte(bv * 248);
              b = clampByte(bv * 244);
            }
          }
        } else if (m === MAT_FACADE_CURTAIN_WALL) {
          // Glass curtain wall (64x64 = 3.6m bay x 4.0m storey): aluminum mullions + spandrel band + reflective glass
          const isSpandrel = (y < 10 || y >= 56);
          const isMullion = (x <= 2 || x >= 61 || x === 31 || x === 32 || y === 10 || y === 55);
          if (isMullion) {
            r = 215; g = 220; b = 226;
          } else if (isSpandrel) {
            r = 128; g = 142; b = 158;
          } else {
            const gy = (y - 11) / 44;
            const refl = 0.72 + 0.26 * (1.0 - gy) + 0.05 * Math.sin((x / 64) * Math.PI * 2);
            r = clampByte(refl * 210);
            g = clampByte(refl * 234);
            b = clampByte(Math.min(255, refl * 255));
          }
        } else if (m === MAT_FACADE_CONCRETE_WIN) {
          // Architectural precast concrete / modern academic wall with ribbon window
          const inWinY = (y >= 16 && y <= 45);
          const inWinX = (x >= 6 && x <= 57);
          const isJoint = (x === 0 || y === 0 || y === 63);
          if (inWinX && inWinY) {
            const isMullion = (x <= 7 || x >= 56 || x === 22 || x === 41 || y <= 17 || y >= 44);
            if (isMullion) {
              r = 185; g = 190; b = 196;
            } else {
              const gy = (y - 18) / 26;
              const gVal = 0.38 + 0.22 * (1.0 - gy);
              r = clampByte(gVal * 170);
              g = clampByte(gVal * 205);
              b = clampByte(gVal * 235);
            }
          } else if (isJoint) {
            r = 195; g = 193; b = 188;
          } else {
            const cv = 0.93 + 0.10 * n1 + 0.05 * (n2 - 0.5);
            r = clampByte(cv * 252);
            g = clampByte(cv * 250);
            b = clampByte(cv * 246);
          }
        } else if (m === MAT_PARKING_DECK) {
          // Open parking deck level: precast spandrel parapet below + dark open shaded bay above + column
          const isCol = (x <= 5 || x >= 58);
          const isSpandrel = (y >= 38 && y <= 61);
          const isReveal = (y === 38 || y === 62 || y === 63);
          if (isCol || isSpandrel) {
            const cv = isReveal ? 0.78 : (0.93 + 0.09 * n1);
            r = clampByte(cv * 248);
            g = clampByte(cv * 245);
            b = clampByte(cv * 238);
          } else {
            // Shaded open parking bay interior
            r = 76; g = 80; b = 88;
          }
        }

        buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = a;
      }
    }
    textures.push(buf);
  }
  return textures;
}

// ============================================================================
// 3. Land-Cover Rasterizer for `ground:tile:*` & `ground:outer` (from world.areas)
// ============================================================================
function buildLandCoverGrid(world) {
  const X0 = -2450, Z0 = -2750, X1 = 3700, Z1 = 2680, CELL = 3.0;
  const NX = Math.ceil((X1 - X0) / CELL);
  const NZ = Math.ceil((Z1 - Z0) / CELL);
  // Cover classes:
  // 0 = outer rolling hills / forest-urban blend
  // 1 = urban Midtown ground
  // 2 = campus lawn / lush quad grass
  // 3 = park / woodland deep green
  // 4 = athletic pitch (emerald turf)
  // 5 = running track (terracotta)
  // 6 = brick / stone plaza
  // 7 = parking / concrete apron
  // 8 = water (fountain / pond / lake)
  // 9 = sand / baseball infield
  const grid = new Uint8Array(NX * NZ);

  function fillRings(rings, val) {
    let minZ = Infinity, maxZ = -Infinity;
    for (const r of rings) {
      for (let i = 1; i < r.length; i += 2) {
        if (r[i] < minZ) minZ = r[i];
        if (r[i] > maxZ) maxZ = r[i];
      }
    }
    const j0 = Math.max(0, Math.floor((minZ - Z0) / CELL));
    const j1 = Math.min(NZ - 1, Math.ceil((maxZ - Z0) / CELL));
    const xs = [];
    for (let j = j0; j <= j1; j++) {
      const z = Z0 + (j + 0.5) * CELL;
      xs.length = 0;
      for (const r of rings) {
        const n = r.length >> 1;
        for (let a = 0, b = n - 1; a < n; b = a++) {
          const za = r[a * 2 + 1], zb = r[b * 2 + 1];
          if ((za > z) !== (zb > z)) {
            xs.push(r[a * 2] + ((z - za) / (zb - za)) * (r[b * 2] - r[a * 2]));
          }
        }
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const i0 = Math.max(0, Math.ceil((xs[k] - X0) / CELL - 0.5));
        const i1 = Math.min(NX - 1, Math.floor((xs[k + 1] - X0) / CELL - 0.5));
        const rowOff = j * NX;
        for (let i = i0; i <= i1; i++) grid[rowOff + i] = val;
      }
    }
  }

  // Base core urban vs outer forest
  const [cx0, cz0, cx1, cz1] = world.core;
  fillRings([Float32Array.of(cx0, cz0, cx1, cz0, cx1, cz1, cx0, cz1)], 1);
  // Georgia Tech Campus polygon -> lush campus lawn base!
  for (const ring of world.campus) fillRings([ring], 2);

  // Layer OSM areas in priority order
  const areaOrder = [
    ['lu_residential', 1], ['lu_commercial', 1], ['lu_retail', 1], ['lu_industrial', 7],
    ['wood', 3], ['park', 2], ['grass', 2], ['meadow', 2], ['garden', 2],
    ['parking', 7], ['plaza', 6], ['pedestrian', 6],
    ['sports', 4], ['pitch', 4], ['stadium', 6], ['track', 5],
    ['sand', 9], ['playground', 9], ['water', 8],
  ];
  const byKind = new Map(areaOrder);
  for (const pass of [1, 2, 3, 7, 6, 4, 5, 9, 8]) {
    for (const a of world.areas) {
      const cls = byKind.get(a.kind);
      if (cls !== pass) continue;
      const rings = a.holes ? [a.ring, ...a.holes] : [a.ring];
      fillRings(rings, cls);
    }
  }

  // sRGB palette for each cover class
  const PALETTE = [
    [82, 114, 68],   // 0 outer rolling Georgia forest/hills
    [134, 138, 128], // 1 urban Midtown ground
    [104, 152, 74],  // 2 Georgia Tech campus lawn green
    [68, 112, 54],   // 3 woodland / Piedmont Park trees
    [76, 156, 72],   // 4 athletic pitch emerald turf
    [184, 98, 74],   // 5 running track terracotta
    [188, 174, 156], // 6 warm stone / brick campus plaza
    [118, 120, 124], // 7 parking / asphalt apron
    [58, 126, 172],  // 8 reflecting water / pond / Lake Clara Meer
    [204, 182, 138], // 9 sand / baseball infield
  ];

  return {
    sample(x, z) {
      const i = Math.floor((x - X0) / CELL);
      const j = Math.floor((z - Z0) / CELL);
      const cls = (i >= 0 && i < NX && j >= 0 && j < NZ) ? grid[j * NX + i] : 0;
      const base = PALETTE[cls];
      // Organic world-space FBM variation so ground never looks flat
      const n = (Math.sin(x * 0.045 + z * 0.031) * 0.5 + Math.cos(x * 0.13 - z * 0.11) * 0.5) * 0.07;
      const mul = 1.0 + n;
      const mat = (cls === 8) ? MAT_WATER
                : (cls === 4) ? MAT_TURF
                : (cls === 6) ? MAT_PAVING
                : (cls === 7 || cls === 1) ? MAT_ROAD
                : MAT_GRASS;
      return {
        r: clampByte(base[0] * mul),
        g: clampByte(base[1] * mul),
        b: clampByte(base[2] * mul),
        mat,
        cls,
      };
    }
  };
}

// ============================================================================
// 4. Exact `G_PACKED_NORMALS_EXT` Octahedral Normal Encoder for sm64coopdx
// ============================================================================
function packOctNormal(nx, ny, nz) {
  let len = Math.abs(nx) + Math.abs(ny) + Math.abs(nz);
  if (len < 1e-6) { nx = 0; ny = 1; nz = 0; len = 1; }
  let ax = Math.round((Math.abs(nx) / len) * 127);
  let ay = Math.round((Math.abs(ny) / len) * 127);
  if (ax + ay > 127) {
    if (ax > ay) ax = 127 - ay;
    else ay = 127 - ax;
  }
  const az = 127 - ax - ay;
  let ux = ax, uy = ay;
  if (nz < 0 && az > 0) {
    ux = ax ^ 0x7F;
    uy = ay ^ 0x7F;
  }
  const xo = (ux & 0x7F) | (nx < 0 && ax > 0 ? 0x80 : 0);
  const yo = (uy & 0x7F) | (ny < 0 && ay > 0 ? 0x80 : 0);
  return ((xo << 8) | yo) >>> 0;
}

function linToSrgbByte(c) {
  if (c <= 0) return 0;
  if (c >= 1) return 255;
  return clampByte(Math.round(Math.pow(c, 1.0 / 2.2) * 255));
}

// ============================================================================
// 5. Run Full GT Simulator World + All 76 Landmarks + Trees + Props
// ============================================================================
console.log('Loading GT Simulator modules...');
const THREE = await import('./three-BUNLGHZA.js');
const KX = await import('./c-KX4LYW6S.js');
const SQ = await import('./c-SQGY7JPH.js');

const LANDMARK_FILES = [
  ['./c-THUIOWFS.js', ['tech_tower','culc','tech_green','coda','scheller_tower','crosland_pg','student_center','campanile','wreck_home','crc']],
  ['./c-D77RLLBX.js', ['stamps_field','klaus','ece','bobby_dodd','tech_square','tsrb_centergy','taco_bell','frat_row','nav','brittain']],
  ['./c-N4RFDK45.js', ['west_village','boa_plaza','sq5','student_apts','campus_apts','exhibition_hall','ferst_center','mccamish','freshman_hill','connector']],
  ['./c-KVR33YGC.js', ['fifth_street_bridge','peters_deck','peterson_hall','divine_nine','new_towers','gt_signs','mercedes_benz','skyline','skyline_downtown','fox_theatre']],
  ['./c-6D5VLHON.js', ['academy_of_medicine','biltmore','russ_chandler','skiles','dm_smith','ncr','publix_block','olympic_cauldron','aerospace','coca_cola']],
  ['./c-3VSIPKD7.js', ['energy_plant','wm_star_metals','wm_interlock','wm_provisions','wm_king_plow','atlantic_station','beltline','beltline_ne','ponce_krog','piedmont_park']],
  ['./c-4LI2OCHA.js', ['scc','kendeda','sculptures','bunger_henry','mason','computing_quad','science_halls','rich_hinman','architecture','hill_halls']],
  ['./c-7IX42ERG.js', ['biotech_quad','engineering_west','marta','interiors','gtpd_hq','hemphill_14th']],
];

const world = await KX.H('./data/', () => {});
const landCover = buildLandCoverGrid(world);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.3, 15000);

const colliders = [];
const collide = {
  addPolygon(ring, opts = {}) {
    colliders.push({
      ring: Float32Array.from(ring),
      holes: opts.holes ? opts.holes.map(h => Float32Array.from(h)) : null,
      top: opts.top ?? 1e4,
      bottom: opts.bottom ?? -1e4,
      id: opts.id ?? '',
      walkable: opts.walkable !== false,
      rise: opts.rise || null,
    });
    return colliders.length - 1;
  },
  addCircle(x, z, r, opts = {}, segs = 10) {
    const ring = new Float32Array(segs * 2);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      ring[i * 2] = x + Math.cos(a) * r;
      ring[i * 2 + 1] = z + Math.sin(a) * r;
    }
    return this.addPolygon(ring, opts);
  },
  addBox(x, z, hw, hd, angle, opts = {}) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const ring = new Float32Array(8);
    [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].forEach(([vx, vz], i) => {
      ring[i * 2] = x + vx * c + vz * s;
      ring[i * 2 + 1] = z - vx * s + vz * c;
    });
    return this.addPolygon(ring, opts);
  },
  remove(id) {
    for (let i = colliders.length - 1; i >= 0; i--) {
      if (colliders[i].id === id) colliders.splice(i, 1);
    }
  },
  groundAt(x, z) { return world.terrain.heightAt(x, z); },
  resolve() { return 0; },
  segmentHit() { return 1; },
  shapesAt() { return []; },
  forEach(fn) { colliders.forEach(fn); },
  get count() { return colliders.length; },
};

const Nt = -84.39733, Ft = 111320 * Math.cos(33.77466 * Math.PI / 180), Ut = 110574;
const ctx = {
  THREE,
  params: new URLSearchParams('q=high'),
  renderer: {
    compile() {}, initTexture() {}, render() {}, setRenderTarget() {}, getRenderTarget: () => null,
    capabilities: { isWebGL2: true, maxTextures: 16, getMaxAnisotropy: () => 8 },
    info: { render: {}, memory: {} }, getContext: () => ({}),
  },
  scene, camera, canvas: new MockCanvas(1280, 720),
  U: KX.g,
  look: {
    litMaterial: KX.j, unlitMaterial: KX.k, depthMaterial: KX.l,
    lin: KX.c, linV: KX.d, GT: KX.e, sunPosition: KX.m, GLSL_LOOK: KX.i, GLSL_COMMON: KX.h,
  },
  utils: { mergeGeometries: THREE.mergeGeometries },
  world, terrain: world.terrain, heightAt: world.terrain.heightAt,
  proj: (lat, lon) => [(lon - Nt) * Ft, -(lat - 33.77466) * Ut],
  unproj: (x, z) => [33.77466 - z / Ut, Nt + x / Ft],
  collide,
  input: { held: () => false, pressed: () => false, showButton() {}, move: { x: 0, y: 0 }, look: { dx: 0, dy: 0 }, state: { touch: false, enabled: true, locked: false } },
  audio: { ac: null, out: null, amb: null, volume: 0.8, setVolume() {}, setAmbience() {} },
  ui: { prompt() {}, toast() {}, hasMenus: false, addPanel() {}, menu: null },
  save: { get: (k, d) => d, set() {} },
  isTouch: false,
  quality: { trees: 'full', detail: 1, details: 'high', shadows: 'high', drawDist: 4000, lod: 1 },
  graphics: { quality: 'high' },
  clock: { hour: 15.0, speed: 0, paused: true, prevHour: 15.0 },
  state: 'play', frame: 0, time: 0, dt: 0.016, errors: [],
  suppress: new Set(), named: new Set(), minorIds: new Set(),
  treeless: [[1400,2231,2114,2252],[1400,2102,2108,2123],[2102,2102,2134,2252]].map(([a,b,c,d]) => Float32Array.of(a,b,c,b,c,d,a,d)),
  landmarks: new Map(), anchors: {}, markers: new Map(), layers: new Map(), cameraDrivers: {}, camOverride: null,
  avatar: { pos: new THREE.Vector3(0, 0, 0), vel: new THREE.Vector3(), yaw: Math.PI / 2, camYaw: Math.PI / 2, camPitch: -0.15, mode: 'walk', modes: new Map(), setMode() {} },
  interact: { add(x) { return x; }, remove() {}, update() {}, items: () => [] },
  on: () => () => {}, emit() {}, castShadow() {}, uncastShadow() {},
  addLayer(name, grp) { grp.name = grp.name || name; ctx.layers.set(name, grp); scene.add(grp); return grp; },
  setState() {}, setQuality() {},
  report(tag, err) { console.error('REPORT:', tag, err); },
};

const loadedLandmarks = [];
for (const [file, keys] of LANDMARK_FILES) {
  const mod = await import(file);
  for (const key of keys) {
    if (!mod[key]) continue;
    const lm = mod[key];
    loadedLandmarks.push({ key, lm });
    for (const id of lm.meta?.osmIds || []) {
      ctx.suppress.add(id);
      if (lm.meta.keepNames) ctx.named.add(id);
      if (lm.meta.minor) ctx.minorIds.add(id);
    }
  }
}
for (const b of world.buildings) {
  if (b.of && ctx.suppress.has(b.of)) ctx.suppress.add(b.id);
}
for (const b of world.buildings) {
  if (ctx.suppress.has(b.id) || (b.part && b.of)) continue;
  const isRoof = b.type === 'roof';
  collide.addPolygon(b.ring, {
    holes: b.holes,
    top: b.top,
    bottom: isRoof ? b.top - 0.8 : (b.mh > 0.5 ? b.bottom : b.y0 - 3),
    id: b.id,
  });
}

console.log('Building ground & buildings...');
await SQ.ground.init(ctx);
await SQ.buildings.init(ctx);

console.log('Building all 76 Georgia Tech & Atlanta landmarks...');
for (const { key, lm } of loadedLandmarks) {
  if (typeof lm.build === 'function') {
    const grp = await lm.build(ctx);
    if (grp) {
      grp.name = grp.name || `landmark:${key}`;
      KX.X(grp);
      scene.add(grp);
    }
    ctx.landmarks.set(key, { meta: lm.meta, group: grp || null });
  } else if (typeof lm.init === 'function') {
    await lm.init(ctx);
  }
}
ctx.ground?.pave([...ctx.landmarks.values()].map(x => x.group).filter(Boolean));

console.log('Building trees, highway, signals, and campus props...');
const placedTreesProps = await SQ.trees.place(ctx);
for (const name of ['trees', 'highway', 'signals']) {
  await SQ[name].init(ctx);
}
scene.updateMatrixWorld(true);

// ============================================================================
// 6. Scale & Spatial Chunking (100.0 SM64 units = 1.0 meter!)
// ============================================================================
const SCALE = 100.0;
const Y0_METERS = world.terrain.heightAt(0, 0);
const toSm64X = (xm) => xm * SCALE;
const toSm64Y = (ym) => (ym - Y0_METERS) * SCALE;
const toSm64Z = (zm) => zm * SCALE;

// Chunk buckets: key -> { maxDrawDist, trisByMat: Map<matId, Array<Tri>> }
// Each Tri = 3 vertices: [x,y,z, octN, tu,tv, r,g,b,a]
const chunkMap = new Map();

function getChunkBucket(tier, cellMeters, xm, zm, maxDrawDistUnits) {
  const cx = Math.floor(xm / cellMeters);
  const cz = Math.floor(zm / cellMeters);
  const key = `${tier}:${cx}:${cz}`;
  let b = chunkMap.get(key);
  if (!b) {
    b = {
      key,
      maxDrawDist: maxDrawDistUnits,
      minX: Infinity, minY: Infinity, minZ: Infinity,
      maxX: -Infinity, maxY: -Infinity, maxZ: -Infinity,
      trisByMat: new Map(),
    };
    chunkMap.set(key, b);
  }
  return b;
}

function addTriangleToChunk(bucket, matId, v0, v1, v2) {
  // Wrap UVs per-triangle so int16 S10.5 never overflows!
  if (matId !== MAT_SOLID) {
    const minTileU = Math.floor(Math.min(v0[4], v1[4], v2[4]) / 2048) * 2048;
    const minTileV = Math.floor(Math.min(v0[5], v1[5], v2[5]) / 2048) * 2048;
    v0[4] -= minTileU; v1[4] -= minTileU; v2[4] -= minTileU;
    v0[5] -= minTileV; v1[5] -= minTileV; v2[5] -= minTileV;
    for (const v of [v0, v1, v2]) {
      v[4] = Math.max(-32000, Math.min(32000, Math.round(v[4])));
      v[5] = Math.max(-32000, Math.min(32000, Math.round(v[5])));
    }
  } else {
    v0[4] = v0[5] = v1[4] = v1[5] = v2[4] = v2[5] = 0;
  }

  for (const v of [v0, v1, v2]) {
    if (v[0] < bucket.minX) bucket.minX = v[0];
    if (v[0] > bucket.maxX) bucket.maxX = v[0];
    if (v[1] < bucket.minY) bucket.minY = v[1];
    if (v[1] > bucket.maxY) bucket.maxY = v[1];
    if (v[2] < bucket.minZ) bucket.minZ = v[2];
    if (v[2] > bucket.maxZ) bucket.maxZ = v[2];
  }

  let arr = bucket.trisByMat.get(matId);
  if (!arr) { arr = []; bucket.trisByMat.set(matId, arr); }
  arr.push(v0, v1, v2);
}

const SKYLINE_SET = new Set([
  'landmark:boa_plaza', 'landmark:skyline', 'landmark:skyline_downtown',
  'landmark:mercedes_benz', 'landmark:coca_cola', 'landmark:fox_theatre',
  'landmark:tech_tower', 'landmark:coda', 'landmark:scheller_tower',
  'landmark:crosland_pg', 'landmark:campanile', 'nav', 'landmark:biltmore',
  'landmark:atlantic_station', 'landmark:olympic_cauldron', 'landmark:new_towers',
]);

let harvestedVisualTris = 0;
const tmpPos = new THREE.Vector3();
const tmpNorm = new THREE.Vector3();
const normalMat = new THREE.Matrix3();

function processMesh(obj, topName, instanceMatrix = null, instanceTint = null) {
  const g = obj.geometry;
  if (!g || !g.attributes?.position) return;
  const meshName = obj.name || '';
  const fullPath = `${topName}/${meshName}`;

  // Skip dynamic empty/far-card placeholder buffers (we stamp 3D trees & props directly below!)
  if (topName === 'trees' || topName === 'props') return;
  if (meshName === 'energy_plant_steam') return;

  // Determine spatial tier & distance culling
  let tier = 'M', cellMeters = 160, maxDrawDist = 280000; // 2.8 km macro default
  const isOuterGround = meshName === 'ground:outer';
  const isRoads = meshName.startsWith('ground:roads:');
  const isGroundTile = meshName.startsWith('ground:tile:');

  if (SKYLINE_SET.has(topName) || isOuterGround) {
    tier = 'S'; cellMeters = 400; maxDrawDist = 950000; // 9.5 km horizon/skyline
  } else if (isRoads || topName === 'signals') {
    tier = 'D'; cellMeters = 90; maxDrawDist = 95000; // 950 m fine detail
  }

  const posAttr = g.attributes.position;
  const normAttr = g.attributes.normal;
  const colAttr = g.attributes.color;
  const aUVAttr = g.attributes.aUV;
  const aRoadAttr = g.attributes.aRoad;
  const aFacAttr = g.attributes.aFac;
  const aAAttr = g.attributes.aA;
  const aKAttr = g.attributes.aK;

  const isBuildingSrgb = topName === 'buildings' || (obj.material?.vertexShader || '').includes('pow(vColor, vec3(2.2))');
  const matWorld = instanceMatrix ? new THREE.Matrix4().multiplyMatrices(obj.matrixWorld, instanceMatrix) : obj.matrixWorld;
  normalMat.getNormalMatrix(matWorld);
  const isDoubleSided = obj.material?.side === THREE.DoubleSide;

  const indexArr = g.index ? g.index.array : null;
  const triCount = indexArr ? (indexArr.length / 3) : (posAttr.count / 3);

  function readVertex(vi) {
    tmpPos.fromBufferAttribute(posAttr, vi).applyMatrix4(matWorld);
    const xm = tmpPos.x, ym = tmpPos.y, zm = tmpPos.z;

    let nx = 0, ny = 1, nz = 0;
    if (normAttr) {
      tmpNorm.fromBufferAttribute(normAttr, vi).applyMatrix3(normalMat).normalize();
      nx = tmpNorm.x; ny = tmpNorm.y; nz = tmpNorm.z;
    }

    let r = 220, gr = 220, b = 220, mat = MAT_SOLID, tu = 0, tv = 0;

    if (colAttr) {
      const cr = colAttr.getX(vi), cg = colAttr.getY(vi), cb = colAttr.getZ(vi);
      if (isBuildingSrgb) {
        // normalized Uint8 or Float sRGB
        r = clampByte(Math.round(cr * 255));
        gr = clampByte(Math.round(cg * 255));
        b = clampByte(Math.round(cb * 255));
      } else {
        r = linToSrgbByte(cr);
        gr = linToSrgbByte(cg);
        b = linToSrgbByte(cb);
      }
    } else if (isGroundTile || isOuterGround) {
      const sample = landCover.sample(xm, zm);
      r = sample.r; gr = sample.g; b = sample.b; mat = sample.mat;
      tu = (xm / 4.0) * 2048;
      tv = (zm / 4.0) * 2048;
    } else if (meshName === 'bobby_dodd_field') {
      r = 72; gr = 158; b = 68; mat = MAT_TURF;
      tu = (xm / 9.144) * 2048; tv = (zm / 9.144) * 2048;
    } else if (meshName.includes('pathway_of_progress') || meshName.includes('lattice')) {
      r = 234; gr = 170; b = 0; // GT Gold!
    } else if (meshName.includes('biltmore:glow')) {
      r = 232; gr = 48; b = 40; // Biltmore Red!
    } else if (meshName.includes('pools')) {
      r = 72; gr = 154; b = 204; mat = MAT_WATER;
      tu = (xm / 3.0) * 2048; tv = (zm / 3.0) * 2048;
    } else if (meshName.includes('mercedes_benz')) {
      const k = aKAttr ? aKAttr.getX(vi) : 0;
      if (k > 0.5 && k < 1.5) { r = 52; gr = 64; b = 82; mat = MAT_FACADE_CURTAIN_WALL; }
      else { r = 198; gr = 204; b = 212; }
    } else if (meshName.includes('sign') || meshName.includes('letters') || meshName.includes('led') || meshName.includes('glow')) {
      r = 242; gr = 204; b = 72;
    }

    if (instanceTint) {
      r = clampByte(r * instanceTint[0]);
      gr = clampByte(gr * instanceTint[1]);
      b = clampByte(b * instanceTint[2]);
    }

    // Assign architectural & surface UVs + detail textures!
    if (topName === 'buildings' && aUVAttr) {
      const u = aUVAttr.getX(vi), v = aUVAttr.getY(vi), L = aUVAttr.getZ(vi);
      if (L > 0.5 && Math.abs(ny) < 0.45) {
        const style = aFacAttr ? Math.round(aFacAttr.getZ(vi) * 255) : 0;
        if (style === 5 || style === 11 || (b > r + 18 && b > 120)) {
          mat = MAT_FACADE_CURTAIN_WALL;
          tu = (u / 3.6) * 2048; tv = (v / 4.0) * 2048;
        } else if (style === 10) {
          mat = MAT_PARKING_DECK;
          tu = (u / 6.0) * 2048; tv = (v / 3.4) * 2048;
        } else if (r > b + 22) {
          mat = MAT_FACADE_BRICK_WIN;
          tu = (u / 3.2) * 2048; tv = (v / 3.8) * 2048;
        } else {
          mat = MAT_FACADE_CONCRETE_WIN;
          tu = (u / 4.0) * 2048; tv = (v / 3.8) * 2048;
        }
      }
    } else if (isRoads && aRoadAttr) {
      const u = aRoadAttr.getX(vi), v = aRoadAttr.getY(vi);
      // Brick walkways vs asphalt/concrete roads
      if (r > b + 28 && r > 120) {
        mat = MAT_PAVING;
        tu = (u / 1.6) * 2048; tv = (v / 1.6) * 2048;
      } else {
        mat = MAT_ROAD;
        tu = (u / 3.5) * 2048; tv = (v / 3.5) * 2048;
      }
    } else if (topName !== 'buildings' && !isGroundTile && !isOuterGround && mat === MAT_SOLID) {
      // Landmark vertical walls & athletic fields!
      if (Math.abs(ny) > 0.85 && gr > r + 18 && gr > b + 15) {
        mat = meshName.includes('field') || topName.includes('stamps') || topName.includes('bobby') || topName.includes('russ') ? MAT_TURF : MAT_GRASS;
        tu = (xm / 4.0) * 2048; tv = (zm / 4.0) * 2048;
      } else if (Math.abs(ny) < 0.25) {
        // Vertical landmark wall: check if shader-windowed masonry or glass curtain wall
        const aKind = aAAttr ? aAAttr.getX(vi) : (aKAttr ? aKAttr.getX(vi) : -1);
        const horizCoord = Math.abs(nx) > Math.abs(nz) ? zm : xm;
        if (aKind >= 0.8 && aKind <= 1.2 && r > b + 25) {
          mat = MAT_FACADE_BRICK_WIN;
          tu = (horizCoord / 3.2) * 2048; tv = (ym / 3.8) * 2048;
        } else if (b > r + 22 && gr > r + 10 && b > 110) {
          mat = MAT_FACADE_CURTAIN_WALL;
          tu = (horizCoord / 3.6) * 2048; tv = (ym / 4.0) * 2048;
        } else if (r > b + 35 && r > 125) {
          mat = MAT_PAVING; // subtle brick mortar without overwriting custom 3D windows
          tu = (horizCoord / 1.8) * 2048; tv = (ym / 1.8) * 2048;
        }
      }
    }

    return { xm, ym, zm, nx, ny, nz, tu, tv, r, gr, b, mat };
  }

  for (let t = 0; t < triCount; t++) {
    const i0 = indexArr ? indexArr[t * 3] : t * 3;
    const i1 = indexArr ? indexArr[t * 3 + 1] : t * 3 + 1;
    const i2 = indexArr ? indexArr[t * 3 + 2] : t * 3 + 2;

    const p0 = readVertex(i0);
    const p1 = readVertex(i1);
    const p2 = readVertex(i2);

    const cx = (p0.xm + p1.xm + p2.xm) / 3;
    const cz = (p0.zm + p1.zm + p2.zm) / 3;

    // Filter out tiny invisible curb triangles > 1.9 km outside Georgia Tech campus core
    if (isRoads && (cx < -1950 || cx > 1750 || cz < -2150 || cz > 1300)) {
      const area2 = Math.hypot(p1.xm - p0.xm, p1.zm - p0.zm) * Math.hypot(p2.xm - p0.xm, p2.zm - p0.zm);
      if (area2 < 8.0) continue;
    }
    // Filter outer horizon beyond +-4800m so all coords stay well inside +-500,000 SM64 units
    if (Math.abs(cx) > 4800 || Math.abs(cz) > 4800) continue;

    // Compute geometric normal if mesh lacked vertex normals
    if (!normAttr) {
      const ux = p1.xm - p0.xm, uy = p1.ym - p0.ym, uz = p1.zm - p0.zm;
      const vx = p2.xm - p0.xm, vy = p2.ym - p0.ym, vz = p2.zm - p0.zm;
      let fnx = uy * vz - uz * vy, fny = uz * vx - ux * vz, fnz = ux * vy - uy * vx;
      const fl = Math.hypot(fnx, fny, fnz) || 1;
      fnx /= fl; fny /= fl; fnz /= fl;
      p0.nx = p1.nx = p2.nx = fnx;
      p0.ny = p1.ny = p2.ny = fny;
      p0.nz = p1.nz = p2.nz = fnz;
    }

    const matId = p0.mat;
    const bucket = getChunkBucket(tier, cellMeters, cx, cz, maxDrawDist);
    const v0 = [toSm64X(p0.xm), toSm64Y(p0.ym), toSm64Z(p0.zm), packOctNormal(p0.nx, p0.ny, p0.nz), p0.tu, p0.tv, p0.r, p0.gr, p0.b, 255];
    const v1 = [toSm64X(p1.xm), toSm64Y(p1.ym), toSm64Z(p1.zm), packOctNormal(p1.nx, p1.ny, p1.nz), p1.tu, p1.tv, p1.r, p1.gr, p1.b, 255];
    const v2 = [toSm64X(p2.xm), toSm64Y(p2.ym), toSm64Z(p2.zm), packOctNormal(p2.nx, p2.ny, p2.nz), p2.tu, p2.tv, p2.r, p2.gr, p2.b, 255];
    addTriangleToChunk(bucket, matId, v0, v1, v2);
    harvestedVisualTris++;

    if (isDoubleSided && !isGroundTile && !isRoads && !isOuterGround && topName !== 'buildings') {
      const b0 = [v0[0], v0[1], v0[2], packOctNormal(-p0.nx, -p0.ny, -p0.nz), v0[4], v0[5], v0[6], v0[7], v0[8], 255];
      const b2 = [v2[0], v2[1], v2[2], packOctNormal(-p2.nx, -p2.ny, -p2.nz), v2[4], v2[5], v2[6], v2[7], v2[8], 255];
      const b1 = [v1[0], v1[1], v1[2], packOctNormal(-p1.nx, -p1.ny, -p1.nz), v1[4], v1[5], v1[6], v1[7], v1[8], 255];
      addTriangleToChunk(bucket, matId, b0, b2, b1);
      harvestedVisualTris++;
    }
  }
}

console.log('Harvesting visual scene graph...');
const instMtx = new THREE.Matrix4();
for (const topChild of scene.children) {
  const topName = topChild.name || 'misc';
  topChild.traverse(obj => {
    if (!obj.isMesh || !obj.visible) return;
    if (obj.isInstancedMesh) {
      for (let i = 0; i < obj.count; i++) {
        obj.getMatrixAt(i, instMtx);
        processMesh(obj, topName, instMtx, null);
      }
    } else {
      processMesh(obj, topName, null, null);
    }
  });
}

// Stamp all 1,606 3D Georgia Tech Campus Trees (solid trunk + organic 3D foliage crown)!
console.log(`Stamping ${placedTreesProps.tx.length} 3D campus trees & street furniture props...`);
const treeLayer = ctx.layers.get('trees');
const TREE_CROWN_COLORS = [
  [84, 134, 56],  // 0 Southern Live Oak
  [62, 102, 48],  // 1 Georgia Loblolly Pine
  [104, 146, 62], // 2 Crape Myrtle (with occasional pink/lavender bloom tint!)
  [88, 126, 58],  // 3 Red Maple
];
const TREE_BARK_COLORS = [
  [92, 78, 68],
  [96, 88, 80],
  [148, 126, 106],
  [90, 66, 52],
];

for (let ti = 0; ti < placedTreesProps.tx.length; ti++) {
  const tx = placedTreesProps.tx[ti], tz = placedTreesProps.tz[ti];
  if (tx < -1850 || tx > 1650 || tz < -2050 || tz > 1200) continue;
  const ty = Number.isNaN(placedTreesProps.ty[ti]) ? world.terrain.heightAt(tx, tz) : placedTreesProps.ty[ti];
  const sp = placedTreesProps.tsp[ti] & 3;
  const sc = placedTreesProps.tsc[ti] || 1.0;
  const sy = placedTreesProps.th[ti] || sc;
  const rot = hash2(Math.round(tx * 10), Math.round(tz * 10), 13) * Math.PI * 2;
  const cosR = Math.cos(rot) * sc, sinR = Math.sin(rot) * sc;

  const proto = treeLayer.children[8 + sp].geometry; // solid 3D trunk + crown proxy (72 tris)
  const pAttr = proto.attributes.position;
  const nAttr = proto.attributes.normal;
  const idxArr = proto.index.array;
  const bark = TREE_BARK_COLORS[sp];
  const crownBase = TREE_CROWN_COLORS[sp];
  const variation = 0.86 + 0.28 * hash2(ti, sp, 77);
  const isBlossom = (sp === 2 && hash2(ti, 9, 41) < 0.24);
  const crown = isBlossom
    ? [clampByte(196 * variation), clampByte(98 * variation), clampByte(138 * variation)]
    : [clampByte(crownBase[0] * variation), clampByte(crownBase[1] * variation), clampByte(crownBase[2] * variation)];

  const bucket = getChunkBucket('D', 90, tx, tz, 115000);
  for (let t = 0; t < idxArr.length; t += 3) {
    const isTrunk = t < 24; // first 8 triangles are the 4-sided tapered trunk
    const col = isTrunk ? bark : crown;
    const matId = isTrunk ? MAT_SOLID : MAT_GRASS;
    const verts = [idxArr[t], idxArr[t + 1], idxArr[t + 2]].map(vi => {
      const lx = pAttr.getX(vi), ly = pAttr.getY(vi), lz = pAttr.getZ(vi);
      const wx = tx + lx * cosR - lz * sinR;
      const wy = ty + ly * sy;
      const wz = tz + lx * sinR + lz * cosR;
      const lnx = nAttr.getX(vi), lny = nAttr.getY(vi), lnz = nAttr.getZ(vi);
      const wnx = lnx * Math.cos(rot) - lnz * Math.sin(rot);
      const wnz = lnx * Math.sin(rot) + lnz * Math.cos(rot);
      return [
        toSm64X(wx), toSm64Y(wy), toSm64Z(wz),
        packOctNormal(wnx, lny, wnz),
        (wx / 2.5) * 2048, (wy / 2.5) * 2048,
        col[0], col[1], col[2], 255,
      ];
    });
    addTriangleToChunk(bucket, matId, verts[0], verts[1], verts[2]);
    harvestedVisualTris++;
  }

  // Add trunk collision cylinder on core campus!
  if (tx >= -1300 && tx <= 1250 && tz >= -1300 && tz <= 900) {
    collide.addCircle(tx, tz, 0.42 * sc, { top: ty + 3.5 * sy, bottom: ty - 0.5, id: 'tree_trunk', walkable: false }, 6);
  }
}

// Stamp Campus Props (GT walk lanterns, banners, street lamps, benches, bins, bike racks)!
const propsLayer = ctx.layers.get('props');
const propKeys = Object.keys(placedTreesProps.PROPS);
const qRot = new THREE.Quaternion();
const vUp = new THREE.Vector3(0, 1, 0);
const vPos = new THREE.Vector3();
const vScl = new THREE.Vector3(1, 1, 1);
for (let ki = 0; ki < propKeys.length; ki++) {
  const key = propKeys[ki];
  const arr = placedTreesProps.PROPS[key];
  const protoMesh = propsLayer.children[ki];
  if (!arr || !arr.length || !protoMesh) continue;
  for (let j = 0; j < arr.length; j += 4) {
    const px = arr[j], py = arr[j + 1], pz = arr[j + 2], ang = arr[j + 3];
    if (px < -1500 || px > 1400 || pz < -1700 || pz > 980) continue;
    qRot.setFromAxisAngle(vUp, -ang);
    instMtx.compose(vPos.set(px, py, pz), qRot, vScl);
    // Temporarily process prototype mesh with instMtx
    const savedName = protoMesh.name;
    protoMesh.name = `prop:${key}`;
    processMesh(protoMesh, 'campus_prop', instMtx, null);
    protoMesh.name = savedName;
  }
}

console.log(`Visual triangles harvested: ${harvestedVisualTris} across ${chunkMap.size} spatial chunks.`);

// ============================================================================
// 7. Build 64-Vertex Indexed RSP Batches per Chunk
// ============================================================================
const packedChunks = [];
let totalBatches = 0, totalPackedVerts = 0;

for (const bucket of chunkMap.values()) {
  if (bucket.trisByMat.size === 0 || !Number.isFinite(bucket.minX)) continue;
  // Pad bbox slightly so span is never 0
  const minX = bucket.minX - 1.0, minY = bucket.minY - 1.0, minZ = bucket.minZ - 1.0;
  const maxX = bucket.maxX + 1.0, maxY = bucket.maxY + 1.0, maxZ = bucket.maxZ + 1.0;
  const spanX = maxX - minX, spanY = maxY - minY, spanZ = maxZ - minZ;

  const batches = [];
  for (const [matId, triVerts] of bucket.trisByMat.entries()) {
    let curVerts = [];
    let curMap = new Map();
    let curTris = [];

    function flushBatch() {
      if (curTris.length === 0) return;
      batches.push({
        matId,
        verts: curVerts,
        tris: Uint8Array.from(curTris),
      });
      totalBatches++;
      totalPackedVerts += curVerts.length;
      curVerts = [];
      curMap.clear();
      curTris = [];
    }

    for (let t = 0; t < triVerts.length; t += 3) {
      const tv = [triVerts[t], triVerts[t + 1], triVerts[t + 2]];
      const qv = tv.map(v => [
        Math.max(0, Math.min(65535, Math.round(((v[0] - minX) / spanX) * 65535))),
        Math.max(0, Math.min(65535, Math.round(((v[1] - minY) / spanY) * 65535))),
        Math.max(0, Math.min(65535, Math.round(((v[2] - minZ) / spanZ) * 65535))),
        v[3], v[4], v[5], v[6], v[7], v[8], v[9],
      ]);
      const keys = qv.map(q => `${q[0]},${q[1]},${q[2]},${q[3]},${q[4]},${q[5]},${q[6]},${q[7]},${q[8]}`);
      let needed = 0;
      const seenLocal = new Set();
      for (const k of keys) {
        if (!curMap.has(k) && !seenLocal.has(k)) { needed++; seenLocal.add(k); }
      }
      if (curVerts.length + needed > 64 || (curTris.length / 3) >= 120) {
        flushBatch();
      }
      const idx3 = [0, 0, 0];
      for (let m = 0; m < 3; m++) {
        let idx = curMap.get(keys[m]);
        if (idx === undefined) {
          idx = curVerts.length;
          curVerts.push(qv[m]);
          curMap.set(keys[m], idx);
        }
        idx3[m] = idx;
      }
      if (idx3[0] !== idx3[1] && idx3[1] !== idx3[2] && idx3[2] !== idx3[0]) {
        curTris.push(idx3[0], idx3[1], idx3[2]);
      }
    }
    flushBatch();
  }

  if (batches.length > 0) {
    packedChunks.push({ minX, minY, minZ, maxX, maxY, maxZ, maxDrawDist: bucket.maxDrawDist, batches });
  }
}
console.log(`Packed ${packedChunks.length} chunks, ${totalBatches} RSP batches, ${totalPackedVerts} quantized vertices.`);

// ============================================================================
// 8. Build Watertight 32-Bit SM64 Collision Mesh (Terrain + All Playable Colliders)
// ============================================================================
console.log('Generating watertight 32-bit SM64 campus collision mesh...');
const SURFACE_DEFAULT = 0x0000;
const SURFACE_NOT_SLIPPERY = 0x0015;
const SURFACE_HARD = 0x0030;

const colVerts = []; // int32 [x, y, z, ...]
const colVertMap = new Map();
const colTris = [];  // [i0, i1, i2, surfType]

function addColVert(xm, ym, zm) {
  // Quantize collision coords to 1 SM64 unit (1 cm!)
  const ix = Math.round(toSm64X(xm));
  const iy = Math.round(toSm64Y(ym));
  const iz = Math.round(toSm64Z(zm));
  const key = `${ix},${iy},${iz}`;
  let idx = colVertMap.get(key);
  if (idx === undefined) {
    idx = colVerts.length / 3;
    colVerts.push(ix, iy, iz);
    colVertMap.set(key, idx);
  }
  return idx;
}

function addColTri(ax, ay, az, bx, by, bz, cx, cy, cz, surfType = SURFACE_DEFAULT) {
  // Verify non-degenerate
  const ux = bx - ax, uy = by - ay, uz = bz - az;
  const vx = cx - ax, vy = cy - ay, vz = cz - az;
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  if (nx * nx + ny * ny + nz * nz < 1e-5) return;
  const i0 = addColVert(ax, ay, az);
  const i1 = addColVert(bx, by, bz);
  const i2 = addColVert(cx, cy, cz);
  if (i0 !== i1 && i1 !== i2 && i2 !== i0) {
    colTris.push(i0, i1, i2, surfType);
  }
}

// 8a. Continuous Terrain DEM Heightfield across [-1856..+1664, -2048..+1184]
// Core campus [-1152..+1152, -1152..+832] at 8m resolution, outer ring at 16m resolution!
const CORE_MIN_X = -1152, CORE_MAX_X = 1152, CORE_MIN_Z = -1152, CORE_MAX_Z = 832;
for (let z = -2048; z < 1184; z += 16) {
  for (let x = -1856; x < 1664; x += 16) {
    const inCore = (x >= CORE_MIN_X && x < CORE_MAX_X && z >= CORE_MIN_Z && z < CORE_MAX_Z);
    const step = inCore ? 8 : 16;
    for (let dz = 0; dz < 16; dz += step) {
      for (let dx = 0; dx < 16; dx += step) {
        const x0 = x + dx, z0 = z + dz;
        const x1 = x0 + step, z1 = z0 + step;
        const y00 = world.terrain.heightAt(x0, z0);
        const y10 = world.terrain.heightAt(x1, z0);
        const y01 = world.terrain.heightAt(x0, z1);
        const y11 = world.terrain.heightAt(x1, z1);
        // CCW looking from +Y down: (x0,z0) -> (x0,z1) -> (x1,z1) and (x0,z0) -> (x1,z1) -> (x1,z0)
        addColTri(x0, y00, z0, x0, y01, z1, x1, y11, z1, SURFACE_NOT_SLIPPERY);
        addColTri(x0, y00, z0, x1, y11, z1, x1, y10, z0, SURFACE_NOT_SLIPPERY);
      }
    }
  }
}
console.log(`Terrain collision tris: ${colTris.length / 4}`);

// 8b. Triangulate all playable 2.5D prism & sloped-ramp colliders from GT Simulator!
function heightWithRise(c, x, z) {
  const m = c.rise;
  if (!m) return c.top;
  const C = Math.abs((x - m.x) * m.ax + (z - m.z) * m.az);
  const T = Math.abs((z - m.z) * m.ax - (x - m.x) * m.az);
  const f = Math.max(T / (m.w || 1), m.l > m.r ? (C - m.r) / (m.l - m.r) : 0);
  const clamped = f < 0 ? 0 : f > 1 ? 1 : f;
  return c.top - (c.top - m.y) * clamped;
}

function signedArea2D(ring) {
  let s = 0, n = ring.length >> 1;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    s += ring[i * 2] * ring[j * 2 + 1] - ring[j * 2] * ring[i * 2 + 1];
  }
  return s * 0.5;
}

for (const c of colliders) {
  const n = c.ring.length >> 1;
  if (n < 3) continue;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < c.ring.length; i += 2) {
    const x = c.ring[i], z = c.ring[i + 1];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }
  const cx = (minX + maxX) * 0.5, cz = (minZ + maxZ) * 0.5;
  if (cx < -1850 || cx > 1650 || cz < -2040 || cz > 1180) continue;

  const terrY = world.terrain.heightAt(cx, cz);
  const topY = Math.min(c.top, terrY + 350);
  const botY = Math.max(c.bottom, terrY - 25);
  if (topY - botY < 0.08) continue;

  // Ensure outer ring is CCW in (x, z) (signedArea2D > 0) so outward wall normal is (dz, 0, -dx)
  let outer = Array.from(c.ring);
  if (signedArea2D(outer) < 0) {
    const rev = [];
    for (let i = n - 1; i >= 0; i--) rev.push(outer[i * 2], outer[i * 2 + 1]);
    outer = rev;
  }

  // Emit vertical walls for outer ring (and inner courtyard holes!)
  const allRings = [outer];
  const holeVecs = [];
  if (c.holes) {
    for (const h of c.holes) {
      if (h.length < 6) continue;
      let hr = Array.from(h);
      // Holes should wind opposite to outer (signedArea2D < 0) so outward wall faces INTO courtyard!
      if (signedArea2D(hr) > 0) {
        const rev = [];
        for (let i = (hr.length >> 1) - 1; i >= 0; i--) rev.push(hr[i * 2], hr[i * 2 + 1]);
        hr = rev;
      }
      allRings.push(hr);
      const hv = [];
      for (let i = 0; i < hr.length; i += 2) hv.push(new THREE.Vector2(hr[i], hr[i + 1]));
      holeVecs.push(hv);
    }
  }

  for (const r of allRings) {
    const rn = r.length >> 1;
    for (let i = 0; i < rn; i++) {
      const j = (i + 1) % rn;
      const x0 = r[i * 2], z0 = r[i * 2 + 1];
      const x1 = r[j * 2], z1 = r[j * 2 + 1];
      const ty0 = heightWithRise(c, x0, z0);
      const ty1 = heightWithRise(c, x1, z1);
      // Outward normal for signedArea > 0 edge (x0,z0)->(x1,z1):
      // (v1 - v0) x (v2 - v0) with v0=(x0,bot,z0), v1=(x0,top,z0), v2=(x1,top,z1)
      // = (0, H, 0) x (dx, 0, dz) = (H*dz, 0, -H*dx)? Check:
      // For CCW square (0,0)->(1,0)->(1,1)->(0,1): signedArea = 0*0-1*0 + 1*1-1*0 + 1*1-0*1 + 0 = +1!
      // Edge (0,0)->(1,0) has interior at +Z (z > 0), so outward is -Z (0, 0, -1)!
      // (0, H, 0) x (1, 0, 0) = (0, 0, -H) -> -Z! So (v0_bot, v0_top, v1_top) faces OUTWARD!
      // wait: in SM64 surface_load: (v2 - v1) x (v3 - v2) = (v1 - v0) x (v2 - v1):
      // With v0=(x0,bot,z0), v1=(x1,bot,z1), v2=(x1,top,z1):
      // (v1-v0) = (1,0,0), (v2-v1) = (0,H,0) -> (1,0,0) x (0,H,0) = (0,0,+H) (INWARD!).
      // With v0=(x0,bot,z0), v1=(x0,top,z0), v2=(x1,top,z1):
      // (v1-v0) = (0,H,0), (v2-v1) = (1,0,0) -> (0,H,0) x (1,0,0) = (0,0,-H) (OUTWARD!!).
      addColTri(x0, botY, z0, x0, ty0, z0, x1, ty1, z1, SURFACE_HARD);
      addColTri(x0, botY, z0, x1, ty1, z1, x1, botY, z1, SURFACE_HARD);
    }
  }

  // Emit top floor (all buildings & platforms get walkable rooftops too so Mario can wall-kick onto any building!)
  if (c.id !== 'tree_trunk') {
    const contour = [];
    for (let i = 0; i < outer.length; i += 2) contour.push(new THREE.Vector2(outer[i], outer[i + 1]));
    const faces = THREE.ShapeUtils.triangulateShape(contour, holeVecs);
    const allPts = contour.concat(...holeVecs);
    for (const [a, b, d] of faces) {
      const pa = allPts[a], pb = allPts[b], pd = allPts[d];
      // Ensure upward +Y normal: (pb - pa) x (pd - pb) in XZ: ny = (bz - az)*(dx - bx) - (bx - ax)*(dz - bz) > 0
      const crossY = (pb.y - pa.y) * (pd.x - pb.x) - (pb.x - pa.x) * (pd.y - pb.y);
      const ya = heightWithRise(c, pa.x, pa.y);
      const yb = heightWithRise(c, pb.x, pb.y);
      const yd = heightWithRise(c, pd.x, pd.y);
      if (crossY >= 0) {
        addColTri(pa.x, ya, pa.y, pb.x, yb, pb.y, pd.x, yd, pd.y, SURFACE_NOT_SLIPPERY);
      } else {
        addColTri(pa.x, ya, pa.y, pd.x, yd, pd.y, pb.x, yb, pb.y, SURFACE_NOT_SLIPPERY);
      }

      // If elevated overhang / bridge / portico / breezeway (botY > terrY + 1.2m), also emit underside ceiling (-Y)!
      if (botY > terrY + 1.2) {
        if (crossY >= 0) {
          addColTri(pa.x, botY, pa.y, pd.x, botY, pd.y, pb.x, botY, pb.y, SURFACE_HARD);
        } else {
          addColTri(pa.x, botY, pa.y, pb.x, botY, pb.y, pd.x, botY, pd.y, SURFACE_HARD);
        }
      }
    }
  }
}

console.log(`Total collision vertices: ${colVerts.length / 3}, total collision triangles: ${colTris.length / 4}`);

// Water boxes (Kessler Campanile reflecting fountain!)
// Campanile anchor is around (-108, 30) - let's find exact water areas / pools near campus!
const waterBoxes = [];
for (const a of world.areas) {
  if (a.kind !== 'water') continue;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < a.ring.length; i += 2) {
    minX = Math.min(minX, a.ring[i]); maxX = Math.max(maxX, a.ring[i]);
    minZ = Math.min(minZ, a.ring[i + 1]); maxZ = Math.max(maxZ, a.ring[i + 1]);
  }
  const cx = (minX + maxX) * 0.5, cz = (minZ + maxZ) * 0.5;
  if (Math.abs(cx) < 1500 && Math.abs(cz) < 1500) {
    const wy = world.terrain.heightAt(cx, cz) + 0.35;
    waterBoxes.push([
      Math.round(toSm64X(minX)), Math.round(toSm64Z(minZ)),
      Math.round(toSm64X(maxX)), Math.round(toSm64Z(maxZ)),
      Math.round(toSm64Y(wy)), 0
    ]);
  }
}

// ============================================================================
// 9. Serialize Binary `GTC2` & Compress with Zlib -> `gt_campus_custom.bin`
// ============================================================================
const textures = generateTextures();

// Compute exact payload byte size
let payloadBytes = 32; // Header
payloadBytes += NUM_TEXTURES * 64 * 64 * 4;
for (const ch of packedChunks) {
  payloadBytes += 32; // 6 floats + 1 float + uint32 numBatches
  for (const b of ch.batches) {
    payloadBytes += 4; // matId, numVerts, numTris, pad0
    payloadBytes += b.verts.length * 16;
    payloadBytes += (b.tris.length + 3) & ~3;
  }
}
payloadBytes += 4 + waterBoxes.length * 24;
payloadBytes += 4 + colVerts.length * 4;
payloadBytes += (colTris.length / 4) * 16;

console.log(`Allocating uncompressed GTC2 payload: ${(payloadBytes / (1024 * 1024)).toFixed(2)} MB...`);
const buf = Buffer.alloc(payloadBytes);
let off = 0;

// Spawn Mario right on Tech Green facing Kessler Campanile & Student Center / Tech Tower!
const spawnXm = 12.0, spawnZm = -18.0;
const spawnYm = world.terrain.heightAt(spawnXm, spawnZm) + 1.5;

buf.write('GTC2', off, 4, 'ascii'); off += 4;
buf.writeUInt32LE(2, off); off += 4;
buf.writeFloatLE(toSm64X(spawnXm), off); off += 4;
buf.writeFloatLE(toSm64Y(spawnYm), off); off += 4;
buf.writeFloatLE(toSm64Z(spawnZm), off); off += 4;
buf.writeUInt32LE(NUM_TEXTURES, off); off += 4;
buf.writeUInt32LE(packedChunks.length, off); off += 4;
buf.writeUInt32LE(colTris.length / 4, off); off += 4;

for (const t of textures) {
  Buffer.from(t.buffer, t.byteOffset, t.byteLength).copy(buf, off);
  off += t.byteLength;
}

for (const ch of packedChunks) {
  buf.writeFloatLE(ch.minX, off); off += 4;
  buf.writeFloatLE(ch.minY, off); off += 4;
  buf.writeFloatLE(ch.minZ, off); off += 4;
  buf.writeFloatLE(ch.maxX, off); off += 4;
  buf.writeFloatLE(ch.maxY, off); off += 4;
  buf.writeFloatLE(ch.maxZ, off); off += 4;
  buf.writeFloatLE(ch.maxDrawDist, off); off += 4;
  buf.writeUInt32LE(ch.batches.length, off); off += 4;

  for (const b of ch.batches) {
    buf.writeUInt8(b.matId, off++);
    buf.writeUInt8(b.verts.length, off++);
    buf.writeUInt8(b.tris.length / 3, off++);
    buf.writeUInt8(0, off++);

    for (const v of b.verts) {
      buf.writeUInt16LE(v[0], off); off += 2;
      buf.writeUInt16LE(v[1], off); off += 2;
      buf.writeUInt16LE(v[2], off); off += 2;
      buf.writeUInt16LE(v[3], off); off += 2;
      buf.writeInt16LE(v[4], off); off += 2;
      buf.writeInt16LE(v[5], off); off += 2;
      buf.writeUInt8(v[6], off++);
      buf.writeUInt8(v[7], off++);
      buf.writeUInt8(v[8], off++);
      buf.writeUInt8(v[9], off++);
    }
    Buffer.from(b.tris.buffer, b.tris.byteOffset, b.tris.byteLength).copy(buf, off);
    const paddedTriBytes = (b.tris.byteLength + 3) & ~3;
    off += paddedTriBytes;
  }
}

buf.writeUInt32LE(waterBoxes.length, off); off += 4;
for (const wb of waterBoxes) {
  for (let k = 0; k < 6; k++) { buf.writeInt32LE(wb[k], off); off += 4; }
}

const numColVerts = colVerts.length / 3;
buf.writeUInt32LE(numColVerts, off); off += 4;
for (let i = 0; i < colVerts.length; i++) {
  buf.writeInt32LE(colVerts[i], off); off += 4;
}
for (let i = 0; i < colTris.length; i += 4) {
  buf.writeUInt32LE(colTris[i], off); off += 4;
  buf.writeUInt32LE(colTris[i + 1], off); off += 4;
  buf.writeUInt32LE(colTris[i + 2], off); off += 4;
  buf.writeInt16LE(colTris[i + 3], off); off += 2;
  buf.writeInt16LE(0, off); off += 2;
}

if (off !== payloadBytes) {
  throw new Error(`Offset mismatch: off=${off} !== payloadBytes=${payloadBytes}`);
}

console.log('Compressing GTC2 payload with zlib...');
const compressed = zlib.deflateSync(buf, { level: 6 });
const outHeader = Buffer.alloc(12);
outHeader.write('GTCZ', 0, 4, 'ascii');
outHeader.writeUInt32LE(buf.length, 4);
outHeader.writeUInt32LE(compressed.length, 8);

fs.mkdirSync(path.dirname(OUT_BIN), { recursive: true });
fs.writeFileSync(OUT_BIN, Buffer.concat([outHeader, compressed]));
console.log(`SUCCESS! Wrote ${OUT_BIN}:`);
console.log(`  Uncompressed: ${(buf.length / (1024 * 1024)).toFixed(2)} MB`);
console.log(`  Compressed:   ${(compressed.length / (1024 * 1024)).toFixed(2)} MB`);
