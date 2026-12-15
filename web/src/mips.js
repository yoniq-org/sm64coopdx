import { actorMeshes, poseJoints, shadowMesh } from './actor-mesh.js';
import { poseField } from './spawn-items.js';

const home = { x: -554.77, y: 10.85, z: -239.08 };
const corners = [[-502.90, -203.51], [-611.44, -211.59], [-606.31, -273.34], [-498.42, -266.70]];
const held = 1, thrown = 2, dropped = 3, reaching = 4;
const radians = Math.PI / 32768;

function fieldRoutes(T, units) {
  const field = corners.map(([x, z]) => new T.Vector2(x, z));
  const normals = field.map((a, i) => {
    const b = field[(i + 1) % field.length];
    return new T.Vector2(a.y - b.y, b.x - a.x).normalize();
  });
  const inside = (ring, x, z) => ring.every((a, i) =>
    (x - a.x) * normals[i].x + (z - a.y) * normals[i].y >= -1e-8);
  // Offset each surveyed sideline by the rabbit's footprint, including the extended hind feet.
  const ring = field.map((a, i) => {
    const n = normals[i], prev = normals[(i + field.length - 1) % field.length];
    return a.clone().addScaledVector(n.clone().add(prev), (70 / units) / (1 + n.dot(prev)));
  });
  function confine(p) {
    if (inside(ring, p.x, p.z)) return;
    let best = Infinity, closestX = p.x, closestZ = p.z;
    for (const [i, a] of ring.entries()) {
      const b = ring[(i + 1) % ring.length], dx = b.x - a.x, dz = b.y - a.y;
      const t = T.MathUtils.clamp(((p.x - a.x) * dx + (p.z - a.y) * dz) / (dx * dx + dz * dz), 0, 1);
      const x = a.x + dx * t, z = a.y + dz * t, d = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d < best) {
        best = d;
        closestX = x;
        closestZ = z;
      }
    }
    p.x = closestX;
    p.z = closestZ;
  }

  const stops = [];
  for (let row = 0; row <= 4; row++) {
    const east = ring[0].clone().lerp(ring[3], row / 4), west = ring[1].clone().lerp(ring[2], row / 4);
    for (let col = 0; col <= 6; col++) stops.push(east.clone().lerp(west, col / 6));
  }
  function escape(p, marioX, marioZ) {
    // Like the basement paths, compare nearby starting waypoints, then commit to the
    // winning path until its end. This also works from anywhere Mario puts MIPS down.
    let target, best = -Infinity;
    const lookahead = 800 / units;
    for (const stop of stops) {
      const dx = stop.x - p.x, dz = stop.y - p.z, length = Math.hypot(dx, dz);
      if (length < lookahead || length > 29) continue;
      const x = p.x + dx * lookahead / length, z = p.z + dz * lookahead / length;
      const score = (x - marioX) ** 2 + (z - marioZ) ** 2;
      if (score > best) {
        best = score;
        target = stop;
      }
    }
    return target;
  }
  return { contains: (x, z) => inside(field, x, z), confine, escape };
}

