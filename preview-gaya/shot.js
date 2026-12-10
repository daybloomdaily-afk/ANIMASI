// Ambil screenshot tiap gaya: node preview-gaya/shot.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route('http://local.test/**', route => {
    const f = path.join(ROOT, decodeURIComponent(new URL(route.request().url()).pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return route.fulfill({ status: 404 });
    route.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  for (const s of ['blueprint', 'exploded', 'xray', 'checklist']) {
    await p.goto('http://local.test/preview-gaya/index.html?style=' + s);
    await p.waitForFunction(() => window.READY, null, { timeout: 20000 }).catch(() => console.log('timeout', s));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, 'out', s + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
