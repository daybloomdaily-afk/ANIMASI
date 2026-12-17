import test from 'node:test';
import assert from 'node:assert/strict';
import * as H from '../hitung.js';

const atur = { minKg: 3, pembulatan: 0.5, biayaExpress: 5000, huruf: 'A', nomorBerikut: 1 };
const kiloan = { id: 'k', nama: 'Cuci + setrika', satuan: 'kg', harga: 7000, hari: 2 };
const satuan = { id: 's', nama: 'Bedcover', satuan: 'pcs', harga: 25000, hari: 3 };

// --- T2 kasir
test('bacaBerat', () => {
  assert.equal(H.bacaBerat('4,3'), 4.3); assert.equal(H.bacaBerat('4.3'), 4.3); assert.equal(H.bacaBerat(' 2 '), 2);
  assert.equal(H.bacaBerat('0'), null); assert.equal(H.bacaBerat('-1'), null); assert.equal(H.bacaBerat('abc'), null); assert.equal(H.bacaBerat(''), null);
});
test('bulatkan', () => {
  assert.equal(H.bulatkan(4.3, 0.5), 4.5); assert.equal(H.bulatkan(4.5, 0.5), 4.5); assert.equal(H.bulatkan(4.51, 0.5), 5);
  assert.equal(H.bulatkan(4.3, 0), 4.3); assert.equal(H.bulatkan(0.1 + 0.2, 0.1), 0.3); assert.equal(H.bulatkan(2.2, 1), 3);
});
test('hargaItem: tarif minimal, satuan, express', () => {
  assert.equal(H.hargaItem({ kg: 2 }, kiloan, atur), 21000);
  assert.equal(H.hargaItem({ kg: 4.3 }, kiloan, atur), 31500);
  assert.equal(H.hargaItem({ kg: 2, express: true }, kiloan, atur), 26000);
  assert.equal(H.hargaItem({ q: 2 }, satuan, atur), 50000);
});
test('totalNota: DP, lunas, belum, diskon, ongkir', () => {
  const n = { items: [{ layananId: 'k', kg: 2, harga: 7000, satuan: 'kg' }], bayar: [{ jml: 10000 }], diskon: 0, ongkir: 0 };
  const t = H.totalNota(n, atur);
  assert.equal(t.total, 21000); assert.equal(t.sisa, 11000); assert.equal(t.statusBayar, 'dp');
  assert.equal(H.totalNota({ ...n, bayar: [] }, atur).statusBayar, 'belum');
  assert.equal(H.totalNota({ ...n, bayar: [{ jml: 21000 }] }, atur).statusBayar, 'lunas');
  const d = H.totalNota({ ...n, diskon: 1000, ongkir: 5000, bayar: [] }, atur); assert.equal(d.total, 25000);
});
test('nomorNota berawalan huruf perangkat', () => {
  const a = { ...atur };
  assert.equal(H.nomorNota(a), 'A-0001'); assert.equal(H.nomorNota(a), 'A-0002'); assert.equal(a.nomorBerikut, 3);
  assert.equal(H.nomorNota({ huruf: 'B', nomorBerikut: 12 }), 'B-0012');
});
test('notaTeks memuat nomor, aturan ganti rugi dan 30 hari', () => {
  const n = { no: 'A-0001', nama: 'Bu Sri', tgl: Date.UTC(2026, 11, 17), selesai: Date.UTC(2026, 11, 19), items: [{ nama: 'Cuci + setrika', satuan: 'kg', kg: 4.3, harga: 7000 }], bayar: [], potong: { kemeja: 3 }, kondisi: ['Noda'], diskon: 0, ongkir: 0 };
  const t = H.notaTeks(n, { ...atur, profil: { nama: 'Laundry Tes' }, aturanNota: 'Ganti rugi maks 10x ongkos cuci.' });
  assert.match(t, /A-0001/); assert.match(t, /Ganti rugi maks 10x/); assert.match(t, /30 hari/); assert.match(t, /kemeja 3/); assert.match(t, /Rp31\.500/);
});
test('rp', () => { assert.equal(H.rp(12500), 'Rp12.500'); assert.equal(H.rp(-5000), '-Rp5.000'); });

