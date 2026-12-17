// Fungsi hitung murni Laundry Beres (tanpa DOM, bisa dites di Node).
export const HARI = 86400000;
export const STATUS = ['Diterima', 'Dicuci', 'Disetrika', 'Siap diambil', 'Diambil'];
export const rp = n => (n < 0 ? '-' : '') + 'Rp' + Math.round(Math.abs(n || 0)).toLocaleString('id-ID');
const r3 = n => Math.round(n * 1000) / 1000;
export const tglKey = ms => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const fmtKg = n => String(r3(n)).replace('.', ',');

// --- kasir
export function bacaBerat(teks) {
  const s = String(teks ?? '').trim().replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s); return n > 0 ? n : null;
}
export function bulatkan(kg, langkah) {
  if (!langkah) return r3(kg);
  const n = r3(kg / langkah);
  return r3(Math.ceil(n) * langkah);
}
export const kgDitagih = (kg, atur) => Math.max(bulatkan(kg, atur.pembulatan), atur.minKg || 0);
export function hargaItem(item, layanan, atur) {
  const dasar = layanan.satuan === 'kg' ? kgDitagih(item.kg || 0, atur) * layanan.harga : (item.q || 0) * layanan.harga;
  return Math.round(dasar + (item.express ? atur.biayaExpress || 0 : 0));
}
// item nota menyimpan salinan harga/satuan layanan saat nota dibuat
export const nilaiItem = (it, atur) => hargaItem(it, { satuan: it.satuan, harga: it.harga }, atur);
export const dibayar = nota => (nota.bayar || []).reduce((a, b) => a + (b.jml || 0), 0);
export function totalNota(nota, atur) {
  const subtotal = (nota.items || []).reduce((a, it) => a + nilaiItem(it, atur), 0);
  const diskon = nota.diskon || 0, ongkir = nota.ongkir || 0, total = Math.max(0, subtotal - diskon + ongkir);
  const bayar = dibayar(nota), sisa = Math.max(0, total - bayar);
  return { subtotal, diskon, ongkir, total, dibayar: bayar, sisa, statusBayar: sisa === 0 && total > 0 ? 'lunas' : bayar > 0 ? 'dp' : sisa === 0 ? 'lunas' : 'belum' };
}
export function nomorNota(atur) {
  const n = atur.nomorBerikut || 1; atur.nomorBerikut = n + 1;
  return `${atur.huruf || 'A'}-${String(n).padStart(4, '0')}`;
}
const tglID = ms => new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
export const potongTeks = p => Object.entries(p || {}).filter(([, v]) => v > 0).map(([k, v]) => `${k} ${v}`).join(', ');
export const jumlahPotong = p => Object.values(p || {}).reduce((a, v) => a + (Number(v) || 0), 0);
export const ATURAN_30 = 'Cucian yang tidak diambil lebih dari 30 hari sejak selesai bukan tanggung jawab laundry.';
export function notaTeks(nota, atur) {
  const t = totalNota(nota, atur), P = atur.profil || {};
  const baris = [`*${P.nama || 'Laundry'}*`, P.alamat || '', `Nota *${nota.no}*`, `Pelanggan: ${nota.nama || '-'}`,
    `Masuk: ${tglID(nota.tgl)} · Selesai: ${tglID(nota.selesai)}`, ''];
  for (const it of nota.items || []) {
    const jml = it.satuan === 'kg' ? `${fmtKg(it.kg)} kg${kgDitagih(it.kg, atur) !== it.kg ? ` (dihitung ${fmtKg(kgDitagih(it.kg, atur))} kg)` : ''}` : `${it.q} ${it.satuan}`;
    baris.push(`- ${it.nama}${it.express ? ' (express)' : ''}: ${jml} = ${rp(nilaiItem(it, atur))}`);
  }
  if (t.diskon) baris.push(`Diskon: -${rp(t.diskon)}`);
  if (t.ongkir) baris.push(`Antar-jemput: ${rp(t.ongkir)}`);
  baris.push(`*Total: ${rp(t.total)}*`);
  baris.push(t.statusBayar === 'lunas' ? 'Status: LUNAS' : `Dibayar: ${rp(t.dibayar)} · Sisa: *${rp(t.sisa)}*`);
  if (jumlahPotong(nota.potong)) baris.push('', `Jumlah potong: ${potongTeks(nota.potong)} (total ${jumlahPotong(nota.potong)})`);
  if ((nota.kondisi || []).length) baris.push(`Kondisi saat terima: ${nota.kondisi.join(', ')}`);
  baris.push('', '_Ketentuan:_');
  if (atur.aturanNota) baris.push(atur.aturanNota);
  baris.push(ATURAN_30);
  return baris.filter((b, i) => b !== '' || baris[i - 1] !== '').join('\n');
}
export const waLink = (wa, teks) => {
  let n = String(wa || '').replace(/\D/g, ''); if (n.startsWith('0')) n = '62' + n.slice(1); else if (n.startsWith('8')) n = '62' + n;
  return `https://wa.me/${n}?text=${encodeURIComponent(teks)}`;
};

