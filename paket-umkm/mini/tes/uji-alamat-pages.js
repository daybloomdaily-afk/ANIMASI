// Uji LIVE alamat Pages untuk 45 Apps + Laundry Beres, dengan SEMUA request ke *.workers.dev diblokir.
// Pakai: ALAMAT=https://usaha-digital-app.pages.dev node tes/uji-alamat-pages.js
// Tanpa data pembeli: 2 pesanan palsu sementara (email @contoh.invalid) ditulis langsung ke KV AKTIVASI, jadi
// Worker tidak memanggil Scalev. Formulir pembeli hanya mengirim email + WA (dicari di Scalev); di uji ini body
// POST /aktivasi ditambah "nomor" (jalur yang sudah ada di Worker). Sesudah uji: kunci KV + baris D1 dihapus.
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), crypto = require('crypto');
const A = 'bd7048aeab1ded4355d47b75596e3488', KV = '1949c654b8fe45f79d8fe6645e9cc468', D1 = 'b6642002-2be9-4ce5-872e-5f115e59ba55';
const U = process.env.ALAMAT || 'https://usaha-digital-app.pages.dev', API = `https://api.cloudflare.com/client/v4/accounts/${A}`;
const cf = (metode, url, isi) => JSON.parse(execFileSync('curl', ['-s', '-X', metode, API + url,
  ...(isi !== undefined ? ['-H', 'content-type: application/json', '--data-binary', isi] : [])]).toString() || '{}');
const acak = () => crypto.randomBytes(4).toString('hex');
const P45 = { id: 'uji-alamat-' + acak(), paket: 'pakai' }, PLB = { id: 'uji-alamat-' + acak(), paket: 'laundry' };
for (const x of [P45, PLB]) x.email = x.id + '@contoh.invalid';
let lulus = 0, gagal = 0; const cek = (n, ok, info = '') => { ok ? lulus++ : gagal++; console.log((ok ? '✓ ' : '✗ ') + n + (ok || !info ? '' : '  → ' + info)); };

async function konteks(b, pesanan, catat) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'allow' });
  await ctx.route(/workers\.dev/, r => { catat.push(r.request().url()); r.abort() });
  await ctx.route(U + '/aktivasi', r => r.request().method() === 'POST'
    ? r.continue({ postData: JSON.stringify({ ...JSON.parse(r.request().postData()), nomor: pesanan.id }) }) : r.continue());
  return ctx;
}
async function aktivasi(p, jalur, pesanan, label) {
  const r0 = await p.goto(U + jalur);
  cek(`${label}: tanpa login ${jalur} → 401 + halaman aktivasi`, r0.status() === 401 && await p.isVisible('#email'), r0.status());
  await p.fill('#email', pesanan.email); await p.fill('#wa', '081200000000');
  const [j] = await Promise.all([p.waitForResponse(q => q.url() === U + '/aktivasi' && q.request().method() === 'POST'), p.click('#kirim')]);
  const d = await j.json();
  cek(`${label}: aktivasi berhasil`, j.status() === 200 && /Berhasil/.test(d.pesan), j.status() + ' ' + d.pesan);
  await p.waitForTimeout(1500);
  const kuki = await p.context().cookies();
  cek(`${label}: cookie akses untuk ${new URL(U).host}, tetap di alamat ini`, kuki.some(c => c.name === 'akses' && c.domain === new URL(U).host) && !kuki.some(c => /workers\.dev/.test(c.domain)) && p.url().startsWith(U), p.url());
}
const siapSW = p => p.evaluate(async () => { await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 15000))]); for (let i = 0; i < 50 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 200)); return !!navigator.serviceWorker.controller; });

