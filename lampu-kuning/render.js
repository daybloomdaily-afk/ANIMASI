// Render: node lampu-kuning/render.js out.mp4 [fps]
// Preview stills: STILLS=1,8,15 node lampu-kuning/render.js sheet.jpg
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript' };
(async () => {
  const out = path.resolve(process.argv[2] || path.join(__dirname, 'out/lampu-kuning.mp4'));
  const fps = +(process.argv[3] || 30);
  const stills = process.env.STILLS ? process.env.STILLS.split(',').map(Number) : null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'frames-'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: +(process.env.DSF || 1.5) });
  p.on('pageerror', e => console.log('ERR', e.message));
  p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text()));
  await p.route('http://local.test/**', route => {
    const f = path.join(ROOT, decodeURIComponent(new URL(route.request().url()).pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return route.fulfill({ status: 404 });
    route.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
  });
  await p.goto('http://local.test/lampu-kuning/index.html?capture=1');
  await p.waitForFunction(() => window.READY, null, { timeout: 60000 });
  const dur = await p.evaluate(() => window.DURATION);
  const times = stills || Array.from({ length: Math.round(dur * fps) }, (_, i) => i / fps);
  const t0 = Date.now();
  for (let i = 0; i < times.length; i++) {
    await p.evaluate(t => window.render(t), times[i]);
    await p.screenshot({ path: path.join(dir, `f${String(i).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 90 });
    if (i % 100 === 0) console.log(`frame ${i}/${times.length} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await b.close();
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (stills) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, 'f%05d.jpg'), '-vf', `scale=300:-1,tile=${Math.min(times.length, 7)}x${Math.ceil(times.length / 7)}`, out]);
  else execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(dir, 'f%05d.jpg'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out]);
  fs.rmSync(dir, { recursive: true });
  console.log('done', out);
})();
