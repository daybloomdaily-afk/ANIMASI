// Naskah 4 video iklan Usaha Digital. vo = dibaca ElevenLabs; cap = teks di layar (**kata** = sorot oranye).
// lama (detik) = perkiraan sementara; nanti diganti panjang suara asli.
export type Baris = {vo: string; cap?: string; lama?: number};
export type Naskah = {id: string; judul: string; konsep: string; tema: 'gelap' | 'terang'; baris: Baris[]};

const CTA_KATA = 'Tap Pesan Sekarang';

export const NASKAH: Naskah[] = [
  {id: 'V1-KaryaUntukUMKM', judul: 'Karya untuk UMKM', konsep: 'Origin Story (brand)', tema: 'gelap', baris: [
    {vo: 'Ekonomi lagi nggak gampang. Banyak orang cari tambahan penghasilan.', cap: 'Ekonomi lagi nggak gampang. Banyak orang cari **tambahan penghasilan.**'},
    {vo: 'Di sisi lain, banyak UMKM masih nyatet jualan dan utang secara manual.', cap: 'Di sisi lain, banyak UMKM masih nyatet jualan dan utang **secara manual.**'},
    {vo: 'Dari situ kami bikin empat puluh lima aplikasi mini, khusus buat kebutuhan harian UMKM.', cap: 'Dari situ kami bikin **45 aplikasi mini**, khusus buat kebutuhan harian UMKM.'},
    {vo: 'Kasir, stok, nota, catatan utang, buku kas. Yang dibuka tiap hari.', cap: 'Kasir, stok, nota, catatan utang, buku kas. Yang dibuka **tiap hari.**'},
    {vo: 'Semuanya bisa kamu jual lagi atas nama merekmu. Ganti nama dan logo sekali, tanpa coding.', cap: 'Semuanya bisa kamu jual lagi atas nama **merekmu.** Ganti nama & logo sekali, tanpa coding.'},
    {vo: 'Kamu bantu UMKM di sekitarmu lebih rapi, sekaligus dapat peluang cuan tambahan.', cap: 'Kamu bantu UMKM di sekitarmu **lebih rapi**, sekaligus dapat **peluang cuan tambahan.**'},
    {vo: 'Sengaja kami bikin murah, supaya lebih banyak orang bisa mulai.', cap: 'Sengaja kami bikin **murah**, supaya lebih banyak orang bisa mulai.'},
    {vo: `Sembilan puluh sembilan ribu, sekali bayar, tanpa biaya bulanan. ${CTA_KATA}, lihat daftar lengkapnya.`, cap: ''},
  ]},
  {id: 'V2-DuaPembeli', judul: 'Dua Pembeli', konsep: 'Tale of Two', tema: 'gelap', baris: [
    {vo: 'Dua orang sama-sama beli paket aplikasi siap jual.'},
    {vo: 'Orang pertama beli paket ratusan tools. Mau dijual, bingung jelasinnya buat apa.', cap: 'Orang pertama beli paket **ratusan tools.** Mau dijual, bingung jelasinnya buat apa.'},
    {vo: 'Orang kedua pilih aplikasi harian. Kasir, stok, nota, catatan utang.', cap: 'Orang kedua pilih aplikasi **harian.** Kasir, stok, nota, catatan utang.'},
    {vo: 'Waktu nawarin ke warung sebelah, dia cukup bilang: ini buat catat jualan dan utang pelanggan, tiap hari.', cap: 'Waktu nawarin ke warung sebelah, dia cukup bilang:'},
    {vo: 'Langsung kebayang manfaatnya. Karena dipakai tiap hari.', cap: 'Langsung kebayang manfaatnya. Karena **dipakai tiap hari.**'},
    {vo: 'Bedanya bukan di jumlah. Bedanya di kepake, atau nggak.', cap: 'Bedanya bukan di **jumlah.** Bedanya di **kepake** atau nggak.'},
    {vo: 'Paket ini isinya empat puluh lima aplikasi harian, yang bisa kamu jual atas nama merekmu sendiri.', cap: 'Paket ini isinya **45 aplikasi harian**, bisa kamu jual atas nama **merekmu sendiri.**'},
    {vo: `Cuma sembilan puluh sembilan ribu, sekali bayar. ${CTA_KATA}.`, cap: ''},
  ]},
  {id: 'V3-BukuTulis', judul: 'Masih Pakai Buku Tulis', konsep: 'Trend Report (pengamatan)', tema: 'terang', baris: [
    {vo: 'Coba perhatiin warung, laundry, atau kos-kosan dekat rumahmu.'},
    {vo: 'Banyak yang masih nyatet pakai buku tulis. Utang pelanggan, stok, kas harian.', cap: 'Banyak yang masih nyatet pakai **buku tulis.** Utang pelanggan, stok, kas harian.'},
    {vo: 'Padahal semuanya sudah pegang HP.', cap: 'Padahal semuanya sudah pegang **HP.**'},
    {vo: 'Mereka nggak butuh aplikasi canggih. Mereka butuh yang simpel, jalan tanpa internet, dan nggak bayar bulanan.', cap: 'Mereka nggak butuh aplikasi canggih. Mereka butuh yang **simpel.**'},
    {vo: 'Di situ peluangnya buat kamu.', cap: 'Di situ **peluangnya** buat kamu.'},
    {vo: 'Paket ini isinya empat puluh lima aplikasi harian UMKM, siap dijual atas nama merekmu.', cap: 'Paket ini isinya **45 aplikasi harian UMKM**, siap dijual atas nama merekmu.'},
    {vo: 'Laundry, kos, servis, kasir, utang, buku kas. Semua sudah jadi, plus empat puluh delapan video tutorial.', cap: 'Laundry, kos, servis, kasir, utang, buku kas. Semua sudah jadi, plus **48 video tutorial.**'},
    {vo: `Sembilan puluh sembilan ribu sekali bayar, harga naik lagi satu Januari. ${CTA_KATA}.`, cap: ''},
  ]},
  {id: 'V4-PayungKemarau', judul: 'Payung di Musim Kemarau', konsep: 'Shock Analogy', tema: 'gelap', baris: [
    {vo: 'Jual aplikasi yang jarang dipakai itu kayak jualan payung pas kemarau.', cap: 'Jual aplikasi yang jarang dipakai itu kayak jualan **payung pas kemarau.**'},
    {vo: 'Barangnya bagus. Tapi orang nggak butuh sekarang.', cap: 'Barangnya bagus. Tapi orang **nggak butuh** sekarang.'},
    {vo: 'Sekarang bayangin jualan air minum. Dibutuhkan tiap hari.', cap: 'Sekarang bayangin jualan **air minum.** Dibutuhkan **tiap hari.**'},
    {vo: 'Aplikasi juga begitu. Kasir, stok, nota, catatan utang, dibuka UMKM setiap hari.', cap: 'Aplikasi juga begitu. Kasir, stok, nota, utang, dibuka UMKM **setiap hari.**'},
    {vo: 'Itu yang gampang ditawarkan.', cap: 'Itu yang **gampang ditawarkan.**'},
    {vo: 'Paket ini isinya empat puluh lima aplikasi harian. Isi nama dan logo sekali, semua jadi merekmu.', cap: 'Paket ini isinya **45 aplikasi harian.** Isi nama & logo sekali, semua jadi **merekmu.**'},
    {vo: 'Jalan tanpa internet, tanpa biaya bulanan, dan ada empat puluh delapan video tutorial, langkah demi langkah.', cap: 'Jalan **tanpa internet**, tanpa biaya bulanan, plus **48 video tutorial** langkah demi langkah.'},
    {vo: `Sembilan puluh sembilan ribu sekali bayar. ${CTA_KATA}.`, cap: ''},
  ]},
];

export const FPS = 30;
// perkiraan durasi dari jumlah kata (±2,6 kata/detik + jeda)
export const lamaBaris = (b: Baris) => b.lama ?? Math.max(2.2, b.vo.split(/\s+/).length / 2.6 + .6);
export const jadwal = (n: Naskah) => {
  let t = 0;
  const out = n.baris.map((b) => {const dur = Math.round(lamaBaris(b) * FPS); const o = {from: t, dur}; t += dur; return o;});
  out[out.length - 1].dur += 45; // CTA ditahan 1,5 detik
  return {out, total: t + 45};
};
