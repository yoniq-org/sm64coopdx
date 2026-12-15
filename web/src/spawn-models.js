import { actorMeshes, poseJoints } from './actor-mesh.js';

const angle = Math.PI / 32768;

export async function spawnModels(T, data, head) {
  const mesh = await actorMeshes(T, data, 'objects');

  const wings = [];
  const feather = mesh('wing');
  for (const side of [-1, 1]) {
    // Mounts from mario_geo_face_and_wings. Their animated rotation is local.
    const mount = new T.Group();
    mount.position.set(142, -51, side * 126);
    mount.rotation.set(-side * 22 * Math.PI / 180, side * 40 * Math.PI / 180, -135 * Math.PI / 180, 'ZXY');
    const wing = feather.clone();
    wing.visible = false;
    mount.add(wing);
    head.add(mount);
    wings.push(wing);
  }

  const koopa = new T.Group(), joints = [], variants = [];
  koopa.name = 'Koopa';
  for (const bone of data.bones) {
    const joint = new T.Group();
    joint.position.fromArray(bone.offset);
    (bone.parent < 0 ? koopa : joints[bone.parent]).add(joint);
    joints.push(joint);
    if (!bone.mesh) continue;
    const normal = mesh(bone.mesh);
    joint.add(normal);
    if (bone.bare || bone.blink) {
      const alternate = mesh(bone.bare || bone.blink);
      alternate.visible = false;
      joint.add(alternate);
      variants.push({ normal, alternate, bareBody: !!bone.bare });
    }
  }
  function animateKoopa(clip, tick, bare) {
    const frames = data.clips[clip], frame = frames[tick % frames.length];
    poseJoints(joints, frame);
    for (const { normal, alternate, bareBody } of variants) {
      alternate.visible = bareBody ? bare : tick % 97 < 4;
      normal.visible = !alternate.visible;
    }
  }
  function flap(wingAngle) {
    for (const [i, wing] of wings.entries()) {
      wing.visible = wingAngle >= 0;
      wing.rotation.x = (i ? 1 : -1) * wingAngle * angle;
    }
  }
  return { box: mesh('box'), cannonShaft: mesh('cannonShaft'), cannonBase: mesh('cannonBase'), cannonBarrel: mesh('cannonBarrel'),
    cap: mesh('cap'), shell: mesh('shell'), koopa, animateKoopa, flap };
}