// --- anti tertukar
export function cocokPotong(terima, serah) {
  const selisih = {};
  for (const k of new Set([...Object.keys(terima || {}), ...Object.keys(serah || {})])) {
    const d = (Number(serah?.[k]) || 0) - (Number(terima?.[k]) || 0); if (d) selisih[k] = d;
  }
  return { cocok: Object.keys(selisih).length === 0, selisih };
}
export const labelTeks = n => `${n.no}\n${n.nama || '-'}\n${jumlahPotong(n.potong)} potong${jumlahPotong(n.potong) ? ` (${potongTeks(n.potong)})` : ''}`;

// --- status & anti kabur
export const terlambat = (n, kini) => STATUS.indexOf(n.status) < 3 && !!n.selesai && kini > n.selesai;
export function pengingatJatuh(n, kini) {
  if (n.status === 'Diambil') return null;
  const mulai = n.status === 'Siap diambil' ? n.siapPada : null;
  if (!mulai) return null;
  const hari = Math.floor((kini - mulai) / HARI), sudah = n.ingat || [];
  const jatuh = [30, 7, 3].find(h => hari >= h);
  return jatuh && !sudah.includes(jatuh) ? jatuh : null;
}

// --- karyawan
const DILARANG_ADMIN = ['hapusNota', 'ubahHarga', 'ubahAturan', 'lihatLaba'];
export const boleh = (peran, aksi) => peran === 'owner' || !DILARANG_ADMIN.includes(aksi);
export function setoranHarian(nota, kas, tgl, diLaci) {
  let masuk = 0;
  for (const n of nota) for (const b of n.bayar || []) if (b.metode === 'Tunai' && tglKey(b.tgl) === tgl) masuk += b.jml || 0;
  for (const k of kas) if (k.metode === 'Tunai' && tglKey(k.tgl) === tgl) masuk += k.jenis === 'keluar' ? -k.jml : k.jml;
  return { menurutApp: masuk, diLaci, selisih: diLaci - masuk };
}

// --- keuangan
export const hppPerKg = (b, totalKg) => (totalKg > 0 ? Math.round(Object.values(b || {}).reduce((a, v) => a + (Number(v) || 0), 0) / totalKg) : 0);
export const labaBulan = ({ omzet, kg, hppKg, biayaTetap, kerugian = 0 }) => omzet - kg * hppKg - biayaTetap - kerugian;
export function titikImpas({ hargaRataKg, hppKg, biayaTetap, kgSudah }) {
  const m = hargaRataKg - hppKg; if (m <= 0) return { kgPerlu: null, kgSisa: null };
  const kgPerlu = Math.ceil(biayaTetap / m); return { kgPerlu, kgSisa: Math.max(0, kgPerlu - kgSudah) };
}

