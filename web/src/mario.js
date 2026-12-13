import initMario from '/generated/mario.mjs';

const units = 92; // SM64 units per campus metre
const radians = Math.PI / 32768;
const step = 1 / 30;

async function fetchAsset(file, type) {
  const response = await fetch('/generated/mario/' + file);
  if (!response.ok) throw new Error('Could not load Mario’s ' + file);
  return response[type]();
}

async function buildModel(T, model) {
  const root = new T.Group();
  root.name = 'Mario';
  const joints = [];
  const hands = [],
    torso = new T.Group();
  let eyes;
  const textures = new Map();
  const loader = new T.TextureLoader();
  const parts = model.bones;
  const ids = new Set([...model.eyes, ...parts.flatMap((bone) => bone.parts.map((p) => p.texture))]);
  for (const id of ids) {
    if (id !== null) textures.set(id, loader.loadAsync('/generated/mario/' + id + '.png'));
  }
  for (const [id, promise] of textures) {
    const texture = await promise;
    texture.colorSpace = T.SRGBColorSpace;
    texture.flipY = false;
    textures.set(id, texture);
  }
  for (const bone of parts) {
    const index = joints.length;
    const joint = new T.Group();
    joint.position.fromArray(bone.offset);
    const parent = bone.parent < 0 ? root : joints[bone.parent];
    if (index === 2) {
      parent.add(torso);
      torso.add(joint);
    } else parent.add(joint);
    joints.push(joint);
    const hand = bone.open ? { closed: new T.Group(), open: new T.Group() } : null;
    if (hand) {
      hands.push(hand);
      joint.add(hand.closed, hand.open);
      hand.open.visible = false;
    }
    for (const part of bone.parts.concat(bone.open || [])) {
      const positions = [],
        normals = [],
        uv = [];
      for (let i = 0; i < part.vertices.length; i += 8) {
        const v = part.vertices;
        positions.push(v[i], v[i + 1], v[i + 2]);
        normals.push(v[i + 5] / 127, v[i + 6] / 127, v[i + 7] / 127);
        uv.push((v[i + 3] / 32 + 0.5) / 32, (v[i + 4] / 32 + 0.5) / 32);
      }
      const geom = new T.BufferGeometry();
      geom.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
      geom.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
      geom.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
      const color = new T.Color().setRGB(...part.rgb.map((c) => c / 255), T.SRGBColorSpace);
      const mat = new T.MeshLambertMaterial({ color, map: textures.get(part.texture) || null });
      if (mat.map) {
        // Fast3D's DECAL combiner blends the opaque texels onto the lit face colour.
        mat.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <map_fragment>',
            'vec4 decal = texture2D(map, vMapUv); diffuseColor.rgb = mix(diffuseColor.rgb, decal.rgb, decal.a);',
          );
        };
      }
      if (part.texture === model.eyes[0]) eyes = mat;
      const group = hand ? (bone.open.includes(part) ? hand.open : hand.closed) : joint;
      group.add(new T.Mesh(geom, mat));
    }
  }
  const eyeTextures = model.eyes.map((id) => textures.get(id));
  function expression(state) {
    const frame = state[83] ? state[83] - 1 : model.blink[state[84]] || 0;
    eyes.map = eyeTextures[frame] || eyeTextures[0];
    for (const hand of hands) {
      hand.open.visible = state[81] === 1;
      hand.closed.visible = !hand.open.visible;
    }
    const punch = state[82],
      part = punch >> 6,
      scale = (model.attackScale[part * 6 + (punch & 63)] || 10) / 10;
    for (const [i, bone] of [11, 7, 19].entries()) joints[bone].scale.setScalar(i === part ? scale : 1);
  }
  return { root, joints, torso, expression };
}

function shadowMesh(T) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const paint = canvas.getContext('2d');
  const gradient = paint.createRadialGradient(32, 32, 3, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(20,24,33,.46)');
  gradient.addColorStop(0.56, 'rgba(20,24,33,.32)');
  gradient.addColorStop(1, 'rgba(20,24,33,0)');
  paint.fillStyle = gradient;
  paint.fillRect(0, 0, 64, 64);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.45, 1.45),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = 2;
  return shadow;
}

export async function loadMarioAssets() {
  const [engine, model, animation] = await Promise.all([
    initMario(),
    fetchAsset('model.json', 'json'),
    fetchAsset('animations.bin', 'arrayBuffer'),
  ]);
  const ptr = engine._malloc(animation.byteLength);
  engine.HEAPU8.set(new Uint8Array(animation), ptr);
  if (!engine._campus_animations(ptr, animation.byteLength)) throw new Error('Invalid Mario animation table');
  return { engine, model };
}

