import { chromium } from 'playwright';
import { createCampusServer } from '../server.mjs';

// Artwork and local tests use an ephemeral listener. A deployment test can use its live URL.
export async function inBrowser(callback, { site, url } = {}) {
  let server;
  if (!url) {
    server = createCampusServer(site);
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    url = 'http://127.0.0.1:' + server.address().port + '/';
  }
  let browser;
  try {
    browser = await chromium.launch({
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage', '--no-proxy-server'],
    });
    await callback(browser, url);
  } finally {
    await browser?.close();
    if (server) await new Promise((resolve) => server.close(resolve));
  }
}
