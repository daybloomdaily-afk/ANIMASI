// Tes Worker lokal Laundry Beres: gerbang paket laundry, huruf perangkat, sinkron D1.
// Pakai: python3 build.py && node tes-laundry.js
// Membuat cf/.dev.vars berisi nilai TES kalau belum ada. KV & D1 lokal dibuat baru di folder sementara.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const fVars = path.join(__dirname, 'cf/.dev.vars');
if (!fs.existsSync(fVars)) fs.writeFileSync(fVars, 'RAHASIA=rahasia-tes-lokal\nADMIN_KUNCI=admin-tes\nSCALEV_KEY=tes\nSCALEV_API=http://127.0.0.1:8789\nLAUNDRY_VARIAN=999001\n');
const KODE = require('./src/member.json');
const PESANAN = {
  'tesl1': { id: 11, order_id: 'TESL1', payment_status: 'paid', customer: { email: 'l@contoh.id', phone: '6283333333333', name: 'Bu Laundry' }, orderlines: [{ variant: 999001, product_name: 'Laundry Beres' }] },
  'tesa1': { id: 1, order_id: 'TESA1', payment_status: 'paid', customer: { email: 'a@contoh.id', phone: '6281234567890' }, orderlines: [{ variant: 682375, product_name: 'Mini Apps UMKM - Resell' }] },
};
const scalev = http.createServer((q, s) => {
  const u = new URL(q.url, 'http://x'); s.setHeader('content-type', 'application/json');
  if (u.pathname === '/v3/orders') {
    const k = (u.searchParams.get('search') || '').toLowerCase();
    if (u.searchParams.get('search_field') === 'customer_email') return s.end(JSON.stringify({ data: Object.values(PESANAN).filter(o => o.customer.email.includes(k)).map(({ orderlines, ...o }) => o) }));
    const o = PESANAN[k]; return s.end(JSON.stringify({ data: o ? [o] : [] }));
  }
  const m = /^\/v3\/orders\/(\d+)$/.exec(u.pathname), o = m && Object.values(PESANAN).find(x => x.id == m[1]);
  if (o) return s.end(JSON.stringify({ data: o }));
  s.statusCode = 404; s.end('{}');
}).listen(8789, '127.0.0.1');
const PORT = 8798, BASE = `http://127.0.0.1:${PORT}`;
const persist = fs.mkdtempSync(path.join(os.tmpdir(), 'lb-'));
const dev = spawn('npx', ['wrangler@4', 'dev', '--port', String(PORT), '--ip', '127.0.0.1', '--persist-to', persist], { cwd: path.join(__dirname, 'cf'), detached: true, env: { ...process.env, CLOUDFLARE_API_TOKEN: process.env.CLOUDFLARE_API_TOKEN || 'proxy-injected', CLOUDFLARE_ACCOUNT_ID: 'bd7048aeab1ded4355d47b75596e3488' } });
let log = ''; dev.stdout.on('data', d => log += d); dev.stderr.on('data', d => log += d);
const kirim = async (metode, p, body, cookie) => {
  const r = await fetch(BASE + p, { method: metode, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
  return { s: r.status, d: await r.clone().json().catch(() => ({})), c: (r.headers.get('set-cookie') || '').split(';')[0] };
};
const post = (p, b, c) => kirim('POST', p, b, c), get = async (p, c) => (await kirim('GET', p, undefined, c)).s;
let lulus = 0, gagal = 0;
const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log((ok ? '✅ ' : '❌ ') + nama + (ok ? '' : '  → ' + info)); };
const nota = (id, no, ubah, extra = {}) => ({ jenis: 'nota', id, data: { id, no, jenis: 'nota', ...extra }, ubah, hapus: 0 });

// ---- 2 HP di browser (Chromium 360x740) lewat Worker lokal ----
async function tesBrowser() {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const hp = async (dev, opsi = {}) => {
    const c = await b.newContext({ viewport: { width: 360, height: 740 }, baseURL: BASE });
    const r = await c.request.post('/aktivasi', { data: { nomor: 'TESL1', email: 'l@contoh.id', perangkat: dev, ...opsi } });
    if (r.status() !== 200) throw new Error('aktivasi ' + dev + ' ' + r.status() + ' ' + await r.text());
    const p = await c.newPage(); const galat = []; p.on('pageerror', e => galat.push(e.message)); p.on('dialog', d => d.accept());
    await p.goto('/laundry/index.html'); await p.waitForFunction(() => window.APP && APP.siap);
    return { c, p, galat };
  };
  const notaBaru = async (p, nama) => {
    await p.goto(BASE + '/laundry/index.html#/nota'); await p.waitForSelector('#nNama');
    await p.fill('#nNama', nama); await p.fill('#nJml', '3'); await p.click('#nTambah'); await p.click('#nSimpan'); await p.waitForURL(/#\/n\//);
    return (await p.locator('#dTeks').innerText()).match(/[A-Z]-\d{4}/)[0];
  };
  // nota A-xxxx milik tes API di toko yang sama; yang dicek nota buatan browser (B-, C-)
  const daftar = async p => p.evaluate(async () => (await APP.DB.semua('nota')).map(n => n.no).filter(n => !n.startsWith('A-')).sort().join());
  try {
    // hp1 sudah dilepas oleh reset di tes API; yang aktif hp2 (B) dan hp3 (C)
    const A = await hp('hp2'), B = await hp('hp3');
    await A.p.fill('#mulaiNama', 'Laundry Tim'); await A.p.click('#mulaiOk'); await A.p.waitForSelector('[data-tab]');
    await A.p.goto(BASE + '/laundry/index.html#/tim'); await A.p.click('#tNyala'); await A.p.waitForSelector('#tSinkron', { timeout: 8000 }).catch(async e => { throw new Error('tNyala: ' + await A.p.locator('main').innerText() + ' galat=' + A.galat.join('; ')); });
    await B.p.click('#mulaiGabung'); await B.p.waitForSelector('[data-tab]', { timeout: 15000 });
    cek('HP kedua gabung tim & dapat profil owner', (await B.p.locator('header').innerText()).includes('Laundry Tim'));
    await A.c.setOffline(true); await B.c.setOffline(true);
    const na = await notaBaru(A.p, 'Offline A'), nb = await notaBaru(B.p, 'Offline B');
    cek('dua HP offline: huruf beda (B & C), nomor B lanjut dari B-0001 milik tes API', na === 'B-0002' && nb === 'C-0001', na + ' ' + nb);
    await A.c.setOffline(false); await B.c.setOffline(false);
    for (const h of [A, B, A]) await h.p.evaluate(() => APP.S.jalan(APP.HP));
    const dA = await daftar(A.p), dB = await daftar(B.p), unik = d => new Set(d.split(',')).size === d.split(',').length;
    cek('setelah online keduanya sama, tanpa nomor kembar', dA === dB && dA === 'B-0001,B-0002,C-0001' && unik(dA), dA + ' | ' + dB);
    await B.p.route('**/laundry/sinkron', r => r.fulfill({ status: 503, body: '{}' }));
    const nc = await notaBaru(B.p, 'Saat server penuh');
    await B.p.evaluate(() => APP.S.jalan(APP.HP)); await B.p.goto(BASE + '/laundry/index.html#/tim'); await B.p.waitForSelector('#tStatus');
    cek('server 503: nota tetap tersimpan & status "Belum tersinkron"', nc === 'C-0002' && /Belum tersinkron/.test(await B.p.locator('#tStatus').innerText()));
    cek('tanpa galat halaman', !A.galat.length && !B.galat.length, JSON.stringify([A.galat, B.galat]));
  } finally { await b.close(); }
}

(async () => {
  for (let i = 0; i < 120; i++) { try { await fetch(BASE + '/'); break; } catch { await new Promise(r => setTimeout(r, 1000)); } }
  const akt = (dev, x = {}) => post('/aktivasi', { nomor: 'TESL1', email: 'l@contoh.id', perangkat: dev, ...x });
  try {
    const a1 = await akt('hp1'), a2 = await akt('hp2'), c1 = a1.c, c2 = a2.c;
    cek('aktivasi laundry → /laundry/', a1.s === 200 && a2.s === 200 && a1.d.ke === '/laundry/', JSON.stringify(a1.d));
    cek('laundry buka /laundry/index.html', await get('/laundry/index.html', c1) === 200);
    cek('PDF panduan 1 & 2 terbuka dengan cookie laundry', await get('/laundry/panduan/laundry-beres-1.pdf', c1) === 200 && await get('/laundry/panduan/laundry-beres-2.pdf', c1) === 200);
    cek('PDF panduan terkunci tanpa cookie', await get('/laundry/panduan/laundry-beres-1.pdf') === 401);
    { const r0 = await fetch(BASE + '/laundry/'); const t = await r0.text(); cek('/laundry/ tanpa cookie = halaman aktivasi (ada penanda Laundry Beres)', r0.status === 401 && t.includes("startsWith('/laundry')") && t.includes('Aktifkan Laundry Beres')); }
    cek('laundry TIDAK bisa buka app 45 & member', await get('/kasir.html', c1) === 401 && await get(`/m/${KODE.pakai}/`, c1) === 401);
    const r = await post('/aktivasi', { nomor: 'TESA1', email: 'a@contoh.id', perangkat: 'r1' });
    cek('pembeli 45 apps TIDAK bisa buka laundry', r.s === 200 && await get('/laundry/index.html', r.c) === 401, JSON.stringify(r.d));
    const s1 = await kirim('GET', '/laundry/saya', undefined, c1), s2 = await kirim('GET', '/laundry/saya', undefined, c2);
    cek('huruf perangkat A dan B', s1.d.huruf === 'A' && s2.d.huruf === 'B', JSON.stringify([s1.d, s2.d]));
    cek('saya tanpa cookie = 401', (await kirim('GET', '/laundry/saya')).s === 401);
    // sinkron
    const k1 = await post('/laundry/sinkron', { sejak: 0, kirim: [nota('n1', 'A-0001', 100)] }, c1);
    cek('HP A kirim nota', k1.s === 200 && k1.d.rev >= 1 && k1.d.terima.map(t => t.data.no).join() === 'A-0001', JSON.stringify(k1.d));
    const k2 = await post('/laundry/sinkron', { sejak: 0, kirim: [nota('n2', 'B-0001', 100)] }, c2);
    cek('HP B kirim & terima nota A (tarik dari awal ikut miliknya sendiri)', k2.s === 200 && k2.d.terima.map(t => t.data.no).sort().join() === 'A-0001,B-0001', JSON.stringify(k2.d));
    const k3 = await post('/laundry/sinkron', { sejak: k1.d.rev, kirim: [] }, c1);
    cek('HP A tarik hanya yang baru (B-0001)', k3.d.terima.map(t => t.data.no).join() === 'B-0001', JSON.stringify(k3.d));
    await post('/laundry/sinkron', { sejak: k3.d.rev, kirim: [nota('x', 'A-0002', 200, { nama: 'baru' })] }, c1);
    await post('/laundry/sinkron', { sejak: k2.d.rev, kirim: [nota('x', 'A-0002', 100, { nama: 'lama' })] }, c2);
    const k4 = await post('/laundry/sinkron', { sejak: 0, kirim: [] }, c2);
    const x = k4.d.terima.find(t => t.id === 'x');
    cek('yang terakhir diubah menang', x && x.data.nama === 'baru' && x.ubah === 200, JSON.stringify(x));
    cek('cookie palsu = 401', (await post('/laundry/sinkron', { sejak: 0, kirim: [] }, 'akses=palsu.palsu')).s === 401);
    cek('pembeli 45 apps tidak bisa sinkron = 403', (await post('/laundry/sinkron', { sejak: 0, kirim: [] }, r.c)).s === 403);
    const banyak = Array.from({ length: 41 }, (_, i) => nota('m' + i, 'A-1' + i, 1));
    cek('kirim lebih dari 40 baris = 413', (await post('/laundry/sinkron', { sejak: 0, kirim: banyak }, c1)).s === 413);
    // HP ketiga (reset mandiri) dapat huruf C
    const a3 = await akt('hp3', { lepas: true });
    const s3 = await kirim('GET', '/laundry/saya', undefined, a3.c);
    cek('HP pengganti dapat huruf C', a3.s === 200 && s3.d.huruf === 'C', JSON.stringify([a3.d, s3.d]));
    await tesBrowser();
  } catch (e) { cek('tanpa galat', false, e.stack); }
  console.log(`\n${lulus} lulus, ${gagal} gagal`);
  if (gagal) console.log(log.slice(-3000));
  scalev.close(); try { process.kill(-dev.pid); } catch {}
  process.exit(gagal ? 1 : 0);
})();
