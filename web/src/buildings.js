import * as T from 'three'
import {
  Batch,
  canvasMap,
  random,
  stone,
  brick,
  iron,
  glass,
  navy,
  gold,
  textPanel,
} from './graphics.js'

const styles = [
  ['#b5583d', '#ebd1ad', 0.52],
  ['#a9482e', '#ede1ca', 0.46],
  ['#d3b396', '#f4e4d3', 0.68],
  ['#c5c2b9', '#f8f3e7', 0.83],
  ['#507888', '#243e52', 0.98],
  ['#878989', '#d0caba', 0.95],
  ['#f0d8b0', '#ffffff', 0.42],
  ['#bcaba2', '#e2d7cd', 0],
  ['#be5535', '#ffdfb4', 0.57],
  ['#ab5134', '#e2c694', 0.58],
  ['#d79a63', '#efdbc7', 0.7],
  ['#bd8c5f', '#50443a', 0.86],
  ['#e1d2b4', '#fcf4eb', 0.83],
  ['#bf6440', '#edcea1', 0.7],
  ['#a8503d', '#d9caba', 0.66],
]
function facade(style) {
  const [wall, trim, ratio] = styles[style],
    rng = random(542 + style)
  const map = canvasMap(768, 512, (c, w, h) => {
    c.fillStyle = wall
    c.fillRect(0, 0, w, h)
    const masonry = [0, 1, 8, 9, 10, 13, 14].includes(style)
    const bh = masonry ? 6 : 32,
      bw = masonry ? 16 : 64
    for (let y = 0; y < h; y += bh)
      for (let x = (-((y / bh) % 2) * bw) / 2; x < w; x += bw) {
        c.fillStyle = rng() < 0.45 ? '#431710' : '#ffdfc0'
        c.globalAlpha = 0.04 + rng() * 0.16
        c.fillRect(x, y, bw - 1, bh - 1)
        c.fillStyle = '#542012'
        c.globalAlpha = 0.23
        c.fillRect(x, y + bh - 1, bw, 1)
      }
    c.globalAlpha = 1
    if (!ratio) return
    for (let y = 0; y < h; y += 256)
      for (let x = 0; x < w; x += 192) {
        const ww = 192 * ratio,
          wx = x + (192 - ww) / 2,
          wh = style === 4 ? 241 : style === 5 ? 120 : 158,
          wy = y + (256 - wh) / 2
        const arch = style === 8 || style === 0
        c.fillStyle = '#411d155a'
        c.fillRect(wx - 7, wy + 3, ww + 16, wh + 15)
        c.fillStyle = trim
        c.fillRect(wx - 6, wy - 6, ww + 12, wh + 12)
        if (arch) {
          c.beginPath()
          c.ellipse(x + 96, wy + 2, ww * 0.56, 28, 0, Math.PI, Math.PI * 2)
          c.fill()
          c.fillStyle = '#293747'
          c.beginPath()
          c.ellipse(x + 96, wy + 2, ww * 0.5, 20, 0, Math.PI, Math.PI * 2)
          c.fill()
        }
        const g = c.createLinearGradient(0, wy, 0, wy + wh)
        const light = rng()
        g.addColorStop(0, style === 5 ? '#172026' : light > 0.6 ? '#6397af' : '#39657e')
        g.addColorStop(0.52, style === 5 ? '#263039' : light > 0.6 ? '#9ec4cf' : '#7499a8')
        g.addColorStop(0.61, light > 0.5 ? '#406575' : '#223b50')
        g.addColorStop(1, '#132a3b')
        c.fillStyle = g
        c.fillRect(wx, wy, ww, wh)
        c.fillStyle = '#161d27a6'
        c.fillRect(wx, wy, ww, 9)
        c.fillRect(wx, wy, 6, wh)
        if (style !== 5) {
          c.fillStyle = '#f0fbff27'
          c.beginPath()
          c.moveTo(wx + ww * 0.6, wy)
          c.lineTo(wx + ww * 0.88, wy)
          c.lineTo(wx + ww * 0.3, wy + wh)
          c.lineTo(wx, wy + wh)
          c.fill()
          if (light < 0.25) {
            c.fillStyle = '#e4ddd09a'
            for (let i = 9; i < wh * (rng() * 0.45 + 0.4); i += 5) c.fillRect(wx + 6, wy + i, ww - 10, 4)
          }
          c.fillStyle = style === 4 ? '#294355' : trim
          c.fillRect(x + 94, wy, 4, wh)
          c.fillRect(wx, wy + wh * 0.4, ww, 5)
          if (arch || style === 1) {
            c.fillRect(wx, wy + wh * 0.73, ww, 3)
            c.fillRect(wx, wy + wh * 0.15, ww, 3)
            c.fillRect(wx - 12, wy + wh + 6, ww + 24, 8)
          }
        }
        if (style !== 4) {
          c.fillStyle = '#27161044'
          c.fillRect(x, y, 192, 6)
          c.fillStyle = trim
          c.fillRect(x, y + 246, 192, 10)
        }
      }
  })
  map.wrapS = map.wrapT = T.RepeatWrapping
  return new T.MeshLambertMaterial({ map, vertexColors: true, side: T.DoubleSide })
}
const modern = new Set([3, 4, 9, 11, 12, 13, 14])
export function architecture(scene, world, data) {
  const rng = random(109),
    tiles = new Map(),
    materials = styles.map((_, i) => facade(i))
  for (const [rings, base, height, kind, name, bottom] of data.buildings) {
    const points = rings[0]
    const id = Math.floor(points[0][0] / 160) + Math.floor(points[0][1] / 160) * 100
    if (!tiles.has(id)) tiles.set(id, { faces: styles.map(() => new Batch()), trim: new Batch() })
    const { faces, trim } = tiles.get(id)
    const top = base + height
    const stories = Math.max(1, Math.round(height / (kind === 6 ? 3.1 : kind === 1 ? 3.5 : 4.1)))
    const tint = [0xffffff, 0xf8ece2, 0xf5f1eb, 0xe1e4eb, 0xfff5d9][Math.floor(rng() * 5)]
    const isHome = kind === 6
    const xs = points.map((p) => p[0]),
      zs = points.map((p) => p[1])
    const w = Math.max(...xs) - Math.min(...xs),
      d = Math.max(...zs) - Math.min(...zs)
    const x = Math.min(...xs) + w / 2,
      z = Math.min(...zs) + d / 2
    const pitched = (isHome || kind === 1 || kind === 0) && w < 50 && d < 53
    const roofColor = pitched ? 0x545360 : kind === 9 || kind === 11 ? 0x81a857 : 0xb9b9af
    world.solid(rings, top)
    if (kind !== 8) trim.cap(rings, top, roofColor)
    for (const ring of rings)
      for (let i = 0; i < ring.length; i++) {
        const a = ring[i],
          b = ring[(i + 1) % ring.length],
          dx = b[0] - a[0],
          dz = b[1] - a[1]
        const length = Math.hypot(dx, dz)
        if (length < 0.05) continue
        const vx = (a[0] + b[0]) / 2,
          vz = (a[1] + b[1]) / 2,
          rot = Math.atan2(-dz, dx)
        const glazing =
          length > 6 &&
          ((kind === 9 && vx < 35) ||
            (kind === 12 && vz > -60) ||
            (kind === 13 && vx > -140) ||
            (kind === 14 && vz > 125) ||
            kind === 11)
        const k = glazing ? 4 : kind
        const sill =
          kind === 9 && vx < 37 ? Math.min(base - 0.45, world.height(vx, vz) - 0.35) : base + 0.3
        const windows = Math.max(1, Math.round(length / (k === 4 ? 2.1 : kind === 8 ? 2.5 : 3.28)))
        faces[length < 1.4 ? 7 : k].edge(a, b, sill, top - 0.23, tint, windows / 4, stories / 2)
        trim.edge(a, b, bottom - 2, sill, kind === 8 ? 0xc1a888 : 0xadaba5)
        if (sill > bottom + 1.6 && length > 3 && height > 7) {
          const ledge = world.height(vx, vz) + 0.23
          if (ledge < sill - 1.6)
            faces[k === 9 ? 4 : 1].edge(
              [a[0] - (dz / length) * 0.05, a[1] + (dx / length) * 0.05],
              [b[0] - (dz / length) * 0.05, b[1] + (dx / length) * 0.05],
              ledge,
              sill,
              tint,
              windows / 4,
              0.5,
            )
        }
        trim.edge(a, b, top - 0.24, top + 0.06, modern.has(kind) ? 0x445862 : stone)
        if (length > 3.4 && height > 6 && !isHome) {
          trim.box(vx, top - 0.05, vz, length + 0.38, 0.36, 0.74, kind === 8 ? stone : 0xe5decc, rot)
          if (modern.has(kind) || kind === 8 || kind === 0)
            trim.box(vx, top - 0.69, vz, length + 0.2, 0.14, 0.42, kind === 8 ? stone : 0x908075, rot)
          if (kind === 8 || kind === 1 || kind === 0)
            trim.box(vx, sill + 0.22, vz, length + 0.15, 0.38, 0.4, stone, rot)
        }
        if (length > 5 && kind === 0 && height > 8) {
          for (const end of [a, b])
            trim.box(end[0], base + height * 0.49, end[1], 0.44, height * 0.98, 0.44, 0x9f442e, rot)
          if (length > 8 && length < 62)
            for (let m = 1; m < stories; m++) {
              trim.box(vx, base + (m * height) / stories, vz, length + 0.13, 0.185, 0.4, 0xd5b08b, rot)
            }
        }
        if (length > 8 && modern.has(kind)) {
          const bays = Math.ceil(length / (glazing ? 5.8 : 8))
          for (let j = 0; j <= bays; j++) {
            trim.box(
              a[0] + (dx * j) / bays,
              base + height / 2,
              a[1] + (dz * j) / bays,
              0.48,
              height,
              0.68,
              kind === 9 ? 0xb25738 : 0xddd5c7,
              rot,
            )
          }
          if (glazing)
            for (let j = 1; j < stories; j++)
              trim.box(vx, base + (height * j) / stories, vz, length, 0.3, 1.6, 0x859495, rot)
        }
        if (pitched) {
          const j = trim.p.length / 3
          const ny = length * 0.6
          for (const v of [
            [...a, top],
            [...b, top],
            [x, z, top + 2.25],
          ])
            trim.push(v[0], v[2], v[1], -dz / length, ny / length, dx / length, roofColor)
          trim.i.push(j, j + 1, j + 2)
        }
      }
    if (kind === 10) {
      const roof = new T.SphereGeometry(1, 48, 12, 0, Math.PI * 2, 0, Math.PI / 2)
      trim.shape(roof, 393, top - 0.1, -464, 50, 14.6, 50, 0xd2c7a7)
      for (let i = 0; i < 32; i++) {
        const a = (i * Math.PI) / 16
        for (let j = 0; j < 9; j++) {
          const angle = ((j + 0.5) * Math.PI) / 18,
            r = 50.02 * Math.cos(angle),
            h = 14.62 * Math.sin(angle)
          const run = (Math.sin(angle) * 50.02 * Math.PI) / 18,
            rise = (Math.cos(angle) * 14.62 * Math.PI) / 18
          trim.box(
            393 + Math.cos(a) * r,
            top + h,
            -464 + Math.sin(a) * r,
            Math.hypot(run, rise) + 0.35,
            0.26,
            0.33,
            0x9c8a6a,
            -a,
            -Math.atan2(rise, run),
          )
        }
      }
      trim.cylinder(393, top + 14.5, -464, 7, 1, iron, 24)
      trim.cylinder(393, top, -464, 50.6, 1.5, stone, 48)
      trim.box(441, base + 7, -461, 1.74, 12, 21, glass)
      for (let i = -4; i <= 4; i++) trim.box(442.2, base + 7, -461 + i * 2.5, 1, 13, 0.25, stone)
      trim.box(443.2, base + 8.2, -458, 6, 0.5, 18, navy)
      for (let i = -2; i <= 2; i++) {
        trim.box(442.55, base + 1.66, -458 + i * 2.65, 0.4, 3.8, 2.57, iron)
        trim.box(442.79, base + 1.7, -458 + i * 2.65, 0.17, 3.3, 2.25, glass)
      }
      for (let j = 0; j < 3; j++) trim.box(442.63, base + 3.8 + j * 4.2, -458, 0.45, 0.21, 17.65, stone)
      textPanel(scene, 446.25, base + 8.69, -458, 18, 2.15, Math.PI / 2, 'McCAMISH PAVILION')
      world.rect(441, -461, 2, 21, base + 13)
    } else if (kind === 11) {
      for (let i = 0; i < 21; i++)
        trim.box(x, top + 2.2, z - 32 + i * 3.2, 45, 0.3, 3.06, 0x29485d, -0.06)
      for (let j = 0; j < 8; j++) {
        trim.box(x, top + 1.81, z - 30 + j * 8.7, 46, 0.56, 0.35, 0xd69b62)
        for (const side of [-1, 1])
          trim.box(x + side * 19, base + 5.98, z - 30 + j * 8.7, 0.48, 12, 0.46, 0xb7784a)
      }
      textPanel(scene, -225, base + 5.2, -218.65, 12, 1.36, 0, 'KENDEDA BUILDING')
    } else if (kind === 9) {
      for (let i = 0; i < 9; i++) trim.box(56, top + 0.4, 172 + i * 7, 32, 0.6, 1.5, 0x558142)
      for (let i = 0; i < 11; i++) {
        const v = 160 + 9 * i
        trim.box(30.45, base + 9, v, 1.45, 22, 0.95, 0xa95032)
        trim.box(29.64, base + 9, v, 0.3, 22, 1.04, 0xc0c8c7)
      }
      for (let j = 1; j < 5; j++) trim.box(30.44, base + j * 4.5, 203, 3.16, 0.48, 90, 0xa6ada8)
      trim.box(29.91, 3.01, 193, 1.42, 5.47, 23, glass)
      trim.box(28.63, 6.14, 193, 5.18, 0.49, 26.8, iron)
      for (let i = -4; i <= 4; i++) trim.box(29.18, 3.2, 193 + i * 2.75, 0.4, 5.73, 0.26, stone)
      world.rect(29.9, 193, 1.54, 23, 6.37)
      textPanel(scene, 25.98, 6.37, 193, 21, 1.37, -Math.PI / 2, 'CLOUGH COMMONS')
    } else if (kind === 13) {
      trim.box(-147, base + 8, 252, 2, 15, 53, glass)
      for (let j = 0; j < 16; j++)
        trim.box(-145.91, base + 7.6, 228 + j * 3.18, 0.48, 15.5, 0.31, 0xc4a27c)
      for (let i = 0; i < 4; i++) trim.box(-146.9, base + 4.58 * i, 252, 6, 0.54, 54, 0xe4d6bd)
      trim.box(-139, base + 3.57, 286, 17, 0.58, 12, 0x4a5056)
      textPanel(scene, -143.69, base + 9.68, 251, 26, 2.2, Math.PI / 2, 'GEORGIA TECH')
      world.rect(-147, 252, 2, 53, base + 14)
    } else if (kind === 14) {
      const arch = new T.CylinderGeometry(1, 1, 1, 42, 1, false, -Math.PI / 2, Math.PI)
      arch.rotateZ(Math.PI / 2)
      arch.rotateX(-Math.PI / 2)
      trim.shape(arch, -651, top - 0.02, 91, 136, 11, 33, 0xbac8cc)
      trim.box(-563, base + 9.65, 100, 2.5, 20, 49, 0x497a90)
      for (let j = 0; j < 10; j++) trim.box(-561.55, base + 9.65, 77 + j * 5, 0.77, 20, 0.5, stone)
      trim.box(-560, base + 6.45, 110, 7, 0.43, 23, iron)
      textPanel(scene, -556.42, base + 6.95, 110, 23, 1.8, Math.PI / 2, 'CAMPUS RECREATION CENTER')
      world.rect(-563, 100, 2.5, 49, base + 20)
    } else if (kind === 12) {
      for (let i = 0; i < 10; i++) trim.box(46 + i * 4.6, top + 1, -83, 1.2, 1.8, 40, 0x96b774)
      for (const h of [4, 8, 12, 16]) trim.box(32, base + h, -76, 7, 0.45, 26, 0xebe3cb)
      textPanel(scene, 28.44, base + 10, -76, 24, 1.8, -Math.PI / 2, 'KLAUS ADVANCED COMPUTING')
    } else if (name.includes('Brittain Dining')) {
      for (let j = 0; j < 10; j++) {
        const dz = 429 + j * 4.6
        trim.box(515, base + 6, dz, 2, 12, 1.2, 0x9f442e)
        trim.box(515, top + 1.04, dz, 2.4, 0.58, 1.67, stone)
      }
      trim.box(516, top + 0.56, 450, 2.6, 0.9, 47, brick)
      textPanel(scene, 510.5, base + 4.68, 450, 6, 0.8, -Math.PI / 2, 'BRITTAIN')
    } else if (name === 'CODA') {
      for (let i = 0; i < 19; i++)
        trim.box(777 + i * 5.65, top * 0.5 + base * 0.5, 144, 1.14, height, 1.6, 0x43495f)
      textPanel(scene, 811, top - 6, 145.1, 27, 6, 0, 'CODA')
    } else if (name.includes('Crosland')) {
      trim.box(170, top - 0.94, 256, 41, 2.8, 40, 0xe6e5d8)
      for (let i = 0; i < 6; i++) trim.box(170, base + 4.1 * i, 274, 34, 0.47, 2.55, 0xe4ddce)
      textPanel(scene, 170, top - 4, 276, 24, 1.7, 0, 'GEORGIA TECH LIBRARY')
    } else if (!pitched && kind !== 8 && w > 14 && d > 14) {
      const count = Math.min(8, Math.floor((w * d) / 550) + 1)
      for (let j = 0; j < count; j++) {
        const u = x + (rng() - 0.5) * w * 0.52,
          v = z + (rng() - 0.5) * d * 0.52
        if (world.floor(u, top + 0.1, v) < top - 0.1) continue
        trim.box(u, top + 0.68, v, 3, 1.36, 2.5, 0x999c95)
        trim.box(u, top + 1.39, v, 3.1, 0.11, 2.6, 0xd6d5cf)
      }
    }
  }
  const groups = []
  for (const [id, { faces, trim }] of tiles) {
    const group = new T.Group()
    for (const [i, b] of faces.entries()) b.mesh(group, materials[i])
    trim.mesh(group)
    const j = Math.round(id / 100),
      i = id - j * 100
    groups.push([group, i * 160 + 80, j * 160 + 80])
    scene.add(group)
  }
  return (x, z) => {
    for (const [g, u, v] of groups) g.visible = Math.hypot(x - u, z - v) < 650
  }
}
