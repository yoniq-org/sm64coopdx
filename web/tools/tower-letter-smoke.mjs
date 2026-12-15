import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

// Check both immutable module URLs because a returning browser can have either one cached.
async function readVersionedModule(page, url) {
  const response = await page.request.get(url.href);
  assert.ok(response.ok(), url.href);
  const bytes = await response.body();
  assert.equal(url.searchParams.get('v'), createHash('sha256').update(bytes).digest('hex').slice(0, 16), url.href);
  return bytes.toString();
}

export async function checkMountedTowerLetter(page) {
  const entry = new URL('/generated/scenery/entry.mjs', page.url());
  const boot = await (await page.request.get(entry.href)).text();
  const main = new URL(boot.match(/import "([^"]+)"/)[1], entry);
  const source = await readVersionedModule(page, main);
  const tower = new URL(source.match(/key:"tech_tower",load:\(\)=>import\("([^"]+)"\)/)[1], main);
  await readVersionedModule(page, tower);
  for (const [, path] of source.matchAll(/import\("([^"]+)"\)/g)) {
    const imported = new URL(path, main);
    if (imported.pathname === tower.pathname) assert.equal(imported.href, tower.href);
  }

  // Serve the untouched simulator module to this test tab to render the original sign.
  const original = new URL('original-tech-tower.js', tower).href;
  const file = new URL('../scenery/js/' + tower.pathname.split('/').pop(), import.meta.url);
  await page.route(original, route => route.fulfill({ path: fileURLToPath(file), contentType: 'text/javascript' }));
  try {
    const result = await page.evaluate(async (original) => {
      const { ctx } = await (await import('/src/app.js')).loadGame(), T = ctx.THREE;
      const { tech_tower } = await import(original);
      const baseline = await tech_tower.build({ ...ctx, anchors: {}, treeless: [], castShadow() {},
        collide: { addBox() {}, addCircle() {}, addPolygon() {} } });
      // The simulator packs landmark colors and normals before their first draw.
      const { U: packAttributes } = await import('/generated/scenery/js/c-KX4LYW6S.js');
      packAttributes(baseline);
      const mounted = ctx.landmarks.get('tech_tower').group.clone();
      const letter = mounted.getObjectByName('tech_tower:lawn_T');
      const scene = new T.Scene(), camera = new T.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.copy(letter.position).add(new T.Vector3(0.7, 0.15, 3.7));
      camera.lookAt(letter.position);
      const size = 160, target = new T.WebGLRenderTarget(size, size);
      const renderer = ctx.renderer, saved = renderer.getRenderTarget();
      function render(group) {
        scene.add(group);
        renderer.render(scene, camera);
        const pixels = new Uint8Array(4 * size * size);
        renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
        scene.remove(group);
        return pixels;
      }
      function differingPixels(a, b) {
        let count = 0;
        for (let i = 0; i < a.length; i += 4)
          if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) count++;
        return count;
      }
      try {
        renderer.setRenderTarget(target);
        const before = render(baseline), after = render(mounted);
        letter.visible = false;
        return { changed: differingPixels(before, after), signPixels: differingPixels(after, render(mounted)) };
      } finally {
        renderer.setRenderTarget(saved);
        target.dispose();
        baseline.traverse(o => o.geometry?.dispose());
        baseline.getObjectByName('tech_tower').material.dispose();
      }
    }, original);
    assert.equal(result.changed, 0, JSON.stringify(result));
    assert.ok(result.signPixels > 500, JSON.stringify(result));
    console.log('Matched the mounted lawn T to the original simulator sign pixel for pixel.');
  } finally {
    await page.unroute(original);
  }
}

