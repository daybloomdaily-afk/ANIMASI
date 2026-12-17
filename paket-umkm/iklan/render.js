// Render gambar-N.html -> gambar-N.png (1080x1350). Pakai: node render.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const n of (process.argv.slice(2).length ? process.argv.slice(2) : ['gambar-1', 'gambar-2'])) {
    await p.goto('file://' + path.join(__dirname, n + '.html'));
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, n + '.png') });
  }
  await b.close();
})();
