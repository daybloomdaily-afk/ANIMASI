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
