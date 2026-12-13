// Serve the production directory only. Never expose .cache, the source tree or a cartridge.
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import { readFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { extname } from 'node:path'
const root = fileURLToPath(new URL('../build/', import.meta.url))
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
  '.json': 'application/json',
  '.dat': 'application/octet-stream',
}
const files = new Map()
for (const name of readdirSync(root, { recursive: true })) {
  if (name !== 'index.html' && !/^(assets|gt|local)\//.test(name)) continue
  const type = types[extname(name)]
  if (!type) continue
  const bytes = readFileSync(root + name)
  files.set('/' + name, { type, bytes, gzip: type === 'image/webp' ? null : gzipSync(bytes) })
}
for (const path of [
  '/index.html',
  '/gt/campus.json',
  '/local/game.wasm',
  '/local/player.json',
  '/local/hud.json',
  '/local/sounds.json',
]) {
  if (!files.has(path)) throw new Error('Incomplete web build. Run npm run build first.')
}
http
  .createServer((req, res) => {
    const path = req.url.split('?')[0]
    const file = files.get(path === '/' ? '/index.html' : path)
    if (!file || !['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(404)
      res.end()
      return
    }
    const compressed = file.gzip && /\bgzip\b/.test(req.headers['accept-encoding'] || '')
    const bytes = compressed ? file.gzip : file.bytes
    if (compressed) res.setHeader('Content-Encoding', 'gzip')
    res.writeHead(200, {
      'Content-Type': file.type,
      'Content-Length': bytes.length,
      'Cache-Control': path.startsWith('/assets/')
        ? 'private,max-age=31536000,immutable'
        : 'private,no-cache',
      Vary: 'Accept-Encoding',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    })
    res.end(req.method === 'HEAD' ? undefined : bytes)
  })
  .listen(+(process.env.PORT || 3008), process.env.HOST || '0.0.0.0', function () {
    console.log('Campus 64 listening on port', this.address().port)
  })
