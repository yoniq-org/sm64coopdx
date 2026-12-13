import * as T from 'three'
import { texture } from './player.js'
export const destinations = [
  ['Tech Tower Lawn', 222, 550, 0.091],
  ['Tech Green', -25, 196, -1.55],
  ['Bobby Dodd Stadium', 383, 472, 0],
  ['Kessler Campanile', -62, 219, 2.03],
  ['Clough Commons', 3, 205, -1.12],
  ['John Lewis Student Center', -97, 269, 1.65],
  ['Ferst Center', -172, 177, 1.08],
  ['Klaus', 4, -42, -0.75],
  ['College of Computing', -24, -51, 0],
  ['Tech Square', 774, -40, 2.95],
  ['Fifth Street Bridge', 563, -42, -1.57],
  ['Brittain Dining Hall', 487, 451, -1.55],
  ['North Avenue', 515, 683, 2.1],
  ['Russ Chandler Stadium', 230, -137, 2.25],
  ['McCamish Pavilion', 482, -460, 1.59],
  ['Griffin Track', 189, -358, -1.57],
  ['Kendeda Building', -253, -202, -0.59],
  ['Eco-Commons', -350, -287, 1.4],
  ['Burger Bowl', -551, -221, 2],
  ['West Village', -695, -338, 2.4],
  ['Stamps Field', -668, -35, -1.57],
  ['Campus Recreation Center', -541, 123, 1.4],
  ['Exhibition Hall', -406, 258, 0.58],
  ['Techwood Drive', 467, 112, 0],
  ['Bio Quad', 38, -261, 1.42],
  ['Georgia Tech Research Institute', -418, -467, 0],
]

function starMesh() {
  const path = new T.Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5,
      r = i % 2 ? 0.45 : 0.87
    path[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r)
  }
  path.closePath()
  const g = new T.ExtrudeGeometry(path, {
    depth: 0.22,
    bevelSegments: 3,
    bevelThickness: 0.105,
    bevelSize: 0.08,
  })
  g.center()
  const mesh = new T.Mesh(
    g,
    new T.MeshPhongMaterial({ color: 0xffca0b, specular: 0xffffff, shininess: 19 }),
  )
  for (const x of [-0.16, 0.16]) {
    const eye = new T.Mesh(new T.SphereGeometry(1, 8, 8), new T.MeshBasicMaterial({ color: 0x15101c }))
    eye.position.set(x, 0.034, 0.22)
    eye.scale.set(0.058, 0.18, 0.043)
    mesh.add(eye)
  }
  return mesh
}
export function rewards(scene, world, audio, icons, notify) {
  const stars = [],
    coins = []
  const frames = icons
    .slice(14)
    .map((px) => new T.SpriteMaterial({ map: texture(px), transparent: true, alphaTest: 0.35 }))
  const prototype = starMesh()
  for (const [x, z] of [
    [213, 471],
    [-31, 192],
    [383.5, 393],
    [-552, -239],
    [700, -43],
    [-370, -263],
    [227, -355],
    [-655, -31],
    [502, 426],
    [-90, 244],
    [527, 669],
    [34, -247],
  ]) {
    const mesh = prototype.clone()
    const h = world.floor(x, 200, z)
    mesh.position.set(x, h + 1.45, z)
    scene.add(mesh)
    stars.push({ mesh, h })
  }
  const used = new Set()
  function coin(x, z) {
    const h = world.height(x, z)
    if (
      world.floor(x, 200, z) > h + 0.6 ||
      world.push(x, h + 0.6, z, 0.65, []) ||
      used.has(Math.round(x) + ',' + Math.round(z))
    )
      return
    used.add(Math.round(x) + ',' + Math.round(z))
    const mesh = new T.Sprite(frames[0])
    mesh.position.set(x, h + 1, z)
    mesh.scale.setScalar(0.86)
    scene.add(mesh)
    coins.push({ mesh, h })
  }
  for (let i = 0; i < 9; i++) coin(222 - i * 1.2 + Math.sin(i * 0.77) * 3, 542 - i * 6.4)
  for (const [, x, z, yaw] of destinations.slice(1))
    for (let i = 1; i <= 7; i++)
      coin(
        x - Math.sin(yaw) * i * 4 + Math.cos(yaw) * Math.sin(i * 0.74) * 3,
        z - Math.cos(yaw) * i * 4 - Math.sin(yaw) * Math.sin(i * 0.74) * 3,
      )
  const score = document.querySelector('#score'),
    ctx = score.getContext('2d')
  let n = 0,
    k = 0
  function draw() {
    ctx.clearRect(0, 0, 164, 18)
    const stamp = (i, x) =>
      ctx.putImageData(new ImageData(new Uint8ClampedArray(icons[i]), 16, 16), x, 1)
    function counter(icon, value, x) {
      stamp(icon, x)
      stamp(10, x + 20)
      for (const [j, c] of [...String(value)].entries()) stamp(Number(c), x + 38 + j * 15)
    }
    counter(11, n, 1)
    counter(13, k, 91)
    score.setAttribute('aria-label', n + ' coins, ' + k + ' of ' + stars.length + ' stars')
  }
  draw()
  function update(pos, time) {
    for (const group of [coins, stars])
      for (const [i, item] of group.entries()) {
        const { mesh, h, taken } = item,
          star = group === stars,
          p = mesh.position
        const dist = Math.hypot(p.x - pos.x, p.z - pos.z)
        mesh.visible = !taken && dist < 130
        if (!mesh.visible) continue
        p.y = h + (star ? 1.45 : 0.94) + Math.sin(time * 3.4 + i) * 0.12
        if (star) mesh.rotation.y = time * 1.9
        else mesh.material = frames[Math.floor(time * 10 + i * 0.13) % 4]
        if (dist < (star ? 1.27 : 0.87) && p.y - pos.y < 2.15 && p.y > pos.y - 0.4) {
          item.taken = true
          mesh.visible = false
          if (star) {
            k++
            notify(
              k === stars.length
                ? 'All campus stars collected!'
                : 'Star collected!  ' + k + ' / ' + stars.length,
            )
          } else n++
          audio.ding(star)
          draw()
        }
      }
  }
  return { stars, update }
}

