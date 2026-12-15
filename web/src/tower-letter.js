// Sweep Mario's upright hit cylinder through one rectangular stroke of the T.
// Its horizontal cross section is a rectangle with four rounded corners.
function slab(p, delta, low, high) {
  if (delta === 0) return p >= low && p <= high ? [0, 1] : [Infinity, -Infinity];
  const a = (low - p) / delta, b = (high - p) / delta;
  return a < b ? [a, b] : [b, a];
}

function strokeContact(box, x, y, z, dx, dy, dz, radius, height) {
  const { min, max } = box;
  const [below, above] = slab(y, dy, min.y - height, max.y);
  const start = Math.max(0, below), end = Math.min(1, above);
  if (start > end) return Infinity;
  function strip(xPad, zPad) {
    const [x0, x1] = slab(x, dx, min.x - xPad, max.x + xPad);
    const [z0, z1] = slab(z, dz, min.z - zPad, max.z + zPad);
    const first = Math.max(start, x0, z0);
    return first <= Math.min(end, x1, z1) ? first : Infinity;
  }
  let hit = Math.min(strip(radius, 0), strip(0, radius));
  const speed2 = dx * dx + dz * dz;
  for (const cx of [min.x, max.x]) for (const cz of [min.z, max.z]) {
    const rx = x + start * dx - cx, rz = z + start * dz - cz;
    const gap = rx * rx + rz * rz - radius * radius;
    if (gap <= 0) return start;
    const dot = rx * dx + rz * dz, discriminant = dot * dot - speed2 * gap;
    if (dot < 0 && discriminant >= 0) {
      const t = start + gap / (-dot + Math.sqrt(discriminant));
      if (t <= end) hit = Math.min(hit, t);
    }
  }
  return hit;
}

export function createTowerLetter(ctx, origin, units) {
  const T = ctx.THREE, bounds = new T.Box3(), strokes = [];
  let letter, celebrating = false;
  function bindLetter() {
    const mesh = ctx.landmarks.get('tech_tower')?.group?.getObjectByName('tech_tower:lawn_T');
    if (!mesh?.isMesh) return false;
    const geometry = mesh.geometry, { position, normal } = geometry.attributes;
    mesh.updateWorldMatrix(true, false);
    geometry.computeBoundingBox();
    const local = geometry.boundingBox;
    bounds.copy(local).applyMatrix4(mesh.matrixWorld);
    const vertex = new T.Vector3();
    // Each stroke has one Z-facing quad. Its sides supply the sign's thickness.
    for (let i = 0; i < position.count; i += 4) {
      if (Math.abs(normal.getZ(i)) < 0.99) continue;
      const box = new T.Box3();
      for (let j = i; j < i + 4; j++) box.expandByPoint(vertex.fromBufferAttribute(position, j));
      box.min.z = local.min.z;
      box.max.z = local.max.z;
      strokes.push(box.applyMatrix4(mesh.matrixWorld));
    }
    if (!strokes.length) throw new Error('The lawn-facing T has no sign strokes');
    letter = mesh;
    return true;
  }
  bindLetter();
  return {
    contact(ax, ay, az, bx, by, bz, radius, height) {
      if (ctx.inside || (!letter && !bindLetter())) return -1;
      const x = origin.x + ax / units, y = origin.y + ay / units, z = origin.z + az / units;
      const dx = (bx - ax) / units, dy = (by - ay) / units, dz = (bz - az) / units;
      radius /= units;
      height /= units;
      if (x + Math.abs(dx) < bounds.min.x - radius || x - Math.abs(dx) > bounds.max.x + radius ||
          z + Math.abs(dz) < bounds.min.z - radius || z - Math.abs(dz) > bounds.max.z + radius ||
          y + Math.abs(dy) < bounds.min.y - height || y - Math.abs(dy) > bounds.max.y) return -1;
      let first = Infinity;
      for (const box of strokes) first = Math.min(first, strokeContact(box, x, y, z, dx, dy, dz, radius, height));
      return Number.isFinite(first) ? first : -1;
    },
    render(frame, mario) {
      if (!letter) return;
      if (frame <= 0) {
        if (celebrating) {
          letter.visible = false;
          ctx.uncastShadow(letter);
          letter.removeFromParent();
          letter.geometry.dispose();
        }
        celebrating = false;
        return;
      }
      if (!celebrating) {
        ctx.scene.attach(letter);
        letter.matrixAutoUpdate = true;
        celebrating = true;
      }
      // celebration_star.inc.c orbits for 41 ticks, climbing five SM64 units per tick.
      const age = Math.max(0, frame - 1), orbit = Math.min(age, 40);
      const radius = (100 + Math.min(orbit, 35) - 20 * Math.max(0, orbit - 35)) / (2 * units);
      const angle = Math.PI + orbit * Math.PI / 4;
      letter.position.set(mario.x + Math.sin(angle) * radius, mario.y + (35 + 5 * orbit) / units,
        mario.z + Math.cos(angle) * radius);
      const faceCamera = Math.min(1, Math.max(0, age - 40) / 10);
      letter.rotation.set(0, orbit * Math.PI / 8 + faceCamera * Math.PI, 0);
      letter.scale.setScalar(0.4 + 0.6 * faceCamera);
    },
  };
}
