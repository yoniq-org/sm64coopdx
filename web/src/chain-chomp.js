import { actorMeshes, poseJoints, shadowMesh } from './actor-mesh.js';

const anchor = { x: 233.11, y: -8.69, z: -314.46 };
const radians = Math.PI / 32768;

export async function createChainChomp(ctx, data, engine, units) {
  const T = ctx.THREE;
  const mesh = await actorMeshes(T, data, 'chomp');
  const site = new T.Group(), body = new T.Group(), model = new T.Group(), joints = [];
  site.name = 'Chain Chomp tether';
  site.position.set(anchor.x, anchor.y, anchor.z);
  const post = mesh('post');
  post.name = 'Chain Chomp post';
  post.scale.setScalar(0.5 / units);
  site.add(post, body);
  body.name = 'Chain Chomp';
  body.add(model);
  model.position.y = 240 / units; // bhvChainChomp graph offset
  model.scale.setScalar(2 * 0.25 / units); // behavior scale and GEO_SCALE
  for (const bone of data.bones) {
    const joint = new T.Group();
    joint.position.fromArray(bone.offset);
    (bone.parent < 0 ? model : joints[bone.parent]).add(joint);
    if (bone.mesh) joint.add(mesh(bone.mesh));
    joints.push(joint);
  }
  const link = mesh('link').children[0];
  link.name = 'Chain link';
  link.scale.setScalar(2 / units);
  const links = [link, link.clone(), link.clone(), link.clone()];
  // The original metallic balls are camera-facing quads. Update after the camera driver
  // has placed the camera for this draw, including immediately after a map warp.
  for (const ball of links) {
    ball.onBeforeRender = (_renderer, _scene, camera) => {
      camera.getWorldQuaternion(ball.quaternion);
      ball.updateWorldMatrix(false, false);
    };
  }
  site.add(...links);
  const shadow = shadowMesh(T);
  shadow.scale.setScalar(3.5);
  site.add(shadow);
  ctx.scene.add(site);

  // Register the ROM collision mesh once. The post has no moving or release state.
  const { ring, top, bottom } = data.postCollision;
  ctx.collide.addPolygon(Float32Array.from(ring.flatMap(([x, z]) =>
    [anchor.x + x * post.scale.x, anchor.z + z * post.scale.z])), {
    id: 'chain-chomp-post', top: anchor.y + top * post.scale.y, bottom: anchor.y + bottom * post.scale.y,
    walkable: true,
  });
  const ground = (x, z) => ctx.collide.groundAt(anchor.x + x, anchor.z + z, anchor.y + 0.65, 0) - anchor.y;
  engine.chompGround = (x, z) => ground(x / units, z / units) * units;
  // Native ChompPose stores five xyz points, two angles, and the jaw frame.
  const ptr = engine._campus_chomp_init(data.frames.length) >>> 2;
  const current = engine.HEAPF32.slice(ptr, ptr + 18), previous = current.slice();
  let drawnFrame = -1;
  function step(x, y, z) {
    previous.set(current);
    const dx = x - anchor.x, dy = y - anchor.y, dz = z - anchor.z;
    if (ctx.inside || Math.hypot(dx, dy, dz) > 72) return;
    engine._campus_chomp_step(dx * units, dy * units, dz * units);
    current.set(engine.HEAPF32.subarray(ptr, ptr + current.length));
  }
  function render(t) {
    site.visible = !ctx.inside;
    if (!site.visible) return;
    const mix = (i) => T.MathUtils.lerp(previous[i], current[i], t) / units;
    const angle = (i) => (previous[i] + ((((current[i] - previous[i]) + 98304) % 65536) - 32768) * t) * radians;
    body.position.set(mix(0), mix(1), mix(2));
    model.rotation.set(angle(16), angle(15), 0, 'YXZ');
    if (drawnFrame !== current[17]) {
      drawnFrame = current[17];
      poseJoints(joints, data.frames[drawnFrame]);
    }
    for (let i = 0; i < links.length; i++) {
      const j = (i + 1) * 3;
      links[i].position.set(mix(j), mix(j + 1) + 40 / units, mix(j + 2));
    }
    const floor = ground(body.position.x, body.position.z);
    shadow.position.set(body.position.x, floor + 0.035, body.position.z);
    shadow.material.opacity = 1 / (1 + Math.max(0, body.position.y - floor) * 0.5);
  }
  render(1);
  return { step, render };
}