export function maps(plan, data, rewards, travel) {
  const $ = (s) => document.querySelector(s)
  const atlas = $('#atlas'),
    mini = $('#mini').getContext('2d'),
    big = $('#chart canvas').getContext('2d')
  const input = $('#locations input'),
    list = $('#locations div')
  const labels = [...destinations, ...data.labels.map(([x, z, n]) => [n, x, z])]
  let pos = [0, 0, 0],
    previous = '',
    hover = null
  function draw(ctx, cx, cz, scale, small) {
    const w = ctx.canvas.width,
      h = ctx.canvas.height,
      [x, z, yaw] = pos
    const sx = (u) => w / 2 + (u - cx) * scale,
      sy = (v) => h / 2 + (v - cz) * scale
    ctx.fillStyle = '#96b975'
    ctx.fillRect(0, 0, w, h)
    ctx.drawImage(plan, sx(-1400), sy(-1000), 2800 * scale, 2000 * scale)
    if (!small)
      for (const [name, u, v] of destinations) {
        ctx.fillStyle = '#14324c'
        ctx.strokeStyle = 'white'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(sx(u), sy(v), 8, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
    for (const { mesh, taken } of rewards.stars) {
      if (taken) continue
      ctx.fillStyle = '#ffdb2c'
      ctx.strokeStyle = '#7d4a0e'
      ctx.lineWidth = small ? 2 : 3
      ctx.beginPath()
      for (let i = 0; i < 10; i++) {
        const t = (i * Math.PI) / 5,
          r = (i % 2 ? 5 : 12) * (small ? 1 : 1.3)
        ctx.lineTo(sx(mesh.position.x) + Math.sin(t) * r, sy(mesh.position.z) - Math.cos(t) * r)
      }
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
    ctx.save()
    ctx.translate(sx(x), sy(z))
    ctx.rotate(-yaw)
    ctx.lineWidth = 7
    ctx.strokeStyle = '#102039'
    ctx.fillStyle = '#ed3833'
    ctx.beginPath()
    ctx.moveTo(0, -23)
    ctx.lineTo(-14, 17)
    ctx.lineTo(0, 11)
    ctx.lineTo(14, 17)
    ctx.closePath()
    ctx.stroke()
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 3
    ctx.fill()
    ctx.stroke()
    ctx.restore()
    if (small) return
    const show = hover
      ? [hover]
      : [
          destinations[1],
          destinations[2],
          destinations[9],
          destinations[19],
          destinations[14],
          destinations[21],
          destinations[12],
        ]
    for (const [name, u, v] of show) {
      ctx.font = 'bold 19px system-ui'
      ctx.textAlign = 'center'
      const tw = Math.min(400, ctx.measureText(name).width + 24),
        tx = Math.max(tw / 2, Math.min(w - tw / 2, sx(u))),
        ty = Math.max(44, sy(v) - 19)
      ctx.fillStyle = '#0d2943ef'
      ctx.beginPath()
      ctx.roundRect(tx - tw / 2, ty - 30, tw, 35, 9)
      ctx.fill()
      ctx.fillStyle = 'white'
      ctx.fillText(name, tx, ty - 6, tw - 18)
    }
  }
  function refresh() {
    draw(big, 0, 0, 0.5, false)
  }
  function search() {
    list.replaceChildren()
    const q = input.value.toLowerCase().trim()
    const results = q ? labels.filter(([n]) => n.toLowerCase().includes(q)).slice(0, 65) : destinations
    for (const d of results) {
      const b = document.createElement('button')
      b.textContent = d[0]
      list.append(b)
      b.onclick = () => travel(...d)
      b.onpointerenter = b.onfocus = () => {
        hover = d
        refresh()
      }
    }
    if (!results.length) list.textContent = 'No matching buildings'
    hover = q ? results[0] : null
    refresh()
  }
  input.oninput = search
  input.onkeydown = (e) => {
    if (e.key === 'Enter') list.querySelector('button')?.click()
  }
  function point(e) {
    const rect = big.canvas.getBoundingClientRect()
    return [
      ((e.clientX - rect.left) / rect.width) * 2800 - 1400,
      ((e.clientY - rect.top) / rect.height) * 2000 - 1000,
    ]
  }
  big.canvas.onpointermove = (e) => {
    const [x, z] = point(e)
    let best = 48
    hover = null
    for (const d of labels) {
      const dist = Math.hypot(x - d[1], z - d[2])
      if (dist < best) {
        best = dist
        hover = d
      }
    }
    refresh()
  }
  big.canvas.onclick = (e) => {
    const [x, z] = point(e)
    travel('Campus', x, z, 0)
  }
  return {
    open() {
      input.value = ''
      atlas.showModal()
      search()
      list.scrollTop = 0
    },
    update(x, z, yaw) {
      pos = [x, z, yaw]
      draw(mini, x, z, 0.99, true)
      let best = 128,
        label = 'Georgia Tech'
      for (const [n, u, v] of labels) {
        const distance = Math.hypot(x - u, z - v) + (n.length > 26 ? 24 : 0)
        if (distance < best) {
          best = distance
          label = n
        }
      }
      if (label !== previous) {
        $('#place span').textContent = label
        previous = label
      }
    },
  }
}
