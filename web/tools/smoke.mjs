import assert from 'node:assert/strict';
import { inBrowser } from './browser.mjs';
import { checkSpawnLayout, checkSpawnPlay } from './spawn-smoke.mjs';
import { checkBowserSpawn, checkFieldBowser } from './bowser-smoke.mjs';
import { checkChainChomp } from './chomp-smoke.mjs';
import { checkMips } from './mips-smoke.mjs';
import { checkMountedTowerLetter, checkTowerLetter } from './tower-letter-smoke.mjs';

async function checkCoordinateHud(page) {
  const state = await page.evaluate(async () => {
    const { game } = await (await import('/src/app.js')).loadGame();
    const readout = document.getElementById('coordinates');
    const label = readout.getBoundingClientRect();
    const map = document.getElementById('mini').getBoundingClientRect();
    const stick = document.getElementById('stick').getBoundingClientRect();
    return {
      text: readout.value,
      position: game.pose.position,
      aboveMap: label.width > 0 && label.left === map.left && label.bottom <= map.top,
      bottomLeft: map.left < innerWidth / 4 && map.bottom > innerHeight / 2,
      clearsJoystick: !stick.height || map.bottom <= stick.top,
    };
  });
  const axes = /^X (-?\d+\.\d{2})  Y (-?\d+\.\d{2})  Z (-?\d+\.\d{2})$/.exec(state.text);
  assert.ok(axes && state.position.every((v, i) => Math.abs(v - Number(axes[i + 1])) <= 0.005001), JSON.stringify(state));
  assert.ok(state.aboveMap && state.bottomLeft && state.clearsJoystick, JSON.stringify(state));
}

