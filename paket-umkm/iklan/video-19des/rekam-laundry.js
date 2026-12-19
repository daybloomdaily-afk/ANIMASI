// Rekam layar ASLI aplikasi Laundry Beres (data contoh) untuk iklan L1, L2, L3. Pakai: node rekam-laundry.js
const { spawn } = require('child_process'), path = require('path');
const { hp, rekam, ketik } = require('./rekam-bantu.js');
const AKAR = path.resolve(__dirname, '../../laundry'), PORT = 8747, URL = `http://127.0.0.1:${PORT}/index.html`;
const NAMA = ['Bu Sri', 'Pak Budi', 'Mbak Dewi', 'Kos Melati 4', 'Bu Ratna', 'Mas Andi', 'Bu Yuli', 'Pak Herman', 'Mbak Nisa', 'Bu Lina', 'Pak Joko', 'Mbak Tari', 'Bu Wati', 'Mas Rizal', 'Kos Anggrek 2', 'Bu Endang', 'Pak Darto', 'Mbak Fitri'];
const jeda = (p, ms) => p.waitForTimeout(ms);
const gulir = async (p, dy, langkah = 12, ms = 40) => { for (let i = 0; i < langkah; i++) { await p.evaluate(y => { scrollBy(0, y); document.querySelectorAll('main,#main,.isi-utama').forEach(e => e.scrollBy(0, y)); document.scrollingElement.scrollBy(0, y); }, dy / langkah); await jeda(p, ms); } };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: AKAR, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const { b, p, galat } = await hp();
  try {
    await p.goto(URL); await p.waitForSelector('#mulaiNama');
    await p.fill('#mulaiNama', 'Laundry Bersih Wangi'); await p.fill('#mulaiOwner', 'Bu Rina'); await p.click('#mulaiOk');
    await p.waitForSelector('[data-tab]');
    // 1 nota lewat layar sebagai contoh bentuk data, lalu data contoh Nov + Des
    await p.fill('#nNama', 'Contoh'); await p.fill('#nJml', '5'); await p.click('#nTambah'); await p.click('#nSimpan'); await p.waitForURL(/#\/n\//);
    await p.evaluate(async NAMA => {
      const { DB } = window.APP; const [c] = await DB.semua('nota'); await DB.hapus('nota', c.id);
      const H = 864e5, kini = Date.now(), d1 = new Date(2026, 11, 1).getTime(), n1 = new Date(2026, 10, 1).getTime();
      const ST = ['Diterima', 'Dicuci', 'Disetrika', 'Siap diambil'];
      let no = 0; const acak = (a, b) => a + Math.random() * (b - a);
      const buat = async (tgl, status) => {
        const kg = Math.round(acak(3, 8.5) * 2) / 2, nama = NAMA[no % NAMA.length]; no++;
        const it = { ...c.items[0], kg, jml: kg };
        const n = { ...c, id: undefined, nama, no: 'A-' + String(no).padStart(4, '0'), tgl, selesai: tgl + 2 * H, status, items: [it], potong: { kemeja: 3, kaos: 4, celana: 2 }, ingat: [],
          bayar: status === 'Diambil' || Math.random() < .4 ? [{ tgl, jml: Math.round(kg * 7000), metode: Math.random() < .6 ? 'Tunai' : 'QRIS', oleh: 'Bu Rina' }] : [] };
        delete n.ubah; await DB.simpan('nota', n);
      };
      for (let i = 0; i < 120; i++) await buat(n1 + acak(0, 29.5) * H, 'Diambil');
      for (let i = 0; i < 76; i++) { const t = d1 + acak(0, (kini - d1) / H - 0.2) * H; await buat(t, kini - t < 4.5 * H ? ST[Math.floor(Math.random() * 4)] : 'Diambil'); }
      // nota siap diambil untuk adegan serah (L2)
      const it = { ...c.items[0], kg: 4, jml: 4 };
      await DB.simpan('nota', { ...c, id: 'serah1', nama: 'Pak Budi', wa: '081234567891', no: 'A-0199', tgl: kini - 2 * H, selesai: kini, status: 'Siap diambil', siapPada: kini - 3600e3, items: [it], potong: { kemeja: 4, celana: 2 }, ingat: [], bayar: [] });
      window.APP.HP.nomorBerikut = 200;
      const A = await DB.ambil('atur', 'atur'); Object.assign(A.biaya, { pewangi: 100000, plastik: 80000, gas: 0 }); await DB.simpan('atur', A);
    }, NAMA);
    await p.goto(URL + '#/cucian'); await p.waitForSelector('[data-tab]'); await jeda(p, 600);

    // L1-a / L2-a: daftar cucian ramai
    await rekam(p, 'cucian', async () => { await jeda(p, 600); await gulir(p, 1100, 40, 50); await jeda(p, 300); await p.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' })); await jeda(p, 700);
      await p.locator('[data-f]').nth(1).click(); await jeda(p, 1300); await p.locator('[data-f]').nth(0).click(); await jeda(p, 700); });
    // L1-b: nota masuk dibayar -> buku kas
    await p.click('[data-tab=nota]'); await p.waitForSelector('#nNama'); await jeda(p, 300);
    await rekam(p, 'nota-kas', async () => {
      await ketik(p, '#nNama', 'Bu Sri'); await ketik(p, '#nJml', '4,5', 120); await p.click('#nTambah'); await jeda(p, 400);
      await p.locator('#nBayar').scrollIntoViewIfNeeded(); await ketik(p, '#nBayar', '31500', 90); await jeda(p, 300);
      await p.locator('#nSimpan').scrollIntoViewIfNeeded(); await p.click('#nSimpan'); await p.waitForURL(/#\/n\//); await p.evaluate(() => scrollTo(0, 0)); await jeda(p, 900);
      await p.click('[data-tab=kas]'); await jeda(p, 1800);
    });
    // L1-c: biaya listrik, air, sabun -> modal (HPP) per kg
    await p.click('[data-tab=lainnya]'); await jeda(p, 300); await p.click('[data-go="#/laporan"]'); await p.waitForSelector('#bTetap'); await jeda(p, 300);
    await rekam(p, 'biaya', async () => {
      await jeda(p, 600); await p.locator('#b_listrik').scrollIntoViewIfNeeded(); await jeda(p, 300);
      await ketik(p, '#b_listrik', '450000', 80); await ketik(p, '#b_air', '150000', 80); await ketik(p, '#b_deterjen', '250000', 80); await ketik(p, '#bTetap', '2500000', 70);
      await p.click('#bSimpan'); await jeda(p, 500); await p.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' })); await jeda(p, 1500);
    });
    // L1-d: akhir bulan (November) laba bersih kelihatan
    await rekam(p, 'laba-nov', async () => { await jeda(p, 300); await p.fill('#lBulan', '2026-11'); await p.dispatchEvent('#lBulan', 'change'); await jeda(p, 2500); });
    // L1-e: bulan berjalan: perlu berapa kg lagi
    await rekam(p, 'impas-des', async () => { await p.fill('#lBulan', '2026-12'); await p.dispatchEvent('#lBulan', 'change'); await jeda(p, 700);
      await p.evaluate(() => { const e = document.querySelector('#lImpas'); e.style.transition = 'background .4s'; e.style.background = '#fef08a'; e.style.borderRadius = '8px'; e.style.padding = '6px'; }); await jeda(p, 2600); });
    // L2-b: terima cucian: kode, jumlah potong, foto
    await p.click('[data-tab=nota]'); await p.waitForSelector('#nNama'); await jeda(p, 300);
    await rekam(p, 'terima', async () => {
      await ketik(p, '#nNama', 'Bu Ani'); await ketik(p, '#nWa', '081298765432', 45); await ketik(p, '#nJml', '3,5', 120); await p.click('#nTambah'); await jeda(p, 300);
      await p.locator('[data-potong=kemeja]').scrollIntoViewIfNeeded(); await jeda(p, 300);
      await ketik(p, '[data-potong=kemeja]', '3', 150); await ketik(p, '[data-potong=kaos]', '4', 150); await ketik(p, '[data-potong=celana]', '2', 150);
      await p.locator('#nFoto').scrollIntoViewIfNeeded(); await jeda(p, 300);
      await p.setInputFiles('#nFoto', path.join(__dirname, 'foto-cucian.jpg'));
      await p.waitForFunction(() => /1 foto tersimpan/.test(document.querySelector('#nFotoInfo').textContent)); await jeda(p, 900);
      await p.locator('#nSimpan').scrollIntoViewIfNeeded(); await p.click('#nSimpan'); await p.waitForURL(/#\/n\//); await p.evaluate(() => scrollTo(0, 0)); await jeda(p, 1800);
    });
    const ani = p.url();
    // L2-c: diambil: jumlah potong dicek ulang
    await p.goto(URL + '#/n/serah1'); await p.waitForSelector('#dSerah'); await jeda(p, 400);
    await rekam(p, 'serah', async () => {
      await jeda(p, 500); await p.click('#dSerah'); await jeda(p, 500);
      await ketik(p, '[data-serah=kemeja]', '3', 150); await ketik(p, '[data-serah=celana]', '2', 150); await p.click('#sOk'); await jeda(p, 1300);
      await ketik(p, '[data-serah=kemeja]', '4', 150); await p.click('#sOk'); await p.waitForSelector('#dTeks'); await jeda(p, 1500);
    });
    // L2-d: cucian siap -> kabari lewat WA sekali ketuk
    await p.goto(ani); await p.waitForSelector('#dLanjut'); await jeda(p, 400);
    await rekam(p, 'kabari', async () => {
      for (let i = 0; i < 3; i++) { await p.click('#dLanjut'); await jeda(p, 650); }
      await p.locator('#dKabar').scrollIntoViewIfNeeded(); await jeda(p, 400);
      await p.evaluate(() => document.querySelector('#dKabar').addEventListener('click', e => e.preventDefault()));
      await p.click('#dKabar'); await jeda(p, 1500);
    });
    // L3-a: simulasi buka laundry
    await p.click('[data-tab=lainnya]'); await jeda(p, 400);
    await rekam(p, 'simulasi', async () => {
      await jeda(p, 400); await p.click('[data-go="#/alat"]'); await jeda(p, 700); await p.click('[data-alat=simulasi]'); await p.waitForSelector('#sModal'); await jeda(p, 800);
      await ketik(p, '#sModal', '25000000', 70); await ketik(p, '#sKgHari', '30', 150); await ketik(p, '#sHarga', '7000', 120); await jeda(p, 500);
      await p.locator('#sHasil').scrollIntoViewIfNeeded(); await jeda(p, 2500);
    });
    // L3-b: aplikasi kasir siap dipakai
    await p.goto(URL + '#/nota'); await p.waitForSelector('#nNama'); await jeda(p, 400);
    await rekam(p, 'kasir', async () => {
      await ketik(p, '#nNama', 'Mbak Dewi'); await ketik(p, '#nJml', '5', 150); await p.click('#nTambah'); await jeda(p, 500);
      await p.locator('#nSimpan').scrollIntoViewIfNeeded(); await p.click('#nSimpan'); await p.waitForURL(/#\/n\//); await p.evaluate(() => scrollTo(0, 0)); await jeda(p, 1600);
    });
    if (galat.length) console.log('GALAT:', galat);
  } finally { await b.close(); srv.kill(); }
})();
