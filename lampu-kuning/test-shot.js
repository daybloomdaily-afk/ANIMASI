// node lampu-kuning/test-shot.js out.jpg "query"
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route('http://local.test/**', route => {
    const f = path.join(ROOT, decodeURIComponent(new URL(route.request().url()).pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return route.fulfill({ status: 404 });
    route.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  await p.goto('http://local.test/lampu-kuning/test-car.html?' + (process.argv[3] || ''));
  await p.waitForFunction(() => window.READY, null, { timeout: 120000 });
  console.log(JSON.stringify(await p.evaluate(() => window.INFO)));
  await p.screenshot({ path: process.argv[2], type: 'jpeg', quality: 85 });
  await b.close();
})();
