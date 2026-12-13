// Drive the public game controls and exercise streaming on the hosted build.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://127.0.0.1:3005/";
const wait = { timeout: 240000 };
const browser = await chromium.launch({
  args: [
    "--no-sandbox",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1072, height: 690 },
  });
  const errors = [],
    outside = new Set();
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("response", (res) => {
    if (res.status() >= 400) errors.push(res.status() + " " + res.url());
  });
  page.on("request", (req) => {
    if (
      /^https?:/.test(req.url()) &&
      new URL(req.url()).origin !== new URL(base).origin
    )
      outside.add(req.url());
  });
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Enter campus" }).click();
  await page.waitForFunction(() => window.campus?.playing, null, wait);
  const start = await page.evaluate(() => campus.mario.position.toArray());
  await page.keyboard.down("w");
  await page.waitForFunction(
    (p) => campus.mario.position.distanceTo(new rb.THREE.Vector3(...p)) > 2,
    start,
    wait,
  );
  await page.keyboard.down("Space");
  await page.waitForFunction(
    () => campus.mario.position.y - campus.mario.floor > 0.4,
    null,
    wait,
  );
  await page.keyboard.up("Space");
  await page.keyboard.up("w");
  await page.keyboard.press("m");
  await page.getByRole("searchbox").fill("Tech Tower");
  await page.locator("#places button").first().click();
  await page.getByRole("button", { name: "Travel here" }).click();
  await page.waitForFunction(
    () => Math.abs(campus.mario.position.x - 243) < 4,
    null,
    wait,
  );

  // Start beside the authored door, then enter using the same F key as a player.
  await page.evaluate(() => {
    const { ctx, mario } = campus;
    const door = ctx.interiors.door("tech_tower");
    const x = door.x + Math.sin(door.yaw) * 0.9,
      z = door.z - Math.cos(door.yaw) * 0.9;
    const y = ctx.collide.groundAt(x, z, door.pos.y + 0.6);
    mario.spawn(x, y + 0.03, z, 0);
    ctx.interact.update();
  });
  await page.waitForFunction(
    () => campus.ctx.interact.current?.id.startsWith("interiors:tech_tower:"),
    null,
    wait,
  );
  await page.keyboard.press("f");
  await page.waitForFunction(
    () => campus.ctx.inside?.key === "tech_tower",
    null,
    wait,
  );
  await page.keyboard.press("Escape");
  await page.waitForSelector("#pause-panel:visible");

  const result = await page.evaluate(async () => {
    const { mario, ctx, map, relocate } = campus;
    const info = {
      landmarks: ctx.landmarks.size,
      buildings: ctx.world.buildings.length,
      roads: ctx.world.roads.length,
      km: [
        (ctx.terrain.xMax - ctx.terrain.x0) / 1000,
        (ctx.terrain.zMax - ctx.terrain.z0) / 1000,
      ],
      parked: !!ctx.scene.getObjectByName("wreck"),
      teamCars:
        !!ctx.layers.get("team_vehicles")?.geometry?.attributes?.position
          ?.count,
    };
    await rb.exit();
    const rows = [];
    for (const key of [
      "tech_green",
      "bobby_dodd",
      "west_village",
      "crc",
      "klaus",
      "tech_square",
      "fifth_street_bridge",
      "mccamish",
      "scc",
    ]) {
      relocate(map.places.find((p) => p.key === key));
      const from = mario.position.clone();
      let swaps = 0,
        air = false;
      for (let i = 0; i < 150; i++) {
        const prior = mario.collision.origin;
        mario.step(0, 1, 0, i >= 55 && i < 64 ? 32768 : 0);
        if (prior !== mario.collision.origin) swaps++;
        if (i > 55 && i < 85 && mario.position.y - mario.floor > 0.5)
          air = true;
      }
      rows.push({
        key,
        meters: mario.position.distanceTo(from),
        floor: mario.floor,
        swaps,
        air,
      });
    }
    const rooms = [];
    for (const { key } of rb.interiors()) {
      const ok = await rb.enter(key);
      if (!ok) {
        rooms.push({ key, ok: false });
        continue;
      }
      for (let j = 0; j < 12; j++) mario.step(0, 0, 0, 0);
      rooms.push({
        key,
        ok:
          Math.abs(mario.position.y - mario.floor) < 2 &&
          mario.geo.drawRange.count > 0,
      });
      await rb.exit();
    }
    const outdoors = [];
    for (const [key, { meta }] of ctx.landmarks) {
      if (!meta.anchor) continue;
      const point = map.places.find((p) => p.key === key);
      if (!point) continue;
      relocate(point);
      for (let j = 0; j < 6; j++) mario.step(0, 0, 0, 0);
      outdoors.push({
        key,
        ok:
          Number.isFinite(mario.position.y) &&
          Math.abs(mario.position.y - mario.floor) < 2,
      });
    }
    info.shapes = ctx.collide.count;
    const audio = mario.g._campus_audio(544) / 2;
    const peak = Math.max(...mario.g.HEAP16.subarray(audio, audio + 2176));
    return { info, rows, rooms, outdoors, peak, errors: ctx.errors };
  });
  console.log(result.info);
  console.table(result.rows);
  console.log(
    "Interiors tested",
    result.rooms.length,
    "outdoor landmark spawns tested",
    result.outdoors.length,
    "audio peak",
    result.peak,
  );
  assert(result.info.parked && result.info.teamCars);
  assert(result.rows.every((p) => p.air && p.floor > -100 && p.meters > 0.1));
  assert(result.rows.some((p) => p.swaps >= 2));
  assert.deepEqual(
    result.rooms.filter((p) => !p.ok),
    [],
  );
  assert.deepEqual(
    result.outdoors.filter((p) => !p.ok),
    [],
  );
  assert(result.peak > 0);
  assert.deepEqual([...outside], []);
  assert.deepEqual([...errors, ...result.errors], []);
  await page.getByRole("button", { name: "Title screen" }).click();
  await page.waitForSelector("#home:visible");
  console.log("Passed.");
} finally {
  await browser.close();
}
