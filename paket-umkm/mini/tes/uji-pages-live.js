// Uji LIVE alamat Pages (mini-apps-uji.pages.dev) dengan SEMUA request ke *.workers.dev diblokir.
// Tanpa data pembeli: pesanan palsu sementara "uji-pages-xxxx" (email @contoh.invalid) ditulis langsung ke KV AKTIVASI,
// jadi Worker tidak memanggil Scalev. Sesudah uji: kunci KV dan baris D1 toko palsu itu dihapus.
// Formulir pembeli hanya mengirim email + WA (dicari di Scalev); di uji ini body POST /aktivasi ditambah "nomor"
// (jalur yang sudah ada di Worker) supaya pesanan palsu ditemukan tanpa Scalev.
// Pakai: node tes/uji-pages-live.js
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), crypto = require('crypto');
const A = 'bd7048aeab1ded4355d47b75596e3488', KV = '1949c654b8fe45f79d8fe6645e9cc468', D1 = 'b6642002-2be9-4ce5-872e-5f115e59ba55';
const U = process.env.ALAMAT || 'https://mini-apps-uji.pages.dev', API = `https://api.cloudflare.com/client/v4/accounts/${A}`;
const cf = (metode, url, isi, tipe = 'application/json') => JSON.parse(execFileSync('curl', ['-s', '-X', metode, API + url,
  ...(isi !== undefined ? ['-H', 'content-type: ' + tipe, '--data-binary', isi] : [])]).toString() || '{}');
const id = 'uji-pages-' + crypto.randomBytes(4).toString('hex'), email = id + '@contoh.invalid';
let lulus = 0, gagal = 0; const cek = (n, ok, info = '') => { ok ? lulus++ : gagal++; console.log((ok ? '✓ ' : '✗ ') + n + (ok || !info ? '' : '  → ' + info)); };

(async () => {
  const put = cf('PUT', `/storage/kv/namespaces/${KV}/values/o:${id}`, JSON.stringify({ email, paket: 'pakai', app: null, perangkat: [], nama: 'Uji Pages', laundry: true }));
  cek(`pesanan palsu sementara dibuat (o:${id})`, put.success, JSON.stringify(put.errors));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage();
    const keWorker = [], err = []; p.on('pageerror', e => err.push(e.message));
    await ctx.route(/workers\.dev/, r => { keWorker.push(r.request().url()); r.abort() });
    await ctx.route(U + '/aktivasi', r => r.request().method() === 'POST'
      ? r.continue({ postData: JSON.stringify({ ...JSON.parse(r.request().postData()), nomor: id }) }) : r.continue());

    const r0 = await p.goto(U + '/kasir');
    cek('tanpa login: /kasir → 401 + halaman aktivasi', r0.status() === 401 && await p.isVisible('#email'), r0.status());
    await p.fill('#email', email); await p.fill('#wa', '081200000000');
    const [jawab] = await Promise.all([p.waitForResponse(q => q.url() === U + '/aktivasi' && q.request().method() === 'POST'), p.click('#kirim')]);
    const d = await jawab.json(); cek('aktivasi lewat alamat Pages berhasil', jawab.status() === 200 && /Berhasil/.test(d.pesan), jawab.status() + ' ' + d.pesan);
    await p.waitForURL(u => !String(u).endsWith('/kasir') || true); await p.waitForTimeout(1500);
    const kuki = await ctx.cookies();
    cek('cookie akses tersimpan untuk alamat Pages (bukan workers.dev)', kuki.some(c => c.name === 'akses' && c.domain === new URL(U).host) && !kuki.some(c => /workers\.dev/.test(c.domain)), JSON.stringify(kuki.map(c => c.domain)));
    cek('sesudah aktivasi tetap di alamat Pages', p.url().startsWith(U), p.url());

    for (const jalur of ['/kasir', '/kasir.html', '/nota.html', d.ke || '/']) {
      const r = await p.goto(U + jalur); await p.waitForTimeout(400);
      cek(`buka ${jalur} → 200`, r.status() === 200 && p.url().startsWith(U), r.status() + ' ' + p.url());
    }
    await p.goto(U + '/kasir'); await p.waitForSelector('#isi .prod, #isi button', { timeout: 10000 });
    cek('aplikasi Kasir tampil dan bisa diketuk', await p.evaluate(() => document.querySelectorAll('#isi button').length > 3));

    const rl = await p.goto(U + '/laundry/'); await p.waitForTimeout(2500);
    cek('Laundry Beres /laundry/ → 200', rl.status() === 200, rl.status());
    const s = await p.evaluate(async () => {
      const saya = await (await fetch('/laundry/saya', { credentials: 'same-origin' })).json();
      const kirim = await (await fetch('/laundry/sinkron', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sejak: 0, kirim: [{ jenis: 'uji', id: 'pages-1', data: { tes: 'pages' }, ubah: Date.now() }] }) })).json();
      return { saya, kirim };
    });
    cek('sinkron Laundry lewat alamat Pages: /laundry/saya + /laundry/sinkron', !!s.saya.huruf && s.kirim.rev >= 1 && s.kirim.terima.some(x => x.id === 'pages-1'), JSON.stringify(s).slice(0, 200));
    cek('tidak ada satu pun request ke workers.dev', keWorker.length === 0, keWorker.join(' '));
    cek('tanpa error JS', !err.length, err.join(' | '));
  } finally {
    await b.close();
    const h = cf('DELETE', `/storage/kv/namespaces/${KV}/values/o:${id}`);
    const q1 = cf('POST', `/d1/database/${D1}/query`, JSON.stringify({ sql: 'DELETE FROM catatan WHERE toko = ?1', params: [id] }));
    const q2 = cf('POST', `/d1/database/${D1}/query`, JSON.stringify({ sql: 'DELETE FROM toko_rev WHERE toko = ?1', params: [id] }));
    const q = { success: q1.success && q2.success, errors: [...(q1.errors || []), ...(q2.errors || [])] };
    const sisa = cf('POST', `/d1/database/${D1}/query`, JSON.stringify({ sql: 'SELECT (SELECT COUNT(*) FROM catatan WHERE toko = ?1) + (SELECT COUNT(*) FROM toko_rev WHERE toko = ?1) AS n', params: [id] }));
    const kv = execFileSync('curl', ['-s', '-o', '/dev/null', '-w', '%{http_code}', `${API}/storage/kv/namespaces/${KV}/values/o:${id}`]).toString();
    cek('bersih-bersih: kunci KV palsu dihapus', h.success && kv === '404', kv);
    cek('bersih-bersih: baris D1 toko palsu dihapus', q.success && sisa.result && sisa.result[0].results[0].n === 0, JSON.stringify(q.errors || sisa));
    console.log(`\n${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
  }
})();
