import * as T from 'three'
import {
  Batch,
  TAU,
  navy,
  brick,
  stone,
  iron,
  gold,
  glass,
  random,
  textPanel,
  panel,
} from './graphics.js'

function tower(scene, world, b) {
  const x = 213,
    z = 460,
    y = 15.58,
    slate = 0x484957,
    red = 0x9b3b28
  function hip(x, z, w, d, base, h, ridge) {
    const top = base + h
    const outline = [
      [-w, -d],
      [-w, d],
      [w, d],
      [w, -d],
    ]
    for (let i = 0; i < 4; i++) {
      const start = b.p.length / 3
      const [a, c] = outline[i],
        [u, v] = outline[(i + 1) % 4]
      for (const [m, n, t] of [
        [a / 2, c / 2, base],
        [u / 2, v / 2, base],
        [Math.sign(u) * ridge, 0, top],
        [Math.sign(a) * ridge, 0, top],
      ]) {
        b.push(x + m, t, z + n, Math.sign(a + u) * 0.76, 0.65, Math.sign(c + v) * 0.76, slate)
      }
      b.i.push(start, start + 1, start + 2, start, start + 2, start + 3)
    }
  }
  hip(214, 448, 38, 28, y + 15.4, 5, 9)
  hip(213, 433, 16, 20, y + 15.3, 5, 0)
  for (const u of [200, 226]) {
    hip(u, 457, 10.5, 12, y + 15.5, 3.8, 0)
    b.box(u, y + 15.7, 463, 5, 0.23, 0.75, stone)
    for (const side of [-1, 1])
      b.box(u + side * 1.28, y + 16.5, 463, 3.2, 0.24, 0.6, stone, 0, -side * 0.58)
    b.box(u, y + 15.8, 462.4, 4.5, 1.9, 0.88, brick)
    b.box(u, y + 16.9, 462.4, 2, 0.82, 0.9, brick)
    for (const i of [-1, 0, 1]) b.box(u + i * 0.82, y + 15.98, 462.93, 0.55, 1.54, 0.16, glass)
  }
  b.box(x, y + 13, z, 6.55, 26, 7.6, red)
  b.box(x, y + 13, z + 0.02, 6.08, 26, 7.92, brick)
  // Recessed bricks and limestone string courses on the central bay.
  const brickRandom = random(47)
  for (let j = 0; j < 166; j++) {
    for (let k = 0; k < 9; k++) {
      const w = 0.62 + brickRandom() * 0.12
      b.box(
        x - 2.83 + 0.668 * k + 0.19 * (j % 2),
        y + 0.1 + j * 0.155,
        z + 4.005,
        w,
        0.143,
        0.08,
        brickRandom() < 0.45 ? 0xaa462d : 0xbc5137,
      )
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++)
      b.box(x + side * 3.12, y + 19.1 + i * 0.54, z + 4.08, 0.35, 0.39, 0.27, 0x8e3c29)
    b.box(x + side * 2.88, y + 10, z + 4.09, 0.18, 19.95, 0.15, red)
  }
  b.cylinder(209, 34, 369, 2.25, 47, 0xa44b2f, 20, 0.68)
  for (let i = 0; i < 13; i++) b.cylinder(209, 15 + 3.33 * i, 369, 2.26 - i * 0.052, 0.18, 0x5a3831, 20)
  b.cylinder(209, 57.4, 369, 1.86, 0.58, 0xe1d1bb, 20)
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      b.box(x + i * 3.05, y + 13, z + j * 3.67, 0.72, 26, 0.8, red)
      b.cylinder(x + i * 3.04, y + 27, z + j * 3.35, 0.39, 2.55, brick, 8)
      b.cylinder(x + i * 3.04, y + 28.65, z + j * 3.35, 0.46, 1.01, slate, 8, 0)
    }
  for (const i of [4.1, 8.5, 12.4, 18.2, 21.7, 25, 25.7, 26]) {
    b.box(x, y + i, z, i > 24 ? 7.5 : 6.94, i === 26 ? 0.47 : 0.21, i > 24 ? 8.42 : 8.32, stone)
  }
  hip(x, z, 7.3, 8.2, y + 26, 9.3, 0)
  b.cylinder(x, y + 35.8, z, 0.16, 1.8, gold, 8, 0)
  for (let side = 0; side < 4; side++) {
    const angle = (side * Math.PI) / 2,
      s = Math.sin(angle),
      c = Math.cos(angle),
      r = side % 2 ? 3.52 : 4.17
    const face = (dx, dy, dz, w, h, d, color, tilt = 0) =>
      b.box(x + dx * c + dz * s, y + dy, z + dz * c - dx * s, w, h, d, color, angle, tilt)
    for (const center of [6.5, 10.4, 14.8, 23.47]) {
      face(0, center, r, 3.29, 2.61, 0.18, stone)
      for (const xx of [-1, 0, 1]) {
        face(xx, center, r + 0.103, 0.82, 2.33, 0.09, 0x274055)
        face(xx, center + 0.17, r + 0.17, 0.85, 0.075, 0.06, stone)
      }
      if (center === 14.8)
        for (let i = 0; i < 16; i++) {
          const t = ((i + 0.5) * Math.PI) / 16
          face(1.57 * Math.cos(t), 16 + 1.57 * Math.sin(t), r, 0.22, 0.32, 0.21, stone, t)
          face(0.74 * Math.cos(t), 16 + 0.74 * Math.sin(t), r, 0.18, 1.48, 0.16, 0x344d62, t)
        }
    }
    for (const i of [-1, 1]) face(i * 1.32, 28.35, r, 3.25, 0.17, 0.2, stone, -i * 0.59)
    face(0, 27.49, r - 0.15, 4, 2.1, 0.2, brick)
    panel(
      scene,
      x + s * (r + 0.23),
      y + 27.35,
      z + c * (r + 0.23),
      7.9,
      2.18,
      angle,
      (ctx, w, h) => {
        ctx.font = '900 ' + h * 0.99 + 'px DejaVu Serif,serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.strokeStyle = '#241914'
        ctx.lineWidth = 14
        ctx.strokeText('TECH', w / 2, h * 0.55, w * 0.96)
        ctx.fillStyle = '#ffe49a'
        ctx.fillText('TECH', w / 2, h * 0.55, w * 0.96)
      },
      true,
    )
  }
  world.rect(x, z, 7, 8, y + 26)
  b.box(x, y + 2.2, 464.3, 5.8, 4.2, 1.6, red)
  b.box(x, y + 2, 465.1, 4.9, 3.7, 0.22, 0x362624)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 15; i++) {
      const a = ((i + 0.5) * Math.PI) / 15
      b.box(
        x + side * 1.3 + Math.cos(a) * 1.27,
        y + 2.64 + Math.sin(a) * 1.28,
        465.57,
        0.3,
        0.27,
        0.35,
        stone,
        0,
        a,
      )
    }
    b.box(x + side * 1.29, y + 1.75, 465.32, 1.97, 2.27, 0.28, 0x613122)
    for (let j = 0; j < 3; j++)
      b.box(x + side * 1.29, y + 1.03 + j * 0.65, 465.48, 1.72, 0.5, 0.1, j === 2 ? glass : 0x804334)
  }
  for (const u of [-2.63, 0, 2.63]) b.box(x + u, y + 2.1, 465.5, 0.56, 4.4, 0.71, brick)
  b.box(x, y + 4.35, 465.3, 6.5, 0.38, 1.82, stone)
  for (const u of [-1, 1]) b.box(x + u * 0.15, y + 2.1, 465.37, 0.06, 1.1, 0.1, gold)
  // Staircase, paths and planted beds on the south lawn.
  for (let i = 0; i < 89; i++) {
    const v = 465 + i * 0.66
    const a = world.height(x, v)
    b.box(x, a - 0.36, v, 4.18, 0.86, 0.78, i % 5 === 0 ? 0xc9b39a : 0xe3d2b8)
    if (v >= 476 && v < 497) {
      world.rect(x, v, 4.2, 0.72, a + 0.05)
      for (const side of [-1, 1]) {
        b.box(x + side * 2.26, a + 0.01, v, 0.42, 0.86, 0.78, stone)
        if (i % 3 === 0) b.box(x + side * 1.9, a + 0.62, v, 0.08, 1.16, 0.08, iron)
        const dy = world.height(x, v - 0.33) - world.height(x, v + 0.33)
        b.box(
          x + side * 1.9,
          a + 1.18,
          v,
          Math.hypot(dy, 0.74),
          0.085,
          0.089,
          iron,
          Math.PI / 2,
          Math.atan2(dy, 0.66),
        )
      }
    }
  }
  const rng = random(75)
  for (const side of [-1, 1])
    for (let i = 0; i < 90; i++) {
      const u = x + side * (3.25 + rng() * 10),
        v = 466 + rng() * 31
      const h = world.height(u, v)
      b.ball(u, h + 0.18, v, 1.38, 0.56, 0.94, i % 2 ? 0x37642b : 0x547e2d)
      for (let j = 0; j < 4; j++)
        b.ball(
          u + rng() * 1.4 - 0.7,
          h + 0.65,
          v + rng() - 0.5,
          0.14,
          0.17,
          0.16,
          i % 3 ? 0xffca27 : 0xfff4d9,
        )
    }
}

