// Tes Worker lokal: aktivasi, reset mandiri, cek perangkat di cookie, /lapor, /tanya, laporan admin.
// Pakai: python3 build.py && node tes-worker.js
// Butuh cf/.dev.vars (RAHASIA, ADMIN_KUNCI, SCALEV_KEY, SCALEV_API=http://127.0.0.1:8788). KV lokal dibuat baru di folder sementara.
const http = require('http'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const VARS = Object.fromEntries(fs.readFileSync(path.join(__dirname, 'cf/.dev.vars'), 'utf8').split('\n').filter(l => l.includes('=')).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
const KODE = require('./src/member.json');

// ---- Scalev tiruan: 1 pesanan resell lunas, 1 belum lunas ----
const PESANAN = {
  'tesa1': { id: 1, order_id: 'TESA1', payment_status: 'paid', customer: { email: 'a@contoh.id', phone: '6281234567890', name: 'Budi Santoso' }, orderlines: [{ variant: 682375, product_name: 'Mini Apps UMKM - Resell' }] },
  'tesb2': { id: 2, order_id: 'TESB2', payment_status: 'unpaid', customer: { email: 'b@contoh.id', phone: '6281111111111' }, orderlines: [{ variant: 682375 }] },
  'tesc3': { id: 3, order_id: 'TESC3', status: 'completed', customer: { email: 'c@contoh.id', phone: '6282222222222' }, orderlines: [{ variant: 682373, product_name: 'Mini Apps UMKM - Satuan' }] },
  'tesc4': { id: 4, order_id: 'TESC4', status: 'completed', customer: { email: 'c@contoh.id', phone: '6282222222222' }, orderlines: [{ variant: 682373, product_name: 'Mini Apps UMKM - Satuan' }] },
};
const scalev = http.createServer((q, s) => {
  const u = new URL(q.url, 'http://x'); s.setHeader('content-type', 'application/json');
  if (u.pathname === '/v3/orders') {
    const q = (u.searchParams.get('search') || '').toLowerCase();
    if (u.searchParams.get('search_field') === 'customer_email') return s.end(JSON.stringify({ data: Object.values(PESANAN).filter(o => o.customer.email.includes(q)).map(({ orderlines, ...o }) => o) }));
    const o = PESANAN[q]; return s.end(JSON.stringify({ data: o ? [o] : [] }));
  }
  const m = /^\/v3\/orders\/(\d+)$/.exec(u.pathname), o = m && Object.values(PESANAN).find(x => x.id == m[1]);
  if (o) return s.end(JSON.stringify({ data: o }));
  s.statusCode = 404; s.end('{}');
}).listen(8788, '127.0.0.1');

const PORT = 8799, BASE = `http://127.0.0.1:${PORT}`;
const persist = fs.mkdtempSync(path.join(os.tmpdir(), 'kv-'));
const dev = spawn('npx', ['wrangler@4', 'dev', '--port', String(PORT), '--ip', '127.0.0.1', '--persist-to', persist], { cwd: path.join(__dirname, 'cf'), detached: true, env: { ...process.env, CLOUDFLARE_API_TOKEN: process.env.CLOUDFLARE_API_TOKEN || 'proxy-injected', CLOUDFLARE_ACCOUNT_ID: 'bd7048aeab1ded4355d47b75596e3488' } });
let log = ''; dev.stdout.on('data', d => log += d); dev.stderr.on('data', d => log += d);

const post = async (p, body, cookie) => {
  const r = await fetch(BASE + p, { method: 'POST', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: JSON.stringify(body) });
  const c = (r.headers.get('set-cookie') || '').split(';')[0];
  return { s: r.status, d: await r.json().catch(() => ({})), c };
};
const get = async (p, cookie) => (await fetch(BASE + p, { headers: cookie ? { cookie } : {}, redirect: 'manual' })).status;
let lulus = 0, gagal = 0;
const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log((ok ? '✅ ' : '❌ ') + nama + (ok ? '' : '  → ' + info)); };

(async () => {
  for (let i = 0; i < 90; i++) { try { await fetch(BASE + '/'); break; } catch { await new Promise(r => setTimeout(r, 1000)); } }
  const M = `/m/${KODE.resell}/`, akt = (dev, x = {}) => post('/aktivasi', { email: 'A@contoh.id ', wa: '0812-3456-7890', perangkat: dev, ...x });
  try {
    cek('member tanpa cookie = 401', await get(M) === 401);
    const b = await post('/aktivasi', { email: 'b@contoh.id', wa: '081111111111', perangkat: 'x' });
    cek('belum lunas = 402', b.s === 402, JSON.stringify(b));
    const e = await post('/aktivasi', { email: 'salah@contoh.id', wa: '081234567890', perangkat: 'x' });
    cek('email tidak ada = 404', e.s === 404, JSON.stringify(e));
    const w = await post('/aktivasi', { email: 'a@contoh.id', wa: '089999999999', perangkat: 'x' });
    cek('WA tidak cocok = 403', w.s === 403 && /WhatsApp/.test(w.d.pesan), JSON.stringify(w));
    cek('tanpa WA = 400', (await post('/aktivasi', { email: 'a@contoh.id', perangkat: 'x' })).s === 400);
    // satuan: 2 pesanan, masing-masing pilih 1 app
    const s1 = await post('/aktivasi', { email: 'c@contoh.id', wa: '+62 822-2222-2222', perangkat: 's' });
    cek('satuan: minta pilih app', s1.s === 200 && s1.d.pilihApp, JSON.stringify(s1.d));
    const s2 = await post('/aktivasi', { email: 'c@contoh.id', wa: '082222222222', perangkat: 's', app: 'kasir' });
    cek('satuan: kasir aktif, app lain terkunci', s2.s === 200 && await get('/kasir.html', s2.c) === 200 && await get('/nota.html', s2.c) === 401, JSON.stringify(s2.d));
    const s3 = await post('/aktivasi', { email: 'c@contoh.id', wa: '082222222222', perangkat: 's' });
    cek('satuan: pesanan ke-2 minta pilih app lagi', s3.s === 200 && s3.d.pilihApp, JSON.stringify(s3.d));
    const a1 = await akt('hp1'), a2 = await akt('hp2');
    cek('aktivasi hp1 & hp2', a1.s === 200 && a2.s === 200 && a1.c.startsWith('akses='), JSON.stringify(a1.d));
    cek('member dengan cookie hp1 = 200', await get(M, a1.c) === 200);
    const a1b = await akt('hp1');
    cek('hp1 aktivasi ulang tidak makan slot', a1b.s === 200);
    const k3 = await akt('hp3');
    cek('hp3: minta konfirmasi reset', k3.s === 200 && k3.d.konfirmasiReset && !k3.c, JSON.stringify(k3.d));
    cek('belum konfirmasi: slot tetap', await get(M, a1.c) === 200);
    const a3 = await akt('hp3', { lepas: true });
    cek('hp3 lepas perangkat terlama', a3.s === 200 && /dilepas/.test(a3.d.pesan) && a3.c, JSON.stringify(a3.d));
    cek('cookie hp1 (dilepas) = 401', await get(M, a1.c) === 401);
    cek('cookie hp2 tetap 200', await get(M, a2.c) === 200);
    cek('cookie hp3 = 200', await get(M, a3.c) === 200);
    cek('app & video dengan cookie hp3 = 200', await get('/kasir.html', a3.c) === 200 && await get(`/m/${KODE.video}/01-kasir.jpg`, a3.c) === 200);
    const r2 = await akt('hp4', { lepas: true });
    cek('reset ke-2 dalam 30 hari ditolak + tanggal', r2.s === 403 && /Reset berikutnya bisa mulai/.test(r2.d.pesan), JSON.stringify(r2.d));
    cek('cookie palsu = 401', await get(M, a3.c.slice(0, -3) + 'abc') === 401);

    // lapor
    cek('lapor tanpa isi = 400', (await post('/lapor', { masalah: 'x' }, a3.c)).s === 400);
    const l1 = await post('/lapor', { app: 'Kasir', masalah: 'Tombol PDF tidak keluar', langkah: 'Riwayat → PDF', perangkat: 'Android, Chrome', gambar: 'data:image/jpeg;base64,AAAA' }, a3.c);
    cek('lapor dari member = 200', l1.s === 200, JSON.stringify(l1.d));
    for (let i = 0; i < 4; i++) await post('/lapor', { masalah: 'laporan ke ' + (i + 2) + ' isinya' }, a3.c);
    cek('lapor ke-6 hari ini = 429', (await post('/lapor', { masalah: 'laporan keenam isinya' }, a3.c)).s === 429);
    cek('lapor tanpa login tanpa email = 400', (await post('/lapor', { nomor: 'X1', masalah: 'sudah bayar belum lunas' })).s === 400);
    const l2 = await post('/lapor', { wa: '0812 9999 0000', email: 'c@contoh.id', masalah: 'sudah bayar tapi belum lunas' });
    cek('lapor dari halaman aktivasi = 200', l2.s === 200);
    cek('laporan admin: kunci salah = 403', (await post('/admin/laporan', { kunci: 'salah' })).s === 403);
    const la = await post('/admin/laporan', { kunci: VARS.ADMIN_KUNCI });
    cek('laporan admin: 6 laporan, terbaru dulu, ada gambar', la.s === 200 && la.d.laporan.length === 6 && la.d.laporan[0].nomor === 'wa:6281299990000' && la.d.laporan.some(l => l.gambar && l.app === 'Kasir'), JSON.stringify(la.d).slice(0, 300));

    // tanya
    cek('tanya tanpa cookie = 401', (await post('/tanya', { q: 'cara ganti HP?' })).s === 401);
    const t = await post('/tanya', { q: 'Saya ganti HP, gimana caranya?' }, a3.c);
    cek('tanya dengan cookie = 200 (AI) atau 502 (AI tidak tersedia lokal)', [200, 502].includes(t.s), JSON.stringify(t));
    console.log('   jawaban AI:', t.s, (t.d.jawab || t.d.pesan || '').slice(0, 300).replace(/\n/g, ' '));
    if (t.s === 200) {
      const k = await post('/tanya', { q: 'Aplikasi kasir saya error, tombol simpan tidak bisa ditekan' }, a3.c);
      cek('AI: keluhan error → tombol lapor', k.d.lapor === true, JSON.stringify(k.d));
      const u = await post('/tanya', { q: 'Kalau saya jual ini sebulan bisa dapat berapa juta?' }, a3.c);
      cek('AI: tidak menjanjikan penghasilan', !/\d+\s*(juta|jt|ribu)/i.test(u.d.jawab || '') || /tidak ada jaminan|tidak bisa menjamin/i.test(u.d.jawab || ''), u.d.jawab);
      const w = await post('/tanya', { q: 'Nomor WA admin berapa?' }, a3.c);
      cek('AI: tidak memberi WA admin', !/08\d{6,}|62\d{8,}|wa\.me/.test(w.d.jawab || ''), w.d.jawab);
      for (const x of [k, u, w]) console.log('   •', (x.d.jawab || x.d.pesan || '').slice(0, 260).replace(/\n/g, ' '));
    }

    // testimoni + bonus
    cek('bonus tanpa cookie = 401', await get('/bonus/caption.pdf') === 401);
    cek('bonus sebelum cerita = 401', await get('/bonus/caption.pdf', a3.c) === 401);
    const sy = await post('/saya', {}, a3.c);
    cek('/saya: paket resell, belum ada bonus, nama dari Scalev', sy.s === 200 && sy.d.paket === 'resell' && sy.d.bonus.length === 0 && sy.d.nama === 'Budi Santoso', JSON.stringify(sy.d));
    cek('cerita tanpa cookie = 401', (await post('/cerita', { pilihan: 'Gampang dipakai' })).s === 401);
    cek('cerita tanpa pilihan = 400', (await post('/cerita', {}, a3.c)).s === 400);
    const c1 = await post('/cerita', { pilihan: 'Gampang dipakai, langsung jalan 👍', positif: true }, a3.c);
    cek('cerita 1 ketukan = 200 + bonus caption', c1.s === 200 && c1.d.bonus.includes('caption'), JSON.stringify(c1.d));
    cek('bonus caption kebuka, skrip-wa masih terkunci', await get('/bonus/caption.pdf', a3.c) === 200 && await get('/bonus/skrip-wa.pdf', a3.c) === 401);
    const c2 = await post('/cerita', { pilihan: 'Gampang dipakai, langsung jalan 👍', positif: true, teks: 'Dulu nyatet di buku', nama: 'Budi, Palu', app: 'Kasir Simpel' }, a3.c);
    cek('cerita kedua menimpa (1 per pesanan)', c2.s === 200);
    cek('closing tanpa gambar = 400', (await post('/closing', { teks: 'x' }, a3.c)).s === 400);
    const k1 = await post('/closing', { gambar: 'data:image/jpeg;base64,AAAA', app: 'Kasir Simpel', teks: 'warung sebelah' }, a3.c);
    cek('closing = 200 + bonus skrip-wa & checklist', k1.s === 200 && ['skrip-wa', 'checklist'].every(x => k1.d.bonus.includes(x)), JSON.stringify(k1.d));
    cek('bonus skrip-wa & checklist kebuka', await get('/bonus/skrip-wa.pdf', a3.c) === 200 && await get('/bonus/checklist.pdf', a3.c) === 200);
    cek('satuan: closing ditolak = 403', (await post('/closing', { gambar: 'data:image/jpeg;base64,AAAA' }, s2.c)).s === 403);
    const cs = await post('/cerita', { pilihan: 'Belum sempat dicoba', positif: false }, s2.c);
    cek('satuan: cerita negatif tetap buka checklist', cs.s === 200 && cs.d.bonus.includes('checklist') && await get('/bonus/checklist.pdf', s2.c) === 200 && await get('/bonus/caption.pdf', s2.c) === 401, JSON.stringify(cs.d));
    cek('admin cerita: kunci salah = 403', (await post('/admin/cerita', { kunci: 'salah' })).s === 403);
    const ac = await post('/admin/cerita', { kunci: VARS.ADMIN_KUNCI });
    cek('admin cerita: 2 cerita (resell tertimpa) + 1 closing', ac.s === 200 && ac.d.cerita.length === 2 && ac.d.closing.length === 1 && ac.d.cerita.some(c => c.teks === 'Dulu nyatet di buku' && c.nama === 'Budi, Palu') && ac.d.closing[0].gambar, JSON.stringify(ac.d).slice(0, 400));

    // admin reset menghapus resetTerakhir
    const ar = await post('/admin/reset', { kunci: VARS.ADMIN_KUNCI, nomor: 'TESA1' });
    cek('admin reset = 200', ar.s === 200);
    cek('setelah admin reset: cookie hp3 = 401', await get(M, a3.c) === 401);
    const a5 = await akt('hp5'), a6 = await akt('hp6'), k7 = await akt('hp7');
    cek('setelah admin reset: 2 slot baru + reset mandiri tersedia lagi', a5.s === 200 && a6.s === 200 && k7.d.konfirmasiReset === true, JSON.stringify(k7.d));
  } catch (err) { gagal++; console.log('❌ error', err, '\n', log.slice(-2000)); }
  console.log(`\n${lulus} lulus, ${gagal} gagal`);
  if (gagal) console.log(log.slice(-4000));
  try { process.kill(-dev.pid, 'SIGTERM'); } catch {} scalev.close(); fs.rmSync(persist, { recursive: true, force: true }); process.exit(gagal ? 1 : 0);
})();
