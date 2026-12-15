export async function checkMips(page) {
  await page.keyboard.press('Escape');
  const catches = await page.evaluate(() => {
    const { ctx, game } = window.campusTest;
    const T = ctx.THREE, rabbit = ctx.scene.getObjectByName('MIPS');
    const corners = [[-502.90, -203.51], [-611.44, -211.59], [-606.31, -273.34], [-498.42, -266.70]];
    const start = rabbit.position.clone(), bounds = new T.Box3().setFromObject(rabbit, true);
    let catches = 0;
    const pad = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    const require = (ok, reason) => {
      if (!ok) throw new Error(reason + ' ' + JSON.stringify({ mario: game.pose, rabbit: rabbit.position }));
    };
    const ground = (p) => ctx.collide.groundAt(p.x, p.z, 12.25, 0);
    function edgeDistance(x, z) {
      return Math.min(...corners.map(([ax, az], i) => {
        const [bx, bz] = corners[(i + 1) % 4], dx = bx - ax, dz = bz - az;
        return (dx * (z - az) - dz * (x - ax)) / Math.hypot(dx, dz);
      }));
    }
    function tick(count = 1) {
      for (let i = 0; i < count; i++) {
        game.update(1 / 30, pad);
        require(edgeDistance(rabbit.position.x, rabbit.position.z) >= 0.74, 'Crossed a surveyed edge');
      }
    }
    function move(dx, dz) {
      const length = Math.hypot(dx, dz) || 1, yaw = game.yaw;
      pad.x = (dx * Math.cos(yaw) + dz * Math.sin(yaw)) / length;
      pad.y = (dx * Math.sin(yaw) - dz * Math.cos(yaw)) / length;
    }
    function runDirection() {
      for (let i = 0; i < 30; i++) {
        const old = rabbit.position.clone();
        tick();
        const delta = rabbit.position.clone().sub(old);
        if (Math.abs(delta.length() - 40 / 92) < 0.001) return delta.normalize();
      }
      throw new Error('MIPS did not start his run');
    }
    function catchOnPath(direction, dive) {
      const distance = dive ? 21 : 2.3, at = rabbit.position.clone().addScaledVector(direction, distance);
      game.warp(at.x, at.z, Math.atan2(-direction.x, direction.z), ground(at));
      let sawGrab = false, pressed = false;
      for (let i = 0; i < 110; i++) {
        pad.y = dive && !game.pose.holdingMips ? 1 : 0;
        const distance = ctx.avatar.pos.distanceTo(rabbit.position);
        const grab = !pressed && (!dive || (game.pose.speed >= 29 && distance < 2.6));
        pad.buttons = grab ? 0x4000 : 0;
        pressed ||= grab;
        tick();
        sawGrab ||= game.pose.action === (dive ? 0x08a : 0x183);
        if (game.pose.holdingMips && game.pose.action === 0x007) break;
      }
      pad.y = pad.buttons = 0;
      require(sawGrab && game.pose.holdingMips && game.pose.action === 0x007, 'Failed ' + (dive ? 'dive' : 'punch') + ' catch');
      catches++;
    }
    function placeDown() {
      pad.buttons = 0x4000;
      tick();
      require(game.pose.action === 0x187, 'Mario missed the placing-down animation');
      pad.buttons = 0;
      for (let i = 0; i < 15 && game.pose.holdingMips; i++) tick();
      require(!game.pose.holdingMips, 'Mario did not release MIPS');
      require(Math.abs(rabbit.position.y - ground(rabbit.position)) < 0.03, 'MIPS floated after being placed on the turf');
      return runDirection();
    }

    require(start.x === -554.77 && start.z === -239.08 && Math.abs(start.y - 10.85) < 0.01, 'Wrong spawn');
    require(Math.abs(bounds.min.y - ground(start)) < 0.03 && bounds.max.y - bounds.min.y > 0.8, 'Feet off turf');
    game.warp(start.x, start.z + 7.5, 0, ground(start));
    tick(100);
    require(start.distanceTo(rabbit.position) < 0.001, 'Fled before Mario approached');
    pad.y = 1;
    const first = runDirection();
    require(first.z < -0.5, 'Ran toward Mario');
    pad.y = 0;
    catchOnPath(first, true);
    const carryStart = rabbit.position.clone();
    move(1, 0);
    tick(35);
    require(game.pose.holdingMips && game.pose.action === 0x042 && rabbit.position.distanceTo(carryStart) > 2
      && rabbit.position.distanceTo(ctx.avatar.pos) < 1.7, 'Failed to carry MIPS while walking');
    move(0, 0);
    tick(25);
    const carryHeight = rabbit.position.y;
    pad.buttons = 0x8000;
    tick(6);
    require(game.pose.holdingMips && game.pose.airborne && rabbit.position.y > carryHeight + 0.3, 'Lost MIPS during a jump');
    pad.buttons = 0;
    tick(65);
    for (let i = 0; i < 3; i++) catchOnPath(placeDown(), false);

    // Walk through the angled south sideline while carrying him.
    const mid = [(corners[0][0] + corners[1][0]) / 2, (corners[0][1] + corners[1][1]) / 2];
    move(mid[0] - ctx.avatar.pos.x, mid[1] + 5 - ctx.avatar.pos.z);
    for (let i = 0; i < 600 && edgeDistance(ctx.avatar.pos.x, ctx.avatar.pos.z) >= -0.3; i++) tick();
    require(edgeDistance(ctx.avatar.pos.x, ctx.avatar.pos.z) < -0.3 && !game.pose.holdingMips, 'Did not release at the sideline');
    move(0, 0);
    // Let the rabbit finish its route, approach from the edge, then travel while holding it.
    game.warp(start.x, start.z, 0, ground(start));
    tick(110);
    const p = rabbit.position.clone();
    const toCenter = start.clone().sub(p).setY(0).normalize();
    game.warp(p.x - toCenter.x * 4, p.z - toCenter.z * 4, 0, ground(p));
    catchOnPath(runDirection(), false);
    const last = rabbit.position.clone();
    game.warp(242.2, 296, 0);
    tick(100);
    require(!game.pose.holdingMips && rabbit.position.distanceTo(last) < 2
      && Math.abs(rabbit.position.y - ground(rabbit.position)) < 0.01, 'Map travel moved or stranded MIPS');

    for (const [x, z] of corners) {
      for (let run = 0; run < 12; run++) {
        const p = rabbit.position, dx = x - p.x, dz = z - p.z, distance = Math.hypot(dx, dz);
        if (distance < 2) break;
        game.warp(p.x - 4 * dx / distance, p.z - 4 * dz / distance, 0, ground(p));
        tick(80);
      }
      require(Math.hypot(x - rabbit.position.x, z - rabbit.position.z) < 2, 'Could not reach field corner');
      require(Math.abs(rabbit.position.y - ground(rabbit.position)) < 0.01, 'Did not land on the turf');
    }
    game.warp(242.2, 296, 0);
    return catches;
  });
  await page.locator('#resume').click();
  console.log('Caught MIPS ' + catches + ' times, including a running dive, and chased him to all four corners of Roe Stamps Field.');
}
