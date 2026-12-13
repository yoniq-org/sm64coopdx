// Simulator coordinates are metres. CoopDX uses signed 16-bit collision vertices.
export const UNITS = 100;
const CELL = 32,
  RADIUS = 42;
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

function clip(points, axis, edge, sign) {
  const result = [];
  let a = points.at(-1);
  for (const b of points) {
    const da = (a[axis] - edge) * sign,
      db = (b[axis] - edge) * sign;
    if (da >= 0 !== db >= 0) {
      const t = da / (da - db);
      result.push(a.map((v, i) => v + (b[i] - v) * t));
    }
    if (db >= 0) result.push(b);
    a = b;
  }
  return result;
}

class TerrainStream {
  constructor(origin) {
    this.origin = origin;
    this.vertices = [];
    this.faces = [];
    this.commands = [];
    this.indices = new Map();
  }
  vertex(p) {
    const coords = p.map((v, i) =>
      clamp(Math.round((v - this.origin[i]) * UNITS), -32767, 32767),
    );
    const key = coords.join(",");
    if (!this.indices.has(key)) {
      this.indices.set(key, this.indices.size);
      this.vertices.push(...coords);
    }
    return this.indices.get(key);
  }
  triangle(a, b, c) {
    if (this.indices.size > 24000 || this.faces.length > 84000) this.flush();
    const tri = [a, b, c].map((p) => this.vertex(p));
    if (new Set(tri).size === 3) this.faces.push(...tri);
  }
  bounded(a, b, c) {
    let poly = [a, b, c];
    for (const axis of [0, 2, 1]) {
      const radius = axis === 1 ? 290 : RADIUS + 2;
      for (const side of [-1, 1]) {
        const edge = this.origin[axis] + side * radius;
        if (poly.some((p) => (p[axis] - edge) * side > 0))
          poly = clip(poly, axis, edge, -side);
        if (poly.length < 3) return;
      }
    }
    for (let i = 2; i < poly.length; i++)
      this.triangle(poly[0], poly[i - 1], poly[i]);
  }
  flush() {
    if (!this.faces.length) return;
    this.commands.push(64, this.vertices.length / 3);
    for (const n of this.vertices) this.commands.push(n);
    this.commands.push(0, this.faces.length / 3);
    for (const n of this.faces) this.commands.push(n);
    this.commands.push(65);
    this.indices.clear();
    this.vertices.length = 0;
    this.faces.length = 0;
  }
  finish() {
    this.flush();
    this.commands.push(66);
    return Int16Array.from(this.commands);
  }
}

