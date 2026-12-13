import * as T from 'three'
import services from '../native/host.txt?raw'
const rad = Math.PI / 32768
export class Audio {
  enabled = true
  constructor(samples) {
    this.samples = samples
  }
  resume() {
    if (!this.enabled) return
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.buffers = {}
      for (const [id, [rate, pcm]] of Object.entries(this.samples)) {
        const b = this.ctx.createBuffer(1, pcm.length, rate)
        b.getChannelData(0).set(pcm.map((v) => v / 32768))
        this.buffers[id] = b
      }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume()
  }
  sample(id, gain = 0.47, rate = 1) {
    if (!this.ctx || !this.enabled || !this.buffers[id]) return
    const a = this.ctx.createBufferSource(),
      volume = this.ctx.createGain()
    volume.gain.value = gain
    a.buffer = this.buffers[id]
    a.playbackRate.value = rate
    a.connect(volume).connect(this.ctx.destination)
    a.start()
  }
  ding(star = false) {
    if (!this.ctx || !this.enabled) return
    const now = this.ctx.currentTime
    ;(star ? [523, 659, 784, 1046, 1318, 1568, 2093] : [988, 1319]).forEach((freq, i) => {
      const o = this.ctx.createOscillator(),
        g = this.ctx.createGain(),
        t = now + i * 0.078
      o.frequency.value = freq
      o.type = 'triangle'
      g.gain.setValueAtTime(0.16, t)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36)
      o.connect(g).connect(this.ctx.destination)
      o.start(t)
      o.stop(t + 0.38)
    })
  }
}

export async function engine(binary, world, audio) {
  let memory
  const hit = new Float32Array(4)
  // The single-area host has no Lua mods, object scripts, net peers or rumble.
  const noop = () => 0
  const env = Object.fromEntries(
    services
      .trim()
      .split(/\s+/)
      .map((s) => [s, noop]),
  )
  function voice(m, id, offset = 0) {
    const variation = offset >>> 16
    audio.sample(
      id === 0
        ? 84 + variation
        : id === 33
          ? variation % 2
            ? 108
            : 88
          : { 1: 119, 2: 88, 3: 91, 5: 91, 9: 95, 10: 95, 27: 126, 28: 127, 30: 85, 32: 85 }[id],
    )
  }
  Object.assign(env, {
    play_character_sound: voice,
    play_character_sound_offset: voice,
    play_sound(bits) {
      const bank = bits >>> 28,
        num = (bits >>> 16) & 255
      if (bank === 0 && num >= 16 && num < 24) audio.sample(7, 0.08, 0.9 + Math.random() * 0.22)
      if (bank === 0 && num >= 8 && num < 16) audio.sample(8, 0.24, 0.84)
    },
    ground(x, y, z, addr) {
      x /= 100
      y /= 100
      z /= 100
      const h = world.floor(x, y, z)
      const flat = h > world.height(x, z) + 0.01
      const dx = flat ? 0 : world.height(x - 0.5, z) - world.height(x + 0.5, z)
      const dz = flat ? 0 : world.height(x, z - 0.5) - world.height(x, z + 0.5)
      const k = 1 / Math.hypot(dx, 1, dz)
      memory[addr / 4] = dx * k
      memory[addr / 4 + 1] = k
      memory[addr / 4 + 2] = dz * k
      return h * 100
    },
    wall(x, y, z, r, addr) {
      if (!world.push(x / 100, y / 100, z / 100, r / 100, hit)) return 0
      memory.set(hit, addr / 4)
      return 1
    },
  })
  const wasi = {
    args_get: noop,
    args_sizes_get: noop,
    clock_time_get: noop,
    fd_fdstat_get: noop,
    fd_write: noop,
    fd_close: noop,
    fd_seek: noop,
    proc_exit: noop,
  }
  const { instance } = await WebAssembly.instantiate(binary, { env, wasi_snapshot_preview1: wasi })
  const e = instance.exports
  memory = new Float32Array(e.memory.buffer)
  return {
    reset(x, y, z, yaw) {
      e.reset(100 * x, 100 * y, 100 * z, yaw / rad)
    },
    tick(x, y, yaw, buttons) {
      const p = e.tick(x * 64, y * 64, yaw / rad, buttons) / 4
      return memory.slice(p, p + 87)
    },
  }
}