export async function createMips(ctx, data, engine, units, mario, rightHand, audioEvent) {
  const T = ctx.THREE, mesh = await actorMeshes(T, data, 'mips');
  const root = new T.Group(), joints = [];
  root.name = 'MIPS';
  root.scale.setScalar(0.25 / units); // mips_geo
  for (const bone of data.bones) {
    const joint = new T.Group();
    joint.position.fromArray(bone.offset);
    (bone.parent < 0 ? root : joints[bone.parent]).add(joint);
    if (bone.mesh) joint.add(mesh(bone.mesh));
    joints.push(joint);
  }
  const shadow = shadowMesh(T);
  shadow.scale.setScalar(100 / units / 1.45); // mips_geo shadow diameter
  ctx.scene.add(root, shadow);

  const field = fieldRoutes(T, units);
  const ground = (p) => ctx.collide.groundAt(p.x, p.z, home.y + 1.4, 0);
  const pos = new T.Vector3(home.x, home.y, home.z);
  pos.y = ground(pos);
  const previous = pos.clone(), hand = new T.Vector3(), up = new T.Vector3(0, 1, 0);
  const handOffset = new T.Vector3(0, 60 / units, 100 / units);
  let yaw = 0, previousYaw = 0, target, velocityY = 0, speed = 0;
  let clip = 'idle', frame = 0, drawnClip, drawnFrame, catching = false;
  function animate(next) {
    if (next !== clip) {
      clip = next;
      frame = 0;
    }
  }
  function release(airborne, launch) {
    field.confine(pos);
    const floor = ground(pos);
    speed = launch ? 25 / units : 0;
    velocityY = launch ? 20 / units : 0;
    target = undefined;
    catching = false;
    if (airborne && (launch || pos.y > floor + 0.05)) animate('fall');
    else {
      pos.y = floor;
      animate('idle');
    }
  }
  function leave() {
    engine._campus_mips_leave();
    if (clip === 'held' || catching) {
      release(false, false);
      previous.copy(pos);
    }
  }
  function syncTarget(origin, pose) {
    const x = origin.x + pose[0] / units, z = origin.z + pose[2] / units;
    if (clip === 'held') {
      pos.copy(handOffset).applyAxisAngle(up, pose[poseField.faceYaw] * radians);
      pos.x += x;
      pos.y += origin.y + pose[1] / units;
      pos.z += z;
      field.confine(pos);
    }
    const available = !ctx.inside && clip !== 'fall' && field.contains(x, z);
    engine._campus_mips_target(available, (pos.x - origin.x) * units, (pos.y - origin.y) * units,
      (pos.z - origin.z) * units);
  }
  function step(x, y, z, origin, pose) {
    previous.copy(pos);
    previousYaw = yaw;
    const state = pose[poseField.mipsState], angle = pose[poseField.faceYaw] * radians;
    frame = (frame + 1) % data.clips[clip].length;
    catching = state === reaching;
    if (state === held || catching) {
      target = undefined;
      if (state === held) {
        animate('held');
        yaw = angle;
      } else animate('idle');
      if (ctx.inside || !field.contains(x, z)) {
        leave();
        pose[poseField.mipsState] = 0;
      }
      return;
    }
    if (state === dropped || state === thrown) {
      const i = poseField.mipsRelease;
      pos.set(origin.x + pose[i] / units, origin.y + pose[i + 1] / units, origin.z + pose[i + 2] / units);
      yaw = angle;
      release(true, state === thrown);
      // The held clip hangs below the wrist. The free clips use the feet as their origin.
      previous.copy(pos);
      previousYaw = yaw;
      return;
    }
    if (ctx.inside) return;
    if (clip === 'fall') {
      pos.x += Math.sin(yaw) * speed;
      pos.z += Math.cos(yaw) * speed;
      field.confine(pos);
      pos.y += velocityY;
      velocityY -= 15 / units;
      frame = 0;
      if (pos.y <= ground(pos)) release(false, false);
      return;
    }
    if (target) {
      const dx = target.x - pos.x, dz = target.y - pos.z, distance = Math.hypot(dx, dz);
      const stride = 40 / units; // US first encounter, SM64 units per tick
      yaw = Math.atan2(dx, dz);
      if (distance <= stride) {
        pos.x = target.x;
        pos.z = target.y;
        target = undefined;
        animate('idle');
      } else {
        pos.x += dx * stride / distance;
        pos.z += dz * stride / distance;
      }
      pos.y = ground(pos);
      if (clip === 'run' && frame === data.clips.run.length - 2) {
        const volume = Math.max(0, 1 - Math.hypot(x - pos.x, y - pos.y, z - pos.z) / 50);
        if (volume > 0) audioEvent(0, 0x506a0080, 0, volume);
      }
    } else if (Math.hypot(x - pos.x, z - pos.z) < 500 / units) {
      pos.y = ground(pos);
      if (Math.hypot(x - pos.x, y - pos.y, z - pos.z) < 500 / units) {
        target = field.escape(pos, x, z);
        if (target) animate('run');
      }
    }
  }
  function render(t) {
    root.visible = shadow.visible = !ctx.inside;
    if (!root.visible) return;
    if (clip === 'held') {
      // geo_switch_mario_hand_grab_pos anchors a light object to the right wrist.
      rightHand.getWorldPosition(root.position);
      hand.set(50, 0, 110).multiplyScalar(0.25 / units).applyQuaternion(mario.quaternion);
      root.position.add(hand);
      handOffset.copy(root.position).sub(ctx.avatar.pos).applyAxisAngle(up, -mario.rotation.y);
      field.confine(root.position);
      root.quaternion.copy(mario.quaternion);
    } else {
      root.position.lerpVectors(previous, pos, t);
      root.rotation.set(0, previousYaw + Math.atan2(Math.sin(yaw - previousYaw), Math.cos(yaw - previousYaw)) * t, 0);
    }
    if (drawnClip !== clip || drawnFrame !== frame) {
      poseJoints(joints, data.clips[clip][frame]);
      drawnClip = clip;
      drawnFrame = frame;
    }
    shadow.position.copy(root.position);
    if (clip === 'held' || clip === 'fall') shadow.position.y = ground(root.position);
    shadow.position.y += 0.025;
  }
  render(1);
  return { syncTarget, step, render, leave };
}
