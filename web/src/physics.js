// Collision and rendering share the same triangle diagonal and 2 m samples.
// A metric spatial index replaces the fixed-size collision grid of the cartridge.
export class Campus {
  constructor(elevations) {
    this.elevations = new Int16Array(elevations)
    this.cells = new Map()
    this.rect(0, -994, 2790, 2, 200)
    this.rect(0, 994, 2790, 2, 200)
    this.rect(-1394, 0, 2, 1990, 200)
    this.rect(1394, 0, 2, 1990, 200)
  }
  height(x, z) {
    const u = Math.max(0, Math.min(1399.999, 700 + x * 0.5))
    const v = Math.max(0, Math.min(999.999, 500 + z * 0.5))
    const a = u | 0,
      b = v | 0,
      i = a + b * 1401,
      s = u - a,
      t = v - b
    const h = this.elevations
    return (
      0.01 *
      (s + t < 1
        ? h[i] * (1 - s - t) + h[i + 1] * s + h[i + 1401] * t
        : h[i + 1402] * (s + t - 1) + h[i + 1] * (1 - t) + h[i + 1401] * (1 - s))
    )
  }
  cell(x, z) {
    return this.cells.get(Math.floor(z / 12) * 1000 + Math.floor(x / 12))
  }
  index(shape, x0, z0, x1, z1) {
    for (let z = Math.floor((z0 - 2) / 12); z <= Math.floor((z1 + 2) / 12); z++)
      for (let x = Math.floor((x0 - 2) / 12); x <= Math.floor((x1 + 2) / 12); x++) {
        const id = z * 1000 + x
        if (!this.cells.has(id)) this.cells.set(id, [])
        this.cells.get(id).push(shape)
      }
  }
  solid(rings, top, base = -100) {
    let x0 = Infinity,
      x1 = -Infinity,
      z0 = Infinity,
      z1 = -Infinity
    const edges = []
    for (const ring of rings)
      for (let i = 0; i < ring.length; i++) {
        const [x, z] = ring[i],
          [a, b] = ring[(i + 1) % ring.length]
        x0 = Math.min(x, x0)
        z0 = Math.min(z, z0)
        x1 = Math.max(x, x1)
        z1 = Math.max(z, z1)
        if (a !== x || b !== z) edges.push([x, z, a - x, b - z, 1 / ((a - x) ** 2 + (b - z) ** 2)])
      }
    this.index({ x0, z0, x1, z1, edges, top, base }, x0, z0, x1, z1)
  }
  rect(x, z, w, d, top, angle = 0, base) {
    const c = Math.cos(angle),
      s = Math.sin(angle)
    this.solid(
      [
        [
          [-1, -1],
          [-1, 1],
          [1, 1],
          [1, -1],
        ].map(([i, j]) => [x + (i * c * w + j * s * d) / 2, z + (j * c * d - i * s * w) / 2]),
      ],
      top,
      base,
    )
  }
  pole(x, z, r, top) {
    this.index({ x, z, r, top, base: -100 }, x - r, z - r, x + r, z + r)
  }
  floor(x, y, z) {
    let h = this.height(x, z)
    const cell = this.cell(x, z)
    if (cell)
      for (const o of cell) {
        if (!o.edges || o.top <= h || o.top > y + 0.64 || x < o.x0 || x > o.x1 || z < o.z0 || z > o.z1)
          continue
        let inside = false
        for (const [u, v, dx, dz] of o.edges) {
          if (v > z !== v + dz > z && x < u + (dx * (z - v)) / dz) inside = !inside
        }
        if (inside) h = o.top
      }
    return h
  }
  push(x, y, z, r, output) {
    let nx = 0,
      nz = 0,
      hit = false
    const cell = this.cell(x, z)
    if (!cell) return false
    for (const o of cell) {
      if (y > o.top || y < o.base) continue
      if (!o.edges) {
        const d = Math.hypot(x - o.x, z - o.z)
        if (d >= o.r + r || d === 0) continue
        nx = (x - o.x) / d
        nz = (z - o.z) / d
        x = o.x + nx * (o.r + r)
        z = o.z + nz * (o.r + r)
        hit = true
        continue
      }
      if (x < o.x0 - r || x > o.x1 + r || z < o.z0 - r || z > o.z1 + r) continue
      for (const [u, v, dx, dz, inv] of o.edges) {
        const t = Math.min(1, Math.max(0, ((x - u) * dx + (z - v) * dz) * inv))
        const a = x - u - dx * t,
          b = z - v - dz * t,
          d2 = a * a + b * b
        if (d2 >= r * r || d2 < 1e-12) continue
        const d = Math.sqrt(d2)
        nx = a / d
        nz = b / d
        x += nx * (r - d)
        z += nz * (r - d)
        hit = true
      }
    }
    if (hit) {
      output[0] = x * 100
      output[1] = z * 100
      output[2] = nx
      output[3] = nz
    }
    return hit
  }
}
