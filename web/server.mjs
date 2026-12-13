import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const WEB_DIR = path.dirname(__filename);
const REPO_DIR = path.resolve(WEB_DIR, '..');
const ROM_DIR = path.join(REPO_DIR, 'rom');
const WEB_BUILD_DIR = path.join(WEB_DIR, 'build', 'us_web');
const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 3001);

// Verified vanilla Super Mario 64 ROM hashes specified by sm64coopdx (src/pc/rom_checker.cpp & sm64.us.sha1)
const VERIFIED_ROM_MD5 = new Set([
  '20b854b239203baf6c961b850a4a51a2', // Vanilla US .z64
]);
const VERIFIED_ROM_SHA1 = new Set([
  '9bef1128717f958171a4afac3ed78ee2bb4e86ce', // Vanilla US .z64
]);

let cachedVerifiedRom = null; // { filePath, mtimeMs, size, bufferOrNull }

function hashBuffer(buf) {
  const md5 = crypto.createHash('md5').update(buf).digest('hex');
  const sha1 = crypto.createHash('sha1').update(buf).digest('hex');
  return { md5, sha1 };
}

function isVerifiedZ64Buffer(buf) {
  const { md5, sha1 } = hashBuffer(buf);
  return VERIFIED_ROM_MD5.has(md5) || VERIFIED_ROM_SHA1.has(sha1);
}

// Convert .v64 (16-bit byte-swapped) or .n64 (32-bit little-endian) to big-endian .z64 if needed
function tryNormalizeRomEndianness(raw) {
  if (raw.length < 4) return null;
  // .z64 magic: 80 37 12 40
  if (raw[0] === 0x80 && raw[1] === 0x37 && raw[2] === 0x12 && raw[3] === 0x40) {
    return isVerifiedZ64Buffer(raw) ? { fileDirect: true, buffer: null } : null;
  }
  // .v64 magic: 37 80 40 12 (swap pairs)
  if (raw[0] === 0x37 && raw[1] === 0x80 && raw[2] === 0x40 && raw[3] === 0x12) {
    const out = Buffer.allocUnsafe(raw.length);
    for (let i = 0; i + 1 < raw.length; i += 2) {
      out[i] = raw[i + 1];
      out[i + 1] = raw[i];
    }
    return isVerifiedZ64Buffer(out) ? { fileDirect: false, buffer: out } : null;
  }
  // .n64 magic: 40 12 37 80 (swap 32-bit words)
  if (raw[0] === 0x40 && raw[1] === 0x12 && raw[2] === 0x37 && raw[3] === 0x80) {
    const out = Buffer.allocUnsafe(raw.length);
    for (let i = 0; i + 3 < raw.length; i += 4) {
      out[i] = raw[i + 3];
      out[i + 1] = raw[i + 2];
      out[i + 2] = raw[i + 1];
      out[i + 3] = raw[i];
    }
    return isVerifiedZ64Buffer(out) ? { fileDirect: false, buffer: out } : null;
  }
  return isVerifiedZ64Buffer(raw) ? { fileDirect: true, buffer: null } : null;
}

