import http from "node:http";
import { createReadStream, realpathSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve, extname, sep } from "node:path";

const root = resolve(fileURLToPath(new URL("./build/public/", import.meta.url)));
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".css": "text/css",
  ".wasm": "application/wasm",
  ".json": "application/json",
  ".webp": "image/webp",
  ".ttf": "font/ttf",
  ".svg": "image/svg+xml",
};
function respond(req, res) {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  let file = resolve(root, "." + (path === "/" ? "/index.html" : path));
  if (path.includes("\0") || !file.startsWith(root + sep)) {
    res.writeHead(404).end();
    return;
  }
  const stat = statSync(file, { throwIfNoEntry: false });
  if (!stat?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  const headers = {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Content-Length": stat.size,
  };
  let representation = stat;
  const gzip = statSync(file + ".gz", { throwIfNoEntry: false });
  if (gzip?.isFile() && gzip.mtimeMs >= stat.mtimeMs) {
    headers.Vary = "Accept-Encoding";
    if (
      /(?:^|,)\s*gzip\s*(?:,|$)/i.test(req.headers["accept-encoding"] || "")
    ) {
      file += ".gz";
      representation = gzip;
      headers["Content-Encoding"] = "gzip";
      headers["Content-Length"] = gzip.size;
    }
  }
  headers.ETag =
    '"' +
    representation.size.toString(16) +
    "-" +
    Math.trunc(representation.mtimeMs * 1000).toString(16) +
    '"';
  if (req.headers["if-none-match"] === headers.ETag) {
    delete headers["Content-Length"];
    res.writeHead(304, headers).end();
    return;
  }
  res.writeHead(200, headers);
  if (req.method === "HEAD") res.end();
  else
    createReadStream(file)
      .on("error", () => res.destroy())
      .pipe(res);
}
export function listen(host, port) {
  return new Promise((ready, reject) => {
    const server = http.createServer(respond);
    server.once("error", reject);
    server.listen(port, host, () => ready(server));
  });
}
if (
  process.argv[1] &&
  pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url
) {
  const host = process.env.HOST || "0.0.0.0";
  const server = await listen(host, Number(process.env.PORT || 3005));
  const localAddress = host === "0.0.0.0" ? "localhost" : host;
  console.log("Serving campus at http://" + localAddress + ":" + server.address().port);
}
