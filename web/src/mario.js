import CoopDX from "./coop.mjs";
import Actor from "./actor.mjs";
import { CampusCollision, UNITS } from "./collision.js";

export async function loadEngine() {
  const [g, actor, response] = await Promise.all([
    CoopDX(),
    Actor(),
    fetch("./mario.pack"),
  ]);
  if (!response.ok) throw Error("Mario’s asset pack could not be loaded.");
  const bytes = new Uint8Array(await response.arrayBuffer()),
    view = new DataView(bytes.buffer);
  // The actor decoder addresses the animation and texture banks by ROM offset.
  // Only these banks occupy its private scratch memory.
  const scratch = actor._malloc(0x800000);
  for (let i = 0; i < bytes.length;) {
    const a = view.getUint32(i, true),
      s = view.getUint32(i + 4, true);
    i += 8;
    const slice = bytes.subarray(i, i + s);
    i += s;
    const ptr = g._malloc(s);
    g.HEAPU8.set(slice, ptr);
    g._campus_asset(a, ptr, s);
    g._free(ptr);
    if (a === 0x114750 || a === 0x4ec000) actor.HEAPU8.set(slice, scratch + a);
  }
  actor._actor_init(scratch);
  actor._free(scratch);
  g._campus_init();
  return { g, actor };
}

export class Mario {
  constructor(ctx, { g, actor }) {
    this.ctx = ctx;
    this.g = g;
    this.actor = actor;
    this.collision = new CampusCollision(ctx, g);
    this.pose = new Float32Array(32);
    this.previous = new Float32Array(3);
    this.position = new ctx.THREE.Vector3();
    const T = ctx.THREE,
      geo = (this.geo = new T.BufferGeometry());
    this.attributes = ["position", "normal", "color", "uv"].map((key, i) => {
      const size = i === 3 ? 2 : 3,
        a = new T.BufferAttribute(new Float32Array(size * 3072), size);
      a.setUsage(T.DynamicDrawUsage);
      geo.setAttribute(key, a);
      return a;
    });
    this.buffers = [0, 1, 2, 3, 4, 5].map((i) => actor._actor_buffer(i));
    const atlas = new T.DataTexture(
      actor.HEAPU8.slice(this.buffers[5], this.buffers[5] + 704 * 64 * 4),
      704,
      64,
    );
    atlas.magFilter = T.LinearFilter;
    atlas.minFilter = T.LinearFilter;
    atlas.needsUpdate = true;
    const material = new T.ShaderMaterial({
      uniforms: { atlas: { value: atlas }, sun: ctx.U.uSunDir },
      vertexShader: `attribute vec3 color; varying vec3 tint,n; varying vec2 st;
        void main(){tint=color;n=normalize(mat3(modelMatrix)*normal);st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D atlas;uniform vec3 sun;varying vec3 tint,n;varying vec2 st;
        void main(){vec4 tex=texture2D(atlas,st);vec3 base=mix(tint,tex.rgb,tex.a);
        float light=.66+.37*max(0.,dot(normalize(n),normalize(sun)));
        gl_FragColor=vec4(base*light,1.);}`,
    });
    this.mesh = new T.Mesh(geo, material);
    this.mesh.name = "Mario";
    this.mesh.frustumCulled = false;
    this.mesh.scale.setScalar(1 / UNITS);
    ctx.scene.add(this.mesh);
    this.shadow = new T.Mesh(
      new T.PlaneGeometry(1.5, 1.5),
      new T.ShaderMaterial({
        vertexShader:
          "varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader:
          "varying vec2 st;void main(){float a=1.-smoothstep(.12,.5,distance(st,vec2(.5)));gl_FragColor=vec4(.07,.08,.08,a*.29);}",
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        side: T.DoubleSide,
      }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    ctx.scene.add(this.shadow);
    ctx.avatar.object = this.mesh;
  }
  spawn(x, y, z, face) {
    this.collision.update(x, y, z, true);
    const o = this.collision.origin;
    this.g._campus_spawn(
      (x - o[0]) * UNITS,
      (y - o[1]) * UNITS,
      (z - o[2]) * UNITS,
      face,
    );
    this.position.set(x, y, z);
    this.previous.set([x, y, z]);
    this.step(0, 0, 0, 0);
    this.previous.set(this.position.toArray());
    this.draw(1);
  }
  step(x, y, cameraYaw, buttons) {
    const { g, actor, position: p } = this;
    this.collision.update(p.x, p.y, p.z);
    const o = this.collision.origin;
    const ptr = g._campus_tick(x, y, cameraYaw, buttons);
    this.pose.set(g.HEAPF32.subarray(ptr / 4, ptr / 4 + 32));
    this.action = g.HEAPU32[ptr / 4 + 28];
    this.previous.set(p.toArray());
    p.set(
      o[0] + this.pose[0] / UNITS,
      o[1] + this.pose[1] / UNITS,
      o[2] + this.pose[2] / UNITS,
    );
    this.floor = o[1] + this.pose[9] / UNITS;
    const posePtr = this.buffers[0];
    actor.HEAPU8.set(g.HEAPU8.subarray(ptr, ptr + 128), posePtr);
    const vertices = actor._actor_render() * 3;
    this.attributes.forEach((a, i) => {
      const start = this.buffers[i + 1] / 4;
      a.array.set(actor.HEAPF32.subarray(start, start + vertices * a.itemSize));
      a.needsUpdate = true;
    });
    this.geo.setDrawRange(0, vertices);
  }
  draw(alpha) {
    const p = this.mesh.position;
    p.fromArray(this.previous).lerp(this.position, alpha);
    this.ctx.avatar.pos.copy(p);
    this.shadow.position.set(p.x, this.floor + 0.035, p.z);
    const d = Math.max(0, p.y - this.floor);
    this.shadow.scale.setScalar(Math.max(0.45, 1 - d * 0.05));
    this.shadow.visible = d < 20;
    this.shadow.layers.mask = this.mesh.layers.mask;
    this.mesh.updateMatrixWorld();
    this.shadow.updateMatrixWorld();
  }
  audioFrame(context, enabled) {
    const now = context?.currentTime || 0,
      frames = (this.nextAudio || 0) < now + 0.07 ? 544 : 528;
    const ptr = this.g._campus_audio(frames);
    if (!enabled || !context || context.state !== "running") return;
    if ((this.nextAudio || 0) > now + 0.19) return;
    const buf = context.createBuffer(2, frames * 2, 32000),
      data = this.g.HEAP16;
    for (let ch = 0; ch < 2; ch++) {
      const out = buf.getChannelData(ch);
      for (let n = 0; n < out.length; n++)
        out[n] = (data[ptr / 2 + n * 2 + ch] / 32768) * 0.75;
    }
    const src = context.createBufferSource();
    src.buffer = buf;
    src.connect(context.destination);
    this.nextAudio = Math.max(now + 0.006, this.nextAudio || 0);
    src.start(this.nextAudio);
    this.nextAudio += buf.duration;
  }
}
