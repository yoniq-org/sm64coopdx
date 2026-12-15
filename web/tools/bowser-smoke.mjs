import assert from 'node:assert/strict';

export async function checkBowserSpawn(page) {
  const spawn = await page.evaluate(async () => {
    const { ctx } = await (await import('/src/app.js')).loadGame();
    const boss = ctx.scene.getObjectByName('Bowser in the Sky');
    const { x, y, z } = boss.position;
    const bounds = new ctx.THREE.Box3().setFromObject(boss, true);
    let triangles = 0, colored = true;
    boss.traverseVisible(part => {
      if (!part.isMesh) return;
      triangles += part.geometry.attributes.position.count / 3;
      colored &&= !!part.geometry.attributes.color && part.material.vertexColors && part.material.isMeshBasicMaterial;
    });
    return { x, y, z, ground: ctx.collide.groundAt(x, z, -3.32, 0), feet: bounds.min.y,
      height: bounds.max.y - bounds.min.y, triangles, colored };
  });
  assert.deepEqual([spawn.x, spawn.z], [414.02, 239.11]);
  assert.equal(spawn.y, spawn.ground);
  assert.ok(Math.abs(spawn.feet + 4.72) < 0.12 && spawn.height > 4 && spawn.triangles >= 1000 && spawn.colored,
    JSON.stringify(spawn));
}

