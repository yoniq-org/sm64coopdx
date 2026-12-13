import * as T from 'three'
import earcut from 'earcut'

export const TAU = Math.PI * 2
export const gold = 0xe9b83e,
  navy = 0x112e52,
  stone = 0xe7d2a6,
  brick = 0xae5238,
  iron = 0x293843,
  glass = 0x447693
export function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function canvasMap(w, h, fn) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  fn(c.getContext('2d'), w, h)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}
export function panel(parent, x, y, z, w, h, rot, paint, transparent = false) {
  const tex = canvasMap(512, Math.max(48, Math.round((512 * h) / w)), paint)
  const obj = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tex, transparent, side: T.DoubleSide, alphaTest: 0.15 }),
  )
  obj.position.set(x, y, z)
  obj.rotation.y = rot
  parent.add(obj)
  return obj
}
export function textPanel(
  parent,
  x,
  y,
  z,
  w,
  h,
  rot,
  text,
  bg = '#092c4b',
  fg = '#ffde77',
  size = 0.68,
) {
  return panel(
    parent,
    x,
    y,
    z,
    w,
    h,
    rot,
    (c, W, H) => {
      if (bg) {
        c.fillStyle = bg
        c.fillRect(0, 0, W, H)
      }
      c.font = '900 ' + H * size + 'px Arial, sans-serif'
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillStyle = fg
      c.fillText(text, W / 2, H * 0.54, W * 0.93)
    },
    !bg,
  )
}

const cube = new T.BoxGeometry()
const shapes = new Map()
const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
const cache = new Map()
function color(hex) {
  if (!cache.has(hex)) cache.set(hex, new T.Color(hex))
  return cache.get(hex)
}
// Each batch is a single static draw. Geometry is built in world space so
// distant furnishings can be hidden by tile without thousands of scene nodes.
export class Batch {
  constructor() {
    this.p = []
    this.n = []
    this.uv = []
    this.c = []
    this.i = []
  }
  push(x, y, z, nx, ny, nz, col, u = 0, v = 0, shade = 1) {
    const rgb = color(col)
    this.p.push(x, y, z)
    this.n.push(nx, ny, nz)
    this.uv.push(u, v)
    this.c.push(rgb.r * shade, rgb.g * shade, rgb.b * shade)
  }
  shape(geometry, x, y, z, w, h, d, col, angle = 0, tilt = 0) {
    const { position: p, normal: n } = geometry.attributes
    const start = this.p.length / 3,
      a = Math.cos(angle),
      b = Math.sin(angle),
      c = Math.cos(tilt),
      s = Math.sin(tilt)
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) * w,
        v = p.getY(i) * h,
        q = p.getZ(i) * d
      const dx = c * u - s * v,
        dy = s * u + c * v
      const nx = n.getX(i) * c - n.getY(i) * s,
        ny = n.getX(i) * s + n.getY(i) * c,
        nz = n.getZ(i)
      this.push(
        x + dx * a + q * b,
        y + dy,
        z + q * a - dx * b,
        nx * a + nz * b,
        ny,
        nz * a - nx * b,
        col,
        0,
        0,
        0.9 + p.getY(i) * 0.17,
      )
    }
    if (geometry.index) for (const i of geometry.index.array) this.i.push(i + start)
    else for (let i = 0; i < p.count; i++) this.i.push(i + start)
  }
  box(x, y, z, w, h, d, col, angle = 0, tilt = 0) {
    this.shape(cube, x, y, z, w, h, d, col, angle, tilt)
  }
  cylinder(x, y, z, r, h, col, sides = 10, top = 1, rot = 0, tilt = 0) {
    const key = sides + ':' + top
    if (!shapes.has(key)) shapes.set(key, new T.CylinderGeometry(top, 1, 1, sides))
    this.shape(shapes.get(key), x, y, z, r, h, r, col, rot, tilt)
  }
  ball(x, y, z, w, h, d, col, detail = 0) {
    if (!shapes.has(detail)) shapes.set(detail, new T.IcosahedronGeometry(1, detail))
    this.shape(shapes.get(detail), x, y, z, w, h, d, col)
  }
  cap(rings, y, col) {
    const all = rings.flat(),
      holes = []
    for (let i = 1, j = rings[0].length; i < rings.length; i++) {
      holes.push(j)
      j += rings[i].length
    }
    const first = this.p.length / 3
    for (const [x, z] of all) this.push(x, y, z, 0, 1, 0, col)
    const idx = earcut(all.flat(), holes)
    for (let i = 0; i < idx.length; i += 3)
      this.i.push(first + idx[i + 2], first + idx[i + 1], first + idx[i])
  }
  edge(a, b, y0, y1, col, u = 1, v = 1, offset = 0, dark = 0.62) {
    const i = this.p.length / 3,
      dx = b[0] - a[0],
      dz = b[1] - a[1],
      len = Math.hypot(dx, dz)
    if (len < 0.01) return
    const nx = -dz / len,
      nz = dx / len
    this.push(a[0], y0, a[1], nx, 0, nz, col, 0, offset, dark)
    this.push(b[0], y0, b[1], nx, 0, nz, col, u, offset, dark)
    this.push(b[0], y1, b[1], nx, 0, nz, col, u, v, 1)
    this.push(a[0], y1, a[1], nx, 0, nz, col, 0, v, 1)
    this.i.push(i, i + 1, i + 2, i, i + 2, i + 3)
  }
  mesh(parent, mat = solid) {
    if (!this.i.length) return
    const g = new T.BufferGeometry()
    for (const [name, data, size] of [
      ['position', this.p, 3],
      ['normal', this.n, 3],
      ['color', this.c, 3],
      ['uv', this.uv, 2],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(data, size))
    g.setIndex(this.i)
    const mesh = new T.Mesh(g, mat)
    parent.add(mesh)
    return mesh
  }
}

