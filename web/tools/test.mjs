// End-to-end checks use a loopback-only Vite instance and the real WASM module.
import { chromium } from 'playwright'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'

const git = (args, opts = {}) => execFileSync('git', args, { cwd: '..', encoding: 'utf8', ...opts })
const paths = Object.keys(JSON.parse(readFileSync('../assets.json'))).filter((s) => !s.startsWith('@'))
for (const f of readdirSync('build', { recursive: true })) paths.push('web/build/' + f)
paths.push(
  'baserom.us.z64',
  'rom/any-filename',
  'web/.cache/osm.json',
  'build/us_pc/sm64coopdx',
  'web/public/local/sounds.json',
  'web/public/local/player.json',
  'web/public/local/hud.json',
  'web/dist/local/game.wasm',
  'web/build/anim.h',
  'web/build/test.png',
  ...['z64', 'n64', 'v64', 'rom', 'wasm'].flatMap((ext) => [
    'test.' + ext,
    'web/test.' + ext.toUpperCase(),
  ]),
)
const campus = ['campus.json', 'terrain.dat', 'base.webp', 'plan.webp']
for (let i = 0; i < 140; i++) campus.push(i + '.webp')
for (const f of campus) {
  assert.ok(
    readFileSync('public/gt/' + f).equals(readFileSync('build/gt/' + f)),
    'Stale campus file ' + f,
  )
}
const shared = campus.map((f) => 'web/public/gt/' + f)
shared.push('web/index.html', 'web/public/texture.png', 'web/public/sound.wav', 'web/public/level.bin')
const ignored = new Set(
  git(['check-ignore', '--no-index', '--stdin'], { input: [...paths, ...shared].join('\n') })
    .trim()
    .split('\n'),
)
assert.deepEqual(
  paths.filter((s) => !ignored.has(s)),
  [],
)
assert.deepEqual(
  shared.filter((s) => ignored.has(s)),
  [],
)
assert.equal(
  git([
    'ls-files',
    '--',
    'rom',
    'web/dist',
    'web/public/local',
    'web/build',
    'web/.cache',
    'web/node_modules',
  ]).trim(),
  '',
)
console.log('All 144 campus files are shareable. Git excludes ROMs, game exports and web builds.')