await inBrowser(async (browser, url) => {
  const page = await browser.newPage({ viewport: { width: 1000, height: 640 } });
  page.setDefaultTimeout(120_000);
  assert.equal((await page.request.head(url + 'rom/README.md')).status(), 404);
  assert.equal((await page.request.head(url + 'tools/build.py')).status(), 404);
  const wasm = await page.request.head(url + 'generated/mario.wasm');
  assert.equal(wasm.status(), 200);
  assert.equal(wasm.headers()['content-type'], 'application/wasm');
  const errors = [],
    external = new Set();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
  });
  page.on('request', (request) => {
    if (request.url().startsWith('http') && new URL(request.url()).origin !== new URL(url).origin)
      external.add(request.url());
  });
  await page.goto(url);
  assert.equal(await page.title(), 'Georgia Tech — Campus 64');
  assert.equal(await page.locator('#enter span').innerText(), 'Enter campus');
  await page.locator('#audio').click();
  assert.equal(await page.locator('#audio').getAttribute('aria-pressed'), 'false');
  await page.locator('#help').click();
  await page.getByRole('button', { name: 'Gamepad', exact: true }).click();
  assert.match(await page.locator('.control-list').innerText(), /Left stick/);
  await page.keyboard.press('Escape');
  await page.locator('#open-map').click();
  await page.locator('#map-dialog input').fill('Clough');
  await page.locator('.place').first().waitFor();
  assert.match(await page.locator('.place').first().innerText(), /Clough/i);
  await page.keyboard.press('Escape');

  await checkBowserSpawn(page);
  await page.locator('#enter').click();
  await page.waitForFunction(() => document.body.dataset.mode === 'play' || window.rb?.fatal, null, {
    timeout: 240_000,
  });
  const scene = await page.evaluate(async () => {
    const { ctx, game } = await (await import('/src/app.js')).loadGame();
    window.campusTest = { ctx, game };
    return {
      landmarks: ctx.landmarks.size,
      roads: ctx.world.roads.length,
      shapes: ctx.collide.count,
      start: game.pose.position,
      layers: [...ctx.layers.keys()],
      errors: ctx.errors,
      parkedWreck: !!ctx.layers.get('wreck')?.getObjectByName('wreck'),
      npcLayer: !!ctx.npcs,
      driveMode: ctx.avatar.modes.has('wreck'),
      interiors: window.rb.interiors().filter((r) => r.key !== 'sample').length,
    };
  });
  assert.equal(scene.landmarks, 77);
  assert.ok(scene.roads > 12000 && scene.shapes > 65000 && scene.interiors === 10);
  assert.ok(Math.hypot(scene.start[0] - 242.2, scene.start[2] - 296) < 1);
  assert.ok(!scene.layers.includes('characters') && !scene.layers.includes('traffic'));
  assert.ok(scene.parkedWreck && !scene.npcLayer && !scene.driveMode);
  assert.deepEqual(scene.errors, []);
  console.log('Loaded', scene.landmarks, 'landmark groups and', scene.interiors, 'interiors.');
  await checkCoordinateHud(page);
  await checkSpawnLayout(page);
  await checkMountedTowerLetter(page);
  await checkTowerLetter(page, false);
  await checkSpawnPlay(page);

  async function travel(name, location) {
    await page.keyboard.press('m');
    await page.locator('#map-dialog input').fill(name);
    await page.locator('.place').first().click();
    await page.locator('.travel').click();
    const p = await page.evaluate(() => window.campusTest.game.pose.position);
    assert.ok(Math.hypot(p[0] - location[0], p[2] - location[1]) < 30, name + ' spawn');
  }
  await travel('West Village', [-684, -520]);
  await checkCoordinateHud(page);
  await travel('Bobby Dodd Stadium', [409, 250]);
  await travel('Tech Green', [-12, 22]);
  await page.keyboard.down('w');
  await page.waitForFunction(() => window.campusTest.game.pose.speed > 16, null, { polling: 50 });
  await checkCoordinateHud(page);
  await page.keyboard.up('w');
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('#pause-dialog').isVisible());
  await checkFieldBowser(page);

  const motion = await page.evaluate(() => {
    // Step the same public player update at its fixed rate while the UI is paused.
    // This makes tight action and collision checks independent of GPU frame rate.
    const { ctx, game } = window.campusTest;
    const pad = { x: 0, y: 1, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    // The western sideline gives Mario an uninterrupted run past the floating-origin threshold.
    // Bowser's body can knock him off course in the middle of the field.
    game.warp(390.8, 270, 0);
    let peak = 0,
      landed = false,
      maxSpeed = 0;
    for (let tick = 0; tick < 220; tick++) {
      pad.buttons = tick >= 33 && tick < 47 ? 0x8000 : 0;
      game.update(1 / 30, pad);
      const p = game.pose;
      if (p.airborne) peak = Math.max(peak, p.position[1] - p.floor);
      if (peak > 1 && !p.airborne) landed = true;
      maxSpeed = Math.max(maxSpeed, p.speed);
    }
    const end = game.pose.position;
    // Find a real tall building with an unobstructed approach to a straight facade.
    let facade;
    for (const b of ctx.world.buildings) {
      if (facade) break;
      if (
        !b.name ||
        !b.campus ||
        Math.abs(b.cx) > 1050 ||
        Math.abs(b.cz) > 800 ||
        ctx.suppress.has(b.id) ||
        b.h < 8
      )
        continue;
      const { ring } = b;
      for (let i = 0; i < ring.length && !facade; i += 2) {
        const j = (i + 2) % ring.length,
          dx = ring[j] - ring[i],
          dz = ring[j + 1] - ring[i + 1],
          len = Math.hypot(dx, dz);
        if (len < 10) continue;
        const mx = (ring[i] + ring[j]) / 2,
          mz = (ring[i + 1] + ring[j + 1]) / 2;
        for (const side of [-1, 1]) {
          const nx = (dz / len) * side,
            nz = (-dx / len) * side,
            x = mx + nx * 4,
            z = mz + nz * 4;
          const h = ctx.collide.groundAt(x, z, ctx.heightAt(x, z) + 1);
          const solid = (x, z) => ctx.collide.shapesAt(x, z).some((s) => s.top > h + 3 && s.bottom < h + 1);
          if (solid(x, z) || solid(mx + nx * 0.9, mz + nz * 0.9) || !solid(mx - nx, mz - nz)) continue;
          const inside = ctx.collide
            .shapesAt(mx - nx, mz - nz)
            .find((s) => s.walkable && s.top > h + 4 && s.bottom < h + 1);
          if (!inside) continue;
          game.warp(x, z, Math.atan2(-nx, nz), h);
          pad.buttons = 0;
          for (let t = 0; t < 90; t++) game.update(1 / 30, pad);
          const wall = game.pose.position,
            distance = (wall[0] - mx) * nx + (wall[2] - mz) * nz;
          const rx = mx - nx * 1.5,
            rz = mz - nz * 1.5,
            roof = ctx.collide.groundAt(rx, rz);
          game.warp(rx, rz, 0, roof);
          pad.y = 0;
          for (let t = 0; t < 8; t++) game.update(1 / 30, pad);
          facade = { building: b.name, distance, roof, ground: h, height: game.pose.position[1] };
          break;
        }
      }
    }
    return { peak, landed, maxSpeed, end, facade };
  });
  assert.ok(motion.peak > 2 && motion.landed && motion.maxSpeed > 28, JSON.stringify(motion));
  assert.ok(
    motion.end.every(Number.isFinite) && motion.end[2] < 220,
    'crossed the floating origin on the football field, ending at ' + motion.end,
  );
  assert.ok(
    motion.facade && motion.facade.distance > 0.1 && motion.facade.distance < 1.3,
    JSON.stringify(motion.facade),
  );
  assert.ok(
    motion.facade.roof > motion.facade.ground + 4 &&
      Math.abs(motion.facade.roof - motion.facade.height) < 0.12,
  );
  console.log(
    'Ran across the football field, jumped, landed, and tested the walls and roof of',
    motion.facade.building + '.',
  );

  await page.locator('#resume').click();
  await checkChainChomp(page);
  await checkMips(page);
  await travel('Tech Tower', [242.2, 296]);
  // Walk around the cannon on the way from the lawn to the front door.
  await page.evaluate(() => {
    const { walkTo, cannon } = window.campusTest.spawn;
    const { x, z } = cannon.position;
    walkTo(x - 1.7, z + 2);
    walkTo(x - 1.7, z - 3);
    walkTo(x, z - 4);
  });
  await page.keyboard.down('w');
  await page.waitForFunction(
    () =>
      !document.getElementById('interact').hidden &&
      document.getElementById('interact').textContent.includes('Tech Tower'),
    null,
    { polling: 50 },
  );
  await page.keyboard.up('w');
  await page.keyboard.press('e');
  await page.waitForFunction(() => window.campusTest.ctx.inside?.key === 'tech_tower', null, { polling: 50 });
  const indoor = await page.evaluate(() => {
    const { ctx, game } = window.campusTest;
    const pad = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    for (let i = 0; i < 30; i++) game.update(1 / 30, pad);
    const room = ctx.interiors.room,
      p = game.pose;
    const exit = room.exits[0],
      target = room.kit.toWorld(exit.x, exit.y ?? 0, exit.z);
    game.warp(target.x, target.z, 0, target.y);
    ctx.interact.update();
    return {
      height: p.position[1],
      floor: p.floor,
      visible: room.group.visible && ctx.camera.layers.test(game.root.layers),
    };
  });
  assert.ok(
    indoor.visible && indoor.height > 1500 && Math.abs(indoor.floor - indoor.height) < 0.2,
    JSON.stringify(indoor),
  );
  await page.waitForFunction(() => document.querySelector('#interact').textContent.includes('Leave'), null, {
    polling: 50,
  });
  await page.keyboard.press('e');
  await page.waitForFunction(
    () => !window.campusTest.ctx.inside && window.campusTest.game.pose.position[1] < 100,
    null,
    { polling: 50 },
  );
  await page.keyboard.press('Escape');
  const rooms = await page.evaluate(async () => {
    const { ctx, game } = window.campusTest,
      results = [];
    const input = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    for (const { key } of window.rb.interiors().filter((r) => r.key !== 'sample')) {
      if (!(await window.rb.enter(key))) throw new Error('Could not enter ' + key);
      for (let i = 0; i < 45; i++) game.update(1 / 30, input);
      game.camera();
      window.rb.frames(1);
      results.push({
        key,
        interior: ctx.inside?.key,
        pose: game.pose,
        triangles: ctx.renderer.info.render.triangles,
      });
      await window.rb.exit();
      game.update(1 / 30, input);
    }
    return results;
  });
  for (const r of rooms) {
    assert.equal(r.interior, r.key);
    assert.ok(
      r.triangles > 100 && r.pose.position[1] > 1500 && Math.abs(r.pose.position[1] - r.pose.floor) < 0.25,
      JSON.stringify(r),
    );
  }
  const streamed = await page.evaluate(async () => {
    const { ctx, game } = window.campusTest;
    for (const [key, x, z] of [
      ['downtown', 110, 1880],
      ['eastside', 3200, 900],
    ]) {
      game.warp(x, z, 0);
      game.camera();
      await ctx[key].settle();
      window.rb.frames(1);
      if (ctx[key].state !== 'ready' || !ctx[key].shown) throw new Error('District unavailable: ' + key);
    }
    return ctx.landmarks.size;
  });
  assert.equal(streamed, 92);
  assert.deepEqual(await page.evaluate(() => window.campusTest.ctx.errors), []);
  assert.deepEqual([...external], []);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(
    'Used the doors at Tech Tower, rendered all ten interiors and streamed both adjoining districts. All requests stayed on the local server.',
  );

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await mobile.goto(url);
  await mobile.locator('#open-map').tap();
  assert.ok(await mobile.locator('.travel').isVisible());
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await mobile.locator('#map-dialog .close').tap();
  await mobile.locator('#help').tap();
  assert.match(await mobile.locator('.control-list').innerText(), /Left joystick/);
  await mobile.locator('#help-dialog .close').tap();
  await mobile.locator('#enter').tap();
  await mobile.waitForFunction(() => document.body.dataset.mode === 'play', null, { timeout: 240_000 });
  await checkCoordinateHud(mobile);
  await checkSpawnLayout(mobile);
  await checkTowerLetter(mobile, true);
  await mobile.evaluate(async () => {
    const { game } = await (await import('/src/app.js')).loadGame();
    window.touchMotion = { ran: false, jumped: false };
    const update = game.update;
    game.update = (dt, input) => {
      update(dt, input);
      if (game.pose.speed > 12) window.touchMotion.ran = true;
      if (game.pose.airborne) window.touchMotion.jumped = true;
    };
  });
  const finger = await mobile.context().newCDPSession(mobile);
  const stick = await mobile.locator('#stick').boundingBox(),
    a = await mobile.locator('[data-pad="A"]').boundingBox();
  const move = { x: stick.x + stick.width / 2, y: stick.y + stick.height * 0.17, id: 1 };
  const jump = { x: a.x + a.width / 2, y: a.y + a.height / 2, id: 2 };
  await finger.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [move] });
  await mobile.waitForFunction(() => window.touchMotion.ran, null, { polling: 50 });
  await finger.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [move, jump] });
  await mobile.waitForFunction(() => window.touchMotion.jumped, null, { polling: 50 });
  await checkCoordinateHud(mobile);
  await finger.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await mobile.close();
  console.log('Verified the phone map, joystick movement and simultaneous touch jump.');
}, { url: process.argv[2] && new URL('/', process.argv[2]).href });
