import assert from 'node:assert/strict';

async function checkCannonOpening(page) {
  const sample = await page.evaluate(() => {
    const { ctx } = window.campusTest, T = ctx.THREE, c = ctx.scene.getObjectByName('Cannon').position;
    // View a bright plane below grade. Grass, asphalt and brick must occlude it
    // everywhere except the same square that accepts Mario.
    const plane = new T.Mesh(new T.PlaneGeometry(4, 4), new T.MeshBasicMaterial({ color: 0xff00ff, toneMapped: false }));
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(c.x, c.y - 0.8, c.z);
    const camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 25);
    camera.position.set(c.x, c.y + 10, c.z);
    camera.up.set(0, 0, -1);
    camera.lookAt(c);
    const size = 60, target = new T.WebGLRenderTarget(size, size), pixels = new Uint8Array(size * size * 4);
    const saved = ctx.renderer.getRenderTarget();
    ctx.scene.add(plane);
    plane.updateWorldMatrix(true, false);
    try {
      ctx.renderer.setRenderTarget(target);
      ctx.renderer.render(ctx.scene, camera);
      ctx.renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
      const marker = (x, z) => {
        const i = 4 * (Math.floor((2 - z) * size / 4) * size + Math.floor((2 + x) * size / 4));
        return pixels[i] > 220 && pixels[i + 1] < 30 && pixels[i + 2] > 220;
      };
      return { inside: [-0.95, 0, 0.95].every(x => [-0.95, 0, 0.95].every(z => marker(x, z))),
        outside: [[-1.3, 0], [1.3, 0], [0, -1.3], [0, 1.3]].some(([x, z]) => marker(x, z)) };
    } finally {
      ctx.renderer.setRenderTarget(saved);
      ctx.scene.remove(plane);
      plane.geometry.dispose();
      plane.material.dispose();
      target.dispose();
    }
  });
  assert.deepEqual(sample, { inside: true, outside: false });
}

export async function checkSpawnLayout(page) {
  const slots = await page.evaluate(async () => {
    const { ctx, game } = await (await import('/src/app.js')).loadGame();
    const [x, , z] = game.pose.position, yaw = game.yaw;
    const group = ctx.scene.getObjectByName('Spawn items');
    return ['Wing Cap box', 'Cannon', 'Koopa'].map((name) => {
      const model = group.getObjectByName(name);
      model.updateWorldMatrix(true, true);
      const vertex = new ctx.THREE.Vector3();
      let left = Infinity, right = -Infinity, bottom = Infinity, top = -Infinity;
      model.traverseVisible((part) => {
        if (!part.isMesh) return;
        const positions = part.geometry.getAttribute('position');
        for (let i = 0; i < positions.count; i++) {
          vertex.fromBufferAttribute(positions, i).applyMatrix4(part.matrixWorld);
          if (name === 'Cannon' && vertex.y < model.position.y - 1) continue;
          vertex.project(ctx.camera);
          left = Math.min(left, vertex.x);
          right = Math.max(right, vertex.x);
          bottom = Math.min(bottom, vertex.y);
          top = Math.max(top, vertex.y);
        }
      });
      const dx = model.position.x - x, dz = model.position.z - z;
      return { name, across: dx * Math.cos(yaw) + dz * Math.sin(yaw), ahead: dx * Math.sin(yaw) - dz * Math.cos(yaw),
        left, right, bottom, top };
    });
  });
  const [box, cannon, koopa] = slots;
  assert.ok(box.across < -2 && Math.abs(cannon.across) < 0.1 && koopa.across > 2, JSON.stringify(slots));
  for (const slot of slots) {
    assert.ok(slot.ahead > 6 && slot.ahead < 8 && slot.left > -1 && slot.right < 1 &&
      slot.bottom > -1 && slot.top < 1, JSON.stringify(slot));
  }
  assert.ok(box.right < cannon.left && cannon.right < koopa.left, JSON.stringify(slots));
}

