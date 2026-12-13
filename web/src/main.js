import * as T from 'three'
import { Campus } from './physics.js'
import { Player, Audio, engine } from './player.js'
import { sky, landscape } from './graphics.js'
import { architecture } from './buildings.js'
import { landmarks } from './landmarks.js'
import { scenery } from './scenery.js'
import { destinations, rewards, maps } from './explore.js'

const $ = (s) => document.querySelector(s)
const clamp = T.MathUtils.clamp
async function resource(url, type = 'json') {
  const r = await fetch('/' + url)
  if (!r.ok) throw new Error('Missing ' + url)
  return r[type]()
}
async function play() {
  const canvas = $('#game')
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(62, 1, 0.075, 1100)
  const skyFrame = sky(scene)
  function resize() {
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.65, Math.sqrt(3000000 / (innerWidth * innerHeight))),
    )
    renderer.setSize(innerWidth, innerHeight, false)
    camera.aspect = innerWidth / innerHeight
    camera.fov = camera.aspect < 1 ? 72 : 62
    camera.updateProjectionMatrix()
  }
  window.addEventListener('resize', resize)
  resize()
  const plan = new Image()
  plan.src = '/gt/plan.webp'
  const local = import.meta.env.DEV ? 'build/local/' : 'local/'
  const [data, grid, model, samples, binary, hud] = await Promise.all([
    resource('gt/campus.json'),
    resource('gt/terrain.dat', 'arrayBuffer'),
    resource(local + 'player.json'),
    resource(local + 'sounds.json'),
    resource(local + 'game.wasm', 'arrayBuffer'),
    resource(local + 'hud.json'),
    plan.decode(),
  ])
  const world = new Campus(grid),
    audio = new Audio(samples)
  const [game, groundFrame] = await Promise.all([engine(binary, world, audio), landscape(scene, world)])
  const buildingFrame = architecture(scene, world, data)
  const animateLandmarks = landmarks(scene, world)
  const detailFrame = scenery(scene, world, data)
  const player = new Player(scene, model)
  let notification
  function notify(message) {
    clearTimeout(notification)
    $('#notice').textContent = message
    notification = setTimeout(() => ($('#notice').textContent = ''), 2000)
  }
  const items = rewards(scene, world, audio, hud, notify)
  const map = maps(plan, data, items, travel)
  const controls = $('#controls'),
    atlas = $('#atlas')
  const keys = new Set(),
    pressed = new Set(),
    analog = [0, 0]
  let current,
    prev,
    lastStart,
    yaw = 0,
    pitch = 0.04,
    distance = 5.6,
    smoothY = 0,
    clock = 0
  const paused = () => controls.open || atlas.open
  const clear = () => {
    keys.clear()
    pressed.clear()
    analog.fill(0)
    $('#stick i').style.transform = ''
  }
  const hit = new Float32Array(4)
  function travel(name, x, z, angle = 0) {
    if (paused()) {
      controls.close()
      atlas.close()
    }
    clear()
    x = clamp(x, -1390, 1390)
    z = clamp(z, -990, 990)
    // Search radially for nearby open ground if a destination is a building centroid.
    let found = false
    search: for (let r = 0; r < 115; r += 1.5)
      for (let i = 0; i <= r * 4; i++) {
        const a = i * 2.39996,
          u = x + Math.sin(a) * r,
          v = z + Math.cos(a) * r,
          h = world.height(u, v)
        if (
          Math.abs(u) > 1391 ||
          Math.abs(v) > 991 ||
          world.floor(u, 250, v) > h + 0.3 ||
          world.push(u, h + 1, v, 0.85, hit)
        )
          continue
        if (r > 2) angle = Math.atan2(u - x, v - z)
        x = u
        z = v
        found = true
        break search
      }
    if (!found) {
      notify('Choose a spot closer to a path')
      return
    }
    lastStart = [name, x, z, angle]
    yaw = angle
    pitch = name === destinations[0][0] || name === destinations[3][0] ? 0.12 : 0.235
    distance = 6.25
    smoothY = world.height(x, z)
    game.reset(x, smoothY, z, yaw + Math.PI)
    prev = current = game.tick(0, 0, yaw, 0)
    groundFrame(x, z)
    detailFrame(x, z)
    canvas.focus({ preventScroll: true })
  }
  function menu(which) {
    if (which.open) {
      which.close()
      return
    }
    controls.close()
    atlas.close()
    clear()
    if (which === atlas) map.open()
    else controls.showModal()
  }
  let overhead = false,
    altitude = 154
  const arrow = document.createElement('canvas')
  arrow.width = arrow.height = 64
  const paint = arrow.getContext('2d')
  paint.lineWidth = 4
  paint.strokeStyle = '#fff'
  paint.fillStyle = '#e23024'
  paint.beginPath()
  paint.arc(32, 22, 18, 0, 2 * Math.PI)
  paint.fill()
  paint.stroke()
  paint.beginPath()
  paint.moveTo(21, 36)
  paint.lineTo(32, 57)
  paint.lineTo(43, 36)
  paint.fill()
  paint.stroke()
  paint.fillStyle = 'white'
  paint.font = 'bold 22px system-ui'
  paint.textAlign = 'center'
  paint.fillText('M', 32, 30)
  const marker = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(arrow),
      transparent: true,
      depthTest: false,
      depthWrite: false,
      fog: false,
    }),
  )
  marker.renderOrder = 99
  scene.add(marker)
  $('#overhead').onclick = () => {
    overhead = !overhead
    $('#overhead').setAttribute('aria-pressed', String(overhead))
  }
  $('#map').onclick = () => menu(atlas)
  $('#help').onclick = () => menu(controls)
  for (const el of [controls, atlas]) {
    el.onclick = (e) => {
      if (e.target === el || e.target.hasAttribute('data-close')) el.close()
    }
    el.onclose = () => {
      if (!paused()) canvas.focus({ preventScroll: true })
    }
  }
  $('#sound').onclick = function () {
    audio.enabled = !audio.enabled
    audio.resume()
    this.classList.toggle('off', !audio.enabled)
    this.setAttribute('aria-label', audio.enabled ? 'Mute audio' : 'Enable audio')
  }
  $('#fullscreen').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      notify('Full screen is unavailable in this browser')
    }
  }
  function down(code) {
    keys.add(code)
    pressed.add(code)
  }
  window.addEventListener('blur', clear)
  document.addEventListener('visibilitychange', clear)
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'INPUT') return
    if (e.repeat) {
      if (e.code === 'Space') e.preventDefault()
      return
    }
    audio.resume()
    if (e.code === 'KeyM') return menu(atlas)
    if (e.code === 'KeyH' || (e.code === 'Escape' && !paused())) {
      e.preventDefault()
      return menu(controls)
    }
    if (paused()) return
    if (e.code === 'KeyC') return $('#overhead').click()
    if (e.code === 'KeyF') return $('#fullscreen').click()
    if (e.code === 'KeyV') return $('#sound').click()
    if (e.code === 'KeyR') return travel(...lastStart)
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault()
    down(e.code)
  })
  window.addEventListener('keyup', (e) => keys.delete(e.code))
  window.addEventListener('pointerdown', () => audio.resume())
  canvas.oncontextmenu = (e) => e.preventDefault()
  let drag
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  canvas.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return
    yaw -= (e.clientX - drag.x) * 0.006
    pitch = clamp(pitch + (e.clientY - drag.y) * 0.004, -0.12, 1.23)
    drag.x = e.clientX
    drag.y = e.clientY
  }
  canvas.onlostpointercapture = () => (drag = null)
  canvas.onwheel = (e) => {
    if (overhead) altitude = clamp(altitude * Math.exp(e.deltaY * 0.001), 52, 285)
    else distance = clamp(distance * Math.exp(e.deltaY * 0.001), 2.7, 23)
  }
  const stick = $('#stick')
  stick.onpointerdown = (e) => {
    stick.setPointerCapture(e.pointerId)
    stick.onpointermove(e)
  }
  stick.onpointermove = (e) => {
    if (!stick.hasPointerCapture(e.pointerId)) return
    const r = stick.getBoundingClientRect(),
      x = e.clientX - r.x - r.width / 2,
      y = e.clientY - r.y - r.height / 2,
      k = Math.max(36, Math.hypot(x, y))
    analog[0] = x / k
    analog[1] = -y / k
    $('#stick i').style.transform = 'translate(' + (36 * x) / k + 'px,' + (36 * y) / k + 'px)'
  }
  stick.onlostpointercapture = () => {
    analog.fill(0)
    $('#stick i').style.transform = ''
  }
  for (const button of document.querySelectorAll('[data-key]')) {
    button.onpointerdown = (e) => {
      button.setPointerCapture(e.pointerId)
      down(button.dataset.key)
    }
    button.onlostpointercapture = () => keys.delete(button.dataset.key)
  }
  const held = (...codes) => Number(codes.some((c) => keys.has(c) || pressed.has(c)))
  function step() {
    const x = held('KeyD', 'ArrowRight') - held('KeyA', 'ArrowLeft') + analog[0]
    const y = held('KeyW', 'ArrowUp') - held('KeyS', 'ArrowDown') + analog[1]
    const mag = Math.max(1, Math.hypot(x, y))
    const buttons =
      held('Space', 'KeyJ') * 32768 +
      held('KeyX', 'KeyK') * 16384 +
      held('KeyZ', 'ShiftLeft', 'ShiftRight') * 8192
    prev = current
    current = game.tick(x / mag, y / mag, yaw, buttons)
    pressed.clear()
    if (!Number.isFinite(current[0]) || current[1] < -9200) travel(...lastStart)
  }
  const target = new T.Vector3(),
    offset = new T.Vector3()
  function draw(t, dt) {
    player.pose(prev, current, t, world, clock)
    const pos = player.root.position
    const { x, y, z } = pos
    smoothY = T.MathUtils.damp(smoothY, y, 12, dt)
    target.set(x, smoothY + 1.16, z)
    offset.set(
      Math.sin(yaw) * Math.cos(pitch + 0.057),
      Math.sin(pitch + 0.057),
      Math.cos(yaw) * Math.cos(pitch + 0.057),
    )
    let d = distance
    for (let i = 0.5; i <= distance; i += 0.21) {
      const u = x + offset.x * i,
        v = z + offset.z * i,
        h = target.y + offset.y * i - 0.47 * (1 - i / distance)
      if (h < world.floor(u, 200, v) + 0.22 || world.push(u, h, v, 0.18, hit)) {
        d = Math.max(0.55, i - 0.24)
        break
      }
    }
    camera.position.copy(target).addScaledVector(offset, d)
    camera.rotation.set(-pitch + 0.105, yaw, 0, 'YXZ')
    if (d < distance * 0.67) {
      camera.position.y += 1.5 * (1 - d / distance)
      camera.lookAt(x, smoothY + 1.04, z)
    }
    player.root.visible = d > 0.86
    marker.visible = overhead
    if (overhead) {
      const radius = altitude * 0.68
      camera.position.set(x + radius * Math.sin(yaw), y + altitude, z + radius * Math.cos(yaw))
      camera.lookAt(x, y, z)
      marker.position.set(x, y + altitude * 0.04, z)
      marker.scale.setScalar(altitude * 0.088)
    }
    scene.fog.density = overhead ? 0.0026 : 0.0038
    skyFrame(camera, clock)
    groundFrame(x, z)
    detailFrame(x, z)
    buildingFrame(x, z)
    animateLandmarks(pos, clock)
    items.update(pos, clock)
    map.update(x, z, yaw)
    renderer.render(scene, camera)
  }
  let last = performance.now(),
    acc = 0
  function loop(now) {
    const dt = clamp((now - last) / 1000, 0, 0.14)
    last = now
    if (!paused() && !document.hidden) {
      clock += dt
      acc += dt
      yaw += (held('KeyQ') - held('KeyE')) * dt * 2.2
      const zoom = held('Minus') - held('Equal')
      if (overhead) altitude = clamp(altitude + zoom * dt * 88, 52, 285)
      else distance = clamp(distance + zoom * dt * 10, 2.7, 23)
      while (acc >= 1 / 30) {
        step()
        acc -= 1 / 30
      }
      draw(acc * 30, dt)
    }
    requestAnimationFrame(loop)
  }
  travel(...destinations[0])
  draw(1, 1)
  $('#loading').hidden = true
  $('#hud').hidden = false
  if (import.meta.env.DEV)
    window.debugCampus = {
      travel,
      game,
      world,
      items,
      renderer,
      camera,
      player,
      audio,
      step,
      draw,
      get state() {
        return current
      },
    }
  requestAnimationFrame(loop)
}
play().catch((err) => {
  console.error(err)
  $('#loading span').textContent = 'Unable to start. ' + err.message
})