// --- T3 anti tertukar
test('cocokPotong', () => {
  assert.deepEqual(H.cocokPotong({ kemeja: 3 }, { kemeja: 2 }), { cocok: false, selisih: { kemeja: -1 } });
  assert.deepEqual(H.cocokPotong({ kemeja: 3, celana: 2 }, { kemeja: 3, celana: 2 }), { cocok: true, selisih: {} });
  assert.deepEqual(H.cocokPotong({ kemeja: 1 }, { kemeja: 1, kaos: 1 }), { cocok: false, selisih: { kaos: 1 } });
});
test('labelTeks', () => { assert.match(H.labelTeks({ no: 'A-0007', nama: 'Pak Budi', potong: { kemeja: 3, celana: 2 } }), /A-0007.*Pak Budi.*5 potong/s); });

// --- T4 status & anti kabur
const HARI = 86400000, kini = Date.UTC(2026, 11, 17, 12);
test('terlambat', () => {
  assert.equal(H.terlambat({ status: 'Dicuci', selesai: kini - 1000 }, kini), true);
  assert.equal(H.terlambat({ status: 'Siap diambil', selesai: kini - 1000 }, kini), false);
  assert.equal(H.terlambat({ status: 'Dicuci', selesai: kini + 1000 }, kini), false);
});
test('pengingatJatuh', () => {
  assert.equal(H.pengingatJatuh({ status: 'Siap diambil', siapPada: kini - 7 * HARI, ingat: [3] }, kini), 7);
  assert.equal(H.pengingatJatuh({ status: 'Siap diambil', siapPada: kini - 2 * HARI, ingat: [] }, kini), null);
  assert.equal(H.pengingatJatuh({ status: 'Siap diambil', siapPada: kini - 31 * HARI, ingat: [3, 7] }, kini), 30);
  assert.equal(H.pengingatJatuh({ status: 'Siap diambil', siapPada: kini - 31 * HARI, ingat: [3, 7, 30] }, kini), null);
  assert.equal(H.pengingatJatuh({ status: 'Diambil', siapPada: kini - 9 * HARI, ingat: [] }, kini), null);
});

// --- T5 karyawan
test('boleh', () => {
  for (const a of ['hapusNota', 'ubahHarga', 'ubahAturan', 'lihatLaba']) assert.equal(H.boleh('admin', a), false);
  assert.equal(H.boleh('admin', 'buatNota'), true); assert.equal(H.boleh('owner', 'hapusNota'), true);
});
test('setoranHarian', () => {
  const tgl = '2026-12-17', t = Date.parse('2026-12-17T03:00:00Z');
  const nota = [{ bayar: [{ tgl: t, jml: 30000, metode: 'Tunai' }, { tgl: t, jml: 9000, metode: 'Transfer' }] }, { bayar: [{ tgl: t, jml: 20000, metode: 'Tunai' }] }];
  assert.deepEqual(H.setoranHarian(nota, [], tgl, 45000), { menurutApp: 50000, diLaci: 45000, selisih: -5000 });
  const kas = [{ tgl: t, jenis: 'keluar', jml: 5000, metode: 'Tunai' }];
  assert.deepEqual(H.setoranHarian(nota, kas, tgl, 45000), { menurutApp: 45000, diLaci: 45000, selisih: 0 });
});

// --- T7 keuangan
test('hppPerKg, labaBulan, titikImpas', () => {
  assert.equal(H.hppPerKg({ listrik: 500000, air: 100000, deterjen: 400000, pewangi: 100000, plastik: 50000, gas: 50000 }, 600), 2000);
  assert.equal(H.hppPerKg({ listrik: 1 }, 0), 0);
  assert.equal(H.labaBulan({ omzet: 6000000, kg: 800, hppKg: 2000, biayaTetap: 3000000, kerugian: 15000 }), 1385000);
  assert.deepEqual(H.titikImpas({ hargaRataKg: 7000, hppKg: 2000, biayaTetap: 3000000, kgSudah: 450 }), { kgPerlu: 600, kgSisa: 150 });
  assert.deepEqual(H.titikImpas({ hargaRataKg: 2000, hppKg: 2000, biayaTetap: 1, kgSudah: 0 }), { kgPerlu: null, kgSisa: null });
});

