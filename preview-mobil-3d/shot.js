// Stills: node preview-mobil-3d/shot.js      Turntable MP4: node preview-mobil-3d/shot.js video [detik] [fps]
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 });
  p.on('pageerror', e => console.log('ERR', e.message));
  p.on('console', m => console.log('LOG', m.text()));
  await p.route('http://local.test/**', route => {
    const f = path.join(ROOT, decodeURIComponent(new URL(route.request().url()).pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return route.fulfill({ status: 404 });
    route.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  const load = async s => { await p.goto('http://local.test/preview-mobil-3d/index.html?style=' + s); await p.waitForFunction(() => window.READY, null, { timeout: 180000 }); };
  if (process.argv[2] === 'video') {
    const dur = +(process.argv[3] || 6), fps = +(process.argv[4] || 30);
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tt-'));
    await load('reveal');
    for (let i = 0; i < dur * fps; i++) {
      await p.evaluate(t => window.render(t), i / fps);
      await p.screenshot({ path: path.join(dir, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 90 });
    }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(dir, 'f%04d.jpg'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', path.join(out, 'reveal-360.mp4')]);
    fs.rmSync(dir, { recursive: true });
  } else {
    for (const s of ['reveal', 'xray', 'checklist']) { await load(s); await p.screenshot({ path: path.join(out, s + '.jpg'), type: 'jpeg', quality: 90 }); }
  }
  await b.close();
})();