// Stadium concourses face out toward the streets. Sample the sloping terrain
// separately at every bay so the gate thresholds stay at sidewalk level.
function concourse(scene, world, b, x, z, rot, span, top, bays, entrance) {
  const s = Math.sin(rot),
    c = Math.cos(rot),
    step = span / bays
  const box = (u, y, q, w, h, d, color, tilt = 0) =>
    b.box(x + c * u + s * q, y, z - s * u + c * q, w, h, d, color, rot, tilt)
  const level = (u) => world.height(x + c * u, z - s * u)
  const concrete = 0xd2ccb9
  for (let j = 0; j < bays; j++) {
    const u = (j + 0.5) * step - span / 2
    const ground = level(u)
    const gate = Math.abs(u) < step * 1.4
    const trim = gate ? 0xf0e8d5 : concrete
    box(u, (top + ground) / 2 - 0.9, 0.1, step, top - ground + 1.8, 0.3, trim)
    box(u, ground + 0.4, 0.28, step, 2, 0.24, brick)
    if (gate) {
      box(u, ground + 1.43, 0.42, step - 1.6, 3.05, 0.14, 0x142732)
      for (let k = -7; k <= 7; k++)
        box(u + (k * (step - 1.7)) / 15, ground + 1.45, 0.515, 0.068, 3.1, 0.08, 0x778384)
      for (const h of [0.3, 2.58]) box(u, ground + h, 0.54, step - 1.4, 0.09, 0.12, iron)
      box(u, ground + 3.19, 0.7, step - 0.7, 0.27, 1.78, navy)
    } else {
      box(u, ground + 2.46, 0.38, step - 2.1, 1.73, 0.21, 0x354c56)
      for (let i = -1; i <= 1; i++)
        box(u + (i * (step - 2)) / 4, ground + 2.45, 0.51, 0.12, 1.86, 0.13, concrete)
    }
    const arch = entrance && gate
    if (arch) {
      const r = step * 0.33,
        y = top - 6.6
      box(u, y - 1.7, 0.34, 2 * r, 3.5, 0.15, 0x29495a)
      for (let k = 0; k < 18; k++) {
        const a = ((k + 0.5) * Math.PI) / 18
        box(
          u + r * 0.5 * Math.cos(a),
          y + r * 0.5 * Math.sin(a),
          0.34,
          0.54,
          r + 0.1,
          0.15,
          0x29495a,
          a - Math.PI / 2,
        )
        box(u + r * Math.cos(a), y + r * Math.sin(a), 0.52, 0.33, 0.52, 0.27, stone, a)
      }
      for (let i = -2; i <= 2; i++) box(u + r * i * 0.5, y - 1.7, 0.54, 0.12, 3.51, 0.15, stone)
      box(u, y, 0.52, r * 2, 0.17, 0.25, stone)
    } else {
      for (let y = top - 3; y > ground + 5.6; y -= 4.8) {
        box(u, y, 0.37, step - 0.62, 2.95, 0.16, 0x435260)
        box(u, y - 1.55, 0.59, step, 0.53, 1.43, concrete)
        for (let k = 0; k < 3; k++) box(u, y - 1.11 + 0.36 * k, 0.86, step, 0.092, 0.12, iron)
      }
    }
  }
  for (let j = 0; j <= bays; j++) {
    const u = j * step - span / 2,
      y = level(u)
    box(u, (y + top) / 2 - 0.83, 0.54, 0.87, top - y + 1.95, 0.99, concrete)
    box(u, y + 0.73, 0.58, 1.09, 3.45, 1.21, brick)
    box(u, y + 2.51, 0.58, 1.21, 0.25, 1.28, stone)
  }
  box(0, top - 1.08, 0.55, span + 1.32, 0.49, 1.68, concrete)
  box(0, top + 0.02, 0.38, span + 1, 1.64, 1.1, navy)
  box(0, top + 0.78, 0.42, span + 1.16, 0.23, 1.26, gold)
  const label = entrance ? 'BOBBY DODD STADIUM' : 'GEORGIA TECH'
  const y = entrance ? top - 2.54 : top - 4.61
  box(0, y, 1.38, 28, 2.94, 0.55, navy)
  textPanel(scene, x + 1.67 * s, y, z + 1.67 * c, 27, 2.8, rot, label)
  world.rect(x + 0.26 * s, z + 0.26 * c, span, 1.12, top + 0.91, rot)
}

