import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { defaultSite } from '../server.mjs';
import { inBrowser } from './browser.mjs';
import { renderAtlas } from './atlas.mjs';

const { values } = parseArgs({
  options: { site: { type: 'string', default: defaultSite }, campus: { type: 'boolean' } },
});
const site = resolve(values.site);

async function campusArtwork(page) {
  const cover = await page.evaluate(async () => {
    const { loadScenery } = await import('/src/scenery.js');
    const ctx = await loadScenery(() => {});
    ctx.clock.paused = true;
    window.rb.hour(15.5);
    ctx.renderer.setDrawingBufferSize(innerWidth, innerHeight, 1);
    window.rb.cam(325, 45, 315, 224, 27, 240);
    window.rb.frames(1);
    return ctx.canvas.toDataURL('image/webp', 0.94).split(',')[1];
  });
  const lock = JSON.parse(await readFile(new URL('scenery.lock.json', import.meta.url), 'utf8'));
  const regionSource = await readFile(join(site, 'generated/scenery', lock.regionLoader), 'utf8');
  const prefix = '/generated/scenery/';
  const { image, locations } = await page.evaluate(renderAtlas, {
    codec: prefix + lock.worldCodec,
    files: Object.keys(lock.sha256)
      .filter((path) => /^data\/(eastside|downtown)\./.test(path))
      .map((path) => prefix + path),
    landmarks: [...regionSource.matchAll(/\{key:"((?:dt|es)_[^"]+)",load:\(\)=>import\("\.\/([^"]+)"\)/g)].map(
      ([, key, name]) => [key, prefix + 'js/' + name],
    ),
  });
  const output = join(site, 'campus');
  await Promise.all([
    writeFile(join(output, 'campus-cover.webp'), Buffer.from(cover, 'base64')),
    writeFile(join(output, 'atlas.webp'), Buffer.from(image, 'base64')),
    writeFile(join(output, 'locations.json'), JSON.stringify(locations)),
  ]);
}

async function marioArtwork(page) {
  const portrait = await page.evaluate(async () => {
    const { ctx, game } = await (await import('/src/app.js')).loadGame();
    const T = ctx.THREE;
    game.warp(0, 0, Math.PI);
    const input = { x: 0, y: 0, buttons: 0, taps: 0, lookX: 0, lookY: 0, zoom: 0 };
    for (let i = 0; i < 16; i++) {
      if (i === 3) input.buttons = 0x8000;
      game.update(1 / 30, input);
    }
    const scene = new T.Scene(),
      actor = game.root.clone(true);
    actor.position.set(0, 0, 0);
    actor.rotation.y = -0.42;
    scene.add(actor);
    scene.add(new T.HemisphereLight(0xfff8ef, 0xb5b0aa, 1.8));
    const sun = new T.DirectionalLight(0xffefd8, 1.75);
    sun.position.set(-4, 7, 5);
    scene.add(sun);
    const r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.setSize(760, 845, false);
    r.setClearColor(0, 0);
    const camera = new T.PerspectiveCamera(25, 760 / 845, 0.1, 40);
    const bounds = new T.Box3().setFromObject(actor, true),
      center = bounds.getCenter(new T.Vector3()),
      size = bounds.getSize(new T.Vector3());
    camera.position
      .copy(center)
      .add(new T.Vector3(0.22, 0.16, 1).normalize().multiplyScalar(Math.max(size.y, size.x / 0.9) * 2.75));
    camera.lookAt(center);
    r.render(scene, camera);
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 845;
    const paint = canvas.getContext('2d');
    paint.drawImage(r.domElement, 0, 0);
    const pixels = paint.getImageData(0, 0, 760, 845).data;
    let left = 760,
      top = 845,
      right = 0,
      bottom = 0;
    for (let y = 0; y < 845; y++)
      for (let x = 0; x < 760; x++)
        if (pixels[(y * 760 + x) * 4 + 3]) {
          left = Math.min(left, x);
          right = Math.max(right, x);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y);
        }
    canvas.width = right - left + 1;
    canvas.height = bottom - top + 1;
    paint.drawImage(r.domElement, -left, -top);
    r.dispose();
    return canvas.toDataURL('image/webp', 0.97).split(',')[1];
  });
  await writeFile(join(site, 'generated/mario-jump.webp'), Buffer.from(portrait, 'base64'));
}

await inBrowser(async (browser, url) => {
  const page = await browser.newPage({ viewport: { width: 1760, height: 1020 } });
  // Only the scenery module runs in the campus art renderer.
  if (values.campus)
    await page.route('**/src/app.js', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
  // The title normally requests the portrait that the build is about to create.
  await page.route('**/generated/mario-jump.webp', (route) => route.fulfill({ status: 204 }));
  await page.goto(url + (values.campus ? '?quality=full' : ''));
  if (values.campus) await campusArtwork(page);
  else await marioArtwork(page);
}, { site });
console.log(values.campus ? 'Rendered the campus cover, atlas and locations.' : 'Rendered the Mario portrait.');