(async () => {
  for (const x of [P45, PLB]) {
    const r = cf('PUT', `/storage/kv/namespaces/${KV}/values/o:${x.id}`, JSON.stringify({ email: x.email, paket: x.paket, app: null, perangkat: [], nama: 'Uji Alamat', laundry: x.paket === 'laundry' }));
    cek(`pesanan palsu sementara ${x.paket} dibuat`, r.success, JSON.stringify(r.errors));
  }
  const b = await chromium.launch(), keWorker = [], err = [];
  try {
    // ================= 45 APPS =================
    console.log('\n— 45 Apps —');
    const c1 = await konteks(b, P45, keWorker), p = await c1.newPage(); p.on('pageerror', e => err.push('45: ' + e.message));
    await aktivasi(p, '/kasir', P45, '45 Apps');
    for (const j of ['/kasir', '/nota.html', '/stok.html', '/']) { const r = await p.goto(U + j); cek(`45 Apps: buka ${j} → 200`, r.status() === 200, r.status()); }
    await p.goto(U + '/kasir'); await p.waitForSelector('.prod button');
    cek('45 Apps: tombol tanya admin memakai WA baru 6285166662517', await p.evaluate(() => MEREK.wa === '6285166662517' && !document.documentElement.outerHTML.includes('82292033555')));
    const sebelum = await p.evaluate(() => D.trx.length);
    await p.locator('.prod button').nth(0).click(); await p.locator('[data-act=pas]').first().click(); await p.click('form[data-form=bayar] .btn.main');
    await p.waitForTimeout(800);
    await p.reload(); await p.waitForSelector('.prod button');
    cek('45 Apps: transaksi tersimpan dan tetap ada setelah dimuat ulang', await p.evaluate(n => D.trx.length === n + 1, sebelum), sebelum);
    cek('45 Apps: service worker aktif (cache versi baru)', await siapSW(p) && await p.evaluate(async () => (await caches.keys()).includes('mini-fb2b52245c')), JSON.stringify(await p.evaluate(() => caches.keys())));
    await p.reload(); await p.waitForTimeout(800); // halaman /kasir ikut tersimpan
    await c1.setOffline(true);
    await p.reload(); await p.waitForSelector('.prod button', { timeout: 10000 }).catch(() => {});
    cek('45 Apps: buka offline → aplikasi + transaksi tetap ada', await p.evaluate(n => typeof D !== 'undefined' && D.trx.length === n + 1 && document.querySelectorAll('.prod button').length > 3, sebelum).catch(e => false));
    await c1.setOffline(false);

    // ================= LAUNDRY BERES =================
    console.log('\n— Laundry Beres —');
    const cA = await konteks(b, PLB, keWorker), pa = await cA.newPage(); pa.on('pageerror', e => err.push('LB-A: ' + e.message));
    await aktivasi(pa, '/laundry/', PLB, 'Laundry HP-1');
    const rl = await pa.goto(U + '/laundry/'); await pa.waitForTimeout(2500);
    cek('Laundry HP-1: buka /laundry/ → 200, aplikasi tampil', rl.status() === 200 && (await pa.evaluate(() => document.body.innerText.length)) > 50, rl.status());
    cek('Laundry HP-1: service worker aktif (cache lb-2026-12-22a)', await siapSW(pa) && await pa.evaluate(async () => (await caches.keys()).includes('lb-2026-12-22a')));
    // simpan data lewat modul penyimpanan aplikasi asli (IndexedDB)
    const modul = `const DB=await import('/laundry/db.js'),S=await import('/laundry/sinkron.js');await DB.buka();`;
    await pa.evaluate(new Function(`return (async()=>{${modul}await DB.simpan('pelanggan',{id:'uji-hp1',nama:'Pelanggan Uji HP-1'})})()`));
    await pa.reload(); await pa.waitForTimeout(1500);
    cek('Laundry HP-1: data tersimpan setelah dimuat ulang', await pa.evaluate(new Function(`return (async()=>{${modul}return !!(await DB.ambil('pelanggan','uji-hp1'))})()`)));
    await cA.setOffline(true); await pa.reload(); await pa.waitForTimeout(2000);
    cek('Laundry HP-1: buka offline → aplikasi + data tetap ada', await pa.evaluate(new Function(`return (async()=>{${modul}return document.body.innerText.length>50 && !!(await DB.ambil('pelanggan','uji-hp1'))})()`)).catch(() => false));
    await cA.setOffline(false); await pa.reload(); await pa.waitForTimeout(1500);
    // sinkron 2 perangkat (mode tim)
    const kirimHp1 = await pa.evaluate(new Function(`return (async()=>{${modul}DB.setModeTim(()=>true);const s=await S.saya();await DB.simpan('pelanggan',{id:'tim-hp1',nama:'Dari HP-1'});const hp={rev:0,huruf:s&&s.huruf};const st=await S.jalan(hp);window.__hp=hp;return {s,ok:st.ok}})()`));
    cek('Laundry HP-1: sinkron kirim lewat alamat Pages', kirimHp1.ok === true && kirimHp1.s && kirimHp1.s.huruf === 'A', JSON.stringify(kirimHp1));
    const cB = await konteks(b, PLB, keWorker), pb = await cB.newPage(); pb.on('pageerror', e => err.push('LB-B: ' + e.message));
    await aktivasi(pb, '/laundry/', PLB, 'Laundry HP-2');
    if (process.env.DEBUG) { pb.on('requestfailed', q => console.log('GAGAL', q.url(), q.failure() && q.failure().errorText)); pb.on('response', q => /db\.js/.test(q.url()) && console.log('RESP', q.status(), q.url(), q.fromServiceWorker())); }
    // Worker menyimpan data pesanan di memori 3 menit per isolate: perangkat ke-2 bisa ditolak (401) sebentar. Tunggu seperti pembeli.
    const t2 = Date.now(); let st2 = 0;
    while (Date.now() - t2 < 240e3) { st2 = (await pb.request.get(U + '/laundry/db.js')).status(); if (st2 === 200) break; await pb.waitForTimeout(10e3); }
    cek(`Laundry HP-2: aplikasi terbuka (tunggu ${Math.round((Date.now() - t2) / 1000)} detik untuk cache Worker)`, st2 === 200, st2);
    await pb.goto(U + '/laundry/'); await siapSW(pb); await pb.reload(); await pb.waitForTimeout(1500);
    const hp2 = await pb.evaluate(new Function(`return (async()=>{${modul}DB.setModeTim(()=>true);const s=await S.saya();const hp={rev:0,huruf:s&&s.huruf};const st=await S.jalan(hp);const dapat=!!(await DB.ambil('pelanggan','tim-hp1'));await DB.simpan('pelanggan',{id:'tim-hp2',nama:'Dari HP-2'});const st2=await S.jalan(hp);return {huruf:hp.huruf,ok:st.ok&&st2.ok,dapat}})()`));
    cek('Laundry HP-2: menerima data HP-1 lewat sinkron, lalu kirim datanya', hp2.ok && hp2.dapat && hp2.huruf === 'B', JSON.stringify(hp2));
    const balik = await pa.evaluate(new Function(`return (async()=>{${modul}DB.setModeTim(()=>true);const st=await S.jalan(window.__hp);return st.ok && !!(await DB.ambil('pelanggan','tim-hp2'))})()`));
    cek('Laundry HP-1: menerima data HP-2', balik);
    cek('tidak ada satu pun request ke workers.dev (kedua produk)', keWorker.length === 0, keWorker.join(' '));
    cek('tanpa error JS', !err.length, err.join(' | '));
  } catch (e) {
    cek('uji berjalan sampai selesai', false, e.message.split('\n')[0]);
  } finally {
    await b.close();
    for (const x of [P45, PLB]) {
      const h = cf('DELETE', `/storage/kv/namespaces/${KV}/values/o:${x.id}`);
      const kv = execFileSync('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code}', `${API}/storage/kv/namespaces/${KV}/values/o:${x.id}`]).toString();
      cek(`bersih-bersih: kunci KV ${x.paket} dihapus`, h.success && kv === '404', kv);
    }
    const q1 = cf('POST', `/d1/database/${D1}/query`, JSON.stringify({ sql: 'DELETE FROM catatan WHERE toko = ?1', params: [PLB.id] }));
    const q2 = cf('POST', `/d1/database/${D1}/query`, JSON.stringify({ sql: 'DELETE FROM toko_rev WHERE toko = ?1', params: [PLB.id] }));
    const sisa = cf('POST', `/d1/database/${D1}/query`, JSON.stringify({ sql: 'SELECT (SELECT COUNT(*) FROM catatan WHERE toko = ?1) + (SELECT COUNT(*) FROM toko_rev WHERE toko = ?1) AS n', params: [PLB.id] }));
    cek('bersih-bersih: baris D1 sinkron uji dihapus', q1.success && q2.success && sisa.result && sisa.result[0].results[0].n === 0, JSON.stringify(sisa).slice(0, 200));
    console.log(`\n${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
  }
})();
