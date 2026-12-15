// The shaft, terrain cutout and Mario's floor all use the same world-space square.
export function createCannon(ctx, center, yaw, models, engine, origin, units) {
  const T = ctx.THREE, { cannonBase, cannonBarrel, cannonShaft } = models;
  const surface = (x, z) => ctx.collide.groundAt(x, z, ctx.heightAt(x, z) + 1.4, 0);
  const bounds = new T.Box3().setFromObject(cannonShaft);
  const root = new T.Group(), carriage = new T.Group();
  root.name = 'Cannon';
  carriage.name = 'Cannon carriage';
  root.position.set(center.x, surface(center.x, center.z), center.z);
  root.scale.setScalar(1 / units);
  carriage.add(cannonBase, cannonBarrel);
  root.add(cannonShaft, carriage);

  const half = bounds.max.x / units, bottom = root.position.y + bounds.min.y / units;
  const inside = (x, z) => !ctx.inside && Math.abs(x - center.x) < half && Math.abs(z - center.z) < half;
  // This surface includes the sloped lawn, the brick walk and the asphalt crossing.
  cannonShaft.traverse((part) => {
    if (!part.isMesh) return;
    const positions = part.geometry.getAttribute('position');
    for (let i = 0; i < positions.count; i++) {
      if (positions.getY(i) !== 0) continue;
      const x = center.x + positions.getX(i) / units, z = center.z + positions.getZ(i) / units;
      positions.setY(i, (surface(x, z) - root.position.y) * units);
    }
    positions.needsUpdate = true;
    part.geometry.computeBoundingBox();
    part.geometry.computeBoundingSphere();
  });
  // The asphalt and brick paths are drawn over the terrain on separate meshes.
  // Cut both materials, across their LODs, including their depth writes.
  const materials = new Set();
  ctx.layers.get('ground').traverse((part) => {
    if (/^ground:(tile:|roads:|decks$|plaza$)/.test(part.name)) materials.add(part.material);
  });
  const opening = new T.Vector4(center.x - half, center.z - half, center.x + half, center.z + half);
  for (const material of materials) {
    material.uniforms.cannonOpening = { value: opening };
    material.fragmentShader = material.fragmentShader.replace('void main() {', `uniform vec4 cannonOpening;
void main() {
  if (all(greaterThan(vWorld.xz, cannonOpening.xy)) && all(lessThan(vWorld.xz, cannonOpening.zw))) discard;`);
    material.needsUpdate = true;
  }

  const radians = Math.PI / 32768;
  const target = new T.Vector3(), eye = new T.Vector3(), startTarget = new T.Vector3();
  let ticks = 0, fraction = 0, startAngle = 0, startRadius = 0, startY = 0;
  function reset() {
    ticks = 0;
    engine._campus_place_cannon((center.x - origin.x) * units, (root.position.y - origin.y) * units,
      (center.z - origin.z) * units, Math.round((Math.PI - yaw) / radians), half * units);
  }
  function step(occupied, wasOccupied) {
    if (!occupied) return;
    if (!wasOccupied) {
      const position = ctx.camera.position;
      startAngle = Math.atan2(position.x - center.x, position.z - center.z);
      startRadius = Math.hypot(position.x - center.x, position.z - center.z);
      startY = position.y;
      ctx.camera.getWorldDirection(startTarget).multiplyScalar(position.distanceTo(root.position)).add(position);
      ticks = 0;
    }
    ticks++;
  }
  function camera() {
    // BoB orbits 0x40 angle units per frame while its camera closes to 400 units.
    const time = ticks + fraction, a = startAngle + time * 0x40 * radians;
    const radius = startRadius + T.MathUtils.clamp(400 / units - startRadius, -time * 5 / units, time * 5 / units);
    eye.set(center.x + Math.sin(a) * radius, startY + time * 2 / units, center.z + Math.cos(a) * radius);
    eye.y = Math.max(eye.y, surface(eye.x, eye.z) + 100 / units);
    target.copy(root.position);
    target.y += Math.max(0.08, (carriage.position.y + 100) / units);
    target.lerp(startTarget, Math.exp(-time / 8));
    const hit = ctx.collide.segmentHit(target.x, target.y, target.z, eye.x, eye.y, eye.z);
    ctx.camera.position.lerpVectors(target, eye, Math.min(1, Math.max(0.1, hit)));
    ctx.camera.lookAt(target);
  }
  return {
    root, reset, step, camera,
    render(previous, current, t, fields) {
      fraction = t;
      carriage.visible = !!current[fields.cannonVisible];
      if (!previous[fields.cannonVisible]) t = 1; // The fired cannon resets out of sight.
      const mix = (i) => previous[i] + (current[i] - previous[i]) * t;
      const i = fields.cannonOffset;
      carriage.position.set(mix(i), mix(i + 1), mix(i + 2));
      const from = previous[fields.cannonYaw], to = current[fields.cannonYaw];
      carriage.rotation.y = (from + (((to - from + 0x18000) % 0x10000) - 0x8000) * t) * radians;
      cannonBarrel.rotation.x = mix(fields.cannonPitch) * radians;
    },
    cutsSurface(x, y, z) {
      return y < root.position.y + 1 && inside(x, z);
    },
    floor(x, z, underlying) {
      return inside(x, z) ? bottom : underlying;
    },
    resolveWall(point, radius, feetY) {
      // Once his feet clear the lip, contain both of Mario's wall probes. A lower-only
      // contact makes the native stepper grab the far lip during an ordinary walk-in.
      if (ctx.inside || point.y < bottom || Math.abs(point.x - center.x) > half + 0.2 ||
          Math.abs(point.z - center.z) > half + 0.2 || feetY >= surface(point.x, point.z) - 0.05) return;
      const inner = half - radius;
      point.x = T.MathUtils.clamp(point.x, center.x - inner, center.x + inner);
      point.z = T.MathUtils.clamp(point.z, center.z - inner, center.z + inner);
    },
  };
}
