#!/usr/bin/env node
/**
 * Super Mario 64 — Georgia Tech Campus Web Server
 *
 * Serves the web frontend from sm64coopdx/web, the compiled WebAssembly build from
 * sm64coopdx/web/build, repo language/palette files from sm64coopdx/{lang,palettes},
 * and verifies + streams a vanilla Super Mario 64 ROM from sm64coopdx/rom/ matching
 * the official MD5 hashes specified in src/pc/rom_checker.cpp.
 *
 * Listens on 0.0.0.0:3003 (playable at http://0.0.0.0:3003).
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR   = __dirname;
const REPO_DIR  = path.resolve(WEB_DIR, '..');
const BUILD_DIR = path.join(WEB_DIR, 'build');
const ROM_DIR   = path.join(REPO_DIR, 'rom');
const LANG_DIR  = path.join(REPO_DIR, 'lang');
const PAL_DIR   = path.join(REPO_DIR, 'palettes');

const PORT = parseInt(process.env.PORT || '3003', 10);
const HOST = process.env.HOST || '0.0.0.0';

// Verified vanilla SM64 ROM MD5 hashes from src/pc/rom_checker.cpp (sVanillaMD5)
const VERIFIED_ROM_MD5S = new Map([
  ['20b854b239203baf6c961b850a4a51a2', 'us'],
]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.bin':  'application/octet-stream',
  '.ini':  'text/plain; charset=utf-8',
  '.png':  'image/png',
  '.svg':  'image/svg+xml',
  '.ico':  'image/svg+xml',
};

const FAVICON_SVG = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#003057"/><text x="32" y="43" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="30" fill="#EAAA00">GT</text></svg>'
);

const COMPRESSIBLE = new Set(['.wasm', '.bin', '.js', '.json', '.css', '.html', '.ini']);
const gzipCache = new Map(); // absPath -> { mtimeMs, rawSize, gzBuf }
let romCache = null; // { filePath, mtimeMs, md5, region, buf }

function getGzipped(absPath, stat) {
  const cached = gzipCache.get(absPath);
  if (cached && cached.mtimeMs === stat.mtimeMs) return cached;
  const raw = fs.readFileSync(absPath);
  const gzBuf = zlib.gzipSync(raw, { level: 6 });
  const entry = { mtimeMs: stat.mtimeMs, rawSize: raw.length, gzBuf };
  gzipCache.set(absPath, entry);
  return entry;
}

// Normalize .z64 / .v64 / .n64 ROM buffer to big-endian .z64 (0x80 0x37 0x12 0x40)
function normalizeRomToZ64(raw) {
  if (raw.length < 4) return raw;
  const b0 = raw[0], b1 = raw[1], b2 = raw[2], b3 = raw[3];
  if (b0 === 0x80 && b1 === 0x37 && b2 === 0x12 && b3 === 0x40) {
    return raw; // already big-endian .z64
  }
  const out = Buffer.allocUnsafe(raw.length);
  if (b0 === 0x37 && b1 === 0x80 && b2 === 0x40 && b3 === 0x12) {
    // byte-swapped .v64 -> swap every 2 bytes
    for (let i = 0; i + 1 < raw.length; i += 2) {
      out[i] = raw[i + 1];
      out[i + 1] = raw[i];
    }
    return out;
  }
  if (b0 === 0x40 && b1 === 0x12 && b2 === 0x37 && b3 === 0x80) {
    // little-endian .n64 -> reverse every 4 bytes
    for (let i = 0; i + 3 < raw.length; i += 4) {
      out[i] = raw[i + 3];
      out[i + 1] = raw[i + 2];
      out[i + 2] = raw[i + 1];
      out[i + 3] = raw[i];
    }
    return out;
  }
  return raw;
}

function findVerifiedRom() {
  if (romCache && fs.existsSync(romCache.filePath)) {
    const st = fs.statSync(romCache.filePath);
    if (st.mtimeMs === romCache.mtimeMs) return romCache;
  }
  romCache = null;
  if (!fs.existsSync(ROM_DIR)) return null;

  const entries = fs.readdirSync(ROM_DIR).sort();
  for (const name of entries) {
    const filePath = path.join(ROM_DIR, name);
    let st;
    try { st = fs.statSync(filePath); } catch { continue; }
    if (!st.isFile() || st.size < 4 * 1024 * 1024 || st.size > 32 * 1024 * 1024) continue;
    const raw = fs.readFileSync(filePath);
    const z64 = normalizeRomToZ64(raw);
    const md5 = crypto.createHash('md5').update(z64).digest('hex');
    const region = VERIFIED_ROM_MD5S.get(md5);
    if (region) {
      romCache = { filePath, name, mtimeMs: st.mtimeMs, md5, region, buf: z64 };
      return romCache;
    }
  }
  return null;
}

function serveFile(req, res, absPath) {
  if (!fs.existsSync(absPath) || fs.statSync(absPath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
    return;
  }
  const stat = fs.statSync(absPath);
  const ext = path.extname(absPath).toLowerCase();
  const mime = MIME[ext] || 'application/octet-stream';
  const acceptGzip = /\bgzip\b/i.test(req.headers['accept-encoding'] || '');
  const noCache = ext === '.html' || ext === '.js' || ext === '.css';
  const cacheControl = noCache ? 'no-cache' : 'public, max-age=300';

  if (acceptGzip && COMPRESSIBLE.has(ext) && stat.size > 4096) {
    try {
      const entry = getGzipped(absPath, stat);
      res.writeHead(200, {
        'Content-Type': mime,
        'Content-Encoding': 'gzip',
        'Content-Length': entry.gzBuf.length,
        'X-Uncompressed-Length': entry.rawSize,
        'Vary': 'Accept-Encoding',
        'Cache-Control': cacheControl,
      });
      if (req.method === 'HEAD') { res.end(); return; }
      res.end(entry.gzBuf);
      return;
    } catch {
      // Fallback to raw stream below
    }
  }

  res.writeHead(200, {
    'Content-Type': mime,
    'Content-Length': stat.size,
    'Cache-Control': cacheControl,
  });
  if (req.method === 'HEAD') { res.end(); return; }
  fs.createReadStream(absPath).pipe(res);
}

const server = http.createServer((req, res) => {
  const remote = req.socket?.remoteAddress || '?';
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  let reqPath = decodeURIComponent(urlObj.pathname);

  if (reqPath !== '/api/client-log') {
    console.log(`[REQ ${new Date().toISOString()}] ${remote} ${req.method} ${reqPath}`);
  }

  // Client diagnostic log endpoint
  if (reqPath === '/api/client-log' && req.method === 'POST') {
    let body = '';
    req.on('data', (c) => { if (body.length < 4096) body += c; });
    req.on('end', () => {
      console.log(`[CLIENT ${remote}] ${body}`);
      res.writeHead(204);
      res.end();
    });
    return;
  }

  // Inline GT crest favicon
  if (reqPath === '/favicon.ico') {
    res.writeHead(200, { 'Content-Type': 'image/svg+xml', 'Content-Length': FAVICON_SVG.length, 'Cache-Control': 'public, max-age=86400' });
    res.end(FAVICON_SVG);
    return;
  }

  // Serve verified SM64 ROM from sm64coopdx/rom/
  if (reqPath === '/rom/sm64.z64') {
    const rom = findVerifiedRom();
    if (!rom) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('No verified vanilla SM64 US ROM found in sm64coopdx/rom/; use local ROM picker.');
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'application/octet-stream',
      'Content-Length': rom.buf.length,
      'Cache-Control': 'public, max-age=3600',
    });
    if (req.method === 'HEAD') { res.end(); return; }
    res.end(rom.buf);
    return;
  }

  // Serve compiled WebAssembly runtime directly from sm64coopdx/web/build/
  if (reqPath === '/sm64coopdx.js' || reqPath === '/sm64coopdx.wasm') {
    serveFile(req, res, path.join(BUILD_DIR, path.basename(reqPath)));
    return;
  }

  // Serve repo language files directly from sm64coopdx/lang/
  if (reqPath.startsWith('/lang/')) {
    const rel = reqPath.slice('/lang/'.length);
    const abs = path.resolve(LANG_DIR, rel);
    if (!abs.startsWith(LANG_DIR + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('Forbidden');
      return;
    }
    serveFile(req, res, abs);
    return;
  }

  // Serve repo palette files directly from sm64coopdx/palettes/
  if (reqPath === '/palettes/list.json') {
    let files = [];
    if (fs.existsSync(PAL_DIR)) {
      files = fs.readdirSync(PAL_DIR).filter((f) => f.endsWith('.ini'));
    }
    const body = JSON.stringify(files);
    res.writeHead(200, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) });
    res.end(body);
    return;
  }
  if (reqPath.startsWith('/palettes/')) {
    const rel = reqPath.slice('/palettes/'.length);
    const abs = path.resolve(PAL_DIR, rel);
    if (!abs.startsWith(PAL_DIR + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('Forbidden');
      return;
    }
    serveFile(req, res, abs);
    return;
  }

  if (reqPath === '/') reqPath = '/index.html';

  // Block direct access to intermediate build artifacts inside web/build/
  if (reqPath === '/build' || reqPath.startsWith('/build/')) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  const absPath = path.resolve(WEB_DIR, '.' + reqPath);
  if (!absPath.startsWith(WEB_DIR + path.sep) && absPath !== WEB_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  serveFile(req, res, absPath);
});

server.on('error', (err) => {
  console.error('[GT SM64 Web] Server error:', err);
});

server.listen(PORT, HOST, () => {
  const rom = findVerifiedRom();
  console.log(`[GT SM64 Web] Serving ${WEB_DIR} (WASM from ${BUILD_DIR}) on http://${HOST}:${PORT}`);
  if (rom) {
    console.log(`[GT SM64 Web] Verified ROM in ${ROM_DIR}: ${rom.name} (${rom.region}, md5=${rom.md5})`);
  } else {
    console.log(`[GT SM64 Web] No verified SM64 US ROM found in ${ROM_DIR} (place sm64.us.z64 there or use browser ROM picker)`);
  }
  setImmediate(() => {
    for (const p of [
      path.join(BUILD_DIR, 'sm64coopdx.wasm'),
      path.join(WEB_DIR, 'assets/gt_campus_gfx.bin'),
      path.join(WEB_DIR, 'assets/gt_campus_col.bin'),
    ]) {
      if (fs.existsSync(p)) {
        const t0 = Date.now();
        const e = getGzipped(p, fs.statSync(p));
        console.log(`[GT SM64 Web] Pre-compressed ${path.relative(REPO_DIR, p)}: ${(e.rawSize/1e6).toFixed(1)} MB -> ${(e.gzBuf.length/1e6).toFixed(1)} MB (${Date.now()-t0}ms)`);
      }
    }
  });
});