// Shapes in the original collision registry include door openings, courtyards,
// raised walkways, stadium terraces, interior floors, tree trunks and furniture.
export class CampusCollision {
  constructor(ctx, engine) {
    this.ctx = ctx;
    this.engine = engine;
    this.origin = [Infinity, 0, Infinity];
    this.cells = new Map();
    this.count = -1;
  }
  index() {
    const col = this.ctx.collide;
    if (col.count === this.count) return;
    this.count = col.count;
    this.cells.clear();
    col.forEach((s) => {
      for (
        let x = Math.floor(s.minx / CELL);
        x <= Math.floor(s.maxx / CELL);
        x++
      )
        for (
          let z = Math.floor(s.minz / CELL);
          z <= Math.floor(s.maxz / CELL);
          z++
        ) {
          const key = x + "," + z;
          if (!this.cells.has(key)) this.cells.set(key, []);
          this.cells.get(key).push(s);
        }
    });
  }
  update(x, y, z, force = false) {
    if (
      !force &&
      Math.abs(x - this.origin[0]) <= 19 &&
      Math.abs(z - this.origin[2]) <= 19 &&
      Math.abs(y - this.origin[1]) <= 100
    )
      return;
    this.index();
    const old = this.origin;
    const ox = Math.round(x / 16) * 16,
      oz = Math.round(z / 16) * 16,
      oy = Math.round(y / 32) * 32;
    this.origin = [ox, oy, oz];
    const mesh = new TerrainStream(this.origin),
      ter = this.ctx.terrain;
    if (!this.ctx.inside) {
      // Align the terrestrial grid and its diagonal with the original DEM.
      const step = ter.dx / Math.ceil(ter.dx / 2),
        h = this.ctx.ground?.drawnAt?.bind(this.ctx.ground) || ter.heightAt;
      const x0 = Math.floor((ox - RADIUS - ter.x0) / step) * step + ter.x0;
      const z0 = Math.floor((oz - RADIUS - ter.z0) / step) * step + ter.z0;
      let row = [];
      const next = (zz) => {
        const r = [];
        for (let xx = x0; xx < ox + RADIUS + step; xx += step)
          r.push([xx, h(xx, zz), zz]);
        return r;
      };
      row = next(z0);
      for (let zz = z0; zz < oz + RADIUS; zz += step) {
        const far = next(zz + step);
        for (let i = 0; i + 1 < row.length; i++) {
          mesh.triangle(row[i], far[i], row[i + 1]);
          mesh.triangle(row[i + 1], far[i], far[i + 1]);
        }
        row = far;
      }
    }
    const shapes = new Set();
    for (
      let cx = Math.floor((ox - RADIUS) / CELL);
      cx <= Math.floor((ox + RADIUS) / CELL);
      cx++
    )
      for (
        let cz = Math.floor((oz - RADIUS) / CELL);
        cz <= Math.floor((oz + RADIUS) / CELL);
        cz++
      )
        for (const s of this.cells.get(cx + "," + cz) || []) shapes.add(s);
    for (const shape of shapes) {
      if (
        !shape.alive ||
        shape.top < oy - 290 ||
        shape.bottom > oy + 290 ||
        shape.minx > ox + RADIUS ||
        shape.maxx < ox - RADIUS ||
        shape.minz > oz + RADIUS ||
        shape.maxz < oz - RADIUS
      )
        continue;
      this.shape(mesh, shape);
    }
    const data = mesh.finish(),
      g = this.engine,
      ptr = g._malloc(data.byteLength);
    g.HEAP16.set(data, ptr / 2);
    g._campus_terrain(ptr);
    g._free(ptr);
    if (Number.isFinite(old[0]) && !force)
      g._campus_rebase(...old.map((v, i) => (v - this.origin[i]) * UNITS));
  }
  shape(mesh, s) {
    const T = this.ctx.THREE;
    const rings = s.rings
      .map((r) => {
        const points = [];
        for (let i = 0; i < r.length; i += 2)
          if (
            !points.length ||
            r[i] !== points.at(-1).x ||
            r[i + 1] !== points.at(-1).y
          )
            points.push(new T.Vector2(r[i], r[i + 1]));
        if (points.length > 1 && points[0].equals(points.at(-1))) points.pop();
        return points;
      })
      .filter((r) => r.length >= 3);
    if (!rings.length) return;
    // XZ clockwise is upward-facing; the outer sides face away from the solid.
    rings.forEach((r, i) => {
      if (T.ShapeUtils.isClockWise(r) !== (i === 0)) r.reverse();
    });
    const top = (p) => [p.x, s.height(p.x, p.y), p.y],
      bottom = (p) => [p.x, s.bottom, p.y];
    for (const r of rings)
      for (let i = 0; i < r.length; i++) {
        const a = r[i],
          b = r[(i + 1) % r.length];
        mesh.bounded(top(a), bottom(a), top(b));
        mesh.bounded(top(b), bottom(a), bottom(b));
      }
    const flat = rings.flat();
    const upper = (a, b, c, depth) => {
      if (s.ramp && depth < 6) {
        const mid = (p, q) => new T.Vector2((p.x + q.x) / 2, (p.y + q.y) / 2);
        const ab = mid(a, b),
          bc = mid(b, c),
          ca = mid(c, a);
        if (
          [
            [a, b, ab],
            [b, c, bc],
            [c, a, ca],
          ].some(
            ([p, q, m]) =>
              Math.abs(
                s.height(m.x, m.y) -
                  (s.height(p.x, p.y) + s.height(q.x, q.y)) / 2,
              ) > 0.04,
          )
        ) {
          upper(a, ab, ca, depth + 1);
          upper(ab, b, bc, depth + 1);
          upper(ca, bc, c, depth + 1);
          upper(ab, bc, ca, depth + 1);
          return;
        }
      }
      mesh.bounded(top(a), top(b), top(c));
    };
    for (let [i, j, k] of T.ShapeUtils.triangulateShape(
      rings[0],
      rings.slice(1),
    )) {
      const a = flat[i],
        b = flat[j],
        c = flat[k];
      const ccw = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0;
      if (s.walkable) upper(a, ccw ? c : b, ccw ? b : c, 0);
      if (s.bottom > mesh.origin[1] - 290)
        mesh.bounded(bottom(a), bottom(ccw ? b : c), bottom(ccw ? c : b));
    }
  }
}
