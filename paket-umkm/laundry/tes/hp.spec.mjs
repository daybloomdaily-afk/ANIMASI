import test from 'node:test';
import assert from 'node:assert/strict';
import { server, hp, mulai, tidakScrollSamping, buatNota, gambarBesar } from './bantu.mjs';

const PORT = 8731;
let srv;
test.before(async () => { srv = await server(PORT); });
test.after(() => srv.kill());

test('T1 kerangka: judul, tanpa scroll samping, SW aktif, jalan offline', async () => {
  const { b, c, p, galat } = await hp(PORT);
  await mulai(p);
  assert.match(await p.title(), /Laundry Beres/);
  assert.ok(await tidakScrollSamping(p));
  await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 10000 });
  await c.setOffline(true);
  await p.reload(); await p.waitForSelector('[data-tab]');
  assert.match(await p.locator('header').innerText(), /Laundry Tes/);
  assert.deepEqual(galat, []);
  await b.close();
});

const pakai = async fn => { const h = await hp(PORT); try { await mulai(h.p); await fn(h); assert.deepEqual(h.galat, []); } finally { await h.b.close(); } };
const HARI = 86400000;

test('T2 kasir: 4,3 kg dibulatkan, berat 0 ditolak, nota WA memuat nomor & aturan 30 hari', () => pakai(async ({ p }) => {
  await p.fill('#nJml', '0'); await p.click('#nTambah');
  assert.match(await p.locator('#nItems').innerText(), /Belum ada cucian/);
  await p.fill('#nJml', '4,3'); await p.click('#nTambah');
  assert.equal(await p.locator('#nTotal').innerText(), 'Rp31.500');
  assert.ok(await tidakScrollSamping(p));
  await p.fill('#nNama', 'Bu Sri'); await p.fill('#nWa', '081234567890'); await p.click('#nSimpan'); await p.waitForURL(/#\/n\//);
  const href = decodeURIComponent(await p.locator('#dWa').getAttribute('href'));
  assert.match(href, /^https:\/\/wa\.me\/6281234567890\?text=/); assert.match(href, /A-0001/); assert.match(href, /30 hari/); assert.match(href, /Rp31\.500/);
  await buatNota(p, { nama: 'Pak Budi' });
  assert.match(await p.locator('#dTeks').innerText(), /A-0002/);
}));

test('T3 anti tertukar: foto dikompres ≤100 KB, serah terkunci sampai potong cocok, memori penuh tidak menggagalkan nota', () => pakai(async ({ p }) => {
  await p.fill('#nNama', 'Bu Ani'); await p.fill('#nJml', '3'); await p.click('#nTambah'); await p.fill('[data-potong="kemeja"]', '3');
  const g = await gambarBesar(p); assert.ok(g.buffer.length > 1_000_000);
  await p.setInputFiles('#nFoto', g); await p.waitForFunction(() => /1 foto tersimpan/.test(document.querySelector('#nFotoInfo').textContent), null, { timeout: 20000 });
  await p.click('#nSimpan'); await p.waitForURL(/#\/n\//);
  const ukuran = await p.evaluate(async () => { const ks = await APP.DB.fotoSemuaKunci(); const b = await APP.DB.fotoAmbil(ks[0]); return b.size; });
  assert.ok(ukuran <= 100 * 1024, 'foto ' + ukuran);
  for (const st of ['Dicuci', 'Disetrika', 'Siap diambil']) { await p.click('#dLanjut'); await p.waitForFunction(t => document.querySelector('h2').textContent.includes(t), st); }
  assert.match(await p.locator('h2').first().innerText(), /Siap diambil/);
  await p.click('#dSerah'); await p.fill('[data-serah="kemeja"]', '2'); await p.click('#sOk');
  assert.match(await p.locator('#sInfo').innerText(), /Belum cocok.*kemeja -1/);
  await p.fill('[data-serah="kemeja"]', '3'); await p.click('#sOk'); await p.waitForSelector('#dTeks');
  assert.match(await p.locator('h2').first().innerText(), /Diambil/);
  // memori penuh
  await p.goto(p.url().split('#')[0] + '#/nota'); await p.waitForSelector('#nNama');
  await p.evaluate(() => { const asli = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = function (v, k) { if (v instanceof Blob) throw new DOMException('penuh', 'QuotaExceededError'); return asli.call(this, v, k); }; });
  await p.fill('#nNama', 'Bu Penuh'); await p.fill('#nJml', '3'); await p.click('#nTambah');
  await p.setInputFiles('#nFoto', g); await p.waitForFunction(() => /Foto gagal disimpan/.test(document.querySelector('#nFotoInfo').textContent), null, { timeout: 20000 });
  await p.click('#nSimpan'); await p.waitForURL(/#\/n\//); assert.match(await p.locator('h2').first().innerText(), /Bu Penuh/);
}));

test('T4 status & anti kabur: terlambat merah, belum diambil terurut, pengingat hari ke-7, kabari siap WA', () => pakai(async ({ p }) => {
  await buatNota(p, { nama: 'Lama' }); await buatNota(p, { nama: 'Baru' }); await buatNota(p, { nama: 'Telat' });
  await p.evaluate(async H => {
    const ns = await APP.DB.semua('nota'), k = Date.now();
    for (const n of ns) {
      if (n.nama === 'Lama') Object.assign(n, { status: 'Siap diambil', siapPada: k - 7 * H, ingat: [3] });
      if (n.nama === 'Baru') Object.assign(n, { status: 'Siap diambil', siapPada: k - 1 * H });
      if (n.nama === 'Telat') Object.assign(n, { selesai: k - 1000, status: 'Dicuci' });
      await APP.DB.simpan('nota', n);
    }
  }, HARI);
  await p.goto(p.url().split('#')[0] + '#/cucian'); await p.waitForSelector('#dafCucian');
  await p.click('[data-f="terlambat"]'); assert.match(await p.locator('#dafCucian').innerText(), /Telat[\s\S]*terlambat/);
  await p.goto(p.url().split('#')[0] + '#/tagih'); await p.waitForSelector('#tAmbil');
  const t = await p.locator('#tAmbil').innerText(); assert.ok(t.indexOf('Lama') < t.indexOf('Baru')); assert.match(t, /ingatkan hari ke-7/);
  await p.locator('#tAmbil .item').first().click(); await p.waitForSelector('#dKabar');
  assert.match(await p.locator('#dKabar').getAttribute('href'), /^https:\/\/wa\.me\//);
  assert.match(decodeURIComponent(await p.locator('#dIngat').getAttribute('href')), /7 hari/);
}));

test('T5 karyawan: admin tanpa hapus & laba, PIN, riwayat ubah, setoran selisih', () => pakai(async ({ p }) => {
  await buatNota(p, { nama: 'Bu Sri', bayar: 31500 });
  await p.goto(p.url().split('#')[0] + '#/karyawan'); await p.waitForSelector('#kaNama');
  await p.fill('#kaNama', 'Dewi'); await p.fill('#kaPin', '1234'); await p.click('#kaOk'); await p.waitForSelector('text=Dewi');
  await p.goto(p.url().split('#')[0] + '#/lainnya'); await p.click('#lKeluar'); await p.waitForSelector('#pinNama');
  await p.selectOption('#pinNama', { label: 'Dewi (admin)' }); await p.fill('#pinIsi', '9999'); await p.click('#pinOk');
  assert.match(await p.locator('#pinInfo').innerText(), /PIN salah/);
  await p.fill('#pinIsi', '1234'); await p.click('#pinOk'); await p.waitForSelector('[data-tab]');
  await p.goto(p.url().split('#')[0] + '#/lainnya'); await p.waitForSelector('[data-menu]');
  assert.equal(await p.locator('[data-menu="laporan"]').count(), 0); assert.equal(await p.locator('[data-menu="atur"]').count(), 0);
  await buatNota(p, { nama: 'Pak Admin' }); assert.equal(await p.locator('#dHapus').count(), 0);
  await p.fill('#dJml', '5000'); await p.click('#dBayar'); await p.waitForFunction(() => /Dibayar: Rp5\.000/.test(document.querySelector('#dTeks')?.textContent));
  await p.goto(p.url().split('#')[0] + '#/riwayat'); await p.waitForSelector('#rDaftar');
  assert.match(await p.locator('#rDaftar').innerText(), /ubah nota A-0002[\s\S]*Dewi[\s\S]*bayar/);
  await p.goto(p.url().split('#')[0] + '#/setoran'); await p.waitForSelector('#sLaci');
  assert.equal(await p.locator('#sApp').innerText(), 'Rp36.500');
  await p.fill('#sLaci', '31500'); assert.match(await p.locator('#sSel').innerText(), /-Rp5\.000/);
  await p.click('#sSimpan'); await p.waitForSelector('text=Setoran tersimpan');
}));

test('T7 laporan: owner lihat laba & titik impas, admin tidak bisa buka', () => pakai(async ({ p }) => {
  await buatNota(p, { nama: 'Bu Sri' });   // 4,3 kg → 4,5 kg × 7000 = 31.500
  await p.goto(p.url().split('#')[0] + '#/laporan'); await p.waitForSelector('#bSimpan');
  await p.fill('[data-biaya="listrik"]', '9000'); await p.fill('#bTetap', '50000'); await p.click('#bSimpan'); await p.waitForFunction(() => document.querySelector('#lLaba').textContent !== 'Rp31.500');
  // hpp 9000/4,5 = 2000; laba = 31500 - 4,5×2000 - 50000 = -27500; impas = ceil(50000/(7000-2000)) = 10 kg → sisa 5,5 → 5.5
  assert.equal(await p.locator('#lLaba').innerText(), '-Rp27.500');
  assert.match(await p.locator('#lImpas').innerText(), /10 kg\/bulan[\s\S]*5\.5 kg lagi|10 kg\/bulan[\s\S]*5,5 kg lagi/);
}));

test('T8 deposit & cadangan: bayar pakai saldo, ekspor-impor mengembalikan data', () => pakai(async ({ p }) => {
  await buatNota(p, { nama: 'Bu Deposit', jml: '2' });
  const pid = await p.evaluate(async () => (await APP.DB.semua('pelanggan'))[0].id);
  await p.goto(p.url().split('#')[0] + '#/p/' + pid); await p.waitForSelector('#pIsi');
  await p.fill('#pIsi', '50000'); await p.click('#pIsiOk'); await p.waitForSelector('text=Rp50.000');
  await buatNota(p, { nama: 'Bu Deposit', jml: '2', bayar: 21000, metode: 'Saldo' });
  assert.match(await p.locator('#dTeks').innerText(), /LUNAS/);
  await p.goto(p.url().split('#')[0] + '#/p/' + pid); await p.waitForSelector('#pSaldo');
  assert.equal(await p.locator('#pSaldo').innerText(), 'Rp29.000');
  await p.goto(p.url().split('#')[0] + '#/cadangan'); await p.waitForSelector('#cEkspor');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#cEkspor')]); const file = await dl.path();
  await p.evaluate(async () => { for (const n of await APP.DB.semua('nota')) await APP.DB.hapus('nota', n.id); });
  assert.equal(await p.evaluate(async () => (await APP.DB.semua('nota')).length), 0);
  await p.setInputFiles('#cImpor', file); await p.waitForURL(/#\/cucian/); await p.waitForSelector('#dafCucian');
  assert.equal(await p.evaluate(async () => (await APP.DB.semua('nota')).length), 2);
  assert.match(await p.locator('#dafCucian').innerText(), /A-0002/);
}));
