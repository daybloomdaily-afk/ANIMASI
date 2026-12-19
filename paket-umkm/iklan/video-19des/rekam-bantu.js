// Bantuan rekam layar ASLI: Chromium HP 390x844 @2x, rekaman via CDP screencast (frame + waktu) -> mp4 30 fps.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const KLIP = path.join(__dirname, 'klip'); fs.mkdirSync(KLIP, { recursive: true });
// lingkaran sentuhan supaya penonton lihat apa yang diketuk
const SENTUH = () => { addEventListener('pointerdown', e => { const d = document.createElement('div');
  d.style.cssText = `position:fixed;left:${e.clientX - 22}px;top:${e.clientY - 22}px;width:44px;height:44px;border-radius:50%;background:rgba(15,118,110,.35);border:3px solid rgba(15,118,110,.8);z-index:99999;pointer-events:none;transition:all .45s ease-out`;
  document.documentElement.appendChild(d); requestAnimationFrame(() => { d.style.transform = 'scale(1.8)'; d.style.opacity = '0'; }); setTimeout(() => d.remove(), 600); }, true); };
async function hp() {
  const b = await chromium.launch({ args: ['--lang=id-ID'] });
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'id-ID', hasTouch: false });
  await c.addInitScript(SENTUH); await c.addInitScript(() => { window.open = () => null; });
  const p = await c.newPage(); p.on('dialog', d => d.accept());
  const galat = []; p.on('pageerror', e => galat.push(e.message));
  return { b, c, p, galat };
}
// rekam(p, nama, async () => {...}) -> klip/<nama>.mp4
async function rekam(p, nama, fn) {
  const s = await p.context().newCDPSession(p), fr = [];
  s.on('Page.screencastFrame', async f => { fr.push({ t: f.metadata.timestamp, d: f.data }); try { await s.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch {} });
  await s.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 780, maxHeight: 1688, everyNthFrame: 1 });
  await p.waitForTimeout(250);
  await p.evaluate(() => { document.body.style.transform = 'translateZ(0)'; requestAnimationFrame(() => document.body.style.transform = ''); });
  await fn();
  await p.waitForTimeout(400);
  const akhir = Date.now() / 1000; await s.send('Page.stopScreencast'); await s.detach();
  const dir = path.join(KLIP, nama); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  let daftar = '';
  fr.forEach((f, i) => { const fn_ = `${String(i).padStart(5, '0')}.jpg`; fs.writeFileSync(path.join(dir, fn_), Buffer.from(f.d, 'base64'));
    const dur = ((fr[i + 1] ? fr[i + 1].t : akhir) - f.t); daftar += `file '${fn_}'\nduration ${Math.max(dur, 0.001).toFixed(3)}\n`; });
  daftar += `file '${String(fr.length - 1).padStart(5, '0')}.jpg'\n`;
  fs.writeFileSync(path.join(dir, 'daftar.txt'), daftar);
  const out = path.join(KLIP, nama + '.mp4');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'daftar.txt'), '-vf', 'fps=30,scale=780:1688:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '16', out]);
  fs.rmSync(dir, { recursive: true, force: true });
  const dur = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString().trim();
  console.log(`klip ${nama}: ${fr.length} frame, ${(+dur).toFixed(1)} dtk`);
}
// ketik pelan seperti orang
const ketik = async (p, sel, teks, jeda = 70) => { await p.click(sel); await p.fill(sel, ''); await p.type(sel, teks, { delay: jeda }); };
module.exports = { hp, rekam, ketik, KLIP };