function resolveVerifiedRom() {
  if (cachedVerifiedRom) {
    try {
      const st = fs.statSync(cachedVerifiedRom.filePath);
      if (st.isFile() && st.mtimeMs === cachedVerifiedRom.mtimeMs && st.size === cachedVerifiedRom.size) {
        return cachedVerifiedRom;
      }
    } catch (_) {
      cachedVerifiedRom = null;
    }
  }

  if (!fs.existsSync(ROM_DIR)) return null;
  let entries = [];
  try {
    entries = fs.readdirSync(ROM_DIR, { withFileTypes: true });
  } catch (_) {
    return null;
  }

  // Prefer 8 MB files first, then check any remaining regular files in sm64coopdx/rom/
  const candidates = [];
  for (const ent of entries) {
    if (!ent.isFile()) continue;
    if (ent.name.startsWith('.') || ent.name.toLowerCase().endsWith('.md')) continue;
    const fp = path.join(ROM_DIR, ent.name);
    try {
      const st = fs.statSync(fp);
      candidates.push({ fp, st });
    } catch (_) {}
  }
  candidates.sort((a, b) => Number(b.st.size === 8388608) - Number(a.st.size === 8388608));

  for (const { fp, st } of candidates) {
    if (st.size < 1024 * 1024 || st.size > 64 * 1024 * 1024) continue;
    try {
      const raw = fs.readFileSync(fp);
      const norm = tryNormalizeRomEndianness(raw);
      if (norm) {
        cachedVerifiedRom = {
          filePath: fp,
          mtimeMs: st.mtimeMs,
          size: st.size,
          buffer: norm.buffer,
        };
        logLine(`Verified SM64 ROM in rom/: ${path.basename(fp)} (${st.size} bytes)`);
        return cachedVerifiedRom;
      }
    } catch (_) {}
  }
  return null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ini': 'text/plain; charset=utf-8',
  '.bin': 'application/octet-stream',
  '.z64': 'application/octet-stream',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function logLine(msg) {
  console.log(`[${new Date().toISOString()}] ${msg}`);
}

function streamFile(req, res, filePath, contentType) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      logLine(`404 ${req.method} ${req.url} -> missing ${filePath}`);
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const gzPath = filePath + '.gz';
    let servePath = filePath;
    let serveSize = stat.size;
    let isGzip = false;

    if (acceptEncoding.includes('gzip') && fs.existsSync(gzPath)) {
      try {
        const gzStat = fs.statSync(gzPath);
        if (gzStat.isFile() && gzStat.mtimeMs >= stat.mtimeMs) {
          servePath = gzPath;
          serveSize = gzStat.size;
          isGzip = true;
        }
      } catch (_) {}
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', serveSize);
    res.setHeader('X-Uncompressed-Length', stat.size);
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Length, X-Uncompressed-Length');
    if (isGzip) {
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
    }

    if (req.method === 'HEAD') {
      res.writeHead(200);
      res.end();
      return;
    }

    res.writeHead(200);
    const stream = fs.createReadStream(servePath);
    const cleanup = () => {
      if (!stream.destroyed) stream.destroy();
    };
    res.on('close', cleanup);
    res.on('error', cleanup);
    stream.on('error', (e) => {
      logLine(`Stream error for ${servePath}: ${e.message}`);
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    stream.pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(urlObj.pathname);
  const clientIp = req.socket.remoteAddress || 'unknown';

  if (pathname === '/api/client-log' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      if (body.length < 8192) body += chunk;
    });
    req.on('end', () => {
      logLine(`[CLIENT ${clientIp}] ${body}`);
      res.writeHead(204, { 'Access-Control-Allow-Origin': '*' });
      res.end();
    });
    return;
  }

  logLine(`[HTTP ${clientIp}] ${req.method} ${pathname} (${req.headers['user-agent'] || 'no-ua'})`);

  if (pathname === '/api/health') {
    const romInfo = resolveVerifiedRom();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      ok: true,
      level: 'Georgia Tech Campus (1:1 GT Simulator)',
      romAvailable: Boolean(romInfo),
      romFile: romInfo ? path.relative(REPO_DIR, romInfo.filePath) : null,
      campusAssetAvailable: fs.existsSync(path.join(REPO_DIR, 'assets', 'gt_campus_custom.bin')),
      wasmAvailable: fs.existsSync(path.join(WEB_BUILD_DIR, 'sm64coopdx.wasm')),
    }));
    return;
  }

  // Stream verified SM64 ROM from sm64coopdx/rom/<verified_rom_file>
  if (pathname === '/api/rom') {
    const romInfo = resolveVerifiedRom();
    if (!romInfo) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('No verified Super Mario 64 US ROM found in sm64coopdx/rom/');
      return;
    }
    if (romInfo.buffer) {
      res.writeHead(200, {
        'Content-Type': 'application/octet-stream',
        'Content-Length': romInfo.buffer.length,
        'X-Uncompressed-Length': romInfo.buffer.length,
        'Cache-Control': 'no-cache',
        'Access-Control-Allow-Origin': '*',
      });
      if (req.method === 'HEAD') res.end();
      else res.end(romInfo.buffer);
      return;
    }
    streamFile(req, res, romInfo.filePath, 'application/octet-stream');
    return;
  }

  // Serve custom Georgia Tech Campus binary pack from sm64coopdx/assets/gt_campus_custom.bin
  if (pathname === '/assets/gt_campus_custom.bin') {
    streamFile(req, res, path.join(REPO_DIR, 'assets', 'gt_campus_custom.bin'), 'application/octet-stream');
    return;
  }

  // Serve language INI directly from sm64coopdx/lang/
  if (pathname.startsWith('/lang/')) {
    const langRel = pathname.slice('/lang/'.length);
    const repoLangDir = path.join(REPO_DIR, 'lang');
    const safeLangPath = path.normalize(path.join(repoLangDir, langRel));
    if (!safeLangPath.startsWith(repoLangDir)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }
    streamFile(req, res, safeLangPath, 'text/plain; charset=utf-8');
    return;
  }

  // Serve WebAssembly build artifacts from sm64coopdx/web/build/us_web/
  if (pathname === '/sm64coopdx.js' || pathname === '/sm64coopdx.wasm') {
    const buildArtifact = path.join(WEB_BUILD_DIR, pathname.slice(1));
    const mime = MIME_TYPES[path.extname(buildArtifact).toLowerCase()] || 'application/octet-stream';
    streamFile(req, res, buildArtifact, mime);
    return;
  }

  if (pathname === '/') pathname = '/index.html';

  const safePath = path.normalize(path.join(WEB_DIR, pathname));
  if (!safePath.startsWith(WEB_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden');
    return;
  }

  const ext = path.extname(safePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  streamFile(req, res, safePath, mime);
});

resolveVerifiedRom();

const onListening = () => {
  logLine(`[SM64 x GT Simulator] Web server listening on http://${HOST}:${PORT}`);
};

server.listen(PORT, HOST, onListening);
