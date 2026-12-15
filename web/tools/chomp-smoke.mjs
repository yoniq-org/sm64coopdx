import assert from 'node:assert/strict';

export async function checkChainChomp(page) {
  const audio = page.locator('#audio');
  const muted = (await audio.getAttribute('aria-pressed')) === 'false';
  if (muted) await audio.click();
  const bark = await page.evaluate(async () => {
    const { game } = window.campusTest;
    const sample = await (await fetch('/generated/mario/sound/chain_chomp_bark.wav')).arrayBuffer();
    const reference = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(sample);
    const start = AudioBufferSourceNode.prototype.start, notes = [];
    let heard, timer;
    const pair = new Promise(resolve => { heard = resolve; });
    AudioBufferSourceNode.prototype.start = function (...args) {
      const result = start.apply(this, args);
      if (this.buffer && Math.abs(this.buffer.duration - reference.duration) < 0.0002 &&
          this.context.state === 'running' && this.buffer.getChannelData(0).some(v => Math.abs(v) > 0.1)) {
        notes.push(args[0] ?? this.context.currentTime);
        if (notes.length === 2) heard();
      }
      return result;
    };
    try {
      game.warp(233.11, -298.46, 0);
      const pad = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
      for (let i = 0; i < 200; i++) game.update(1 / 30, pad);
      await Promise.race([pair, new Promise(resolve => { timer = setTimeout(resolve, 5000); })]);
      return { count: notes.length, spacing: notes[1] - notes[0] };
    } finally {
      clearTimeout(timer);
      AudioBufferSourceNode.prototype.start = start;
    }
  });
  assert.ok(bark.count >= 2 && Math.abs(bark.spacing - 0.26) < 0.02, JSON.stringify(bark));
  if (muted) await audio.click();
  await page.keyboard.press('Escape');
  const result = await page.evaluate(() => {
    const { game, ctx } = window.campusTest;
    const x = 233.11, y = -8.69, z = -314.46, T = ctx.THREE;
    const body = ctx.scene.getObjectByName('Chain Chomp'), post = ctx.scene.getObjectByName('Chain Chomp post');
    const links = body.parent.children.filter(p => p.name === 'Chain link');
    const jaw = body.children[0].children[0].children[0];
    const original = post.matrixWorld.clone(), pad = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    let maxReach = 0, maxStep = 0, maxJaw = 0, constrained = true, still = true;
    function tick() {
      const before = body.position.clone(), bite = jaw.quaternion.clone();
      game.update(1 / 30, pad);
      maxStep = Math.max(maxStep, before.distanceTo(body.position));
      maxReach = Math.max(maxReach, body.position.length());
      maxJaw = Math.max(maxJaw, bite.angleTo(jaw.quaternion));
      post.updateWorldMatrix(true, false);
      still &&= original.equals(post.matrixWorld);
      for (const [i, link] of links.entries()) {
        const p = link.position;
        constrained &&= Math.hypot(p.x, p.y - 40 / 92, p.z) <= (4 - i) * 180 / 92 + 0.0001;
      }
    }
    for (const [dx, dz] of [[16, 0], [0, -16], [-16, 0], [0, 16]]) {
      game.warp(x + dx, z + dz, 0);
      for (let i = 0; i < 250; i++) tick();
    }
    const top = ctx.collide.groundAt(x, z, y + 3, 0);
    let pounds = 0;
    for (let attempt = 0; attempt < 5 && pounds < 3; attempt++) {
      game.warp(x, z, 0, top);
      pad.buttons = 0x8000;
      for (let i = 0; i < 10; i++) tick();
      pad.buttons = 0x2000;
      let landed = false;
      for (let i = 0; i < 55; i++) {
        tick();
        landed ||= game.pose.action === 0x03c && Math.abs(game.pose.floor - top) < 0.002;
      }
      if (landed) pounds++;
      pad.buttons = 0;
      for (let i = 0; i < 25; i++) tick();
    }
    game.warp(x + body.position.x, z + body.position.z, 0);
    let hit = false;
    for (let i = 0; i < 8; i++) {
      tick();
      hit ||= [0x62, 0x63, 0xb0, 0xb1].includes(game.pose.action);
    }
    game.warp(242.2, 296, 0);
    tick();
    return { maxReach, maxStep, maxJaw, constrained, still, pounds, hit, links: links.length,
      position: post.getWorldPosition(new T.Vector3()).toArray(), floor: ctx.collide.groundAt(x, z, y + 3, 0) };
  });
  const detail = JSON.stringify(result);
  assert.deepEqual(result.position, [233.11, -8.69, -314.46]);
  assert.ok(result.still && result.pounds === 3 && Math.abs(result.floor - (-8.69 + 205 / 92)) < 0.001, detail);
  assert.ok(result.links === 4 && result.constrained && Math.abs(result.maxReach - 900 / 92) < 0.001, detail);
  assert.ok(result.maxStep > 1.4 && result.maxJaw > 0.01 && result.hit, detail);
  await page.locator('#resume').click();
  console.log('Heard the sampled double bark, checked the tether during lunges, and ground-pounded the fixed post three times.');
}