// --- fitur Pro (bonus)
const kgNota = n => (n.items || []).filter(i => i.satuan === 'kg').reduce((a, i) => a + (i.kg || 0), 0);
// Langganan berkuota: kg aktual dari nota pelanggan dalam periode; kelebihan dihitung per kg.
export function sisaKuota(l, nota) {
  const kgTerpakai = r3(nota.filter(n => n.pelangganId === l.pelangganId && n.tgl >= l.mulai && n.tgl < l.sampai).reduce((a, n) => a + kgNota(n), 0));
  const kgLebih = r3(Math.max(0, kgTerpakai - l.kuotaKg));
  return { kgTerpakai, kgSisa: r3(Math.max(0, l.kuotaKg - kgTerpakai)), kgLebih, biayaLebih: Math.round(kgLebih * (l.hargaLebihKg || 0)) };
}
export const kerugianBulan = (komplain, bulan) => komplain.filter(k => tglKey(k.tgl).startsWith(bulan)).reduce((a, k) => a + (k.biaya || 0), 0);
// Stok: jumlah saat dicatat dikurangi pemakaian per kg dari cucian yang masuk sesudahnya.
export function stokSisa(s, nota) {
  const kg = nota.filter(n => n.tgl >= s.dicatat).reduce((a, n) => a + kgNota(n), 0);
  const sisa = Math.max(0, Math.round(s.jumlah - kg * (s.pakaiPerKg || 0)));
  return { sisa, hampirHabis: sisa <= (s.min || 0) };
}
export function pelangganTidur(pelanggan, nota, hari, kini) {
  const akhir = {}; for (const n of nota) if (n.pelangganId) akhir[n.pelangganId] = Math.max(akhir[n.pelangganId] || 0, n.tgl);
  return pelanggan.filter(p => akhir[p.id] && kini - akhir[p.id] >= hari * HARI)
    .map(p => ({ p, hari: Math.floor((kini - akhir[p.id]) / HARI) })).sort((a, b) => b.hari - a.hari);
}
const angkaWa = w => String(w || '').replace(/\D/g, '').replace(/^62/, '0');
export function cekHitam(pelanggan, nama, wa) {
  const n = String(nama || '').trim().toLowerCase(), w = angkaWa(wa);
  return pelanggan.find(p => p.hitam && ((n && p.nama.toLowerCase() === n) || (w.length >= 6 && angkaWa(p.wa) === w))) || null;
}
export function rekapAbsen(absen, bulan) {
  const m = {};
  for (const a of absen) {
    if (!tglKey(a.masuk).startsWith(bulan)) continue;
    const r = m[a.nama] || (m[a.nama] = { nama: a.nama, hari: 0, jam: 0 });
    r.hari++; if (a.pulang) r.jam = Math.round((r.jam + (a.pulang - a.masuk) / 3600000) * 10) / 10;
  }
  return Object.values(m);
}

// --- alat bonus
const bulat500 = n => Math.ceil(Math.round(n) / 500) * 500;
// Rumus sama dengan "Hitung Tarif Laundry" (45 Mini Apps): modal/kg × (1+untung%), dibulatkan ke atas Rp500.
export function tarifSaran({ biayaBulan, kgBulan, untung = 40, kilat = 30, express = 70 }) {
  if (!(kgBulan > 0)) return null;
  const modalKg = Math.round(biayaBulan / kgBulan), u = 1 + untung / 100;
  return { modalKg, reguler: bulat500(modalKg * u), kilat: bulat500(modalKg * u * (1 + kilat / 100)), express: bulat500(modalKg * u * (1 + express / 100)) };
}
export function simulasiBuka({ modal, kgHari, hargaKg, hppKg, biayaTetap, hariBuka = 26 }) {
  const kgBulan = kgHari * hariBuka, omzet = kgBulan * hargaKg, biayaBahan = kgBulan * hppKg, laba = omzet - biayaBahan - biayaTetap;
  return { kgBulan, omzet, biayaBahan, labaBulan: laba, bulanBalikModal: laba > 0 ? Math.ceil(modal / laba) : null };
}