const server = await createServer({
  server: { host: '127.0.0.1', port: 39106, hmr: false },
  logLevel: 'error',
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'] })
  const errors = []
  async function open(options) {
    const page = await browser.newPage(options)
    page.on('pageerror', (err) => errors.push(String(err)))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
    })
    await page.goto(server.resolvedUrls.local[0])
    await page.waitForSelector('#hud:not([hidden])', { timeout: 60000 })
    return page
  }
  const page = await open({ viewport: { width: 800, height: 520 } })
  const result = await page.evaluate(async () => {
    const { destinations } = await import('/src/explore.js')
    const { world, game, travel, items, renderer } = debugCampus
    const check = (ok, message) => {
      if (!ok) throw Error(message)
    }
    // Approximate connectivity on a meter grid, allowing short jumps over
    // furniture and fences. Catch disconnected spawns even if travel works.
    const width = 2801,
      count = width * 2001
    const index = (x, z) => (1000 + Math.round(z)) * width + 1400 + Math.round(x)
    const ground = new Float32Array(count),
      open = new Uint8Array(count)
    const queue = new Int32Array(count),
      hit = []
    for (let z = -993; z <= 993; z++) {
      for (let x = -1393; x <= 1393; x++) {
        const i = index(x, z),
          y = world.height(x, z)
        if (world.floor(x, 250, z) > y + 1.8 || world.push(x, y + 1.8, z, 0.38, hit)) continue
        ground[i] = y
        open[i] = 1
      }
    }
    let size = 1
    queue[0] = index(destinations[0][1], destinations[0][2])
    open[queue[0]] = 2
    for (let read = 0; read < size; read++) {
      const i = queue[read]
      for (const j of [i - width, i + width, i - 1, i + 1]) {
        if (open[j] !== 1 || Math.abs(ground[i] - ground[j]) > 1.25) continue
        open[j] = 2
        queue[size++] = j
      }
    }
    for (const {
      mesh: { position: p },
      h,
    } of items.stars) {
      check(open[index(p.x, p.z)] === 2, 'Isolated star at ' + p.x + ', ' + p.z)
      check(
        Math.abs(world.height(p.x, p.z) - h) < 0.1 && !world.push(p.x, h + 0.7, p.z, 0.4, []),
        'Obstructed star',
      )
    }
    for (const row of destinations) {
      travel(...row)
      const [name, x, z, a] = row
      check(open[index(x, z)] === 2, name + ' is disconnected from campus')
      let s = debugCampus.state
      check(Math.hypot(s[0] / 100 - x, s[2] / 100 - z) < 2, name + ' has an obstructed start')
      for (let i = 0; i < 50; i++) s = game.tick(0, 1, a, 0)
      check(Math.hypot(s[0] / 100 - x, s[2] / 100 - z) > 9, name + ' has no clear approach')
    }
    travel('Stair test', 213, 532, 0)
    let state
    for (let i = 0; i < 260; i++) state = game.tick(0, 1, 0, 0)
    check(state[1] > 1500 && state[2] > 46300 && state[2] < 46700, 'Stairs or tower collision failed')
    const actions = [
      ['jump', (i) => [0, i > 2 && i < 21 ? 32768 : 0], 77],
      ['long jump', (i) => [1, i >= 41 && i < 52 ? 40960 : i >= 38 && i < 52 ? 8192 : 0], 19],
      ['dive', (i) => [1, i === 46 ? 16384 : 0], 136],
      ['punch', (i) => [0, i > 3 && i < 8 ? 16384 : 0], 103],
      ['ground pound', (i) => [0, i < 10 ? 32768 : i === 14 ? 8192 : 0], 60],
      ['crouch', (i) => [0, i > 4 && i < 48 ? 8192 : 0], 152],
    ]
    for (const [name, input, anim] of actions) {
      game.reset(-30, 0.7, 230, 0)
      const animations = new Set()
      let high = 0
      for (let i = 0; i < 90; i++) {
        const [stick, buttons] = input(i)
        state = game.tick(0, stick, 0, buttons)
        check(state.every(Number.isFinite), 'Nonfinite pose in ' + name)
        high = Math.max(high, state[1])
        animations.add(state[17])
      }
      check(animations.has(anim), 'Missing ' + name + ' animation')
      if (name === 'jump') check(high > 290 && state[1] === 70, 'Jump/landing failed')
    }
    travel(...destinations[0])
    return {
      starts: destinations.length,
      stars: items.stars.length,
      actions: actions.length,
      draws: renderer.info.render.calls,
    }
  })
  console.log('WASM, scenery and collision checks passed', result)
  await page.keyboard.press('m')
  await page.locator('#locations input').fill('Bobby Dodd')
  await page.locator('#locations button').first().click()
  await page.waitForFunction(() => debugCampus.state[0] === 38300)
  await page.keyboard.down('w')
  await page.waitForFunction(() => debugCampus.state[2] < 46800)
  await page.keyboard.up('w')
  await page.keyboard.down('Space')
  await page.waitForFunction(() => debugCampus.state[1] > debugCampus.state[15] + 55)
  await page.keyboard.up('Space')
  await page.keyboard.press('c')
  await page.waitForFunction(() => debugCampus.camera.position.y > 80)
  await page.keyboard.press('v')
  assert.equal(await page.evaluate(() => debugCampus.audio.enabled), false)
  await page.keyboard.press('v')
  assert.equal(await page.evaluate(() => debugCampus.audio.ctx.state), 'running')
  await page.keyboard.press('h')
  assert.equal(await page.locator('#controls').isVisible(), true)
  await page.keyboard.press('Escape')
  await page.close()
  const phone = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  await phone.tap('#map')
  assert.equal(await phone.locator('#atlas').isVisible(), true)
  await phone.tap('#atlas [data-close]')
  await phone.locator('#atlas').waitFor({ state: 'hidden' })
  // A short tap can finish its entire jump before Playwright returns from tap()
  // when Chromium is rendering in software. Observe every simulation tick.
  await phone.evaluate(() => {
    const game = debugCampus.game
    const tick = game.tick.bind(game)
    window.touchJumpHeight = 0
    game.tick = (...args) => {
      const s = tick(...args)
      window.touchJumpHeight = Math.max(window.touchJumpHeight, s[1] - s[15])
      return s
    }
  })
  await phone.tap('button[data-key="Space"]')
  await phone.waitForFunction(() => window.touchJumpHeight > 15)
  assert.deepEqual(errors, [])
  console.log('Keyboard, map, search, camera, audio and touch tests passed.')
} finally {
  await browser?.close()
  await server.close()
}