const joints = [
  [-1, 0, 0, 0],
  [0, 0, 0, 0],
  [1, 68, 0, 0],
  [2, 87, 0, 0],
  [2, 67, -10, 79],
  [4, 0, 0, 0],
  [5, 65, 0, 0],
  [6, 60, 0, 0],
  [2, 68, -10, -79],
  [8, 0, 0, 0],
  [9, 65, 0, 0],
  [10, 60, 0, 0],
  [1, 13, -8, 42],
  [12, 0, 0, 0],
  [13, 89, 0, 0],
  [14, 67, 0, 0],
  [1, 13, -8, -42],
  [16, 0, 0, 0],
  [17, 89, 0, 0],
  [18, 67, 0, 0],
]
export function texture(pixels, dim = 32) {
  const map = new T.DataTexture(new Uint8Array(pixels), dim, dim)
  map.colorSpace = T.SRGBColorSpace
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}
export class Player {
  constructor(scene, [parts, skins]) {
    this.root = new T.Group()
    this.bones = []
    this.tilt = new T.Group()
    const colors = {
      red: 0xef1518,
      blue: 0x2343ef,
      skin: 0xffbd86,
      brown: 0x893818,
      hair: 0x65210c,
      white: 0xffffff,
      open: 0xffffff,
    }
    const mats = {}
    for (const [name, color] of Object.entries(colors)) mats[name] = new T.MeshLambertMaterial({ color })
    for (const [name, pixels] of Object.entries(skins)) {
      const color = name === 'logo' ? 0xee1215 : name === 'button' ? 0x2343ef : 0xffbe88
      const base = new T.Color(color)
      base.convertLinearToSRGB()
      for (let i = 0; i < pixels.length; i += 4)
        if (!pixels[i + 3]) {
          pixels[i] = 255 * base.r
          pixels[i + 1] = 255 * base.g
          pixels[i + 2] = 255 * base.b
          pixels[i + 3] = 255
        }
      mats[name] = new T.MeshLambertMaterial({ map: texture(pixels) })
    }
    for (const [index, [parent, x, y, z]] of joints.entries()) {
      const node = new T.Group()
      this.bones.push(node)
      if (index === 2) this.bones[parent].add(this.tilt)
      ;(index === 2 ? this.tilt : parent < 0 ? this.root : this.bones[parent]).add(node)
      node.position.set(x, y, z)
    }
    this.hands = []
    this.mats = mats
    for (const [index, name, v] of parts) {
      const geo = new T.BufferGeometry(),
        pos = [],
        nor = [],
        uv = []
      for (let i = 0; i < v.length; i += 8) {
        pos.push(v[i], v[i + 1], v[i + 2])
        uv.push((v[i + 3] + 16) / 1024, (v[i + 4] + 16) / 1024)
        nor.push(v[i + 5] / 127, v[i + 6] / 127, v[i + 7] / 127)
      }
      for (const [k, a, n] of [
        ['position', pos, 3],
        ['normal', nor, 3],
        ['uv', uv, 2],
      ])
        geo.setAttribute(k, new T.Float32BufferAttribute(a, n))
      const mesh = new T.Mesh(geo, mats[name])
      this.bones[index].add(mesh)
      if (name === 'eye') this.eyes = mesh
      if (index === 7 || index === 11) this.hands.push([mesh, name, index])
    }
    scene.add(this.root)
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 64
    const ctx = canvas.getContext('2d'),
      g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    g.addColorStop(0, '#151227cf')
    g.addColorStop(0.72, '#211d3798')
    g.addColorStop(1, '#1f203b00')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 64)
    this.shadow = new T.Mesh(
      new T.PlaneGeometry(1.45, 1.45),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(canvas),
        depthWrite: false,
        transparent: true,
      }),
    )
    scene.add(this.shadow)
  }
  pose(prev, next, t, world, time) {
    const mix = (i) => prev[i] + (next[i] - prev[i]) * t
    const angle = (i) => (prev[i] + (((next[i] - prev[i] + 32768) & 65535) - 32768) * t) * rad
    this.root.position.set(mix(9) / 100, mix(10) / 100, mix(11) / 100)
    this.root.rotation.set(angle(3), angle(4), angle(5), 'YXZ')
    this.root.scale.set(mix(6), mix(7), mix(8)).multiplyScalar(0.0025)
    this.bones[0].position.set(mix(24), mix(25), mix(26))
    for (let i = 0; i < 20; i++) {
      const a = 27 + 3 * i
      this.bones[i].rotation.set(angle(a), angle(a + 1), angle(a + 2), 'ZYX')
    }
    this.tilt.rotation.set(0, 0, next[17] === 114 ? -angle(12) * 0.55 : 0)
    const blink = time % 4.8
    this.eyes.material = blink < 0.07 ? this.mats.shut : blink < 0.14 ? this.mats.half : this.mats.eye
    for (const [mesh, name, index] of this.hands)
      mesh.visible = (name === 'open') === (next[22] === 1 || (index === 11 && next[22] === 5))
    const { x, y, z } = this.root.position
    const h = world.floor(x, y, z)
    this.shadow.position.set(x, h + 0.045, z)
    const dx = h > world.height(x, z) + 0.1 ? 0 : world.height(x - 0.5, z) - world.height(x + 0.5, z)
    const dz = h > world.height(x, z) + 0.1 ? 0 : world.height(x, z - 0.5) - world.height(x, z + 0.5)
    this.shadow.quaternion.setFromUnitVectors(
      new T.Vector3(0, 0, 1),
      new T.Vector3(dx, 1, dz).normalize(),
    )
    this.shadow.material.opacity = Math.max(0.12, 0.8 - (y - h) * 0.12)
  }
}