function stadium(scene, world, b) {
  const x = 383.6,
    z = 443.7,
    h = -5.73
  function stand(cx, cz, angle, span, rows, rise, run, start) {
    const s = Math.sin(angle),
      c = Math.cos(angle)
    for (let i = 0; i < rows; i++) {
      const depth = run * i,
        y = h + start + i * rise,
        u = cx - depth * s,
        v = cz - depth * c
      b.box(u, (y + h - 1) / 2, v, span, y - h + 1, run + 0.1, 0xaaa9a2, angle)
      b.box(u, y + 0.075, v, span, 0.17, run * 0.83, i % 8 === 0 ? navy : 0xe7b644, angle)
      if (i % 15 !== 0)
        b.box(
          u - run * 0.29 * s,
          y + 0.34,
          v - run * 0.29 * c,
          span,
          0.56,
          0.13,
          i % 9 === 2 ? navy : 0xf0c65b,
          angle,
        )
      for (let j = 7; j < span; j += 14)
        b.box(
          u + (j - span / 2) * c,
          y + 0.29,
          v - (j - span / 2) * s,
          1.7,
          0.69,
          run + 0.07,
          0xddd6c6,
          angle,
        )
      world.rect(u, v, span, run + 0.02, y + 0.22, angle)
    }
    const top = h + start + rows * rise
    b.box(cx - run * rows * s, top, cz - run * rows * c, span, 1.5, 1, navy, angle)
  }
  stand(349, 444, Math.PI / 2, 126, 50, 0.54, 1, 1)
  stand(418, 444, -Math.PI / 2, 123, 36, 0.56, 1, 1)
  stand(383, 383, 0, 67, 51, 0.6, 1.18, 1)
  stand(383, 503, Math.PI, 65, 15, 0.48, 1, 1)
  concourse(scene, world, b, 453.54, 444, Math.PI / 2, 123, 15.36, 15, true)
  concourse(scene, world, b, 299.46, 444, -Math.PI / 2, 126, 21.72, 15, false)
  concourse(scene, world, b, 383, 323.36, Math.PI, 67, 25.31, 9, false)
  for (const side of [-1, 1]) {
    const v = z + side * 54
    b.cylinder(x, h + 1.55, v, 0.17, 3.1, gold)
    b.box(x, h + 3.07, v, 5.8, 0.15, 0.15, gold)
    for (const i of [-1, 1]) b.cylinder(x + i * 2.8, h + 6.2, v, 0.097, 6.3, gold)
  }
  b.box(302, 24, z, 14, 9, 93, stone)
  b.box(309.2, 24, z, 0.52, 5, 92, glass)
  textPanel(scene, 309.6, 27.5, z, 64, 2.9, Math.PI / 2, 'GEORGIA TECH  •  BOBBY DODD STADIUM')
  b.box(x, 15, 520, 39, 18, 2, iron)
  textPanel(scene, x, 15, 518.9, 38, 16, Math.PI, 'GEORGIA TECH')
  for (const v of [395, 489])
    for (const u of [303, 449]) {
      b.cylinder(u, 24, v, 0.53, 39, iron)
      b.box(u, 43, v, 3, 4, 16, iron)
      for (let a = -3; a <= 3; a++)
        for (let k = -1; k <= 1; k++)
          b.box(u + (u < 380 ? 1.55 : -1.55), 43 + k * 1.2, v + a * 2, 1, 1, 1.8, 0xfff7ca)
    }
  b.box(280, -6, -156, 0.64, 7, 70, navy)
  for (let j = 0; j < 9; j++) {
    b.box(167 - j * 0.93, -9.5 + 0.52 * j, -120, 1, 0.53, 50, navy)
    b.box(203, -9.5 + 0.52 * j, -78 + j * 0.92, 44, 0.53, 0.95, navy)
  }
  for (let i = 0; i < 7; i++) b.cylinder(155, -4, -100 - i * 6, 0.28, 12, stone)
  b.box(158, 2, -118, 14, 0.64, 44, 0xb9bfc1)
  // Press box and score panel.
  b.box(280, -2, -153, 1.4, 8, 33, iron)
  b.box(169, -4, -83, 19, 6, 14, brick, 0.8)
  b.box(169, -1, -83, 20, 0.37, 15, stone, 0.8)
  for (const side of [-1, 1]) {
    for (let n = 0; n < 6; n++) {
      const u = x + side * (2.5 + n * 5.5)
      b.cylinder(u, 29, 323, 0.08, 8, iron)
      b.box(u + 1.18, 32, 323, 2.3, 1.35, 0.08, n % 2 ? navy : gold)
    }
  }
  // The tall lights have a white grid on both sides.
  for (const v of [395, 489])
    for (const u of [303, 449]) {
      for (let a = -3; a <= 3; a++)
        for (let k = -1; k <= 1; k++)
          b.box(u + (u < 380 ? -1.55 : 1.55), 43 + k * 1.2, v + a * 2, 1, 0.95, 1.78, 0x8d999d)
    }
  textPanel(scene, 279.25, -2, -153, 31, 4, -Math.PI / 2, 'YELLOW JACKETS')
}

