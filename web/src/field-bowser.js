import { actorMeshes, poseJoints, shadowMesh } from './actor-mesh.js';

const field = { west: 389.80, east: 437.81, north: 184.05, south: 292.53 };
const home = { x: 414.02, y: -4.72, z: 239.11 };
const radians = Math.PI / 32768;

export async function createFieldBowser(ctx, data, engine, units, audioEvent) {
  const T = ctx.THREE;
  const mesh = await actorMeshes(T, data, 'bowser', true);
  const root = new T.Group(), joints = [], eyes = [];
  root.name = 'Bowser in the Sky';
  for (const bone of data.bones) {
    const joint = new T.Group();
    joint.position.fromArray(bone.offset);
    (bone.parent < 0 ? root : joints[bone.parent]).add(joint);
    joints.push(joint);
    if (bone.mesh) joint.add(mesh(bone.mesh));
    for (const name of bone.eyes || []) {
      const head = mesh(name);
      head.visible = eyes.length === 0;
      joint.add(head);
      eyes.push(head);
    }
  }
  for (const [clip, frames] of Object.entries(data.clips)) engine._campus_bowser_clip(Number(clip), frames.length);
  root.scale.setScalar(1 / units);
  const shadow = shadowMesh(T);
  shadow.scale.setScalar(3.7);
  ctx.scene.add(root, shadow);

  // Query the surface near the pitch's surveyed elevation, even when Mario is above the stands.
  const ground = (x, z) => ctx.collide.groundAt(x, z, home.y + 1.4, 0);
  const position = new T.Vector3(home.x, ground(home.x, home.z), home.z);
  const previous = position.clone();
  // The native outer hitbox encloses his shell, tail and snout throughout the charge.
  const radius = 400 / units;
  const west = field.west + radius, east = field.east - radius;
  const north = field.north + radius, south = field.south - radius;
  const waypoints = [[east - 3, south - 3], [west + 3, south - 3], [west + 3, north + 3], [east - 3, north + 3]];
  let waypoint = 0, hitEdge = false, yaw = 0, previousYaw = 0;
  let clip = 12, frame = 0, eye = 0, drawnClip = -1, drawnFrame = -1;

  function step(x, y, z, groundedOrJumping) {
    const inside = x >= field.west && x <= field.east && z >= field.north && z <= field.south;
    const pursue = inside && groundedOrJumping;
    let targetX = x, targetZ = z;
    if (!pursue) {
      if (Math.hypot(waypoints[waypoint][0] - position.x, waypoints[waypoint][1] - position.z) < 0.8)
        waypoint = (waypoint + 1) % waypoints.length;
      [targetX, targetZ] = waypoints[waypoint];
    }
    const ptr = engine._campus_bowser_step(pursue, (targetX - position.x) * units,
      (targetZ - position.z) * units, hitEdge) >>> 2;
    const state = engine.HEAPF32;
    previous.copy(position);
    previousYaw = yaw;
    yaw = state[ptr] * radians;
    const speed = state[ptr + 1] / units;
    clip = state[ptr + 2];
    frame = state[ptr + 3];
    eye = state[ptr + 4] % eyes.length;
    const nextX = position.x + Math.sin(yaw) * speed, nextZ = position.z + Math.cos(yaw) * speed;
    position.x = T.MathUtils.clamp(nextX, west, east);
    position.z = T.MathUtils.clamp(nextZ, north, south);
    hitEdge = nextX !== position.x || nextZ !== position.z;
    if (!ctx.inside) position.y = ground(position.x, position.z);
    const dx = x - position.x, dy = y - position.y, dz = z - position.z;
    if (inside) engine._campus_bowser_contact(dx * units, dy * units, dz * units);
    if (!ctx.inside && state[ptr + 5]) {
      const volume = Math.max(0, 1 - Math.hypot(dx, dy, dz) / 55);
      if (volume > 0) audioEvent(0, 0x50030080, 0, volume);
    }
  }
  function render(t) {
    root.visible = shadow.visible = !ctx.inside;
    if (!root.visible) return;
    root.position.lerpVectors(previous, position, t);
    root.rotation.y = previousYaw + Math.atan2(Math.sin(yaw - previousYaw), Math.cos(yaw - previousYaw)) * t;
    shadow.position.copy(root.position);
    shadow.position.y += 0.035;
    if (clip !== drawnClip || frame !== drawnFrame) {
      poseJoints(joints, data.clips[clip][frame]);
      drawnClip = clip;
      drawnFrame = frame;
    }
    if (!eyes[eye].visible) {
      for (const [i, head] of eyes.entries()) head.visible = i === eye;
    }
  }
  render(1);
  return { step, render };
}
