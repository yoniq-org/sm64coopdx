import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = dirname(fileURLToPath(import.meta.url));
export const defaultSite = join(web, 'build', 'public');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.wasm': 'application/wasm',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.gz': 'application/gzip',
  '.wav': 'audio/wav',
};

export function createCampusServer(site = defaultSite) {
  return createServer(async (req, res) => {
    try {
      if (!['GET', 'HEAD'].includes(req.method)) {
        res.writeHead(405, { Allow: 'GET, HEAD' }).end();
        return;
      }
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const root = /^\/(data|assets\/fonts)\//.test(path) ? join(site, 'generated/scenery') : site;
      const entry = path === '/' ? '/index.html' : path;
      const file = await realpath(resolve(root, '.' + entry));
      if (!file.startsWith(root + sep)) throw new Error();
      const info = await stat(file);
      if (!info.isFile()) throw new Error();
      res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader(
        'Cache-Control',
        /[A-Z0-9]{8}\.js$|[a-f0-9]{8}.*\.gz$/.test(file) ? 'public, max-age=31536000, immutable' : 'no-cache',
      );
      res.setHeader('Content-Length', info.size);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      createReadStream(file)
        .on('error', () => res.destroy())
        .pipe(res);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('File unavailable');
    }
  });
}

if (process.argv[1] && (await realpath(process.argv[1])) === fileURLToPath(import.meta.url)) {
  const host = process.argv[2] || '0.0.0.0';
  const port = Number(process.argv[3] || 3004);
  const server = createCampusServer();
  server.listen(port, host, () =>
    console.log(`Campus listening on http://${host}:${server.address().port}/`),
  );
}
