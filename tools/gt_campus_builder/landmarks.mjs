/**
 * Handcrafted high-detail architectural 3D builders for iconic Georgia Tech campus landmarks.
 * Returns a Set of suppressed OSM building IDs (replaced by these detailed models)
 * and a list of curated Landmark teleport/HUD metadata entries!
 */
import { MAT, SURF, GT_SCALE } from './geom.mjs';

export function buildAllLandmarks(B, heightAt, buildingsById) {
  const suppressedIds = new Set();
  const landmarkMeta = [];

  const reg = (id, name, x, z, yOff = 0.5, yawDeg = 0, desc = '', absY = null) => {
    const ym = absY !== null ? absY : (heightAt(x, z) + yOff);
    landmarkMeta.push({
      id, name, desc,
      x: +(x * GT_SCALE).toFixed(1),
      y: +(ym * GT_SCALE).toFixed(1),
      z: +(z * GT_SCALE).toFixed(1),
      xm: +x.toFixed(1), zm: +z.toFixed(1),
      yaw: yawDeg
    });
  };

  // Helper to get OSM building bbox/center if present
  const bInfo = (id) => {
    const b = buildingsById.get(id);
    if (!b) return null;
    let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9;
    for (let i = 0; i < b.ring.length; i += 2) {
      const x = b.ring[i], z = b.ring[i + 1];
      if (x < minx) minx = x; if (x > maxx) maxx = x;
      if (z < minz) minz = z; if (z > maxz) maxz = z;
    }
    return { b, minx, maxx, minz, maxz, cx: (minx + maxx) / 2, cz: (minz + maxz) / 2, w: maxx - minx, d: maxz - minz };
  };

  // ==========================================================================
  // 1. TECH GREEN & KESSLER CAMPANILE & EINSTEIN STATUE (Heart of Campus!)
  // ==========================================================================
  {
    reg('tech_green', 'Tech Green', 0, 12, 0.4, 90, 'Central lawn facing CULC & Tech Tower');

    // Iconic diagonal concrete walkways & brick edging around Tech Green
    const tgY = (x, z) => heightAt(x, z);
    // Amphitheater terraced concrete seating steps along West side of Tech Green (x = -46..-36, z = -32..32)
    for (let s = 0; s < 5; s++) {
      const sx = -45.5 + s * 1.65;
      const sy = tgY(sx, 0) + (4 - s) * 0.42;
      B.addBox(sx, sy - 1.2, 2, 1.7, 1.45, 58, 0xd8d5cc, MAT.CONCRETE, { col: true, surf: SURF.DEFAULT });
    }
    // Red brick border plaza along East edge of Tech Green (towards CULC)
    B.addQuad(
      44, tgY(44, -55) + 0.08, -55, 0, 0,
      44, tgY(44,  58) + 0.08,  58, 0, 113,
      54, tgY(54,  58) + 0.08,  58, 10, 113,
      54, tgY(54, -55) + 0.08, -55, 10, 0,
      0xa8523d, MAT.BRICK_WALK, 0, 0, 0, { col: false }
    );

    // KESSLER CAMPANILE (-78.9, 39.3) — iconic twisted steel obelisk & circular fountain!
    const cx = -78.9, cz = 39.3;
    const cy = Math.max(heightAt(cx, cz), heightAt(cx + 12, cz), heightAt(cx, cz + 12)) + 0.15;
    reg('campanile', 'Kessler Campanile', cx + 13.5, cz + 2.5, 0.3, -90, 'Iconic stainless steel spire & swimmable fountain', cy + 0.55);

    // Stepped circular granite amphitheater & fountain rim (anchored deep into hillside!)
    B.addCylinder(cx, cy - 3.0, cz, 15.8, 15.8, 3.25, 24, 0xd4cfc5, MAT.CONCRETE, { col: true, surf: SURF.DEFAULT });
    B.addCylinder(cx, cy + 0.25, cz, 12.2, 12.2, 0.42, 24, 0xccc6ba, MAT.CONCRETE, { col: true, surf: SURF.DEFAULT });
    // Fountain stone wall ring (outer rim radius 9.2m, inner basin water at y = cy + 0.72)
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const rx = cx + Math.cos(a) * 9.0, rz = cz + Math.sin(a) * 9.0;
      B.addBox(rx, cy + 0.35, rz, 3.0, 0.72, 0.85, 0xbab4a8, MAT.FACADE_STONE, { yaw: -a + Math.PI * 0.5, col: true });
    }
    // Fountain shimmering blue water surface + swim volume!
    B.addCylinder(cx, cy + 0.45, cz, 8.6, 8.6, 0.42, 24, 0x2da6c8, MAT.WATER, { alpha: 205, col: false });
    B.addWaterBox(cx - 8.4, cx + 8.4, cz - 8.4, cz + 8.4, cy + 0.87);

    // Pedestal in center of fountain
    B.addCylinder(cx, cy + 0.2, cz, 2.8, 2.4, 1.9, 8, 0x9aa0a6, MAT.CONCRETE, { col: true });
    // Gleaming brushed stainless-steel 4-fin twisted Campanile obelisk spire (24m tall!)
    const spireBaseY = cy + 2.0;
    const spireSegs = 12;
    const spireH = 22.5;
    for (let i = 0; i < spireSegs; i++) {
      const t0 = i / spireSegs, t1 = (i + 1) / spireSegs;
      const y0 = spireBaseY + t0 * spireH;
      const dh = spireH / spireSegs + 0.08;
      const r = (1.65 * (1 - t0 * 0.82));
      const yaw = t0 * 0.75; // subtle sculptural twist!
      B.addBox(cx, y0, cz, r * 2.0, dh, r * 0.42, 0xdce4ec, MAT.SOLID, { yaw, p1: 210, col: i < 4 });
      B.addBox(cx, y0, cz, r * 0.42, dh, r * 2.0, 0xcad4de, MAT.SOLID, { yaw, p1: 210, col: i < 4 });
    }
    // Gold-tipped crown finial at top of Campanile
    B.addCylinder(cx, spireBaseY + spireH, cz, 0.28, 0.03, 2.4, 8, 0xeaaa00, MAT.SOLID, { p1: 240, col: false });

    // Albert Einstein Statue at (-48.5, -48.3)
    const ex = -48.5, ez = -48.3, ey = heightAt(ex, ez);
    B.addCylinder(ex, ey - 0.5, ez, 4.2, 4.0, 0.7, 16, 0xc8c4ba, MAT.CONCRETE, { col: true });
    B.addBox(ex, ey + 0.2, ez, 2.4, 0.7, 1.0, 0x9e9a92, MAT.CONCRETE, { yaw: 0.4, col: true });
    // Bronze Einstein figure
    B.addCylinder(ex, ey + 0.85, ez, 0.45, 0.38, 1.35, 8, 0x5c4b37, MAT.SOLID, { p1: 140, col: true });
    B.addCylinder(ex, ey + 2.2, ez, 0.34, 0.32, 0.46, 8, 0x6b5740, MAT.SOLID, { p1: 140, col: false });
  }

  // ==========================================================================
  // 2. TECH TOWER (Lettie Pate Whitehead Evans Admin Bldg) & HOLLAND SMOKESTACK
  // ==========================================================================
  {
    suppressedIds.add('w42706709');
    suppressedIds.add('w28951319');
    const tx = 246.2, tz = 240.5;
    const ty = heightAt(tx, tz);
    // Align with historic Cherry Street / Tech Tower orientation (~0.04 rad)
    const yaw = 0.03;
    reg('tech_tower', 'Tech Tower', tx - 2, tz + 62, 0.5, 180, 'Historic 1888 Romanesque red brick landmark with 3D gold TECH sign');

    // Granite rusticated basement foundation
    B.addBox(tx, ty - 3.5, tz, 42.5, 6.2, 23.5, 0x7c7b78, MAT.FACADE_STONE, {
      yaw, p1: 28, p2: 24, p3: 3, col: true
    });
    // Main 4-story red-brick Victorian body (central + East/West wings)
    B.addBox(tx, ty + 2.7, tz, 41.0, 14.5, 22.0, 0xb84a36, MAT.FACADE_BRICK, {
      yaw, p1: 35, p2: 26, p3: 0, col: true, topColor: 0x454a50, topMat: MAT.ROOF
    });
    // Rear North wing (L-extension)
    B.addBox(tx + 2.0, ty - 2.0, tz - 15.0, 22.0, 16.5, 16.0, 0xb44835, MAT.FACADE_BRICK, {
      yaw, p1: 35, p2: 26, p3: 0, col: true, topColor: 0x454a50, topMat: MAT.ROOF
    });
    // Steep slate hipped roof over main hall
    const roofY = ty + 17.2;
    const mainRing = new Float32Array([
      tx - 20.8, tz - 11.2,
      tx + 20.8, tz - 11.2,
      tx + 20.8, tz + 11.2,
      tx - 20.8, tz + 11.2,
    ]);
    B.addExtrudedPoly(mainRing, null, roofY - 0.1, roofY + 0.1, 0x454a50, MAT.ROOF, 0x434a52, MAT.ROOF, {
      roofType: 'hipped', roofH: 6.2, col: true, surf: SURF.SLIPPERY
    });
    // White stone belt cornice band
    B.addBox(tx, ty + 16.9, tz, 41.8, 0.65, 22.8, 0xe8e3d6, MAT.CONCRETE, { yaw, col: false });
    B.addBox(tx, ty + 2.5, tz, 42.0, 0.55, 23.0, 0xdcd7ca, MAT.CONCRETE, { yaw, col: false });

    // ICONIC CENTRAL TECH TOWER SHAFT (South-facing front projection!)
    const towerX = 243.6, towerZ = 252.2;
    // Tower base plinth
    B.addBox(towerX, ty - 3.0, towerZ, 11.2, 6.0, 11.2, 0x7d7b76, MAT.FACADE_STONE, { yaw, p1: 28, p2: 24, p3: 3, col: true });
    // Towering red brick shaft rising 28m above ground!
    B.addBox(towerX, ty + 3.0, towerZ, 10.2, 24.5, 10.2, 0xc04d38, MAT.FACADE_BRICK, {
      yaw, p1: 38, p2: 28, p3: 0, col: true, topColor: 0xdcd7ca, topMat: MAT.CONCRETE
    });
    // White stone belfry cornice band at top of brick shaft
    const signBaseY = ty + 27.2;
    B.addBox(towerX, signBaseY - 0.5, towerZ, 11.0, 1.0, 11.0, 0xebe6da, MAT.CONCRETE, { yaw, col: true });
    // Iconic 4-sided white parapet frieze holding the giant GOLD "TECH" letters!
    B.addBox(towerX, signBaseY + 0.5, towerZ, 10.4, 2.8, 10.4, 0xf2eee4, MAT.CONCRETE, { yaw, col: true });

    // 4-SIDED 3D RAISED GLEAMING GOLD "TECH" LETTERS!!
    const letterY = signBaseY + 0.9;
    B.addBlockText('TECH', towerX, letterY, towerZ + 5.45, 1.75, 2.35, 0.55, 0, 0xffc820, MAT.EMISSIVE);
    B.addBlockText('TECH', towerX, letterY, towerZ - 5.45, 1.75, 2.35, 0.55, Math.PI, 0xffc820, MAT.EMISSIVE);
    B.addBlockText('TECH', towerX + 5.45, letterY, towerZ, 1.75, 2.35, 0.55, Math.PI * 0.5, 0xffc820, MAT.EMISSIVE);
    B.addBlockText('TECH', towerX - 5.45, letterY, towerZ, 1.75, 2.35, 0.55, -Math.PI * 0.5, 0xffc820, MAT.EMISSIVE);

    // Iconic Teal-Patina Copper Pyramidal Spire + Dormer Gables + Gold Finial!
    const spireY = signBaseY + 3.3;
    const spireRing = new Float32Array([
      towerX - 5.4, towerZ - 5.4,
      towerX + 5.4, towerZ - 5.4,
      towerX + 5.4, towerZ + 5.4,
      towerX - 5.4, towerZ + 5.4,
    ]);
    B.addExtrudedPoly(spireRing, null, spireY - 0.1, spireY + 0.1, 0x6ea69e, MAT.ROOF, 0x6fb0a6, MAT.ROOF, {
      roofType: 'pyramidal', roofH: 13.5, col: true, surf: SURF.SLIPPERY
    });
    // Gold finial needle at peak of Tech Tower!
    B.addCylinder(towerX, spireY + 13.2, towerZ, 0.25, 0.04, 3.4, 8, 0xffc820, MAT.SOLID, { p1: 245, col: false });
    B.addCylinder(towerX, spireY + 14.3, towerZ, 0.52, 0.52, 0.45, 8, 0xffc820, MAT.SOLID, { p1: 245, col: false });

    // Grand Front Entry Portico & Walkable Stone Steps on South face of Tech Tower
    const stFootY = Math.min(ty - 0.5, heightAt(towerX, towerZ + 15.5) - 0.4);
    B.addBox(towerX, stFootY - 1.0, towerZ + 7.8, 7.6, (ty + 3.2) - (stFootY - 1.0), 5.2, 0xeae5da, MAT.CONCRETE, { col: true });
    B.addBox(towerX, ty + 7.2, towerZ + 7.8, 8.0, 0.9, 5.4, 0xf0ece2, MAT.CONCRETE, { col: true });
    B.addCylinder(towerX - 3.2, ty + 3.0, towerZ + 9.8, 0.36, 0.32, 4.2, 8, 0xf2eee4, MAT.SOLID, { col: true });
    B.addCylinder(towerX + 3.2, ty + 3.0, towerZ + 9.8, 0.36, 0.32, 4.2, 8, 0xf2eee4, MAT.SOLID, { col: true });
    // Walkable grand stairs up to Tech Tower entrance (flush with lawn!)
    B.addStairs(towerX, stFootY, towerZ + 12.6, 6.2, (ty + 3.2) - stFootY, 5.4, 12, Math.PI, 0xe2ddd2, MAT.CONCRETE);

    // Pedestrian footbridge & brick promenade in front of Tech Tower (visible in ramblin_tech_tower.png!)
    const brX = towerX - 18, brZ = towerZ + 16, brY = heightAt(brX, brZ);
    B.addBox(brX, brY + 0.1, brZ, 12.5, 0.45, 3.4, 0xd8d4ca, MAT.CONCRETE, { yaw: -0.45, col: true });
    B.addBox(brX, brY + 0.55, brZ - 1.55, 12.5, 1.0, 0.25, 0xeae6dc, MAT.CONCRETE, { yaw: -0.45, col: true });
    B.addBox(brX, brY + 0.55, brZ + 1.55, 12.5, 1.0, 0.25, 0xeae6dc, MAT.CONCRETE, { yaw: -0.45, col: true });

    // Iconic Holland Steam Plant Towering Red Brick Smokestack! (240, 148)
    const sx = 240.0, sz = 148.0, sy = heightAt(sx, sz);
    B.addBox(sx, sy - 2.0, sz, 6.2, 7.5, 6.2, 0x9e4030, MAT.FACADE_BRICK, { p1: 30, p2: 30, p3: 3, col: true });
    B.addCylinder(sx, sy + 5.2, sz, 2.45, 1.45, 44.0, 12, 0xa84432, MAT.FACADE_BRICK, { p1: 24, p2: 24, p3: 3, col: true });
    B.addCylinder(sx, sy + 48.2, sz, 1.75, 1.65, 1.4, 12, 0x504c48, MAT.CONCRETE, { col: true });
  }

  // ==========================================================================
  // 3. CLOUGH UNDERGRADUATE LEARNING COMMONS (CULC) — East edge of Tech Green!
  // ==========================================================================
  {
    suppressedIds.add('r3178622');
    const info = bInfo('r3178622');
    const cx = info ? info.cx : 88.4, cz = info ? info.cz : -0.6;
    const cy = heightAt(cx, cz);
    reg('culc', 'Clough Commons (CULC)', cx - 36, cz + 10, 0.5, 90, 'Modern 5-story commons facing Tech Green');

    // Ground floor glass & concrete colonnade facing Tech Green
    B.addBox(cx, cy - 2.0, cz, 52.0, 7.6, 98.0, 0x8ea8ba, MAT.FACADE_GLASS, {
      p1: 42, p2: 28, p3: 1, col: true, topColor: 0xc8c4bc, topMat: MAT.CONCRETE
    });
    // Upper 4 stories signature warm orange-terracotta brick & ribbon glass bands (matches ramblin_shot1.png!)
    const upperY = cy + 5.6;
    B.addBox(cx + 1.5, upperY, cz, 49.0, 13.8, 95.0, 0xc96c40, MAT.FACADE_BRICK, {
      p1: 34, p2: 36, p3: 1, col: true, topColor: 0xd6d2c8, topMat: MAT.CONCRETE
    });
    // Horizontal crisp limestone ribbon bands along West facade
    for (let f = 0; f < 4; f++) {
      B.addBox(cx + 1.5, upperY + f * 3.45, cz, 49.6, 0.42, 95.6, 0xdcd8ce, MAT.CONCRETE, { col: false });
    }
    // 3 iconic projecting frosted-glass stair/lounge bays on West (Tech Green) facade!
    for (const bz of [-28, 2, 32]) {
      B.addBox(cx - 24.2, upperY + 0.2, cz + bz, 5.2, 13.8, 12.2, 0xc8d8e4, MAT.FACADE_GLASS, {
        p1: 34, p2: 22, p3: 0, col: true, topColor: 0xc4c8cc, topMat: MAT.CONCRETE
      });
    }
    // Walkable Rooftop Garden Terrace at y = upperY + 13.8!
    const roofY = upperY + 13.8;
    // Raised garden planter beds + rooftop green grass strips
    B.addBox(cx - 10, roofY, cz - 14, 16, 0.55, 58, 0x529238, MAT.GRASS, { col: true, surf: SURF.GRASS });
    B.addBox(cx + 12, roofY, cz + 14, 15, 0.55, 42, 0x56963a, MAT.GRASS, { col: true, surf: SURF.GRASS });
    // Rooftop trees along Tech Green side (iconic silhouette from ramblin_shot1.png!)
    for (let i = 0; i < 7; i++) {
      B.addTree(cx - 16, roofY + 0.55, cz - 36 + i * 11.5, 0.72, 900 + i);
    }
    // Glass parapet railings around rooftop garden
    B.addBox(cx - 23.0, roofY, cz, 0.25, 1.25, 94.0, 0x9ec0d4, MAT.FACADE_GLASS, { alpha: 170, col: true });
    B.addBox(cx + 25.6, roofY, cz, 0.25, 1.25, 94.0, 0x9ec0d4, MAT.FACADE_GLASS, { alpha: 170, col: true });

    // Iconic Dramatic Cantilevered Slanted Glass Atrium Canopy (South/Central rooftop!)
    B.addBox(cx + 4, roofY, cz + 16, 26, 7.2, 32, 0x7694a8, MAT.FACADE_GLASS, { p1: 36, p2: 26, p3: 0, col: true });
    // Cantilevered dramatic angled metallic roof wing projecting over the atrium!
    const wingY = roofY + 7.2;
    B.addQuad(
      cx - 12, wingY + 2.8, cz - 2,  0, 0,
      cx - 12, wingY + 2.8, cz + 36, 0, 1,
      cx + 22, wingY - 0.6, cz + 36, 1, 1,
      cx + 22, wingY - 0.6, cz - 2,  1, 0,
      0x7c848c, MAT.FACADE_METAL, 0, 0, 0, { col: true, doubleSided: true }
    );
    // Sawtooth skylight monitors on North roof
    for (let k = 0; k < 3; k++) {
      const kz = cz - 34 + k * 11;
      B.addBox(cx + 4, roofY, kz, 22, 3.6, 5.5, 0x8ea8bc, MAT.FACADE_GLASS, { p1: 30, p2: 20, col: true });
    }
    // Grand walkable exterior steps from Tech Green up to CULC podium & rooftop ramp access!
    B.addStairs(cx - 28.5, cy - 0.5, cz - 14, 14.0, 4.2, 9.0, 12, -Math.PI * 0.5, 0xd8d4ca, MAT.CONCRETE);
    B.addStairs(cx - 28.5, cy - 0.5, cz + 16, 14.0, 4.2, 9.0, 12, -Math.PI * 0.5, 0xd8d4ca, MAT.CONCRETE);
    // Fun Mario rooftop access staircase along the North-East terrace so Mario can climb all the way onto CULC's rooftop garden!
    B.addStairs(cx + 28.0, cy + 0.5, cz - 26, 4.2, roofY - (cy + 0.5), 26.0, 32, 0, 0xd2cec4, MAT.CONCRETE);
    reg('culc_roof', 'CULC Rooftop Garden', cx - 6, cz - 14, 0.5, -90, 'Panoramic 5th-floor rooftop garden overlooking Tech Green & Atlanta', roofY + 0.8);
  }

  // ==========================================================================
  // 4. BOBBY DODD STADIUM AT HYUNDAI FIELD + WARDLAW CENTER!
  // ==========================================================================
  {
    suppressedIds.add('w245699027');
    suppressedIds.add('w42706712');
    suppressedIds.add('w42706714');
    const fx = 414.0, fz = 238.9;
    const fieldY = -4.6; // Exact sunken stadium bowl elevation (above -4.85m graded floor!)
    reg('bobby_dodd', 'Bobby Dodd Stadium', fx, fz + 24, 0.5, 180, 'Historic Grant Field — run across the 50-yard GT logo & stands!', fieldY + 0.4);

    // Full walkable 54m x 114m Football Field textured with our crisp Hyundai Field Atlas (u: 0..0.5, v: 0..1)!
    const hw = 27.0, hl = 57.0;
    B.addQuad(
      fx - hw, fieldY + 0.08, fz - hl, 0.0, 0.0,
      fx - hw, fieldY + 0.08, fz + hl, 0.0, 1.0,
      fx + hw, fieldY + 0.08, fz + hl, 0.5, 1.0,
      fx + hw, fieldY + 0.08, fz - hl, 0.5, 0.0,
      0xffffff, MAT.ATLAS, 0, 0, 0, { col: true, surf: SURF.GRASS }
    );
    // Surrounding dark-green sideline apron
    B.addBox(fx, fieldY - 1.2, fz, 74.0, 1.18, 136.0, 0x2e6e32, MAT.TURF, { col: true, surf: SURF.GRASS });

    // Iconic Tall Gold Football Goalposts at North & South Endzones!
    for (const dir of [-1, 1]) {
      const gz = fz + dir * 55.2;
      B.addCylinder(fx, fieldY, gz, 0.22, 0.20, 3.2, 8, 0xffcc00, MAT.SOLID, { p1: 220, col: true });
      B.addBox(fx, fieldY + 3.05, gz, 5.9, 0.24, 0.24, 0xffcc00, MAT.SOLID, { p1: 220, col: false });
      B.addCylinder(fx - 2.85, fieldY + 3.2, gz, 0.14, 0.12, 7.6, 6, 0xffcc00, MAT.SOLID, { p1: 220, col: false });
      B.addCylinder(fx + 2.85, fieldY + 3.2, gz, 0.14, 0.12, 7.6, 6, 0xffcc00, MAT.SOLID, { p1: 220, col: false });
    }

    // Perimeter stadium field wall (1.4m low brick/navy padded wall)
    B.addBox(fx - 35.5, fieldY, fz, 1.2, 1.5, 134.0, 0x003057, MAT.CONCRETE, { col: true });
    B.addBox(fx + 35.5, fieldY, fz, 1.2, 1.5, 134.0, 0x003057, MAT.CONCRETE, { col: true });
    B.addBox(fx, fieldY, fz - 66.5, 72.0, 1.5, 1.2, 0x003057, MAT.CONCRETE, { col: true });

    // WEST GRANDSTAND (lower + upper deck + Glass Press Box, walkable tiers!)
    for (let t = 0; t < 14; t++) {
      const bx = fx - 37.5 - t * 1.9;
      const by = fieldY + 1.5 + t * 1.15;
      const colSeat = (t % 3 === 0) ? 0xc2b078 : 0xcdc9bf;
      B.addBox(bx, fieldY - 1.0, fz - 2, 2.1, (by - fieldY) + 1.0, 132.0, colSeat, MAT.CONCRETE, { col: true });
    }
    // West Upper Deck & Structural White Steel Back Wall + Press Box!
    const westTopY = fieldY + 19.5;
    B.addBox(fx - 69.0, fieldY - 1.0, fz - 2, 12.0, 36.0, 134.0, 0xe4e2dc, MAT.FACADE_STONE, { p1: 42, p2: 36, p3: 3, col: true });
    for (let t = 0; t < 8; t++) {
      const bx = fx - 54.0 - t * 1.8;
      const by = westTopY + 3.0 + t * 1.35;
      B.addBox(bx, by - 1.2, fz - 2, 2.0, 1.2, 124.0, 0xd4d0c6, MAT.CONCRETE, { col: true });
    }
    // Iconic Glass Press Box crowning West Stand
    B.addBox(fx - 66.5, westTopY + 14.2, fz - 2, 9.5, 6.8, 72.0, 0x62809a, MAT.FACADE_GLASS, { p1: 34, p2: 26, col: true });
    B.addBox(fx - 65.5, westTopY + 21.0, fz - 2, 14.0, 1.4, 78.0, 0xd8dce0, MAT.FACADE_METAL, { col: true });
    // Gold/Navy Georgia Tech Fascia Banner along West Upper Deck
    B.addBox(fx - 52.8, westTopY + 1.8, fz - 2, 0.8, 2.2, 124.0, 0x003057, MAT.SOLID, { col: false });
    B.addBox(fx - 52.6, westTopY + 3.8, fz - 2, 0.8, 0.55, 124.0, 0xeaaa00, MAT.SOLID, { col: false });

    // EAST GRANDSTAND (lower + upper deck + huge white structural roof/shell!)
    for (let t = 0; t < 14; t++) {
      const bx = fx + 37.5 + t * 1.9;
      const by = fieldY + 1.5 + t * 1.15;
      const colSeat = (t % 3 === 0) ? 0xc2b078 : 0xcdc9bf;
      B.addBox(bx, fieldY - 1.0, fz - 2, 2.1, (by - fieldY) + 1.0, 132.0, colSeat, MAT.CONCRETE, { col: true });
    }
    B.addBox(fx + 69.0, fieldY - 1.0, fz - 2, 12.0, 34.0, 134.0, 0xe6e4de, MAT.FACADE_STONE, { p1: 42, p2: 36, p3: 3, col: true });
    for (let t = 0; t < 8; t++) {
      const bx = fx + 54.0 + t * 1.8;
      const by = westTopY + 2.5 + t * 1.3;
      B.addBox(bx, by - 1.2, fz - 2, 2.0, 1.2, 124.0, 0xd4d0c6, MAT.CONCRETE, { col: true });
    }
    B.addBox(fx + 52.8, westTopY + 1.4, fz - 2, 0.8, 2.2, 124.0, 0x003057, MAT.SOLID, { col: false });
    B.addBox(fx + 52.6, westTopY + 3.4, fz - 2, 0.8, 0.55, 124.0, 0xeaaa00, MAT.SOLID, { col: false });

    // MASSIVE NORTH ENDZONE GRANDSTAND (iconic towering double-deck curved/angled North Stands!)
    for (let t = 0; t < 12; t++) {
      const bz = fz - 68.5 - t * 2.0;
      const by = fieldY + 1.5 + t * 1.25;
      B.addBox(fx, fieldY - 1.0, bz, 88.0, (by - fieldY) + 1.0, 2.2, t % 3 === 0 ? 0xc2b078 : 0xd0ccc2, MAT.CONCRETE, { col: true });
    }
    // Upper North Deck (towering 40m high white-and-steel shell visible from all over campus!)
    for (let t = 0; t < 12; t++) {
      const bz = fz - 94.0 - t * 2.1;
      const by = fieldY + 18.0 + t * 1.55;
      B.addBox(fx, by - 1.6, bz, 118.0, 1.6, 2.3, 0xd6d2c8, MAT.CONCRETE, { col: true });
    }
    B.addBox(fx, fieldY, fz - 122.0, 120.0, 38.0, 8.0, 0xe6e4df, MAT.FACADE_STONE, { p1: 48, p2: 40, p3: 3, col: true });
    // Giant North Endzone HD Video Scoreboard (Atlas Region 1: u: 0.5..1.0, v: 0.0..0.25)!
    const sbZ = fz - 116.5, sbY = fieldY + 36.5;
    B.addBox(fx, sbY - 1.0, sbZ - 1.8, 36.0, 16.5, 2.6, 0x162230, MAT.SOLID, { col: true });
    // Front screen facing South (+Z) toward the field
    B.addQuad(
      fx - 17.2, sbY,        sbZ - 0.35, 0.50, 0.25,
      fx + 17.2, sbY,        sbZ - 0.35, 1.00, 0.25,
      fx + 17.2, sbY + 14.8, sbZ - 0.35, 1.00, 0.00,
      fx - 17.2, sbY + 14.8, sbZ - 0.35, 0.50, 0.00,
      0xffffff, MAT.ATLAS, 1, 0, 0, { col: false }
    );

    // WARDLAW CENTER (South Endzone brick & limestone landmark building!)
    const wy = fieldY + 2.0;
    B.addBox(fx, wy - 2.0, fz + 84.0, 92.0, 19.5, 25.0, 0xb84c38, MAT.FACADE_BRICK, {
      p1: 38, p2: 30, p3: 0, col: true, topColor: 0x4c5258, topMat: MAT.ROOF
    });
    B.addBox(fx, wy + 17.4, fz + 84.0, 93.0, 1.2, 26.0, 0xe8e4da, MAT.CONCRETE, { col: true });
    // Center glass club atrium overlooking South Endzone
    B.addBox(fx, wy + 5.0, fz + 71.0, 44.0, 12.0, 4.0, 0x7092ac, MAT.FACADE_GLASS, { p1: 36, p2: 24, col: true });

    // 4 Towering Stadium Floodlight Masts!
    for (const [lx, lz] of [[fx - 72, fz - 62], [fx + 72, fz - 62], [fx - 72, fz + 62], [fx + 72, fz + 62]]) {
      B.addCylinder(lx, fieldY + 18, lz, 0.75, 0.42, 34.0, 8, 0xc8ccd0, MAT.SOLID, { col: false });
      B.addBox(lx, fieldY + 51.0, lz, 8.5, 4.2, 1.4, 0xfff8e0, MAT.EMISSIVE, { yaw: lx < fx ? -0.45 : 0.45, p1: 230, col: false });
    }
    // Walkable entrance tunnels/stairs from street level down into Bobby Dodd Stadium field!
    B.addStairs(fx - 20, fieldY, fz + 66.0, 8.0, 7.5, 16.0, 16, 0, 0xd4d0c6, MAT.CONCRETE);
    B.addStairs(fx + 20, fieldY, fz + 66.0, 8.0, 7.5, 16.0, 16, 0, 0xd4d0c6, MAT.CONCRETE);
  }

  // ==========================================================================
  // 5. JOHN LEWIS STUDENT CENTER (West of Tech Green & Campanile)
  // ==========================================================================
  {
    // 5. JOHN LEWIS STUDENT CENTER (West-Southwest of Tech Green & Campanile — clean plaza separation!)
    suppressedIds.add('r3178621');
    const sx = -128.0, sz = 80.0, sy = heightAt(sx, sz);
    reg('student_center', 'John Lewis Student Center', sx + 42, sz - 18, 0.5, -120, 'Modern mass-timber & glass terraced student union');

    // Ground plaza & brick base (deep foundation so zero slope gaps!)
    B.addBox(sx, sy - 4.0, sz, 66.0, 9.2, 58.0, 0xb6543c, MAT.FACADE_BRICK, {
      p1: 36, p2: 28, p3: 1, col: true, topColor: 0xd4cfc4, topMat: MAT.CONCRETE
    });
    // Second & Third floor cantilevered modern glass & warm timber wings
    B.addBox(sx - 4.0, sy + 5.2, sz + 3.0, 60.0, 9.5, 50.0, 0x7496ae, MAT.FACADE_GLASS, {
      p1: 38, p2: 26, p3: 0, col: true, topColor: 0x62666c, topMat: MAT.ROOF
    });
    // Signature warm mass-timber overhanging roof canopy!
    B.addBox(sx - 1.0, sy + 14.5, sz + 1.0, 68.0, 1.2, 56.0, 0xaa7442, MAT.WOOD, { col: true, bottom: true, topColor: 0x5c6066, topMat: MAT.ROOF });
    // Walkable East outdoor terrace & grand stairs descending toward Campanile plaza!
    const scStairY = Math.min(sy - 0.5, heightAt(sx + 40.0, sz - 8.0) - 0.3);
    B.addBox(sx + 30.0, scStairY - 1.0, sz - 8.0, 12.0, (sy + 5.2) - (scStairY - 1.0), 34.0, 0xd8d3c8, MAT.CONCRETE, { col: true });
    B.addStairs(sx + 38.5, scStairY, sz - 8.0, 12.0, (sy + 5.2) - scStairY, 8.0, 12, -Math.PI * 0.5, 0xd8d3c8, MAT.CONCRETE);
  }

  // ==========================================================================
  // 6. KLAUS ADVANCED COMPUTING BUILDING (Iconic Curved Aluminum & Skybridge!)
  // ==========================================================================
  {
    suppressedIds.add('w42706123');
    const kx = 103.0, kz = -278.0, ky = heightAt(kx, kz);
    reg('klaus', 'Klaus Computing Building', kx - 10, kz + 5, 0.5, 0, 'Curved silver-glass wings & walkable skybridge');

    // West Wing (along Ferst Dr)
    B.addBox(kx - 24.0, ky - 2.5, kz, 26.0, 18.5, 134.0, 0xb8c2ca, MAT.FACADE_METAL, {
      p1: 38, p2: 28, p3: 1, col: true, topColor: 0x686e74, topMat: MAT.ROOF
    });
    // Glass atrium inset facing courtyard
    B.addBox(kx - 10.5, ky - 1.0, kz, 4.0, 17.0, 112.0, 0x6890ac, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true });

    // East Wing (curved silver/brick academic wing)
    B.addBox(kx + 24.0, ky - 2.5, kz + 6.0, 26.0, 18.5, 122.0, 0xb4563c, MAT.FACADE_BRICK, {
      p1: 38, p2: 28, p3: 1, col: true, topColor: 0x686e74, topMat: MAT.ROOF
    });
    B.addBox(kx + 10.5, ky - 1.0, kz + 6.0, 4.0, 17.0, 104.0, 0x6890ac, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true });

    // ICONIC WALKABLE ELEVATED KLAUS SKYBRIDGE spanning across the central courtyard!
    const bridgeY = ky + 9.2;
    B.addBox(kx, bridgeY, kz - 10.0, 28.0, 1.2, 8.2, 0xd4d8dc, MAT.CONCRETE, { col: true, bottom: true });
    // Glass walls & metal roof of skybridge (leaving open walkable exterior walkway on top!)
    B.addBox(kx, bridgeY + 1.2, kz - 13.8, 26.0, 3.6, 0.45, 0x7ea6c0, MAT.FACADE_GLASS, { alpha: 185, col: true });
    B.addBox(kx, bridgeY + 1.2, kz - 6.2,  26.0, 3.6, 0.45, 0x7ea6c0, MAT.FACADE_GLASS, { alpha: 185, col: true });
    B.addBox(kx, bridgeY + 4.8, kz - 10.0, 28.0, 0.8, 8.6, 0xa8b2ba, MAT.FACADE_METAL, { col: true, bottom: true });
    // Courtyard stairs up to skybridge terrace so Mario can run across the skybridge!
    B.addStairs(kx - 4.0, ky, kz + 14.0, 5.2, 9.2, 18.0, 20, Math.PI, 0xd4d0c6, MAT.CONCRETE);
  }

  // ==========================================================================
  // 7. KENDEDA BUILDING FOR INNOVATIVE SUSTAINABLE DESIGN (Solar Canopy!)
  // ==========================================================================
  {
    // Suppress OSM building closest to (-203, -455)
    for (const [id, b] of buildingsById) {
      if (b.name && /Kendeda/i.test(b.name)) suppressedIds.add(id);
    }
    const kx = -203.0, kz = -455.0, ky = heightAt(kx, kz);
    reg('kendeda', 'Kendeda Building', kx + 28, kz + 10, 0.5, -90, 'Living Building with giant solar canopy & mass timber');

    // Walkable warm mass-timber porch deck & eco-plaza
    B.addBox(kx, ky - 1.5, kz, 38.0, 2.2, 68.0, 0xb07a48, MAT.WOOD, { col: true });
    B.addStairs(kx + 21.5, ky - 0.5, kz, 16.0, 1.3, 4.5, 5, -Math.PI * 0.5, 0xc8c4ba, MAT.CONCRETE);
    // Glass & rammed-earth timber core
    B.addBox(kx - 3.0, ky + 0.7, kz, 24.0, 9.2, 54.0, 0x789eb4, MAT.FACADE_GLASS, { p1: 42, p2: 26, col: true });
    B.addBox(kx - 14.0, ky + 0.7, kz - 6.0, 4.0, 9.2, 34.0, 0xb87c54, MAT.FACADE_STONE, { p1: 30, p2: 30, p3: 3, col: true });
    // Iconic Timber Support Columns along East Porch
    for (let i = 0; i < 9; i++) {
      B.addCylinder(kx + 15.5, ky + 0.7, kz - 28 + i * 7.0, 0.34, 0.34, 10.6, 8, 0x9c6638, MAT.WOOD, { col: true });
    }
    // Signature Oversized Tilted Solar-Panel Roof Canopy!
    const roofY = ky + 11.4;
    B.addQuad(
      kx - 20, roofY - 1.2, kz - 36,  0, 0,
      kx - 20, roofY - 1.2, kz + 36,  0, 18,
      kx + 21, roofY + 1.8, kz + 36, 10, 18,
      kx + 21, roofY + 1.8, kz - 36, 10, 0,
      0x1e2c44, MAT.FACADE_GLASS, 14, 14, 2, { col: true, doubleSided: true }
    );
  }

  // ==========================================================================
  // 8. CAMPUS RECREATION CENTER (CRC) & ROE STAMPS FIELD!
  // ==========================================================================
  {
    suppressedIds.add('w179224195');
    const cx = -613.0, cz = -96.3, cy = heightAt(cx, cz);
    reg('crc', 'Campus Rec Center & Stamps Field', -590.0, -237.0, 0.5, 0, 'Roe Stamps turf fields overlooking CRC natatorium roof', heightAt(-590.0, -237.0) + 0.4);

    // Main brick & glass fitness building
    B.addBox(cx, cy - 3.0, cz + 14.0, 142.0, 17.5, 76.0, 0xb6523a, MAT.FACADE_BRICK, {
      p1: 42, p2: 32, p3: 1, col: true, topColor: 0x62666c, topMat: MAT.ROOF
    });
    // Curved Glass Atrium along East entrance
    B.addBox(cx + 68.0, cy - 2.0, cz + 10.0, 12.0, 16.5, 58.0, 0x769ab4, MAT.FACADE_GLASS, { p1: 40, p2: 26, col: true });

    // Iconic Giant White Arched Barrel-Vault Natatorium Roof (1996 Olympic Aquatic Center!)
    const archSegs = 10;
    const archW = 68.0, archL = 62.0, archBaseY = cy + 14.2, archH = 12.5;
    for (let i = 0; i < archSegs; i++) {
      const a0 = (i / archSegs) * Math.PI;
      const a1 = ((i + 1) / archSegs) * Math.PI;
      const x0 = cx - 22.0 - Math.cos(a0) * (archW * 0.5);
      const y0 = archBaseY + Math.sin(a0) * archH;
      const x1 = cx - 22.0 - Math.cos(a1) * (archW * 0.5);
      const y1 = archBaseY + Math.sin(a1) * archH;
      B.addQuad(
        x0, y0, cz - archL * 0.5, 0, 0,
        x0, y0, cz + archL * 0.5, 0, 16,
        x1, y1, cz + archL * 0.5, 2, 16,
        x1, y1, cz - archL * 0.5, 2, 0,
        0xe8eaec, MAT.FACADE_METAL, 0, 0, 0, { col: true, doubleSided: true }
      );
    }

    // ROE STAMPS RECREATION FIELD (-589.7, -237.3) — striped synthetic soccer turf + red track!
    const sfx = -589.7, sfz = -237.3, sfy = heightAt(sfx, sfz);
    // Surrounding red rubber running track apron
    B.addBox(sfx, sfy - 0.6, sfz, 198.0, 0.72, 92.0, 0xa84232, MAT.DIRT_TRACK, { col: true, surf: SURF.SAND });
    // Two side-by-side crisp soccer pitches mapped from Atlas Region 2 (u: 0.5..1.0, v: 0.25..0.50)!
    for (const dx of [-44, 44]) {
      B.addQuad(
        sfx + dx - 42, sfy + 0.16, sfz - 36, 0.50, 0.25,
        sfx + dx - 42, sfy + 0.16, sfz + 36, 0.50, 0.50,
        sfx + dx + 42, sfy + 0.16, sfz + 36, 1.00, 0.50,
        sfx + dx + 42, sfy + 0.16, sfz - 36, 1.00, 0.25,
        0xffffff, MAT.ATLAS, 0, 0, 0, { col: true, surf: SURF.GRASS }
      );
    }
    // 6 Floodlight Towers around Stamps Field
    for (const lx of [sfx - 92, sfx, sfx + 92]) {
      for (const lz of [sfz - 46, sfz + 46]) {
        B.addCylinder(lx, sfy, lz, 0.35, 0.22, 22.0, 6, 0xb8bcc2, MAT.SOLID, { col: true });
        B.addBox(lx, sfy + 21.5, lz, 4.2, 2.0, 0.8, 0xfff8e0, MAT.EMISSIVE, { p1: 220, col: false });
      }
    }
  }

  // ==========================================================================
  // 9. FIFTH STREET BRIDGE, NORTH AVE & 10TH ST BRIDGES + I-75/I-85 CONNECTOR!
  // ==========================================================================
  {
    // Fifth Street Bridge: Iconic green-parked pedestrian + road bridge over I-75/I-85 Connector!
    const bx0 = 556.0, bx1 = 650.0, bz = -246.0;
    const byL = heightAt(bx0, bz), byR = heightAt(bx1, bz);
    const bridgeY = Math.max(byL, byR) + 0.8;
    reg('fifth_street_bridge', 'Fifth Street Bridge', (bx0 + bx1) * 0.5 - 12, bz, 0.5, 90, 'Park-topped bridge over I-75/I-85 connecting to Tech Square', bridgeY + 0.5);

    const bw = bx1 - bx0;
    const bcx = (bx0 + bx1) * 0.5;
    // Main bridge concrete deck slab (walkable on top, clear underpass ceiling below!)
    B.addBox(bcx, bridgeY - 1.4, bz, bw, 1.4, 48.0, 0xc8c6be, MAT.CONCRETE, { col: true, bottom: true });
    // Center asphalt roadway across Fifth St Bridge + crosswalks
    B.addBox(bcx, bridgeY, bz, bw, 0.14, 15.0, 0x3b3e42, MAT.ASPHALT, { col: false });
    // North & South lush raised GREEN PARK PLANTER STRIPS with trees!
    for (const dz of [-16.5, 16.5]) {
      B.addBox(bcx, bridgeY, bz + dz, bw - 4, 0.55, 12.0, 0x529238, MAT.GRASS, { col: true, surf: SURF.GRASS });
      for (let tx = bx0 + 10; tx <= bx1 - 10; tx += 15) {
        B.addTree(tx, bridgeY + 0.55, bz + dz, 0.82, tx + dz);
      }
    }
    // White architectural concrete railings / parapets on North & South bridge edges
    B.addBox(bcx, bridgeY, bz - 23.6, bw, 1.45, 0.7, 0xe8e6de, MAT.CONCRETE, { col: true });
    B.addBox(bcx, bridgeY, bz + 23.6, bw, 1.45, 0.7, 0xe8e6de, MAT.CONCRETE, { col: true });
    // Approach ramps smoothing bridge into East Campus (West) and Tech Square (East)
    B.addStairs(bx0 - 5.0, byL - 0.3, bz, 44.0, Math.max(0.4, bridgeY - byL + 0.3), 10.0, 4, -Math.PI * 0.5, 0xc8c6be, MAT.CONCRETE);
    B.addStairs(bx1 + 5.0, byR - 0.3, bz, 44.0, Math.max(0.4, bridgeY - byR + 0.3), 10.0, 4, Math.PI * 0.5, 0xc8c6be, MAT.CONCRETE);

    // North Avenue Bridge over I-75/I-85 Connector (x = 616..698, z = 373)
    const naY = Math.max(heightAt(614, 373), heightAt(700, 373)) + 0.5;
    B.addBox(657, naY - 1.4, 373, 86, 1.4, 24.0, 0xc8c6be, MAT.CONCRETE, { col: true, bottom: true });
    B.addBox(657, naY, 373, 86, 0.14, 15.0, 0x3b3e42, MAT.ASPHALT, { col: false });
    B.addBox(657, naY, 361.4, 86, 1.2, 0.6, 0xe6e4dc, MAT.CONCRETE, { col: true });
    B.addBox(657, naY, 384.6, 86, 1.2, 0.6, 0xe6e4dc, MAT.CONCRETE, { col: true });

    // 10th Street Bridge over I-75/I-85 Connector (x = 546..618, z = -760)
    const t10Y = Math.max(heightAt(544, -760), heightAt(620, -760)) + 0.5;
    B.addBox(582, t10Y - 1.4, -760, 76, 1.4, 26.0, 0xc8c6be, MAT.CONCRETE, { col: true, bottom: true });
    B.addBox(582, t10Y, -760, 76, 0.14, 17.0, 0x3b3e42, MAT.ASPHALT, { col: false });
    B.addBox(582, t10Y, -772.6, 76, 1.2, 0.6, 0xe6e4dc, MAT.CONCRETE, { col: true });
    B.addBox(582, t10Y, -747.4, 76, 1.2, 0.6, 0xe6e4dc, MAT.CONCRETE, { col: true });

    // Overhead green Interstate highway sign gantries along I-75/I-85 Connector!
    for (const [gx, gz] of [[630, 80], [608, -110], [594, -440]]) {
      const gy = heightAt(gx, gz);
      B.addCylinder(gx - 28, gy, gz, 0.4, 0.35, 9.5, 6, 0xb8bcc0, MAT.SOLID, { col: true });
      B.addCylinder(gx + 28, gy, gz, 0.4, 0.35, 9.5, 6, 0xb8bcc0, MAT.SOLID, { col: true });
      B.addBox(gx, gy + 8.6, gz, 57.0, 0.9, 0.9, 0xc0c4c8, MAT.SOLID, { col: false });
      B.addBox(gx - 12, gy + 7.2, gz, 11.0, 3.2, 0.35, 0x166838, MAT.SOLID, { col: false });
      B.addBox(gx + 12, gy + 7.2, gz, 11.0, 3.2, 0.35, 0x166838, MAT.SOLID, { col: false });
    }
  }

  // ==========================================================================
  // 10. TECH SQUARE — CODA, SCHELLER, NCR, BILTMORE!
  // ==========================================================================
  {
    // CODA (856.5, -93.3, 119m tall!) — Iconic faceted diagonal-truss glass tower!
    suppressedIds.add('w714119667');
    const cx = 856.5, cz = -93.3, cy = heightAt(cx, cz);
    reg('tech_square', 'Tech Square & Coda', 762.0, -225.0, 0.5, 130, 'Coda skyscraper, Scheller Business & Tech Square plaza');

    // Ground courtyard podium
    B.addBox(cx, cy - 2.0, cz, 98.0, 14.0, 62.0, 0x8ea2b2, MAT.FACADE_GLASS, { p1: 42, p2: 26, col: true });
    // Main dramatic 119m gleaming faceted blue-glass tower!
    B.addBox(cx + 8.0, cy + 12.0, cz - 4.0, 58.0, 106.0, 44.0, 0x5c8ab0, MAT.FACADE_GLASS, {
      p1: 40, p2: 24, p3: 0, col: true, topColor: 0x485664, topMat: MAT.ROOF
    });
    // Signature crisp white structural steel exostructure bands & corner ribs
    for (let f = 0; f < 6; f++) {
      B.addBox(cx + 8.0, cy + 18.0 + f * 17.5, cz - 4.0, 59.0, 0.9, 45.0, 0xe8ecef, MAT.SOLID, { col: false });
    }
    B.addBox(cx + 8.0, cy + 118.0, cz - 4.0, 52.0, 7.0, 38.0, 0x7098b8, MAT.FACADE_GLASS, { p1: 35, p2: 24, col: true });

    // SCHELLER COLLEGE OF BUSINESS (857.3, -184.2) — Brick & Limestone with Corner Rotunda
    suppressedIds.add('w42706834');
    const scx = 857.3, scz = -184.2, scy = heightAt(scx, scz);
    B.addBox(scx, scy - 2.0, scz, 104.0, 22.0, 76.0, 0xb8583e, MAT.FACADE_BRICK, {
      p1: 38, p2: 28, p3: 1, col: true, topColor: 0x62666c, topMat: MAT.ROOF
    });
    // Limestone corner glass rotunda facing 5th St & West Peachtree
    B.addCylinder(scx - 46.0, scy - 2.0, scz - 32.0, 14.5, 14.5, 24.5, 16, 0x789cb6, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true });
    B.addCylinder(scx - 46.0, scy + 22.2, scz - 32.0, 15.2, 15.2, 1.4, 16, 0xe2dcd0, MAT.CONCRETE, { col: true });

    // NCR GLOBAL HQ (707.5, -474.9, 73m!) — Gleaming Twin Glass Towers with Cantilever!
    suppressedIds.add('w26795281');
    const nx = 707.5, nz = -474.9, ny = heightAt(nx, nz);
    B.addBox(nx, ny - 2.5, nz, 124.0, 16.0, 90.0, 0x8ea0ae, MAT.FACADE_STONE, { p1: 40, p2: 30, p3: 1, col: true });
    B.addBox(nx - 26.0, ny + 13.5, nz - 10.0, 44.0, 62.0, 38.0, 0x4e7aa0, MAT.FACADE_GLASS, { p1: 38, p2: 22, col: true });
    B.addBox(nx + 28.0, ny + 13.5, nz + 12.0, 46.0, 54.0, 38.0, 0x5884aa, MAT.FACADE_GLASS, { p1: 38, p2: 22, col: true });
    B.addBox(nx + 1.0, ny + 32.0, nz + 1.0, 26.0, 8.0, 14.0, 0x6c96b8, MAT.FACADE_GLASS, { p1: 36, p2: 20, col: true, bottom: true });

    // THE BILTMORE (954.0, -251.5, 56m) — Historic Red Brick Twin-Wing Georgian Landmark
    suppressedIds.add('w42792956');
    const bix = 954.0, biz = -251.5, biy = heightAt(bix, biz);
    B.addBox(bix, biy - 2.0, biz, 28.0, 12.0, 116.0, 0xe4dfd4, MAT.FACADE_STONE, { p1: 38, p2: 26, p3: 0, col: true });
    B.addBox(bix, biy + 10.0, biz, 26.0, 44.0, 112.0, 0xb64a38, MAT.FACADE_BRICK, {
      p1: 36, p2: 24, p3: 0, col: true, topColor: 0x484e54, topMat: MAT.ROOF
    });
    B.addBox(bix, biy + 53.5, biz, 27.6, 1.5, 114.0, 0xeae5d8, MAT.CONCRETE, { col: true });
  }

  // ==========================================================================
  // 11. PETERS PARKING DECK (Walkable Rooftop Blue Tennis & Basketball Courts!)
  // ==========================================================================
  {
    suppressedIds.add('w42706659');
    const px = 349.6, pz = -31.3, py = heightAt(px, pz);
    const deckH = 10.4;
    const roofY = py + deckH;
    reg('peters_deck', 'Peters Parking Deck Courts', px, pz - 45, 0.5, 180, 'Walkable rooftop blue tennis & basketball courts', roofY + 0.45);

    // Main concrete parking deck structure (rotated slightly to align with Fowler St)
    B.addBox(px, py - 3.0, pz, 76.0, deckH + 3.0, 184.0, 0xb8b5ae, MAT.FACADE_STONE, {
      yaw: -0.08, p1: 34, p2: 40, p3: 2, col: true, topColor: 0x5c6064, topMat: MAT.ASPHALT
    });
    // Perimeter safety parapet wall around rooftop
    B.addBox(px - 37.2, roofY, pz, 0.8, 1.3, 182.0, 0xd4d0c8, MAT.CONCRETE, { yaw: -0.08, col: true });
    B.addBox(px + 37.2, roofY, pz, 0.8, 1.3, 182.0, 0xd4d0c8, MAT.CONCRETE, { yaw: -0.08, col: true });
    B.addBox(px, roofY, pz - 91.0, 75.0, 1.3, 0.8, 0xd4d0c8, MAT.CONCRETE, { yaw: -0.08, col: true });
    B.addBox(px, roofY, pz + 91.0, 75.0, 1.3, 0.8, 0xd4d0c8, MAT.CONCRETE, { yaw: -0.08, col: true });

    // 4 Crisp Blue Tennis Courts on the North Half of Peters Deck Roof (Atlas Region 3: u: 0.5..1.0, v: 0.5..0.75)!
    for (const [tx, tz] of [[px - 15, pz - 62], [px + 15, pz - 62], [px - 15, pz - 24], [px + 15, pz - 24]]) {
      B.addQuad(
        tx - 13, roofY + 0.08, tz - 17, 0.50, 0.50,
        tx - 13, roofY + 0.08, tz + 17, 0.50, 0.75,
        tx + 13, roofY + 0.08, tz + 17, 1.00, 0.75,
        tx + 13, roofY + 0.08, tz - 17, 1.00, 0.50,
        0xffffff, MAT.ATLAS, 0, 0, 0, { col: false }
      );
      // Tennis net across center!
      B.addBox(tx, roofY + 0.08, tz, 12.0, 0.95, 0.14, 0xe8ecee, MAT.SOLID, { col: true });
    }
    // 2 Blue Basketball Courts on the South Half of Peters Deck Roof!
    for (const bz of [pz + 24, pz + 60]) {
      B.addBox(px, roofY + 0.04, bz, 36.0, 0.06, 22.0, 0x2c5ea6, MAT.TENNIS, { col: false });
      for (const side of [-1, 1]) {
        const hx = px + side * 16.5;
        B.addCylinder(hx, roofY, bz, 0.14, 0.12, 3.4, 6, 0x383c42, MAT.SOLID, { col: true });
        B.addBox(hx - side * 0.4, roofY + 2.8, bz, 0.15, 1.2, 1.85, 0xf4f6f8, MAT.SOLID, { col: false });
      }
    }
    // Wide walkable ramp & staircase from Fowler St up onto the Peters Deck roof courts!
    B.addStairs(px - 42.0, py, pz + 10, 6.0, deckH, 24.0, 24, 0, 0xcac6be, MAT.CONCRETE);
  }

  // ==========================================================================
  // 12. BRITTAIN DINING HALL (Collegiate Gothic East Campus Landmark!)
  // ==========================================================================
  {
    suppressedIds.add('w42706747');
    const bx = 558.4, bz = 244.8, by = heightAt(bx, bz);
    reg('brittain', 'Brittain Dining Hall & Freshman Hill', bx - 22, bz + 8, 0.5, -90, '1928 Collegiate Gothic dining hall on Freshman Hill');

    B.addBox(bx, by - 2.5, bz, 32.0, 11.5, 44.0, 0xb24a38, MAT.FACADE_BRICK, {
      p1: 42, p2: 26, p3: 0, col: true
    });
    // Steep Collegiate Gothic Slate Gabled Roof + Ridge Spire!
    const brRing = new Float32Array([
      bx - 16.4, bz - 22.4,
      bx + 16.4, bz - 22.4,
      bx + 16.4, bz + 22.4,
      bx - 16.4, bz + 22.4,
    ]);
    B.addExtrudedPoly(brRing, null, by + 8.9, by + 9.1, 0x454b52, MAT.ROOF, 0x454b52, MAT.ROOF, {
      roofType: 'gabled', roofH: 8.5, col: true, surf: SURF.SLIPPERY
    });
    // Iconic Copper-topped Gothic Fleche Spire on ridge!
    B.addCylinder(bx, by + 16.5, bz, 1.1, 0.9, 4.5, 8, 0xdcd6c8, MAT.FACADE_STONE, { col: false });
    B.addCylinder(bx, by + 21.0, bz, 1.0, 0.05, 5.2, 8, 0x6ea69e, MAT.ROOF, { col: false });
    // Gothic stone entrance portico & stairs on West side (grounded cleanly into Freshman Hill slope!)
    const brFrontY = Math.min(by - 0.5, heightAt(bx - 22.5, bz) - 0.4);
    B.addBox(bx - 17.5, brFrontY - 1.5, bz, 4.5, (by + 9.0) - (brFrontY - 1.5), 11.0, 0xded8cc, MAT.FACADE_STONE, { p1: 35, p2: 25, col: true });
    B.addStairs(bx - 21.8, brFrontY, bz, 8.2, Math.max(1.2, (by + 1.2) - brFrontY), 4.6, 8, -Math.PI * 0.5, 0xd8d2c6, MAT.CONCRETE);
  }

  // ==========================================================================
  // 13. WEST VILLAGE DINING COMMONS (Willage!)
  // ==========================================================================
  {
    suppressedIds.add('w516716114');
    suppressedIds.add('w516716115');
    const wx = -682.0, wz = -512.0, wy = heightAt(wx, wz);
    reg('west_village', 'West Village (Willage)', wx + 36, wz + 16, 0.5, -60, 'West Campus dining commons & plaza');

    B.addBox(wx, wy - 2.5, wz, 56.0, 12.8, 44.0, 0xb85c3e, MAT.FACADE_BRICK, { p1: 40, p2: 28, p3: 1, col: true });
    B.addBox(wx + 24.0, wy - 2.0, wz + 8.0, 26.0, 11.5, 24.0, 0x769ab2, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true });
    // Warm timber overhanging eaves
    B.addBox(wx + 6.0, wy + 10.3, wz + 2.0, 72.0, 1.0, 48.0, 0xaa7442, MAT.WOOD, { col: true, bottom: true, topColor: 0x5c6268, topMat: MAT.ROOF });
    B.addStairs(wx + 39.0, wy - 0.5, wz + 12.0, 14.0, 1.8, 5.0, 6, -Math.PI * 0.5, 0xd4d0c6, MAT.CONCRETE);
  }

  // ==========================================================================
  // 14. MCCAMISH PAVILION & RUSS CHANDLER BASEBALL STADIUM!
  // ==========================================================================
  {
    // McCamish Pavilion (422.4, -657.9) — Iconic sweeping circular white ribbed arena dome!
    suppressedIds.add('w42726641');
    const mx = 422.4, mz = -657.9, my = heightAt(mx, mz);
    reg('mccamish', 'McCamish Pavilion', mx - 62, mz + 24, 0.5, -110, 'Georgia Tech basketball arena dome');

    // Circular glass & brick base concourse
    B.addCylinder(mx, my - 3.0, mz, 52.0, 52.0, 12.5, 24, 0x7496b0, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true });
    // Sweeping white ribbed architectural dome (3 stepped sloped frustums -> crisp dome!)
    B.addCylinder(mx, my + 9.5, mz, 55.0, 43.0, 6.0, 24, 0xeaecef, MAT.FACADE_METAL, { col: true });
    B.addCylinder(mx, my + 15.5, mz, 43.0, 24.0, 4.8, 24, 0xe4e8ec, MAT.FACADE_METAL, { col: true });
    B.addCylinder(mx, my + 20.3, mz, 24.0, 0.5, 2.6, 24, 0xdce2e6, MAT.FACADE_METAL, { col: true });
    // Gold entrance accent canopy
    B.addBox(mx - 48.0, my + 4.5, mz + 18.0, 16.0, 1.2, 24.0, 0xeaaa00, MAT.SOLID, { yaw: 0.35, col: true });

    // Russ Chandler Baseball Stadium (247.0, -332.8)
    const rx = 256.0, rz = -336.0, ry = heightAt(rx, rz);
    reg('russ_chandler', 'Russ Chandler Stadium', rx - 10, rz + 28, 1.0, 145, 'Georgia Tech baseball diamond & stands');

    // Striped outfield grass lawn (fan/square centered on diamond)
    B.addCylinder(rx, ry - 0.5, rz, 62.0, 62.0, 0.6, 16, 0x428c3a, MAT.TURF, { col: true, surf: SURF.GRASS });
    // Terracotta baseball infield diamond & pitcher's mound!
    const hx = rx - 26.0, hz = rz + 26.0; // Home plate SW corner
    B.addBox(hx + 16.0, ry + 0.14, hz - 16.0, 28.0, 0.08, 28.0, 0xb8764a, MAT.DIRT_TRACK, { yaw: Math.PI * 0.25, col: false });
    B.addBox(hx + 16.0, ry + 0.18, hz - 16.0, 20.0, 0.08, 20.0, 0x4c9640, MAT.TURF, { yaw: Math.PI * 0.25, col: false });
    B.addCylinder(hx + 14.5, ry + 0.18, hz - 14.5, 2.8, 2.2, 0.35, 10, 0xb8764a, MAT.DIRT_TRACK, { col: true });
    // White bases (Home, 1st, 2nd, 3rd)
    for (const [bx0, bz0] of [[hx, hz], [hx + 27, hz], [hx + 27, hz - 27], [hx, hz - 27]]) {
      B.addBox(bx0, ry + 0.22, bz0, 0.85, 0.12, 0.85, 0xf8faf8, MAT.SOLID, { col: false });
    }
    // Outfield dark-green wall + Russ Chandler Scoreboard (Atlas Region 4 bottom: u: 0.5..1.0, v: 0.875..1.0)
    B.addBox(rx + 28, ry, rz - 48, 68.0, 4.2, 1.2, 0x164a2a, MAT.CONCRETE, { yaw: 0.68, col: true });
    B.addBox(rx + 22, ry + 4.0, rz - 52, 22.0, 9.0, 1.6, 0x10281c, MAT.SOLID, { yaw: 0.68, col: true });
    B.addQuad(
      rx + 14, ry + 4.4, rz - 56, 0.50, 1.00,
      rx + 30, ry + 4.4, rz - 46, 1.00, 1.00,
      rx + 30, ry + 12.6, rz - 46, 1.00, 0.875,
      rx + 14, ry + 12.6, rz - 56, 0.50, 0.875,
      0xffffff, MAT.ATLAS, 1, 0, 0, { col: false }
    );
    // Walkable concrete grandstand behind home plate
    for (let t = 0; t < 8; t++) {
      B.addBox(hx - 10 - t * 1.4, ry + t * 0.9, hz + 10 + t * 1.4, 48.0, 1.2, 2.0, 0xd4d0c8, MAT.CONCRETE, { yaw: 0.78, col: true });
    }
  }

  // ==========================================================================
  // 15. CROSLAND TOWER, PRICE GILBERT LIBRARY & VAN LEER ECE!
  // ==========================================================================
  {
    // Crosland Tower (200.4, 51.3) — Distinctive 8-story vertical limestone sun-fins tower!
    suppressedIds.add('r3178620');
    const cx = 200.4, cz = 51.3, cy = heightAt(cx, cz);
    B.addBox(cx, cy - 2.5, cz, 36.0, 32.0, 36.0, 0x708ca2, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true, topColor: 0x62666c, topMat: MAT.ROOF });
    // Iconic vertical white architectural sun-shading fins wrapping Crosland Tower
    for (let i = -16; i <= 16; i += 3.2) {
      B.addBox(cx + i, cy + 1.0, cz - 18.3, 0.55, 29.0, 1.2, 0xeae6dc, MAT.CONCRETE, { col: false });
      B.addBox(cx + i, cy + 1.0, cz + 18.3, 0.55, 29.0, 1.2, 0xeae6dc, MAT.CONCRETE, { col: false });
      B.addBox(cx - 18.3, cy + 1.0, cz + i, 1.2, 29.0, 0.55, 0xeae6dc, MAT.CONCRETE, { col: false });
      B.addBox(cx + 18.3, cy + 1.0, cz + i, 1.2, 29.0, 0.55, 0xeae6dc, MAT.CONCRETE, { col: false });
    }
    B.addBox(cx, cy + 30.0, cz, 38.0, 2.2, 38.0, 0xe6e2d8, MAT.CONCRETE, { col: true });

    // Price Gilbert Library (149.9, 32.9) — Full glass curtain wall library linked to CULC & Crosland!
    suppressedIds.add('r3178630');
    const px = 149.9, pz = 32.9, py = heightAt(px, pz);
    B.addBox(px, py - 2.5, pz, 64.0, 17.5, 30.0, 0x6c90ac, MAT.FACADE_GLASS, { p1: 38, p2: 24, col: true, topColor: 0x5c6066, topMat: MAT.ROOF });

    // Van Leer ECE Circular Auditorium Drum (14.6, -127.6)
    const vx = 2.0, vz = -102.0, vy = heightAt(vx, vz);
    B.addCylinder(vx, vy - 2.0, vz, 16.5, 16.5, 11.5, 20, 0xb8543c, MAT.FACADE_BRICK, { p1: 36, p2: 24, col: true, topColor: 0x585c62, topMat: MAT.ROOF });
    B.addCylinder(vx, vy + 9.2, vz, 17.2, 17.2, 0.9, 20, 0xe2ddd2, MAT.CONCRETE, { col: true });
  }

  // ==========================================================================
  // 16. 1996 OLYMPIC CAULDRON, BANK OF AMERICA PLAZA, COCA-COLA & GT SIGNS!
  // ==========================================================================
  {
    // 1996 Olympic Cauldron Tower (703, 108)
    const ox = 703.0, oz = 108.0, oy = heightAt(ox, oz);
    B.addCylinder(ox, oy, oz, 3.2, 1.6, 26.0, 8, 0xe8ecef, MAT.SOLID, { p1: 160, col: true });
    B.addCylinder(ox, oy + 26.0, oz, 1.4, 4.2, 4.5, 12, 0x8ea4b8, MAT.SOLID, { p1: 200, col: true });
    B.addCylinder(ox, oy + 30.2, oz, 2.2, 0.2, 5.0, 8, 0xffaa18, MAT.EMISSIVE, { p1: 240, col: false });

    // BANK OF AMERICA PLAZA (1035.2, 420.1, 312m!) — Iconic Atlanta Art-Deco Skyscraper & Gold Spire!
    suppressedIds.add('w39449840');
    const bax = 1035.2, baz = 420.1, bay = heightAt(bax, baz);
    B.addBox(bax, bay - 4.0, baz, 52.0, 175.0, 52.0, 0xa86c5c, MAT.FACADE_STONE, { p1: 42, p2: 24, p3: 0, col: true });
    B.addBox(bax, bay + 171.0, baz, 42.0, 62.0, 42.0, 0xa66a5a, MAT.FACADE_STONE, { p1: 42, p2: 24, p3: 0, col: true });
    B.addBox(bax, bay + 233.0, baz, 30.0, 36.0, 30.0, 0xa46858, MAT.FACADE_STONE, { p1: 40, p2: 22, p3: 0, col: true });
    // Iconic Illuminated Gold Pyramidal Lattice Crown & Needle Spire!
    const crRing = new Float32Array([bax - 15, baz - 15, bax + 15, baz - 15, bax + 15, baz + 15, bax - 15, baz + 15]);
    B.addExtrudedPoly(crRing, null, bay + 269.0, bay + 269.2, 0xf2b824, MAT.EMISSIVE, 0xf2b824, MAT.EMISSIVE, {
      roofType: 'pyramidal', roofH: 32.0, col: false
    });
    B.addCylinder(bax, bay + 298.0, baz, 0.7, 0.08, 28.0, 8, 0xffd040, MAT.EMISSIVE, { col: false });

    // ONE COCA-COLA PLAZA (65.2, 419.2, 123m)
    suppressedIds.add('w536717630');
    const ccx = 65.2, ccz = 419.2, ccy = heightAt(ccx, ccz);
    B.addBox(ccx, ccy - 3.0, ccz, 48.0, 112.0, 48.0, 0xeae6de, MAT.FACADE_STONE, { p1: 42, p2: 26, p3: 1, col: true });
    B.addBox(ccx, ccy + 109.0, ccz, 36.0, 16.0, 36.0, 0xeeebe4, MAT.FACADE_STONE, { p1: 40, p2: 26, p3: 1, col: true });

    // GEORGIA TECH CAMPUS MONUMENT SIGNS (Atlas Region 4 top: u: 0.5..1.0, v: 0.75..0.875)
    const signs = [
      [-18.0, 62.0, 0.0],       // South Tech Green
      [252.0, 290.0, 0.0],      // Tech Tower Lawn / North Ave
      [660.0, -242.0, -1.57],   // Tech Square Entrance (East end of 5th St Bridge)
      [-515.0, -140.0, 1.57],   // CRC / Ferst Dr
    ];
    for (const [sx, sz, syaw] of signs) {
      const sy = heightAt(sx, sz);
      B.addBox(sx, sy - 0.3, sz, 7.6, 2.8, 1.1, 0xc8c2b4, MAT.CONCRETE, { yaw: syaw, col: true });
      const c = Math.cos(syaw), s = Math.sin(syaw);
      const offX = -0.6 * s, offZ = 0.6 * c;
      const dx = 3.4 * c, dz = 3.4 * s;
      // Front face
      B.addQuad(
        sx - dx + offX, sy + 0.4, sz - dz + offZ, 0.50, 0.875,
        sx + dx + offX, sy + 0.4, sz + dz + offZ, 1.00, 0.875,
        sx + dx + offX, sy + 2.3, sz + dz + offZ, 1.00, 0.750,
        sx - dx + offX, sy + 2.3, sz - dz + offZ, 0.50, 0.750,
        0xffffff, MAT.ATLAS, 0, 0, 0, { col: false }
      );
      // Back face
      B.addQuad(
        sx + dx - offX, sy + 0.4, sz + dz - offZ, 0.50, 0.875,
        sx - dx - offX, sy + 0.4, sz - dz - offZ, 1.00, 0.875,
        sx - dx - offX, sy + 2.3, sz - dz - offZ, 1.00, 0.750,
        sx + dx - offX, sy + 2.3, sz + dz - offZ, 0.50, 0.750,
        0xffffff, MAT.ATLAS, 0, 0, 0, { col: false }
      );
    }

    // Extra iconic teleport destinations (using OSM + enhanced buildings!)
    reg('nav', 'North Ave Apartments', 538, 495, 0.5, 0, 'North Avenue Apartments courtyard & towers');
    reg('skiles', 'Skiles Walkway & Quad', 99, 72, 0.5, 0, 'Iconic Skiles Walkway & central quad');
    reg('biotech', 'Biotech Quad', 45, -455, 0.5, 180, 'Petit, Ford ES&T & Marcus Nanotech research quad');
    reg('frat_row', 'Frat Row & Techwood Dr', 435, -135, 0.5, 180, 'Historic Greek Row along Techwood Drive');
  }

  return { suppressedIds, landmarkMeta };
}