export async function checkTowerLetter(page, wing) {
  const audio = page.locator('#audio');
  const enableAudio = !wing && await audio.getAttribute('aria-pressed') === 'false';
  if (enableAudio) await audio.click();
  try {
    const result = await page.evaluate(async (wing) => {
      const { ctx, game } = await (await import('/src/app.js')).loadGame();
      const letter = ctx.scene.getObjectByName('tech_tower:lawn_T'), tower = letter.parent;
      const mount = letter.position.clone(), east = ctx.anchors.techTowerT.object;
      const { createTowerLetter } = await import('/src/tower-letter.js');
      const landmarks = new Map(), deferred = createTowerLetter({ THREE: ctx.THREE, landmarks }, mount, 1);
      const atMount = () => deferred.contact(0, 0, 0, 0, 0, 0, 0.02, 0.05);
      if (atMount() !== -1) throw new Error('Contact before Tech Tower loaded');
      landmarks.set('tech_tower', ctx.landmarks.get('tech_tower'));
      if (atMount() !== 0) throw new Error('Missed the sign after Tech Tower loaded');
      const cannon = ctx.scene.getObjectByName('Cannon').position, home = game.pose.position;
      const step = (y = 0, buttons = 0, lookX = 0, lookY = 0) =>
        game.update(1 / 30, { x: 0, y, buttons, taps: 0, lookX, lookY, zoom: 0 });
      const wav = await (await fetch('/generated/mario/sound/mario_here_we_go.wav')).arrayBuffer();
      const voice = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(wav);

      // Drop past the original east T and the E adjacent to the lawn T.
      let missed = true;
      for (const p of [east.position, { x: mount.x + 1.67, y: mount.y, z: mount.z }]) {
        game.warp(p.x, p.z, 0, p.y + 3);
        for (let i = 0; i < 37; i++) { step(); missed &&= !game.pose.towerDanceFrame; }
      }
      if (wing) {
        const box = ctx.scene.getObjectByName('Wing Cap box').position;
        game.warp(box.x, box.z, 0);
        step();
        for (let i = 0; i < 105; i++) step(0, i < 12 ? 0x8000 : 0);
      }
      game.warp(cannon.x, cannon.z, 0);
      for (let i = 0; i < 185 && !game.pose.cannonReady; i++) step();
      const heading = Math.atan2(mount.x - cannon.x, cannon.z - mount.z);
      step(0, 0, heading - game.yaw, ((wing ? 80 : 59) - 45) * Math.PI / 180);
      step(0, 0x8000);
      let contactAction;
      for (let i = 0; i < 190 && !game.pose.towerDanceFrame; i++) {
        contactAction = game.pose.action;
        step(wing && contactAction === 0x099 ? 1 : 0);
      }
      if (!game.pose.towerDanceFrame) return { missed, contactAction, error: 'Missed the south T' };

      const sameLetter = letter.parent === ctx.scene && !tower.getObjectByName(letter.name);
      const hands = game.root.getObjectByName('mario_right_hand_peace'), heights = [], frames = [];
      const orbit = [], played = [];
      const startSound = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...args) {
        played.push({ frame: game.pose.towerDanceFrame, voice: !!this.buffer &&
          Math.abs(this.buffer.duration - voice.duration) < 0.0002 && this.buffer.getChannelData(0).some(v => Math.abs(v) > 0.1) });
        return startSound.apply(this, args);
      };
      let lastFrame, peace = false;
      try {
        while (game.pose.towerDanceFrame && game.pose.towerDanceFrame <= 150) {
          const s = game.pose, f = s.towerDanceFrame;
          if (s.animation !== 0xcd || s.action !== 0x107 || !s.airborne) throw new Error('Interrupted star dance');
          if (f >= 3) heights.push(s.position[1]);
          if (f <= 40) orbit.push([letter.position.x - s.position[0], letter.position.z - s.position[2], letter.position.y]);
          if (f === 45) peace = hands.visible;
          frames.push(s.frame);
          lastFrame = f;
          step(f < 60 ? 1 : 0, f === 15 ? 0x8000 : 0);
          // Allow cached Web Audio samples queued by this physics tick to start.
          await Promise.resolve();
        }
      } finally {
        AudioBufferSourceNode.prototype.start = startSound;
      }
      const falling = game.pose.action === 0x08c && game.pose.airborne;
      for (let i = 0; i < 150 && game.pose.airborne; i++) step();
      for (let i = 0; i < 4; i++) step();
      const landed = game.pose;
      // Stay on the lawn through the 30-tick impact recovery. Warping would reset Mario's state.
      for (let i = 4; i < 30; i++) step();
      const takeoffY = game.pose.position[1];
      let jumpHeight = 0;
      for (let i = 0; i < 35; i++) {
        step(0, i < 12 ? 0x8000 : 0);
        jumpHeight = Math.max(jumpHeight, game.pose.position[1] - takeoffY);
      }
      // Head southwest across open grass, clear of the stair rail in front of the tower.
      step(-1, 0, Math.PI / 4 - game.yaw);
      let peakRunSpeed = 0;
      for (let i = 0; i < 40; i++) {
        step(-1);
        peakRunSpeed = Math.max(peakRunSpeed, game.pose.speed);
      }
      game.warp(home[0], home[2], 0, home[1], 0.3);
      game.camera();
      const spread = a => Math.max(...a) - Math.min(...a);
      return { missed, contactAction, sameLetter, peace, falling, played, jumpHeight, peakRunSpeed, voiceLength: voice.duration, release: lastFrame + 1,
        hover: spread(heights), animationFrames: new Set(frames).size, orbit: [0, 1, 2].map(i => spread(orbit.map(p => p[i]))),
        drop: heights[0] - landed.position[1], landed: !landed.airborne && Math.abs(landed.position[1] - landed.floor) < 0.08,
        onLawn: landed.position[2] > 261.7, collected: !letter.parent && !letter.visible && east.parent === tower && east.visible };
    }, wing);
    const detail = JSON.stringify(result);
    assert.ok(result.missed && result.sameLetter && result.collected && result.peace && result.falling, detail);
    assert.equal(result.contactAction, wing ? 0x099 : 0x098, detail);
    assert.ok(result.hover < 0.005 && result.animationFrames >= 60 && result.orbit.every(n => n > 1), detail);
    assert.ok(result.landed && result.onLawn && result.drop > 25, detail);
    assert.ok(result.jumpHeight > 2 && result.peakRunSpeed > 28, detail);
    if (!wing) {
      assert.deepEqual(result.played, [{ frame: 42, voice: true }]);
      assert.ok(Math.abs((result.release - 42) / 30 - result.voiceLength - 1) < 1 / 30, detail);
    }
    console.log(wing ? 'Collected the front-facing T in Wing Cap flight and landed on the lawn.' :
      'Collected the lawn T with a cannon shot, orbited the original sign, and checked the dance, single voice cue and timed fall.');
  } finally {
    if (enableAudio) await audio.click();
  }
}
