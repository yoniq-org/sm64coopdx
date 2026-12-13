import * as T from 'three'
import {
  Batch,
  canvasMap,
  random,
  stone,
  iron,
  glass,
  navy,
  brick,
  gold,
  textPanel,
} from './graphics.js'
function canopyMaterial() {
  const rng = random(151)
  // Clusters of leaflets, with small gaps for the sky and lighter tips.
  const map = canvasMap(512, 512, (ctx, w, h) => {
    for (let j = 0; j < 240; j++) {
      const x = rng() * w,
        y = rng() * h,
        r = 15 + rng() * 30
      const bright = 90 + rng() * 130
      for (let i = 0; i < 44; i++) {
        const angle = rng() * 6.283,
          dist = Math.sqrt(rng()) * r
        const dx = x + Math.sin(angle) * dist,
          dy = y + Math.cos(angle) * dist
        const lum = Math.min(255, Math.floor(bright + rng() * 65))
        ctx.fillStyle = 'rgb(' + lum + ',' + lum + ',' + Math.floor(lum * 0.93) + ')'
        const u = 3 + rng() * 7,
          v = 3 + rng() * 5
        for (const a of dx < 12 ? [dx, dx + w] : dx > w - 12 ? [dx, dx - w] : [dx]) {
          for (const b of dy < 12 ? [dy, dy + h] : dy > h - 12 ? [dy, dy - h] : [dy]) {
            ctx.beginPath()
            ctx.ellipse(a, b, u, v, angle, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
    }
  })
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(2, 1)
  map.colorSpace = T.NoColorSpace
  return new T.MeshLambertMaterial({ map, vertexColors: true, alphaTest: 0.51, side: T.DoubleSide })
}

function trees(scene, world, points) {
  const canopy = canopyMaterial(),
    distant = new T.MeshLambertMaterial({ vertexColors: true })
  const rng = random(117),
    tiles = new Map(),
    m = new T.Matrix4()
  const leaves = [0x6ab135, 0x93bc36, 0x4e9740, 0x6eaf4a, 0x50913f, 0x84bb3d]
  for (const [x, z, h, r, k] of points) {
    const key = Math.floor(x / 118) + 100 * Math.floor(z / 118)
    if (!tiles.has(key)) tiles.set(key, [])
    tiles.get(key).push([x, world.height(x, z), z, h, r, k])
    world.pole(x, z, Math.max(0.16, r * 0.089), world.height(x, z) + h * 0.69)
  }
  const groups = []
  for (const tile of tiles.values()) {
    const group = new T.Group(),
      trunk = new Batch(),
      near = [],
      far = []
    for (const [x, y, z, h, r, k] of tile) {
      const col = new T.Color(leaves[k])
      const bark = k % 2 ? 0x64412b : 0x624937
      trunk.cylinder(x, y + h * 0.32 - 0.22, z, r * 0.079, h * 0.68 + 0.5, bark, 7, 0.52)
      for (let i = 0; i < 3; i++) {
        const a = (x + i * 2.1) % 6.28
        trunk.cylinder(
          x + Math.sin(a) * r * 0.25,
          y + h * 0.42,
          z + Math.cos(a) * r * 0.25,
          r * 0.055,
          h * 0.29,
          bark,
          5,
          0.5,
          a - Math.PI / 2,
          -0.54,
        )
        trunk.cylinder(
          x + Math.sin(a) * r * 0.68,
          y + h * 0.55,
          z + Math.cos(a) * r * 0.68,
          r * 0.034,
          h * 0.19,
          bark,
          5,
          0.32,
          a - Math.PI / 2,
          -0.8,
        )
      }
      far.push([x, y + h * 0.72, z, r * 1.15, h * 0.31, r * 1.15, col])
      for (let j = 0; j < 16; j++) {
        const a = j * 2.4,
          dist = j === 0 ? 0 : r * (0.43 + rng() * 0.65),
          s = 0.35 + rng() * 0.4
        const dy = j === 0 ? 0.85 : j < 8 ? 0.69 + rng() * 0.1 : 0.52 + rng() * 0.13
        near.push([
          x + Math.cos(a) * dist,
          y + h * dy,
          z + Math.sin(a) * dist,
          r * s,
          h * 0.19 * (0.67 + s * 0.64),
          r * s,
          col.clone().multiplyScalar(0.65 + rng() * 0.32 + (dy - 0.48) * 0.56),
        ])
      }
    }
    function crown(list, detail) {
      const geo = new T.IcosahedronGeometry(1, detail)
      const normals = geo.attributes.normal,
        p = geo.attributes.position
      const colors = []
      for (let j = 0; j < p.count; j++) {
        const t = 0.96 + p.getY(j) * 0.37
        colors.push(t, t, t)
        for (let k = 0; k < 3; k++)
          normals.array[j * 3 + k] = normals.array[j * 3 + k] * 0.56 + p.array[j * 3 + k] * 0.44
      }
      geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      const mesh = new T.InstancedMesh(geo, list === near ? canopy : distant, list.length)
      list.forEach(([x, y, z, w, h, d, c], i) => {
        mesh.setMatrixAt(
          i,
          m
            .makeRotationY(x * 3.17)
            .scale(new T.Vector3(w, h, d))
            .setPosition(x, y, z),
        )
        mesh.setColorAt(i, c)
      })
      group.add(mesh)
      return mesh
    }
    const n = crown(near, 1),
      f = crown(far, 0)
    const x = Math.floor(tile[0][0] / 118) * 118 + 59,
      z = Math.floor(tile[0][2] / 118) * 118 + 59
    const wood = trunk.mesh(group)
    scene.add(group)
    groups.push({ x, z, group, n, f, wood })
  }
  return (x, z) => {
    for (const t of groups) {
      const d = Math.hypot(t.x - x, t.z - z)
      t.group.visible = d < 625
      t.n.visible = d < 175
      t.f.visible = !t.n.visible
      t.wood.visible = d < 330
    }
  }
}
function decorate(group, b, world, row, rng) {
  const [type, x, z, a, name] = row
  const s = Math.sin(a),
    c = Math.cos(a),
    y = world.height(x, z)
  function box(u, v, q, w, h, d, col, tilt = 0) {
    b.box(x + c * u + s * q, y + v, z - s * u + c * q, w, h, d, col, a, tilt)
  }
  function post(u, v, q, r, h, col, sides = 8, top = 1) {
    b.cylinder(x + c * u + s * q, y + v, z - s * u + c * q, r, h, col, sides, top)
  }
  if (type === 'net') {
    for (const i of [-1, 1]) post(i * 6, 0.5, 0, 0.058, 1.1, iron)
    box(0, 0.91, 0, 12, 0.05, 0.04, 0xfafaf1)
    for (let i = 1; i < 8; i++) box(0, i * 0.11, 0, 12, 0.027, 0.03, iron)
  } else if (type === 'car') {
    const color = [0x373b46, 0x70818a, 0xb43531, 0xe9e8da, 0x376192, 0xbcbabe][Math.floor(rng() * 6)]
    box(0, 0.63, 0, 1.84, 0.73, 4.2, color)
    box(0, 1.17, -0.2, 1.61, 0.57, 2.42, 0x2b4658)
    box(0, 1.47, -0.2, 1.66, 0.12, 2.48, color)
    box(0, 0.44, 2.12, 1.7, 0.16, 0.05, iron)
    box(0, 0.46, -2.12, 1.67, 0.15, 0.04, iron)
    box(0, 0.61, 2.125, 0.55, 0.15, 0.05, 0xefeee4)
    box(0, 1.22, -0.21, 1.63, 0.45, 0.12, color)
    box(0, 1.04, 0.01, 1.63, 0.08, 2.02, color)
    for (const side of [-1, 1]) {
      box(0.6 * side, 0.7, 2.12, 0.39, 0.21, 0.07, 0xfff4bd)
      box(0.6 * side, 0.7, -2.12, 0.39, 0.21, 0.07, 0xfd3719)
      for (const dz of [-1.32, 1.32]) {
        b.cylinder(x + side * 0.84, y + 0.36, z + dz, 0.37, 0.25, 0x282932, 9, 1, 0, Math.PI / 2)
        b.cylinder(x + side * 0.97, y + 0.36, z + dz, 0.22, 0.03, 0xbbc2ca, 8, 1, 0, Math.PI / 2)
      }
    }
  } else if (type === 'lamp' || type === 'street') {
    const street = type === 'street',
      h = street ? 7.2 : 4.2
    post(0, h * 0.48, 0, 0.089, h, iron, 8, 0.64)
    post(0, 0.32, 0, 0.18, 0.72, iron)
    post(0, h - 0.44, 0, 0.145, 0.12, gold)
    if (street) {
      box(0, h, -1, 0.11, 0.12, 2.1, iron)
      box(0, h, -2, 0.54, 0.21, 0.83, 0x475257)
      box(0, h - 0.12, -2, 0.48, 0.05, 0.75, 0xfff6c3)
    } else {
      post(0, h, 0, 0.22, 0.52, 0xfff1b4, 6, 1.39)
      post(0, h + 0.43, 0, 0.42, 0.34, iron, 6, 0.14)
      if (rng() < 0.43) {
        box(0.44, h - 1, 0, 0.78, 1.65, 0.05, navy)
        box(0.44, h - 1.72, 0, 0.8, 0.19, 0.065, gold)
        box(0.44, h - 0.22, 0, 1, 0.08, 0.08, iron)
        textPanel(
          group,
          x + 0.44 * c + 0.05 * s,
          y + h - 0.94,
          z - 0.44 * s + 0.05 * c,
          0.77,
          0.51,
          a,
          'GT',
        )
      }
    }
  } else if (type === 'door') {
    box(0, 1.48, 0.13, 3.66, 3.35, 0.34, stone)
    box(0, 1.42, 0.36, 3.01, 3.05, 0.19, iron)
    for (const side of [-1, 1]) {
      box(side * 0.73, 1.55, 0.47, 1.31, 2.34, 0.08, glass)
      box(side * 0.2, 1.24, 0.54, 0.065, 0.56, 0.085, stone)
    }
    box(0, 3.39, 0.49, 4.43, 0.17, 1.45, iron)
    if (!name) return
    const words = name.replace(/\s*\(.*?\)/g, '').split(' ')
    textPanel(
      group,
      x + s * 0.366,
      y + 3.11,
      z + c * 0.366,
      3.61,
      0.38,
      a,
      words.slice(-4).join(' ').toUpperCase(),
      '#122c44',
      '#fff3c8',
      0.56,
    )
  } else if (type === 'bench') {
    for (const i of [-1, 0, 1]) {
      box(0, 0.52, 0.17 * i, 2.22, 0.1, 0.145, 0x9e5526)
      box(0, 0.92 + 0.15 * i, -0.28, 2.22, 0.13, 0.09, 0xb36939)
    }
    for (const i of [-1, 1]) {
      box(0.83 * i, 0.48, -0.24, 0.07, 1.2, 0.07, iron)
      box(0.83 * i, 0.25, 0.21, 0.07, 0.56, 0.07, iron)
      box(0.83 * i, 0.64, 0, 0.08, 0.065, 0.61, iron)
    }
  } else if (type === 'traffic_signals' || type === 'stop' || type === 'bus_stop') {
    post(0, 1.6, 0, 0.07, 3.45, iron)
    if (type === 'traffic_signals') {
      box(0, 3, 0, 0.54, 1.54, 0.45, iron)
      for (let j = 0; j < 3; j++)
        b.ball(x, y + 3.45 - j * 0.44, z + 0.22, 0.18, 0.18, 0.09, [0xfe4233, 0xaa8822, 0x1c7059][j])
    } else if (type === 'stop') {
      b.cylinder(x, y + 2.61, z, 0.55, 0.11, 0xca2520, 8, 1, Math.PI / 2, Math.PI / 2)
      textPanel(group, x, y + 2.61, z + 0.066, 0.84, 0.35, 0, 'STOP', '#ca2520', '#ffffff')
    } else {
      textPanel(group, x, y + 2.68, z + 0.076, 1.13, 0.71, 0, 'STINGER')
      box(0, 3.24, 1, 3.67, 0.15, 2.27, navy)
      for (const side of [-1, 1]) box(side * 1.68, 1.6, 0.4, 0.11, 3.4, 0.11, iron)
    }
  } else if (type === 'bicycle_parking') {
    for (let i = -1; i <= 1; i++) {
      box(0.71 * i, 0.76, 0, 0.065, 0.07, 0.87, iron)
      for (const j of [-1, 1]) box(0.71 * i, 0.37, 0.42 * j, 0.067, 0.88, 0.067, iron)
    }
  } else post(0, 0.5, 0, 0.32, 1.16, iron)
}
export function scenery(scene, world, data) {
  const forest = trees(scene, world, data.trees),
    tiles = new Map()
  function tile(x, z) {
    const i = Math.floor(x / 72),
      j = Math.floor(z / 72),
      key = i * 100 + j
    if (!tiles.has(key)) tiles.set(key, { x: i * 72 + 36, z: j * 72 + 36, props: [], edges: [] })
    return tiles.get(key)
  }
  for (const p of data.props) {
    const [type, x, z, a] = p
    tile(x, z).props.push(p)
    const y = world.height(x, z)
    if (type === 'car') world.rect(x, z, 1.85, 4.2, y + 1.48, a)
    if (type === 'bench') world.rect(x, z, 2.16, 0.59, y + 0.55, a)
    if (type === 'net') world.rect(x, z, 12, 0.09, y + 0.94, a)
    if (type === 'bicycle_parking') world.rect(x, z, 1.45, 0.8, y + 0.78, a)
    if (['street', 'lamp', 'waste_basket', 'traffic_signals'].includes(type))
      world.pole(x, z, 0.12, y + 3.75)
  }
  for (const [kind, vertices] of data.fences)
    for (let i = 1; i < vertices.length; i++) {
      const [x, z] = vertices[i - 1],
        [u, v] = vertices[i]
      const length = Math.hypot(u - x, v - z),
        segments = Math.ceil(length / 3.6)
      for (let j = 0; j < segments; j++) {
        const a = x + ((u - x) * (j + 0.5)) / segments,
          b = z + ((v - z) * (j + 0.5)) / segments
        if (Math.abs(a) > 1400 || Math.abs(b) > 1000) continue
        const rot = Math.atan2(z - v, u - x)
        tile(a, b).edges.push([kind, a, b, length / segments, rot])
        world.rect(
          a,
          b,
          length / segments,
          kind === 'fence' ? 0.12 : 0.46,
          world.height(a, b) + (kind === 'fence' ? 1.37 : 1.06),
          rot,
        )
      }
    }
  function build(t) {
    const rng = random(t.x * 353 + t.z)
    const group = (t.group = new T.Group()),
      b = new Batch()
    for (const p of t.props) decorate(group, b, world, p, rng)
    for (const [kind, x, z, w, a] of t.edges) {
      const y = world.height(x, z)
      if (kind === 'fence') {
        b.box(x, y + 0.62, z, 0.088, 1.75, 0.093, iron)
        for (const h of [0.48, 1.28]) b.box(x, y + h, z, w + 0.1, 0.08, 0.073, iron, a)
      } else b.box(x, y + 0.36, z, w + 0.1, 1.43, 0.46, kind === 'wall' ? brick : 0x49782f, a)
    }
    b.mesh(group)
    scene.add(group)
  }
  let lx = Infinity,
    lz = Infinity
  return (x, z) => {
    if (Math.hypot(x - lx, z - lz) < 7) return
    lx = x
    lz = z
    forest(x, z)
    for (const t of tiles.values()) {
      const nearby = Math.hypot(t.x - x, t.z - z) < 167
      if (nearby && !t.group) build(t)
      if (t.group) t.group.visible = nearby
    }
  }
}