export function sky(scene) {
  scene.fog = new T.FogExp2(0xbddff5, 0.0038)
  scene.background = new T.Color(0xbddff5)
  const light = new T.HemisphereLight(0xfffaff, 0xffe6c2, 1.94)
  const sun = new T.DirectionalLight(0xfff1ca, 2.03)
  sun.position.set(-46, 82, 37)
  scene.add(light, sun)
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 dir; uniform float time;
    float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
    void main(){
      vec3 v=normalize(dir);float h=max(0.,v.y);
      vec3 sky=mix(vec3(.57,.79,.98),vec3(.035,.31,.79),smoothstep(0.,.68,pow(h,.65)));
      float glow=max(0.,dot(v,normalize(vec3(-.48,.82,.37))));
      sky+=vec3(1.,.92,.69)*(.28*pow(glow,14.)+4.*pow(glow,600.));
      vec2 p=v.xz*2.5/(h+.08)+time*.006;
      float n=noise(p)*.52+noise(p*2.5)*.23+noise(p*5.)*.15+noise(p*10.)*.07+noise(p*18.)*.03;
      float density=smoothstep(.51,.67,n)*smoothstep(.01,.18,h);
      vec3 clouds=mix(vec3(.72,.85,.95),vec3(1.,1.,.99),smoothstep(.53,.64,n));
      gl_FragColor=vec4(mix(sky,clouds,density),1.);
      #include <colorspace_fragment>
    }`,
  })
  const dome = new T.Mesh(new T.SphereGeometry(940, 32, 18), material)
  dome.renderOrder = 3
  scene.add(dome)
  return (camera, time) => {
    dome.position.copy(camera.position)
    material.uniforms.time.value = time
  }
}

export async function landscape(scene, world) {
  const loader = new T.TextureLoader()
  const base = await loader.loadAsync('/gt/base.webp')
  base.colorSpace = T.SRGBColorSpace
  const tiles = []
  const rng = random(256)
  const grain = canvasMap(256, 256, (c) => {
    c.fillStyle = '#828282'
    c.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 17000; i++) {
      const u = rng() * 256,
        v = rng() * 256
      const w = rng() * 1.6 + 0.6,
        h = rng() * 4 + 1
      c.fillStyle = rng() > 0.48 ? '#ededed81' : '#1e1e1e78'
      c.fillRect(u, v, w, h)
    }
  })
  grain.wrapS = grain.wrapT = T.RepeatWrapping
  grain.colorSpace = T.NoColorSpace
  function detail(shader) {
    shader.uniforms.grain = { value: grain }
    shader.vertexShader =
      'varying vec2 groundUV;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n groundUV=(modelMatrix*vec4(position,1.)).xz;',
      )
    shader.fragmentShader =
      'varying vec2 groundUV; uniform sampler2D grain;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      vec3 rgb=diffuseColor.rgb;
      float lawn=smoothstep(.025,.18,rgb.g-rgb.r);
      float a=texture2D(grain,groundUV*.26).r-.5;
      float b=texture2D(grain,groundUV*.052).r-.5;
      diffuseColor.rgb*=1.+(a*.68+b*.33)*(.36+lawn);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.81,.91,.94),lawn);
    `,
      )
  }
  // Reuse indices into the same height samples. Only the surrounding tiles
  // need the two-meter tessellation. Preserve detailed boundary vertices.
  function indices(step) {
    const ids = []
    for (let a = 0; a < 100; a += step)
      for (let b = 0; b < 100; b += step) {
        const i = a * 101 + b
        if (step === 1 || (a && b && a + step < 100 && b + step < 100)) {
          ids.push(i, i + 101 * step, i + step, i + 101 * step, i + 102 * step, i + step)
        } else {
          const mid = i + (102 * step) / 2
          for (let j = 0; j < step; j++) {
            ids.push(
              mid,
              i + j + 1,
              i + j,
              mid,
              i + 101 * j,
              i + 101 * (j + 1),
              mid,
              i + 101 * step + j,
              i + 101 * step + j + 1,
              mid,
              i + 101 * (j + 1) + step,
              i + 101 * j + step,
            )
          }
        }
      }
    return new T.Uint16BufferAttribute(ids, 1)
  }
  const near = indices(1),
    far = indices(10)
  for (let i = 0; i < 140; i++) {
    const x = (i % 14) * 200 - 1400,
      z = Math.floor(i / 14) * 200 - 1000
    const grid = new T.PlaneGeometry(200, 200, 100, 100).rotateX(-Math.PI / 2)
    const pos = grid.attributes.position,
      uv = grid.attributes.uv
    for (let k = 0; k < pos.count; k++) {
      const u = x + 100 + pos.getX(k),
        v = z + 100 + pos.getZ(k)
      pos.setY(k, world.height(u, v))
      uv.setXY(k, (u + 1400) / 2800, 1 - (v + 1000) / 2000)
    }
    grid.computeVertexNormals()
    const mesh = new T.Mesh(grid, new T.MeshLambertMaterial({ map: base }))
    mesh.material.onBeforeCompile = detail
    mesh.position.set(x + 100, 0, z + 100)
    scene.add(mesh)
    tiles.push({ i, mesh, x: x + 100, z: z + 100 })
  }
  let lastX = Infinity,
    lastZ = Infinity
  return (x, z) => {
    if (Math.hypot(lastX - x, lastZ - z) < 15) return
    lastX = x
    lastZ = z
    for (const b of tiles) {
      const d = Math.hypot(b.x - x, b.z - z)
      b.mesh.visible = d < 635
      b.mesh.geometry.setIndex(d < 220 ? near : far)
      if (d < 310 && !b.loaded) {
        b.loaded = true
        loader.load('/gt/' + b.i + '.webp', (tex) => {
          tex.colorSpace = T.SRGBColorSpace
          tex.anisotropy = 8
          const uv = b.mesh.geometry.attributes.uv
          for (let i = 0; i < uv.count; i++) uv.setXY(i, (i % 101) / 100, 1 - Math.floor(i / 101) / 100)
          uv.needsUpdate = true
          b.mesh.material.map = tex
        })
      }
    }
  }
}