export async function checkFieldBowser(page) {
  const result = await page.evaluate(() => {
    const { game, ctx } = window.campusTest;
    const boss = ctx.scene.getObjectByName('Bowser in the Sky'), T = ctx.THREE;
    const pad = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    const step = () => game.update(1 / 30, pad);
    const ground = (x, z) => ctx.collide.groundAt(x, z, -3.32, 0);
    const stepWall = (x, z) => {
      game.warp(x, z, 0, ground(x, z));
      step();
      step(); // render has one tick of interpolation latency
      const from = boss.position.clone();
      for (let i = 0; i < 5; i++) step();
      return from.distanceTo(boss.position);
    };
    game.warp(414, 300, 0, ground(414, 300));
    for (let i = 0; i < 35; i++) step();
    const west = 389.8, east = 437.81, north = 184.05, south = 292.53;
    const edges = [];
    for (const [x, z, dx, dz] of [
      [west, 239, -0.01, 0], [east, 239, 0.01, 0], [414, north, 0, -0.01], [414, south, 0, 0.01],
      [west, north, -0.01, 0], [east, south, 0, 0.01],
    ]) {
      const patrol = stepWall(x + dx, z + dz);
      const windup = stepWall(x, z);
      edges.push({ patrol, windup });
    }

    stepWall(east + 1, 239);
    const targetZ = boss.position.z < 239 ? south - 1 : north + 1;
    const start = boss.position.clone();
    let chargeSpeed = 0, closest = Infinity, heightError = 0, feetError = 0, contained = true;
    let jumpStart = -1, chasedRising = 0, chasedFalling = 0;
    game.warp(414, targetZ, 0, ground(414, targetZ));
    for (let i = 0; i < 245; i++) {
      const old = boss.position.clone();
      const oldMario = game.pose;
      if (jumpStart < 0 && chargeSpeed > 0.5) jumpStart = i;
      pad.buttons = jumpStart >= 0 && i - jumpStart < 15 ? 0x8000 : 0;
      step();
      const { x, y, z } = boss.position;
      const distance = Math.hypot(x - 414, z - targetZ);
      closest = Math.min(closest, distance);
      chargeSpeed = Math.max(chargeSpeed, old.distanceTo(boss.position));
      if (game.pose.action === 0x080 && Math.hypot(old.x - 414, old.z - targetZ) - distance > 0.2) {
        const dy = game.pose.position[1] - oldMario.position[1];
        if (dy > 0.02) chasedRising++;
        if (dy < -0.02) chasedFalling++;
      }
      const turf = ground(x, z);
      heightError = Math.max(heightError, Math.abs(y - turf));
      if (i % 12 === 0) {
        const box = new T.Box3().setFromObject(boss, true);
        feetError = Math.max(feetError, Math.abs(box.min.y - turf));
        contained &&= box.min.x >= west && box.max.x <= east && box.min.z >= north && box.max.z <= south;
      }
    }
    const gain = Math.hypot(start.x - 414, start.z - targetZ) - closest;
    stepWall(west - 1, 239);
    game.warp(boss.position.x, boss.position.z, 0, boss.position.y);
    for (let i = 0; i < 4; i++) step();
    const hit = [0x62, 0x63].includes(game.pose.action);

    // Fly over the field with the cap from the lawn, then ground-pound out of flight and land in bounds.
    const takeoffX = boss.position.x < 414 ? east - 3 : west + 3;
    const flyNorth = boss.position.z > 239;
    game.warp(takeoffX, flyNorth ? north + 46 : south - 46, flyNorth ? 0 : Math.PI, -4.72);
    let jumps = 0, holdJump = 0, flying = 0, lowFlight = 0, descending = 0, patrolDistance = 0, fastestInAir = 0;
    let canceledFlight = false, landedInside = false, chasedAfterLanding = false;
    for (let i = 0; i < 240; i++) {
      const mario = game.pose, old = boss.position.clone();
      pad.y = canceledFlight ? 0 : mario.action === 0x099 ? 1 : 0.7;
      if (jumps < 3 && !mario.airborne && i > 4) {
        holdJump = 15;
        jumps++;
      }
      pad.buttons = holdJump > 0 ? 0x8000 : 0;
      if (holdJump > 0) holdJump--;
      if (mario.action === 0x099 && mario.position[1] - mario.floor < 1.7 && !canceledFlight) {
        pad.buttons = 0x2000;
        canceledFlight = true;
      }
      step();
      const now = game.pose, [x, , z] = now.position;
      if (x < west || x > east || z < north || z > south) break;
      if (now.action === 0x099) {
        flying++;
        if (now.position[1] - now.floor < 3) lowFlight++;
      }
      if (canceledFlight && now.airborne && now.action !== 0x099) descending++;
      // The rendered positions trail the fixed simulation by one tick.
      if (mario.action === 0x099 || (canceledFlight && mario.airborne)) {
        const stride = old.distanceTo(boss.position);
        fastestInAir = Math.max(fastestInAir, stride);
        patrolDistance += stride;
      }
      if (canceledFlight && !now.airborne) {
        landedInside = true;
        const gain = Math.hypot(x - old.x, z - old.z) - Math.hypot(x - boss.position.x, z - boss.position.z);
        if (gain > 0.2) {
          chasedAfterLanding = true;
          break;
        }
      }
    }
    return { edges, chargeSpeed, gain, heightError, feetError, contained, hit, chasedRising, chasedFalling,
      flying, lowFlight, descending, fastestInAir, patrolDistance, landedInside, chasedAfterLanding };
  });
  const detail = JSON.stringify(result);
  assert.ok(result.edges.every(({ patrol, windup }) => patrol > 0 && patrol <= 5 * 3 / 92 + 0.00001 && windup < 0.00001), detail);
  assert.ok(Math.abs(result.chargeSpeed - 50 / 92) < 0.00001 && result.gain > 18, detail);
  assert.ok(result.heightError < 0.001 && result.feetError < 0.15 && result.contained && result.hit, detail);
  assert.ok(result.chasedRising >= 3 && result.chasedFalling >= 3, detail);
  assert.ok(result.flying > 15 && result.lowFlight >= 2 && result.descending > 5 && result.patrolDistance > 0.25
    && result.fastestInAir <= 3 / 92 + 0.00001, detail);
  assert.ok(result.landedInside && result.chasedAfterLanding, detail);
  console.log('Verified Bowser chases through a jump, patrols during Wing Cap flight and descent, and charges again on landing. Checked both sidelines, both end lines and the field corners.');
}
