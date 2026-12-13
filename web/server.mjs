import http from 'http';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const ROM_DIR = path.join(REPO_ROOT, 'rom');
const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 3002);

// Verified vanilla US Super Mario 64 ROM hashes (matches src/pc/rom_checker.cpp & sm64.us.sha1)
const VERIFIED_US_MD5 = '20b854b239203baf6c961b850a4a51a2';
function loadExpectedSha1() {
    try {
        const txt = fs.readFileSync(path.join(REPO_ROOT, 'sm64.us.sha1'), 'utf8').trim();
        const sha1 = txt.split(/\s+/)[0]?.toLowerCase();
        if (sha1 && /^[0-9a-f]{40}$/.test(sha1)) return sha1;
    } catch (_) {}
    return '9bef1128717f958171a4afac3ed78ee2bb4e86ce';
}
const VERIFIED_US_SHA1 = loadExpectedSha1();

function findVerifiedRomPath() {
    if (!fs.existsSync(ROM_DIR)) return null;
    const entries = fs.readdirSync(ROM_DIR, { withFileTypes: true });
    for (const ent of entries) {
        if (!ent.isFile()) continue;
        const ext = path.extname(ent.name).toLowerCase();
        if (!['.z64', '.n64', '.v64', '.rom'].includes(ext)) continue;
        const full = path.join(ROM_DIR, ent.name);
        const buf = fs.readFileSync(full);
        const md5 = crypto.createHash('md5').update(buf).digest('hex');
        const sha1 = crypto.createHash('sha1').update(buf).digest('hex');
        if (md5 === VERIFIED_US_MD5 && sha1 === VERIFIED_US_SHA1) {
            return full;
        }
    }
    return null;
}

let cachedRomPath = findVerifiedRomPath();

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.wasm': 'application/wasm',
    '.data': 'application/octet-stream',
    '.bin': 'application/octet-stream',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.json': 'application/json; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
    const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);

    if (reqPath === '/rom/baserom.us.z64' || reqPath === '/rom/sm64.z64') {
        if (!cachedRomPath || !fs.existsSync(cachedRomPath)) {
            cachedRomPath = findVerifiedRomPath();
        }
        if (!cachedRomPath) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end(`No verified US SM64 ROM (md5=${VERIFIED_US_MD5}, sha1=${VERIFIED_US_SHA1}) found in ${ROM_DIR}`);
            return;
        }
        fs.stat(cachedRomPath, (err, stat) => {
            if (err || !stat.isFile()) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end(`ROM not readable in ${ROM_DIR}`);
                return;
            }
            res.writeHead(200, {
                'Content-Type': 'application/octet-stream',
                'Content-Length': stat.size,
                'Cache-Control': 'no-store',
            });
            fs.createReadStream(cachedRomPath).pipe(res);
        });
        return;
    }

    const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
    const resolved = path.resolve(__dirname, rel);
    if (!resolved.startsWith(__dirname + path.sep) && resolved !== path.join(__dirname, 'index.html')) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    fs.stat(resolved, (err, stat) => {
        if (err || !stat.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not Found');
            return;
        }
        const ext = path.extname(resolved).toLowerCase();
        const isBuildOrHtml = ext === '.html' || resolved.startsWith(path.join(__dirname, 'build') + path.sep);
        res.writeHead(200, {
            'Content-Type': MIME[ext] || 'application/octet-stream',
            'Content-Length': stat.size,
            'Cache-Control': isBuildOrHtml ? 'no-cache' : 'public, max-age=3600',
        });
        fs.createReadStream(resolved).pipe(res);
    });
});

server.listen(PORT, HOST, () => {
    const romDisplay = cachedRomPath ? path.relative(REPO_ROOT, cachedRomPath) : `MISSING (place verified US SM64 ROM in ${path.relative(REPO_ROOT, ROM_DIR)}/)`;
    console.log(`[sm64coopdx-gt] Serving web/ on http://${HOST}:${PORT}, ROM -> ${romDisplay}`);
});