export async function checkSpawnPlay(page) {
  await page.keyboard.press('Escape');
  await checkCannonOpening(page);
  const pickup = await page.evaluate(() => {
    const { ctx, game } = window.campusTest;
    const group = ctx.scene.getObjectByName('Spawn items');
    const box = group.getObjectByName('Wing Cap box'), cap = group.getObjectByName('Wing Cap');
    const cannon = group.getObjectByName('Cannon'), koopa = group.getObjectByName('Koopa');
    const shell = group.getObjectByName('Koopa shell'), home = game.pose.position;
    function step(count = 1, x = 0, y = 0, buttons = 0) {
      for (let i = 0; i < count; i++) game.update(1 / 30, { x, y, buttons, taps: 0, lookX: 0, lookY: 0, zoom: 0 });
    }
    function walkTo(x, z) {
      for (let i = 0; i < 120; i++) {
        const [px, , pz] = game.pose.position;
        const dx = x - px, dz = z - pz, distance = Math.hypot(dx, dz);
        if (distance < 0.23 || game.pose.inCannon) break;
        const speed = Math.max(0.28, Math.min(1, distance / 1.2)), a = game.yaw;
        step(1, speed * (dx * Math.cos(a) + dz * Math.sin(a)) / distance,
          speed * (dx * Math.sin(a) - dz * Math.cos(a)) / distance);
      }
      step(7);
    }
    window.campusTest.spawn = { step, walkTo, cannon, koopa, shell, home };
    walkTo(box.position.x, box.position.z);
    step(12, 0, 0, 0x8000);
    const released = cap.visible && !box.visible;
    step(75);
    let visibleWings = 0;
    game.root.traverse((o) => { if (o.name === 'wing' && o.visible) visibleWings++; });
    step(230);
    const restocked = box.visible;
    walkTo(box.position.x, cannon.position.z + 2.6);
    walkTo(cannon.position.x, cannon.position.z + 1.8);
    return { released, restocked, equipped: !cap.visible && game.pose.wingCap, visibleWings };
  });
  assert.deepEqual(pickup, { released: true, restocked: true, equipped: true, visibleWings: 2 });
  await page.keyboard.press('Escape');
  await page.keyboard.press('e');
  assert.equal(await page.evaluate(() => window.campusTest.game.pose.inCannon), false);
  await page.keyboard.press('Escape');
  const opening = await page.evaluate(() => {
    const { ctx, game } = window.campusTest, { cannon, step } = window.campusTest.spawn;
    const shaft = cannon.getObjectByName('cannonShaft'), carriage = cannon.getObjectByName('Cannon carriage');
    const barrel = cannon.getObjectByName('cannonBarrel');
    const v = new ctx.THREE.Vector3(), rim = [];
    shaft.updateWorldMatrix(true, true);
    shaft.traverse((part) => {
      if (!part.isMesh) return;
      const points = part.geometry.getAttribute('position');
      for (let i = 0; i < points.count; i++) {
        v.fromBufferAttribute(points, i).applyMatrix4(part.matrixWorld);
        if (v.y > cannon.position.y - 1) {
          const surface = ctx.collide.groundAt(v.x, v.z, ctx.heightAt(v.x, v.z) + 1.4, 0);
          rim.push({ y: v.y, error: Math.abs(v.y - surface) });
        }
      }
    });
    const resting = new ctx.THREE.Box3().setFromObject(carriage, true).max.y;
    let fall = 0, airborneFrames = 0;
    for (let i = 0; i < 90 && !game.pose.inCannon; i++) {
      step(1, 0, 0.7);
      if (game.pose.floor < cannon.position.y - 5 && game.pose.airborne) {
        fall = Math.max(fall, cannon.position.y - game.pose.position[1]);
        airborneFrames++;
      }
    }
    const loaded = game.pose.inCannon;
    const startY = carriage.position.y, startYaw = carriage.rotation.y;
    step(30, 1, -1, 0x8000); // An early press during the lift must leave Mario seated.
    game.camera();
    const cameraStart = ctx.camera.position.clone();
    const rising = game.pose.inCannon && !game.pose.cannonReady && carriage.visible &&
      carriage.position.y > startY + 100 && Math.abs(barrel.rotation.x) < 0.001;
    step(40);
    const raisedY = carriage.position.y;
    step(24);
    const turned = Math.abs(carriage.rotation.y - startYaw) > 1.3 && Math.abs(barrel.rotation.x) < 0.001;
    step(20);
    game.camera();
    return { loaded, fall, airborneFrames, rising, turned, tilted: barrel.rotation.x > 0.6,
      raised: raisedY - startY, outside: carriage.visible && !game.pose.cannonReady &&
        ctx.camera.position.distanceTo(cameraStart) > 1 && ctx.camera.position.distanceTo(cannon.position) > 3,
      level: Math.max(...rim.map(p => p.error)), slope: Math.max(...rim.map(p => p.y)) - Math.min(...rim.map(p => p.y)),
      below: Math.min(...rim.map(p => p.y)) - resting };
  });
  assert.ok(opening.loaded && opening.fall > 1 && opening.airborneFrames >= 6 && opening.rising && opening.turned &&
    opening.tilted && opening.raised >= 340 && opening.outside && opening.level < 0.002 && opening.slope > 0.3 &&
    opening.below > 0.4, JSON.stringify(opening));
  await page.keyboard.press('Escape');
  await page.locator('#cannon-sight').waitFor();
  await page.keyboard.press('Escape');
  const launch = await page.evaluate(() => {
    const { game } = window.campusTest, { step, cannon } = window.campusTest.spawn;
    const start = game.pose.position;
    step(5);
    const yaw = game.yaw;
    step(13, 1, -1);
    game.camera();
    const aimed = game.pose.cannonReady && !game.root.visible && !cannon.getObjectByName('Cannon carriage').visible &&
      Math.abs(game.yaw - yaw) > 0.2;
    step(1, 0, 0, 0x8000);
    const shot = game.pose.action === 0x098 && game.root.visible;
    let flying = false;
    for (let i = 0; i < 140; i++) {
      step();
      if (game.pose.action === 0x099) { flying = true; break; }
    }
    const [x, y, z] = game.pose.position;
    const reset = cannon.getObjectByName('Cannon carriage');
    return { aimed, shot, flying, retracted: reset.visible && reset.position.y < -330,
      across: Math.hypot(x - start[0], z - start[2]), up: y - start[1] };
  });
  assert.ok(launch.aimed && launch.shot && launch.flying && launch.retracted && launch.across > 25 && launch.up > 12,
    JSON.stringify(launch));
  const approaches = await page.evaluate(() => {
    const { game } = window.campusTest, { cannon, step } = window.campusTest.spawn;
    const c = cannon.position;
    function approach(direction, holdJump = 0) {
      game.warp(c.x, c.z + direction * 6, direction === 1 ? 0 : Math.PI);
      let takeoff = -1, crossedAirborne = false;
      for (let i = 0; i < 100; i++) {
        const [, y, z] = game.pose.position;
        const distance = (z - c.z) * direction;
        if (holdJump && takeoff < 0 && distance < 2.5) takeoff = i;
        step(1, 0, 1, takeoff >= 0 && i - takeoff < holdJump ? 0x8000 : 0);
        if (Math.abs(distance) < 0.6 && y > c.y + 0.5 && game.pose.airborne) crossedAirborne = true;
        if (game.pose.inCannon || distance < -3) break;
      }
      return { entered: game.pose.inCannon, crossedAirborne };
    }
    return [approach(1), approach(-1), approach(1, 1), approach(1, 9)];
  });
  assert.deepEqual(approaches, [{ entered: true, crossedAirborne: false }, { entered: true, crossedAirborne: false },
    { entered: true, crossedAirborne: true }, { entered: false, crossedAirborne: true }]);
  const ride = await page.evaluate(() => {
    const { game } = window.campusTest, { step, walkTo, koopa, shell, home } = window.campusTest.spawn;
    game.warp(home[0], home[2], 0, home[1], 0.3);
    const slot = koopa.position.clone();
    walkTo(koopa.position.x, koopa.position.z + 1.5);
    const intact = !shell.visible && !game.pose.ridingShell;
    step(8, 0, 0.5, 0x8000);
    let knockedLoose = false;
    for (let i = 0; i < 95 && !game.pose.ridingShell; i++) {
      step();
      knockedLoose ||= shell.visible && !game.pose.ridingShell;
    }
    const mounted = game.pose.ridingShell;
    const [x, , z] = game.pose.position;
    step(5, 0, 1);
    step(1, 0, 1, 0x8000);
    const hopped = game.pose.action === 0x09a;
    for (let i = 0; i < 50 && game.pose.ridingShell && game.pose.airborne; i++) {
      step(1, 0, 1);
    }
    for (let i = 0; i < 45 && game.pose.ridingShell; i++) {
      const [px, , pz] = game.pose.position;
      if (Math.hypot(px - x, pz - z) > 5 && !game.pose.airborne) break;
      step(1, 0, 1);
    }
    const [endX, , endZ] = game.pose.position;
    const distance = Math.hypot(endX - x, endZ - z);
    const underMario = game.pose.ridingShell && shell.visible &&
      Math.hypot(shell.position.x - endX, shell.position.z - endZ) < 0.05;
    step(1, 0, 0, 0x2000);
    const dismounted = !game.pose.ridingShell && game.pose.action === 0x059;
    step(130);
    const returned = !shell.visible && Math.hypot(koopa.position.x - slot.x, koopa.position.z - slot.z) < 0.65;
    return { intact, knockedLoose, mounted, hopped, distance, underMario, dismounted, returned };
  });
  assert.ok(ride.intact && ride.knockedLoose && ride.mounted && ride.hopped && ride.distance > 4 &&
    ride.underMario && ride.dismounted && ride.returned, JSON.stringify(ride));
  await page.keyboard.press('Escape');
  console.log('Checked the open shaft through the pavement, ran in from both sides, watched the cannon deploy, and aimed and fired. Also jumped across it, flew with the Wing Cap, and rode the Koopa shell.');
}