// --- T9 fitur Pro
test('sisaKuota langganan berkuota', () => {
  const l = { pelangganId: 'p1', kuotaKg: 30, hargaLebihKg: 7000, mulai: 0, sampai: 10 * HARI };
  const ns = [{ pelangganId: 'p1', tgl: HARI, items: [{ satuan: 'kg', kg: 20 }] }, { pelangganId: 'p1', tgl: 2 * HARI, items: [{ satuan: 'kg', kg: 13 }, { satuan: 'pcs', q: 1 }] },
    { pelangganId: 'p2', tgl: HARI, items: [{ satuan: 'kg', kg: 9 }] }, { pelangganId: 'p1', tgl: 11 * HARI, items: [{ satuan: 'kg', kg: 5 }] }];
  assert.deepEqual(H.sisaKuota(l, ns), { kgTerpakai: 33, kgSisa: 0, kgLebih: 3, biayaLebih: 21000 });
  assert.deepEqual(H.sisaKuota(l, ns.slice(0, 1)), { kgTerpakai: 20, kgSisa: 10, kgLebih: 0, biayaLebih: 0 });
});
test('kerugianBulan dari komplain', () => {
  const k = [{ tgl: Date.parse('2026-12-05T03:00:00Z'), biaya: 15000 }, { tgl: Date.parse('2026-11-05T03:00:00Z'), biaya: 9000 }];
  assert.equal(H.kerugianBulan(k, '2026-12'), 15000);
});
test('stokSisa berkurang otomatis dari kg masuk', () => {
  const s = { jumlah: 5000, dicatat: 100, pakaiPerKg: 20, min: 1000 };
  const ns = [{ tgl: 50, items: [{ satuan: 'kg', kg: 10 }] }, { tgl: 200, items: [{ satuan: 'kg', kg: 100 }, { satuan: 'kg', kg: 50 }] }];
  assert.deepEqual(H.stokSisa(s, ns), { sisa: 2000, hampirHabis: false });
  assert.deepEqual(H.stokSisa({ ...s, min: 2500 }, ns), { sisa: 2000, hampirHabis: true });
  assert.equal(H.stokSisa({ ...s, jumlah: 100 }, ns).sisa, 0);
});
test('pelangganTidur & cekHitam', () => {
  const ps = [{ id: 'a', nama: 'Ani' }, { id: 'b', nama: 'Budi', wa: '0812 999', hitam: true }, { id: 'c', nama: 'Cici' }];
  const ns = [{ pelangganId: 'a', tgl: kini - 40 * HARI }, { pelangganId: 'a', tgl: kini - 35 * HARI }, { pelangganId: 'c', tgl: kini - 2 * HARI }];
  assert.deepEqual(H.pelangganTidur(ps, ns, 30, kini).map(x => x.p.id), ['a']);
  assert.equal(H.pelangganTidur(ps, ns, 30, kini)[0].hari, 35);
  assert.equal(H.cekHitam(ps, 'budi', '')?.id, 'b'); assert.equal(H.cekHitam(ps, 'Siapa', '0812999')?.id, 'b'); assert.equal(H.cekHitam(ps, 'Ani', ''), null);
});
test('rekapAbsen per orang', () => {
  const a = [{ nama: 'Dewi', masuk: Date.parse('2026-12-01T01:00:00Z'), pulang: Date.parse('2026-12-01T09:30:00Z') }, { nama: 'Dewi', masuk: Date.parse('2026-12-02T01:00:00Z'), pulang: Date.parse('2026-12-02T09:00:00Z') },
    { nama: 'Dewi', masuk: Date.parse('2026-12-03T01:00:00Z') }, { nama: 'Rudi', masuk: Date.parse('2026-11-30T01:00:00Z'), pulang: Date.parse('2026-11-30T05:00:00Z') }];
  assert.deepEqual(H.rekapAbsen(a, '2026-12'), [{ nama: 'Dewi', hari: 3, jam: 16.5 }]);
});

// --- T10 alat
test('tarifSaran (rumus Hitung Tarif Laundry 45 apps)', () => {
  // biaya 3.300.000 / 1.100 kg = 3.000/kg; untung 40% → 4.200 → bulat 500 ke atas 4.500; kilat +30% → 5.460 → 5.500; express +70% → 7.140 → 7.500
  assert.deepEqual(H.tarifSaran({ biayaBulan: 3300000, kgBulan: 1100, untung: 40, kilat: 30, express: 70 }), { modalKg: 3000, reguler: 4500, kilat: 5500, express: 7500 });
  assert.equal(H.tarifSaran({ biayaBulan: 1, kgBulan: 0, untung: 40 }), null);
});
test('simulasiBuka & balik modal', () => {
  const s = H.simulasiBuka({ modal: 30000000, kgHari: 40, hargaKg: 7000, hppKg: 2000, biayaTetap: 2500000, hariBuka: 26 });
  assert.deepEqual(s, { kgBulan: 1040, omzet: 7280000, biayaBahan: 2080000, labaBulan: 2700000, bulanBalikModal: 12 });
  assert.equal(H.simulasiBuka({ modal: 1, kgHari: 1, hargaKg: 1000, hppKg: 2000, biayaTetap: 0 }).bulanBalikModal, null);
});
