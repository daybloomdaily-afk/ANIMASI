// Uji aktivasi Laundry Beres pakai data pesanan ASLI (dari Scalev), lewat Worker lokal. Data pembeli tidak dicetak.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const CF = '/home/user/ANIMASI/paket-umkm/mini/cf';
// Pakai: node uji-pesanan-asli.js /path/order.json  (JSON GET /v3/orders/<uuid> dari Scalev; JANGAN simpan di repo)
const raw = JSON.parse(fs.readFileSync(process.argv[2])); const asli = raw.data || raw;
const lunas = { ...asli, id: 501, payment_status: 'paid', status: 'completed' };
const belum = { ...asli, id: 502, order_id: 'BELUM1', customer: { ...asli.customer, email: 'belum@contoh.id' } };
const SEMUA = [lunas, belum];
const EMAIL = asli.customer.email, WA = asli.customer.phone;
http.createServer((q, s) => { const u = new URL(q.url, 'http://x'); s.setHeader('content-type', 'application/json');
  if (u.pathname === '/v3/orders') { const k = (u.searchParams.get('search') || '').toLowerCase();
    return s.end(JSON.stringify({ data: SEMUA.filter(o => o.customer.email.toLowerCase() === k || o.order_id.toLowerCase() === k).map(({ orderlines, ...o }) => o) })) }
  const m = /^\/v3\/orders\/(\d+)$/.exec(u.pathname), o = m && SEMUA.find(x => x.id == m[1]);
  if (o) return s.end(JSON.stringify({ data: o })); s.statusCode = 404; s.end('{}') }).listen(8790, '127.0.0.1');
const PORT = 8799, BASE = `http://127.0.0.1:${PORT}`, persist = fs.mkdtempSync(path.join(os.tmpdir(), 'lbx-'));
const dev = spawn('npx', ['wrangler@4', 'dev', '--port', String(PORT), '--ip', '127.0.0.1', '--persist-to', persist,
  '--var', 'SCALEV_API:http://127.0.0.1:8790', '--var', 'LAUNDRY_VARIAN:696615'], { cwd: CF, detached: true, env: { ...process.env, CLOUDFLARE_API_TOKEN: 'x' } });
let log = ''; dev.stdout.on('data', d => log += d); dev.stderr.on('data', d => log += d);
let lulus = 0, gagal = 0; const cek = (n, ok, i = '') => { ok ? lulus++ : gagal++; console.log((ok ? '✅ ' : '❌ ') + n + (ok ? '' : '  → ' + i)) };
(async () => {
  for (let i = 0; i < 90; i++) { try { await fetch(BASE + '/aktivasi'); break } catch { await new Promise(r => setTimeout(r, 1000)) } }
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const hp = async (nama) => { const c = await b.newContext({ viewport: { width: 360, height: 740 }, baseURL: BASE }); const p = await c.newPage();
    const galat = []; p.on('pageerror', e => galat.push(e.message)); return { c, p, galat, nama } };
  // aktivasi lewat halaman, seperti pembeli: buka /laundry/ → halaman aktivasi → isi email + WA (format 08…)
  const aktifkan = async (h, setuju) => { const p = h.p; await p.goto('/laundry/'); await p.waitForSelector('#email');
    await p.fill('#email', EMAIL); await p.fill('#wa', '0' + String(WA).replace(/^62/, '')); 
    await p.click('#kirim'); await p.waitForTimeout(3500); return p };
  const huruf = async h => (await h.c.request.get('/laundry/api/perangkat').catch(() => null));
  try {
    const H1 = await hp('HP1'), H2 = await hp('HP2'), H3 = await hp('HP3');
    let p = await aktifkan(H1); await p.waitForFunction(() => window.APP && APP.siap, null, { timeout: 15000 }).catch(() => {});
    cek('HP1: aktivasi email+WA berhasil, aplikasi terbuka', await p.evaluate(() => !!(window.APP && APP.siap)), p.url() + ' ' + (await p.locator('body').innerText()).slice(0, 200));
    p = await aktifkan(H2); await p.waitForFunction(() => window.APP && APP.siap, null, { timeout: 15000 }).catch(() => {});
    cek('HP2: aktivasi berhasil, aplikasi terbuka', await p.evaluate(() => !!(window.APP && APP.siap)), (await p.locator('body').innerText()).slice(0, 200));
    // huruf nota tiap HP
    const ambil = async h => { return h.p.evaluate(async () => { const r = await fetch('/laundry/saya'); return r.ok ? r.json() : { s: r.status } }) };
    const a = await ambil(H1), bb = await ambil(H2);
    cek('HP1 dapat huruf nota A', a.huruf === 'A', JSON.stringify(a)); cek('HP2 dapat huruf nota B', bb.huruf === 'B', JSON.stringify(bb));
    // HP3: ditawari lepas HP terlama, setuju → aktif, HP1 terkunci
    p = await aktifkan(H3); const tanya = await p.textContent('#pesan');
    cek('HP3: ditawari melepas HP terlama + tombol lepas muncul', /PALING LAMA/i.test(tanya) && await p.isVisible('#lepas'), tanya);
    
    await p.click('#lepas'); await p.waitForTimeout(3500);
    await p.waitForFunction(() => window.APP && APP.siap, null, { timeout: 15000 }).catch(() => {});
    cek('HP3: setelah setuju, aplikasi terbuka', await p.evaluate(() => !!(window.APP && APP.siap)), p.url());
    const c3 = await ambil(H3); cek('HP3 dapat huruf nota C (huruf lama tidak dipakai ulang)', c3.huruf === 'C', JSON.stringify(c3));
    const st = (h, u) => h.p.evaluate(async u => (await fetch(u, { cache: 'no-store' })).status, u);
    const r1 = await st(H1, '/laundry/saya'); cek('HP1 (terlama) sekarang terkunci', r1 === 401, String(r1));
    const r2 = await st(H2, '/laundry/saya'); cek('HP2 tetap bisa buka', r2 === 200, String(r2));
    const pdf = await H2.p.evaluate(async () => { const r = await fetch('/laundry/panduan/laundry-beres-1.pdf'); return r.status + ' ' + (await r.text()).slice(0, 4) }); cek('PDF panduan terbuka untuk pembeli', pdf === '200 %PDF', pdf);
    const m = await st(H2, '/m/index.html'); cek('Pembeli Laundry TIDAK bisa buka 45 Mini Apps', m !== 200, String(m));
    // pesanan belum lunas
    const r = await fetch(BASE + '/aktivasi', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'belum@contoh.id', wa: WA, perangkat: 'x1' }) });
    const d = await r.json(); cek('Pesanan belum bayar → ditolak "belum lunas"', r.status === 402 && /belum lunas/i.test(d.pesan), r.status + ' ' + d.pesan);
    cek('Tanpa error JS di HP', ![H1, H2, H3].some(h => h.galat.length), [H1, H2, H3].map(h => h.galat.join('|')).join(' / '));
  } catch (e) { gagal++; console.log('❌ ERROR', e.message, log.slice(-1500)) }
  await b.close(); console.log(`\n${lulus} lulus, ${gagal} gagal`); try { process.kill(-dev.pid) } catch {} process.exit(gagal ? 1 : 0);
})();
