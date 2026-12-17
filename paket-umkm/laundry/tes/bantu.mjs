// Bantuan tes HP: server statis + Chromium 360x740.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function server(port) {
  const p = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: AKAR, stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { await fetch(`http://127.0.0.1:${port}/`); return p; } catch { await new Promise(r => setTimeout(r, 100)); } }
  throw new Error('server gagal');
}
export async function hp(port, { offlineDulu = false } = {}) {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1, serviceWorkers: 'allow' });
  const p = await c.newPage();
  const galat = [];
  p.on('pageerror', e => galat.push(e.message));
  p.on('dialog', d => d.accept());
  try {
    await p.goto(`http://127.0.0.1:${port}/index.html`);
    await p.waitForFunction(() => window.APP && window.APP.siap === true, null, { timeout: 10000 });
  } catch (e) { await b.close(); throw e; }
  return { b, c, p, galat };
}
// Lewati layar mulai: isi profil singkat bila diminta.
export async function mulai(p) {
  if (await p.locator('#mulaiNama').count()) { await p.fill('#mulaiNama', 'Laundry Tes'); await p.click('#mulaiOk'); }
  await p.waitForSelector('[data-tab]');
}
export const tidakScrollSamping = p => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
export async function buatNota(p, { nama = 'Bu Sri', wa = '081234567890', layanan = 'kiloan', jml = '4,3', potong = {}, bayar = '', metode = 'Tunai' } = {}) {
  await p.goto(p.url().split('#')[0] + '#/nota'); await p.waitForSelector('#nNama');
  await p.fill('#nNama', nama); await p.fill('#nWa', wa);
  await p.selectOption('#nLay', layanan); await p.fill('#nJml', jml); await p.click('#nTambah');
  for (const [k, v] of Object.entries(potong)) await p.fill(`[data-potong="${k}"]`, String(v));
  if (bayar !== '') { await p.fill('#nBayar', String(bayar)); await p.selectOption('#nMetode', metode); }
  await p.click('#nSimpan'); await p.waitForURL(/#\/n\//);
  await p.waitForSelector('#dTeks');
}
export async function gambarBesar(p) {
  const b64 = await p.evaluate(async () => {
    const c = document.createElement('canvas'); c.width = 3000; c.height = 2200; const x = c.getContext('2d'); const d = x.createImageData(3000, 2200);
    for (let i = 0; i < d.data.length; i++) d.data[i] = (Math.random() * 255) | 0; x.putImageData(d, 0, 0);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.95)); const buf = new Uint8Array(await blob.arrayBuffer());
    let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000)); return btoa(s);
  });
  return { name: 'cucian.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(b64, 'base64') };
}
