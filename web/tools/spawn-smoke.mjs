import assert from 'node:assert/strict';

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
          vertex.fromBufferAttribute(positions, i).applyMatrix4(part.matrixWorld).project(ctx.camera);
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
    walkTo(cannon.position.x, cannon.position.z + 1.55);
    return { released, restocked, equipped: !cap.visible && game.pose.wingCap, visibleWings, prompt: game.interaction?.label };
  });
  assert.deepEqual(pickup, { released: true, restocked: true, equipped: true, visibleWings: 2, prompt: 'Enter cannon' });
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Enter cannon/ }).waitFor();
  await page.keyboard.press('e');
  await page.locator('#cannon-sight').waitFor();
  await page.keyboard.press('Escape');
  const launch = await page.evaluate(() => {
    const { game } = window.campusTest, { step, cannon } = window.campusTest.spawn;
    const start = game.pose.position;
    step(5);
    const yaw = game.yaw;
    step(13, 1, -1);
    game.camera();
    const aimed = !game.root.visible && !cannon.visible && Math.abs(game.yaw - yaw) > 0.2;
    step(1, 0, 0, 0x8000);
    const shot = game.pose.action === 0x098 && game.root.visible;
    let flying = false;
    for (let i = 0; i < 140; i++) {
      step();
      if (game.pose.action === 0x099) { flying = true; break; }
    }
    const [x, y, z] = game.pose.position;
    return { aimed, shot, flying, across: Math.hypot(x - start[0], z - start[2]), up: y - start[1] };
  });
  assert.ok(launch.aimed && launch.shot && launch.flying && launch.across > 25 && launch.up > 12, JSON.stringify(launch));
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
  console.log('Opened the red box, flew with the Wing Cap from the aimed cannon, and stomped, rode and dismounted the Koopa shell.');
}