export function landmarks(scene, world) {
  const b = new Batch(),
    stadiumBatch = new Batch(),
    towerBatch = new Batch()
  tower(scene, world, towerBatch)
  towerBatch.mesh(scene)
  stadium(scene, world, stadiumBatch)
  stadiumBatch.mesh(scene)
  const x = -104,
    z = 241,
    y = world.height(x, z)
  b.cylinder(x, y + 0.12, z, 8.7, 1.05, stone, 64)
  b.cylinder(x, y + 0.65, z, 8.15, 0.11, 0x36bbce, 64)
  world.solid(
    [
      Array.from({ length: 64 }, (_, i) => [
        x + Math.cos((i * TAU) / 64) * 8.7,
        z + Math.sin((i * TAU) / 64) * 8.7,
      ]),
    ],
    y + 0.69,
  )
  world.pole(x, z, 1.35, y + 25)
  for (let i = 0; i < 12; i++)
    b.box(x, y + 0.78 + i * 0.14, z, 4 - i * 0.121, 0.185, 4 - i * 0.121, 0x49464a)
  for (let i = 0; i < 136; i++) {
    const a = i * 0.0069,
      h = i * 0.146 + 2.42,
      r = 2.38 - i * 0.0078
    b.box(x, y + h, z, r, 0.064, r, 0xe7e8de, a)
    b.box(x, y + h + 0.073, z, r - 0.21, 0.107, r - 0.21, 0x384254, a)
  }
  b.cylinder(x, y + 24.19, z, 0.58, 4.53, 0xb5c6d4, 4, 0)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.13
    b.cylinder(x + Math.sin(a) * 0.71, y + 22.98, z + Math.cos(a) * 0.71, 0.19, 2, 0xe1e6eb, 4, 0)
  }
  for (let i = 0; i < 8; i++) {
    const r = 10.8 + i * 1.06
    for (let j = 0; j < 26; j++) {
      const angle = j * 0.108 + 3.39
      const dx = Math.sin(angle) * r,
        dz = Math.cos(angle) * r
      const h = y + 0.24 * i
      b.box(x + dx, h - 0.37, z + dz, r * 0.109, 0.87, 1.12, 0xcab294, angle)
      world.rect(x + dx, z + dz, r * 0.109, 1.13, h + 0.06, angle)
    }
  }
  // Jets follow parabolic arcs with staggered spray at the rim.
  const droplets = new Float32Array(640 * 3)
  const spray = new T.BufferGeometry()
  spray.setAttribute('position', new T.BufferAttribute(droplets, 3))
  const jets = new T.Points(
    spray,
    new T.PointsMaterial({
      color: 0xc9edff,
      size: 0.12,
      transparent: true,
      opacity: 0.84,
      depthWrite: false,
    }),
  )
  jets.position.set(x, y + 0.7, z)
  scene.add(jets)
  function fountain(t) {
    if (!jets.visible) return
    for (let i = 0; i < 640; i++) {
      const a = ((i % 32) * TAU) / 32,
        k = (Math.floor(i / 32) * 0.05 + t * 0.82 + i * 0.003) % 1
      const r = 2.4 + 4.5 * k + 0.095 * Math.sin(i * 739.4)
      droplets[i * 3] = Math.sin(a) * r
      droplets[i * 3 + 1] = k * (1 - k) * (7 + Math.sin(a * 4 + t) * 2)
      droplets[i * 3 + 2] = Math.cos(a) * r
    }
    spray.attributes.position.needsUpdate = true
  }
  // The passing deck of the Binary Bridge connects computing and Klaus.
  const deck = world.height(-32, -65) + 4.8
  b.box(-1, deck - 0.38, -65, 67, 0.75, 5.6, stone)
  world.rect(-1, -65, 67, 5.6, deck, 0, deck - 0.75)
  for (const s of [-1, 1])
    for (let i = -32; i <= 31; i += 2) {
      b.box(i, deck + 0.69, -65 + s * 2.58, 0.12, 1.5, 0.11, iron)
      b.box(i + 1, deck + 1.41, -65 + s * 2.58, 2, 0.1, 0.1, iron)
    }
  for (const i of [-24, -10, 4, 18]) b.cylinder(i, deck - 3, -65, 0.61, 6, 0xbfb6a4)
  b.mesh(scene)
  return (pos, t) => {
    jets.visible = Math.hypot(pos.x - x, pos.z - z) < 99
    fountain(t)
  }
}
