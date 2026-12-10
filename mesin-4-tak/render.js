// Render animasi jadi MP4: node render.js [out.mp4] [fps] [query]
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
(async () => {
  const out = path.resolve(process.argv[2] || 'out/mesin-4-tak.mp4');
  const fps = +(process.argv[3] || 30);
  const extra = process.argv[4] ? '&' + process.argv[4] : '';
  const stills = process.env.STILLS ? process.env.STILLS.split(',').map(Number) : null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'frames-'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1.5 });
  await page.goto('file://' + path.join(__dirname, 'index.html') + '?capture=1' + extra);
  await page.evaluate(() => document.fonts.ready);
  const dur = await page.evaluate(() => window.DURATION);
  const times = stills || Array.from({ length: Math.round(dur * fps) }, (_, i) => i / fps);
  for (let i = 0; i < times.length; i++) {
    await page.evaluate(t => window.render(t), times[i]);
    await page.screenshot({ path: path.join(dir, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  await browser.close();
  fs.mkdirSync(path.dirname(out), { recursive: true });
  if (stills) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, 'f%04d.jpg'), '-vf', `scale=360:-1,tile=${times.length}x1`, out]);
  } else {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(dir, 'f%04d.jpg'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out]);
  }
  fs.rmSync(dir, { recursive: true });
  console.log('done', out, times.length, 'frames');
})();
