// Photograph the actual map and animated Mario with a title-screen camera.
import { chromium } from "playwright";
import fs from "node:fs/promises";
import { listen } from "../serve.mjs";
const local = process.argv[2] ? null : await listen("127.0.0.1", 0);
const url = process.argv[2] || "http://127.0.0.1:" + local.address().port;
const browser = await chromium.launch({
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1600, height: 900 },
  });
  await page.addInitScript(() => (window.campusPhoto = true));
  page.on("pageerror", (e) => console.error(e));
  await page.goto(url);
  await page.waitForFunction(() => !!window.campus, {}, { timeout: 240000 });
  const pictures = await page.evaluate(() => {
    const { ctx, mario } = campus,
      T = ctx.THREE;
    // A running single jump supplies the lifted knee and raised fist.
    for (let i = 0; i < 24; i++) mario.step(0, 1, 32768, i >= 16 ? 32768 : 0);
    const eye = new T.Vector3(170, 70, 331),
      target = new T.Vector3(252, 36, 236);
    rb.cam(...eye.toArray(), ...target.toArray());
    const dir = target.clone().sub(eye).normalize(),
      right = new T.Vector3()
        .crossVectors(dir, new T.Vector3(0, 1, 0))
        .normalize(),
      up = new T.Vector3().crossVectors(right, dir).normalize();
    const pose = mario.pose;
    pose[3] = 0;
    pose[4] = (Math.atan2(-dir.x, -dir.z) * 32768) / Math.PI - 4200;
    pose[5] = 0;
    pose[23] = 1; // open eyes for the still photograph
    const p = mario.buffers[0];
    mario.actor.HEAPF32.set(pose, p / 4);
    const n = mario.actor._actor_render() * 3;
    mario.attributes.forEach((a, i) => {
      let k = mario.buffers[i + 1] / 4;
      a.array.set(mario.actor.HEAPF32.subarray(k, k + n * a.itemSize));
      a.needsUpdate = true;
    });
    mario.geo.setDrawRange(0, n);
    mario.shadow.visible = false;
    ctx.clock.hour = 15.6;
    function photograph(width, height, distance, side, lift) {
      const feet = eye
        .clone()
        .addScaledVector(dir, distance)
        .addScaledVector(right, side)
        .addScaledVector(up, lift);
      mario.mesh.position.copy(feet);
      mario.mesh.updateMatrixWorld(true);
      ctx.avatar.pos.copy(feet);
      ctx.camera.aspect = width / height;
      ctx.camera.updateProjectionMatrix();
      ctx.renderer.setDrawingBufferSize(width, height, 1);
      rb.frames(1);
      return ctx.canvas.toDataURL("image/webp", 0.94).split(",")[1];
    }
    return {
      "cover.webp": photograph(1600, 900, 3.15, 1.36, -0.87),
      "cover-portrait.webp": photograph(780, 1440, 5.8, 0.73, 0.55),
    };
  });
  for (const [name, data] of Object.entries(pictures)) {
    await fs.writeFile(
      new URL("../build/public/" + name, import.meta.url),
      Buffer.from(data, "base64"),
    );
  }
} finally {
  await browser.close();
  local?.closeAllConnections();
  local?.close();
}
