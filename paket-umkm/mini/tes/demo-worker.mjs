// Tes akses Worker untuk demo Kasir Simpel, tanpa Cloudflare: manifest & KV situs ditiru dari dist/.
// Jalankan: node tes/demo-worker.mjs   (sesudah python3 build.py)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import url from 'node:url';
const DIR = path.dirname(url.fileURLToPath(import.meta.url)), SRC = path.join(DIR, '../src'), DIST = path.join(DIR, '../dist');
const FILES = ['index.html', 'aktivasi.html', 'kasir.html', 'nota.html', 'demo-kasir.html', 'sw.js'];
const MANIFEST = Object.fromEntries(FILES.map(f => [f, f + '.kunci']));
const w = fs.readFileSync(path.join(DIR, '../cf/worker.js'), 'utf8')
  .replace("import manifestJSON from '__STATIC_CONTENT_MANIFEST';", `const manifestJSON=${JSON.stringify(JSON.stringify(MANIFEST))};`)
  .replace(/'\.\.\/src\/(\w+)\.json'/g, (_, n) => `'${url.pathToFileURL(path.join(SRC, n + '.json')).href}' with { type: 'json' }`);
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tes-demo-worker-')), 'w.mjs'); fs.writeFileSync(tmp, w);
const { default: worker } = await import(url.pathToFileURL(tmp).href);
const env = {
  RAHASIA: 'rahasia-tes', AKTIVASI: { get: async () => null, put: async () => {} },
  __STATIC_CONTENT: { get: async (k, t) => { const f = path.join(DIST, k.replace(/\.kunci$/, '')); const b = fs.readFileSync(f); return t === 'text' ? b.toString() : b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); } },
};
const get = async (p, h = {}) => worker.fetch(new Request('https://mini-apps.untungbersih.workers.dev' + p, { headers: h }), env);
let g = 0; const cek = (n, ok, info) => { console.log(ok ? '✓' : '✗', n, ok ? '' : JSON.stringify(info)); if (!ok) g++; };

const demo = await get('/demo-kasir.html'), isi = await demo.text();
cek('demo-kasir.html tanpa login: 200', demo.status === 200 && isi.includes('Pasang nama & logo usahamu'), demo.status);
cek('demo boleh dibuka dalam iframe (tanpa X-Frame-Options / frame-ancestors)', !demo.headers.get('x-frame-options') && !/frame-ancestors/.test(demo.headers.get('content-security-policy') || ''));
const k = await get('/kasir.html');
cek('kasir.html asli tanpa login: 401 (halaman aktivasi)', k.status === 401 && !(await k.text()).includes('const APP={slug:\'kasir\''), k.status);
cek('/kasir (tanpa .html) tanpa login: 401', (await get('/kasir')).status === 401);
cek('aplikasi lain (nota.html) tanpa login: tetap 401', (await get('/nota.html')).status === 401);
cek('cookie palsu: kasir.html tetap 401', (await get('/kasir.html', { cookie: 'akses=palsu.abc' })).status === 401);
const sw = fs.readFileSync(path.join(DIST, 'sw.js'), 'utf8');
cek('demo tidak masuk sw.js (daftar offline)', !sw.includes('demo-kasir'));
const gm = fs.readdirSync(path.join(DIST, 'm')).map(d => path.join(DIST, 'm', d, 'ganti-merek.html')).find(f => fs.existsSync(f));
cek('demo tidak masuk ZIP reseller (daftar berkas Ganti Merek)', gm && !fs.readFileSync(gm, 'utf8').includes('demo-kasir'), gm);
console.log(g ? g + ' gagal' : 'semua lulus'); process.exit(g ? 1 : 0);