export async function createMario(ctx, assets, audioEvent) {
  const T = ctx.THREE;
  const { engine } = assets;
  const { root, joints, torso, expression } = await buildModel(T, assets.model);
  const shadow = shadowMesh(T);
  root.visible = shadow.visible = false;
  const sun = new T.DirectionalLight(0xffead0, 1.65);
  sun.position.set(-40, 85, 36);
  const fill = new T.HemisphereLight(0xfff8ed, 0xa4a688, 1.6);
  fill.layers.enableAll();
  sun.layers.enableAll();
  ctx.scene.add(root, shadow, sun, fill);
  const avatar = ctx.avatar;
  avatar.object = root;
  const origin = new T.Vector3();
  const localPoint = new T.Vector3();
  const wall = new T.Vector3();
  const aim = new T.Vector3();
  const cameraGoal = new T.Vector3();
  const lastAvatar = new T.Vector3();
  const limits = [ctx.terrain.x0, ctx.terrain.z0, ctx.terrain.xMax, ctx.terrain.zMax];
  const e = 0.12;
  const coords = (x, z) => [origin.x + x / units, origin.z + z / units];
  engine.audioEvent = audioEvent;
  engine.collision = {
    floor(x, y, z, out) {
      const [wx, wz] = coords(x, z);
      const queryY = origin.y + (y + 78) / units;
      const sample = (x, z) => ctx.collide.groundAt(x, z, queryY, 0);
      const h = sample(wx, wz);
      // A discontinuity is a ledge. It must not tilt the flat surface beside it.
      const diff = (a, b) => (Math.abs(a - h) < 0.42 && Math.abs(b - h) < 0.42 ? (a - b) / (2 * e) : 0);
      const nx = diff(sample(wx - e, wz), sample(wx + e, wz));
      const nz = diff(sample(wx, wz - e), sample(wx, wz + e));
      const n = 1 / Math.hypot(nx, 1, nz);
      engine.HEAPF32.set([nx * n, n, nz * n], out);
      return (h - origin.y) * units;
    },
    ceiling(x, y, z) {
      const [wx, wz] = coords(x, z);
      const wy = origin.y + y / units;
      let ceil = 20000;
      for (const s of ctx.collide.shapesAt(wx, wz)) {
        if (s.bottom >= wy - 0.05) ceil = Math.min(ceil, (s.bottom - origin.y) * units);
      }
      const room = ctx.interiors?.room;
      if (room) {
        const p = room.kit.toLocal(wx, wy, wz, localPoint);
        const h = room.ceilingAt(p.x, p.z, p.y);
        if (Number.isFinite(h) && h >= p.y - 0.05)
          ceil = Math.min(ceil, (room.origin.y + h - origin.y) * units);
      }
      return ceil;
    },
    wall(ptr, y, offset, radius) {
      const data = engine.HEAPF32;
      const [x, z] = coords(data[ptr], data[ptr + 1]);
      wall.set(x, origin.y + (y + offset) / units, z);
      ctx.collide.resolve(wall, radius / units, 0.03);
      wall.x = Math.max(limits[0] + 1, Math.min(limits[2] - 1, wall.x));
      wall.z = Math.max(limits[1] + 1, Math.min(limits[3] - 1, wall.z));
      if (Math.abs(x - wall.x) + Math.abs(z - wall.z) < 0.00001) return 0;
      data[ptr] = (wall.x - origin.x) * units;
      data[ptr + 1] = (wall.z - origin.z) * units;
      return 1;
    },
  };

  const previous = new Float32Array(88),
    current = new Float32Array(88);
  let remainder = 0,
    yaw = 0,
    pitch = 0.22,
    arm = 5.4,
    cameraTime = 0;
  let cameraSnap = true,
    livesInWorld = false;
  const asAngle = (a, b, t) => (a + (((((b - a + 32768) % 65536) + 65536) % 65536) - 32768) * t) * radians;
  function tick(right, forward, buttons) {
    const ptr = engine._campus_tick(right, forward, buttons, Math.round(-yaw / radians)) >>> 2;
    previous.set(current);
    current.set(engine.HEAPF32.subarray(ptr, ptr + current.length));
  }
  function warp(x, z, direction = yaw, height) {
    const ground = height ?? ctx.collide.groundAt(x, z, ctx.heightAt(x, z) + 1.4);
    origin.set(x, ground, z);
    yaw = direction;
    pitch = -0.065;
    engine._campus_spawn(0, Math.round((Math.PI - yaw) / radians));
    tick(0, 0, 0);
    previous.set(current);
    avatar.pos.copy(origin);
    lastAvatar.copy(avatar.pos);
    avatar.camYaw = yaw;
    cameraSnap = true;
    remainder = 0;
    livesInWorld = true;
    root.visible = shadow.visible = true;
    ctx.emit('teleport', { x, z });
    render(1);
  }
  function render(t) {
    const mix = (i) => previous[i] + (current[i] - previous[i]) * t;
    avatar.pos.set(origin.x + mix(0) / units, origin.y + mix(1) / units, origin.z + mix(2) / units);
    lastAvatar.copy(avatar.pos);
    root.position.set(origin.x + mix(3) / units, origin.y + mix(4) / units, origin.z + mix(5) / units);
    root.rotation.set(...[6, 7, 8].map((i) => asAngle(previous[i], current[i], t)), 'YXZ');
    avatar.yaw = Math.PI - root.rotation.y;
    root.scale.set(mix(9), mix(10), mix(11)).multiplyScalar(0.25 / units);
    joints[0].position.set(mix(12), mix(13), mix(14));
    for (let j = 0; j < joints.length; j++) {
      const i = 15 + j * 3;
      joints[j].rotation.set(
        asAngle(previous[i], current[i], t),
        asAngle(previous[i + 1], current[i + 1], t),
        asAngle(previous[i + 2], current[i + 2], t),
        'ZYX',
      );
    }
    torso.rotation.set(...[85, 86, 87].map((i) => asAngle(previous[i], current[i], t)), 'YXZ');
    expression(current);
    avatar.grounded = !current[77];
    avatar.camYaw = yaw;
    avatar.camPitch = -pitch;
    const g = origin.y + mix(76) / units;
    shadow.layers.mask = root.layers.mask;
    shadow.position.set(avatar.pos.x, g + 0.035, avatar.pos.z);
    const lift = Math.max(0, avatar.pos.y - g);
    shadow.scale.setScalar(Math.max(0.53, 1 - lift * 0.14));
    shadow.material.opacity = Math.max(0.15, 1 - lift * 0.14);
    root.updateMatrixWorld();
  }

  function update(dt, input) {
    if (!livesInWorld) return;
    // Landmark doors and trains can relocate the avatar through the scene API.
    if (avatar.pos.distanceToSquared(lastAvatar) > 0.5)
      warp(avatar.pos.x, avatar.pos.z, avatar.camYaw, avatar.pos.y);
    yaw += input.lookX;
    pitch = T.MathUtils.clamp(pitch + input.lookY, -0.3, 1.05);
    arm = T.MathUtils.clamp(arm + input.zoom, 2.7, 9.5);
    remainder += Math.min(0.35, dt);
    while (remainder >= step) {
      tick(input.x, input.y, input.buttons | input.taps);
      input.taps = 0;
      remainder -= step;
      // Stay inside the port's signed 16-bit collision/animation coordinate range.
      if (Math.abs(current[0]) > 4000 || Math.abs(current[2]) > 4000) {
        const dx = current[0],
          dz = current[2];
        origin.x += dx / units;
        origin.z += dz / units;
        engine._campus_shift(dx, dz);
        for (const p of [previous, current]) {
          p[0] -= dx;
          p[3] -= dx;
          p[2] -= dz;
          p[5] -= dz;
        }
      }
    }
    render(remainder / step);
  }

  function camera() {
    const now = performance.now(),
      delta = Math.min(0.35, (now - cameraTime) / 1000);
    cameraTime = now;
    aim.copy(avatar.pos).y += 1.15;
    cameraGoal.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    cameraGoal.multiplyScalar(arm).add(aim);
    const hit = ctx.collide.segmentHit(aim.x, aim.y, aim.z, cameraGoal.x, cameraGoal.y, cameraGoal.z);
    cameraGoal.lerpVectors(aim, cameraGoal, Math.max(0.06, hit - 0.045 / arm));
    cameraGoal.y = Math.max(
      cameraGoal.y,
      ctx.collide.groundAt(cameraGoal.x, cameraGoal.z, cameraGoal.y, 0) + 0.24,
    );
    ctx.camera.position.lerp(cameraGoal, cameraSnap ? 1 : 1 - Math.exp(-18 * delta));
    ctx.camera.lookAt(aim);
    cameraSnap = false;
  }
  return {
    warp,
    update,
    camera,
    root,
    get yaw() {
      return yaw;
    },
    get pose() {
      return {
        position: avatar.pos.toArray(),
        speed: current[75],
        floor: origin.y + current[76] / units,
        airborne: !!current[77],
        animation: current[78],
        frame: current[79],
        action: current[80],
      };
    },
  };
}
