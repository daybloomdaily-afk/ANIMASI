// Naskah 4 video iklan Usaha Digital. vo = dibaca ElevenLabs; cap = teks di layar (**kata** = sorot oranye).
// lama (detik) = panjang suara asli tiap baris (public/vo/Vx.mp3, dipotong dari timestamp kata Whisper). V1 dipercepat 1,03x, V3 1,1x supaya ≤45 dtk.
export type Baris = {vo: string; cap?: string; lama?: number};
export type Naskah = {id: string; judul: string; konsep: string; tema: 'gelap' | 'terang'; baris: Baris[]};

const CTA_KATA = 'Tap Pesan Sekarang';

export const NASKAH: Naskah[] = [
  {id: 'V1-KaryaUntukUMKM', judul: 'Karya untuk UMKM', konsep: 'Origin Story (brand)', tema: 'gelap', baris: [
    {vo: 'Ekonomi lagi nggak gampang. Banyak orang cari tambahan penghasilan.', cap: 'Ekonomi lagi nggak gampang. Banyak orang cari **tambahan penghasilan.**', lama: 4.32},
    {vo: 'Di sisi lain, banyak UMKM masih nyatet jualan dan utang secara manual.', cap: 'Di sisi lain, banyak UMKM masih nyatet jualan dan utang **secara manual.**', lama: 5.61},
    {vo: 'Dari situ kami bikin empat puluh lima aplikasi mini, khusus buat kebutuhan harian UMKM.', cap: 'Dari situ kami bikin **45 aplikasi mini**, khusus buat kebutuhan harian UMKM.', lama: 5.65},
    {vo: 'Kasir, stok, nota, catatan utang, buku kas. Yang dibuka tiap hari.', cap: 'Kasir, stok, nota, catatan utang, buku kas. Yang dibuka **tiap hari.**', lama: 5.71},
    {vo: 'Semuanya bisa kamu jual lagi atas nama merekmu. Ganti nama dan logo sekali, tanpa coding.', cap: 'Semuanya bisa kamu jual lagi atas nama **merekmu.** Ganti nama & logo sekali, tanpa coding.', lama: 5.78},
    {vo: 'Kamu bantu UMKM di sekitarmu lebih rapi, sekaligus dapat peluang cuan tambahan.', cap: 'Kamu bantu UMKM di sekitarmu **lebih rapi**, sekaligus dapat **peluang cuan tambahan.**', lama: 5.32},
    {vo: 'Sengaja kami bikin murah, supaya lebih banyak orang bisa mulai.', cap: 'Sengaja kami bikin **murah**, supaya lebih banyak orang bisa mulai.', lama: 3.67},
    {vo: `Sembilan puluh sembilan ribu, sekali bayar, tanpa biaya bulanan. ${CTA_KATA}, lihat daftar lengkapnya.`, cap: '', lama: 7.12},
  ]},
  {id: 'V2-DuaPembeli', judul: 'Dua Pembeli', konsep: 'Tale of Two', tema: 'gelap', baris: [
    {vo: 'Dua orang sama-sama beli paket aplikasi siap jual.', lama: 3.65},
    {vo: 'Orang pertama beli paket ratusan tools. Mau dijual, bingung jelasinnya buat apa.', cap: 'Orang pertama beli paket **ratusan tools.** Mau dijual, bingung jelasinnya buat apa.', lama: 5.88},
    {vo: 'Orang kedua pilih aplikasi harian. Kasir, stok, nota, catatan utang.', cap: 'Orang kedua pilih aplikasi **harian.** Kasir, stok, nota, catatan utang.', lama: 6.1},
    {vo: 'Waktu nawarin ke warung sebelah, dia cukup bilang: ini buat catat jualan dan utang pelanggan, tiap hari.', cap: 'Waktu nawarin ke warung sebelah, dia cukup bilang:', lama: 6.86},
    {vo: 'Langsung kebayang manfaatnya. Karena dipakai tiap hari.', cap: 'Langsung kebayang manfaatnya. Karena **dipakai tiap hari.**', lama: 4.18},
    {vo: 'Bedanya bukan di jumlah. Bedanya di kepake, atau nggak.', cap: 'Bedanya bukan di **jumlah.** Bedanya di **kepake** atau nggak.', lama: 4.56},
    {vo: 'Paket ini isinya empat puluh lima aplikasi harian, yang bisa kamu jual atas nama merekmu sendiri.', cap: 'Paket ini isinya **45 aplikasi harian**, bisa kamu jual atas nama **merekmu sendiri.**', lama: 5.86},
    {vo: `Cuma sembilan puluh sembilan ribu, sekali bayar. ${CTA_KATA}.`, cap: '', lama: 4.39},
  ]},
  {id: 'V3-BukuTulis', judul: 'Masih Pakai Buku Tulis', konsep: 'Trend Report (pengamatan)', tema: 'terang', baris: [
    {vo: 'Coba perhatiin warung, laundry, atau kos-kosan dekat rumahmu.', lama: 4.21},
    {vo: 'Banyak yang masih nyatet pakai buku tulis. Utang pelanggan, stok, kas harian.', cap: 'Banyak yang masih nyatet pakai **buku tulis.** Utang pelanggan, stok, kas harian.', lama: 5.42},
    {vo: 'Padahal semuanya sudah pegang HP.', cap: 'Padahal semuanya sudah pegang **HP.**', lama: 2.73},
    {vo: 'Mereka nggak butuh aplikasi canggih. Mereka butuh yang simpel, jalan tanpa internet, dan nggak bayar bulanan.', cap: 'Mereka nggak butuh aplikasi canggih. Mereka butuh yang **simpel.**', lama: 6.58},
    {vo: 'Di situ peluangnya buat kamu.', cap: 'Di situ **peluangnya** buat kamu.', lama: 2.51},
    {vo: 'Paket ini isinya empat puluh lima aplikasi harian UMKM, siap dijual atas nama merekmu.', cap: 'Paket ini isinya **45 aplikasi harian UMKM**, siap dijual atas nama merekmu.', lama: 5.67},
    {vo: 'Laundry, kos, servis, kasir, utang, buku kas. Semua sudah jadi, plus empat puluh delapan video tutorial.', cap: 'Laundry, kos, servis, kasir, utang, buku kas. Semua sudah jadi, plus **48 video tutorial.**', lama: 8.91},
    {vo: `Sembilan puluh sembilan ribu sekali bayar, lagi ada promo akhir tahun, harganya naik lagi satu Januari. ${CTA_KATA}.`, cap: '', lama: 7.99},
  ]},
  {id: 'V4-PayungKemarau', judul: 'Payung di Musim Kemarau', konsep: 'Shock Analogy', tema: 'gelap', baris: [
    {vo: 'Jual aplikasi yang jarang dipakai itu kayak jualan payung pas kemarau.', cap: 'Jual aplikasi yang jarang dipakai itu kayak jualan **payung pas kemarau.**', lama: 4.79},
    {vo: 'Barangnya bagus. Tapi orang nggak butuh sekarang.', cap: 'Barangnya bagus. Tapi orang **nggak butuh** sekarang.', lama: 3.96},
    {vo: 'Sekarang bayangin jualan air minum. Dibutuhkan tiap hari.', cap: 'Sekarang bayangin jualan **air minum.** Dibutuhkan **tiap hari.**', lama: 4.2},
    {vo: 'Aplikasi juga begitu. Kasir, stok, nota, catatan utang, dibuka UMKM setiap hari.', cap: 'Aplikasi juga begitu. Kasir, stok, nota, utang, dibuka UMKM **setiap hari.**', lama: 7.98},
    {vo: 'Itu yang gampang ditawarkan.', cap: 'Itu yang **gampang ditawarkan.**', lama: 2.16},
    {vo: 'Paket ini isinya empat puluh lima aplikasi harian. Isi nama dan logo sekali, semua jadi merekmu.', cap: 'Paket ini isinya **45 aplikasi harian.** Isi nama & logo sekali, semua jadi **merekmu.**', lama: 7.0},
    {vo: 'Jalan tanpa internet, tanpa biaya bulanan, dan ada empat puluh delapan video tutorial, langkah demi langkah.', cap: 'Jalan **tanpa internet**, tanpa biaya bulanan, plus **48 video tutorial** langkah demi langkah.', lama: 7.48},
    {vo: `Sembilan puluh sembilan ribu sekali bayar. ${CTA_KATA}.`, cap: '', lama: 4.3},
  ]},
];

export const FPS = 30;
// perkiraan durasi dari jumlah kata (±2,6 kata/detik + jeda)
export const lamaBaris = (b: Baris) => b.lama ?? Math.max(2.2, b.vo.split(/\s+/).length / 2.6 + .6);
export const jadwal = (n: Naskah) => {
  let t = 0;
  const out = n.baris.map((b) => {const dur = Math.round(lamaBaris(b) * FPS); const o = {from: t, dur}; t += dur; return o;});
  out[out.length - 1].dur += 30; // CTA ditahan 1 detik
  return {out, total: t + 30};
};
