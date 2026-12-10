# Rangkuman sesi: Paket Aplikasi UMKM

Terakhir diperbarui: 10 Des 2026. Branch: `claude/magical-meitner-n7wcug`.

## Latar belakang
- Kompetitor yang dianalisa: landing page "#JualAjaDeh! 2" (imronads.my.id), dibangun di Scalev.
  - Jualan 40 aplikasi AI "siap jual" + lisensi resell seharga Rp 49.000 (dicoret dari Rp 97.000), dengan order bump kelas +Rp 15.000.
  - Pakai countdown "5 menit", screenshot omzet Rp 4,7 juta dari 46 order (5–8 Nov), Meta Pixel, dan TikTok Pixel.
  - Aplikasinya kemungkinan besar dibuat dengan Gemini Canvas. Ini dugaan dari gaya tampilannya. Isinya form → AI → hasil, dangkal, temanya campur aduk.
- Komen di iklan kompetitor:
  - "Kenapa harus pindah dari aplikasi gratisan (F&B)?"
  - "Sebutkan 2 dari 40 aplikasi yang berguna buat UMKM."
  - "Ada biaya bulanan AI?"
  - Penjualnya nggak menjawab pertanyaan-pertanyaan itu dengan spesifik.
- Harga pembanding: template Excel/Sheets di Lynk.id Rp 9–79 ribu. Aplikasi kasir langganan sekitar Rp 249 ribu per bulan (Majoo Starter). Ada juga kalkulator HPP web gratis.
- Cek Meta Ads Library: awalnya gagal (API butuh verifikasi, plugin hyper-marketing gagal konek, scraper diblokir). **Sekarang bisa** lewat connector Meta Ads (Facebook MCP) tanpa verifikasi KTP. Hasilnya di bagian "Riset Ads Library" di bawah.

## Riset Ads Library (10 Des 2026)
Sumber: connector Meta Ads, negara ID. Data yang tersedia hanya judul iklan + tanggal mulai. Teks lengkap, gambar, dan biaya iklan tidak ada. Iklan yang jalan lama = tanda kuat iklannya untung.

**Kompetitor langsung:**
- **Kelas UMKM Online** (produk "KalkuLaku", kalkulator HPP). Paling serius:
  - Ada iklan yang jalan sejak 23 Nov dan masih aktif. Ada gelombang baru 6 Des dan 9 Des.
  - Sudutnya: satu menu spesifik per iklan, misalnya "Berapa HPP Dimsummu Sebenarnya?", "Mau Tahu HPP Ayam Geprekmu?", "Jual Donat 3 Ribu? Hitung Dulu", "Geprek 15rb di GrabFood: Untung atau Rugi?", "Bahan Naik? Ubah 1 Angka, Semua Menu Update", "Spreadsheet vs KalkuLaku", "Kelihatan Untung, Padahal Rugi".
- **Paket Lengkap Usaha**: "Promo 7 Aplikasi UMKM Tanpa instal" dan "Jualan Gak tau untung nya ??". Hanya 2 iklan, baru mulai. Konsepnya paling mirip dengan kita.
- **Berkah Digital Nusantara**: "KasirKu Studio 3-in-1 — Sekali Bayar Rp 59.000" dan "Stop Bayar Kasir Bulanan! Cukup Rp 59.000 Selamanya".
- **Aplikasi UMKM Wahyu**: kasir laundry offline Rp 69 ribu sekali bayar. Satu niche (laundry), 6 sudut pandang, misalnya "Laundry Ramai, Uangnya ke Mana?" dan "Nota Rapi Langsung ke WhatsApp Pelanggan".
- **Mini App Indonesia**: "Mini App Kasir UMKM, Sekali Bayar", "Tahu Laba Bersih Usaha Tiap Hari". Temanya campur aduk (pensiun, Meta Ads, status WA).
- Pemain lain: Warung Digital (WaGie Kasir Pro), BJ Kasir POS Lifetime, Suhu Cuan Digital ("Sekali bayar, ga ada biaya bulanan"), Anas Digital (aplikasi showroom), Jalalaba (catat keuangan Rp 99 ribu sekali bayar), Rutin App (per profesi: tukang AC, barbershop).
- Pembanding berlangganan: Majoo (beriklan aktif). Penjual ebook resep + HPP Rp 10 ribu (Astro Taste Recipe, Chef Elin) menyasar pembeli yang sama.

**Pola yang terlihat:**
- "Sekali bayar / tanpa langganan" sudah jadi klaim umum di kisaran Rp 59–99 ribu. Klaim ini saja nggak cukup jadi pembeda.
- Iklan yang paling awet (Kelas UMKM Online) berbicara soal satu masalah dengan satu menu konkret, bukan soal jumlah aplikasi.
- Pemain yang fokus satu niche (laundry, tukang AC, showroom) membuat banyak varian iklan per masalah.

**Implikasi untuk kita (usulan, belum diputuskan):**
- Iklan pembuka sebaiknya pakai HPP per menu (risol, geprek, kopi susu), bukan "15 aplikasi". Bundle ditawarkan di landing page.
- Pembeda yang belum dipakai kompetitor: data yang nyambung antar fitur (HPP → Kasir → Stok → Kas → Laba) dan lisensi resell.
- Harga bundle Rp 79–99 ribu masih masuk kisaran pasar. Harga satuan Rp 25 ribu di bawah kasir Rp 59–69 ribu.

## Keputusan
- Satu niche per paket, masing-masing 15 aplikasi. Paket pertama: **UMKM**, fokus contoh F&B.
- Semua aplikasi jalan **offline, tanpa API key, tanpa biaya bulanan**. Satu file HTML per fitur, rebrand lewat blok `CONFIG`.
- **Aplikasi gabungan**: beranda berisi menu yang menautkan file-file fitur di alamat yang sama. Data dibagi lewat localStorage (sekitar 5 MB, cukup untuk usaha kecil). Versi satuan = kirim file fiturnya saja. Tidak pakai sistem kunci fitur.
- Harga (rencana):
  - Bundle 15 aplikasi Rp 99.000 (tes Rp 79.000 vs Rp 99.000 lewat A/B test Meta).
  - Satuan Rp 25.000, hanya 4 aplikasi andalan: HPP, Kasir, Stok, Buku Kas.
  - Resell + marketing kit Rp 249.000.
  - Order bump video tutorial + caption +Rp 29.000.
- Tanpa testimoni palsu, harga coret palsu, atau countdown palsu.
- Pengiriman: hosting gratis (misalnya Netlify Drop) → pembeli dapat link → di HP pilih "Tambahkan ke layar utama". Paket resell dapat file ZIP.

## Daftar 15 aplikasi
- **Harga & modal:**
  1. Hitung HPP & Harga Jual ✅
  2. Cek Promo & Diskon
  3. Modal Usaha & Balik Modal
- **Jualan harian:**
  4. Kasir
  5. Nota & Invoice WA
  6. Catatan Pesanan/PO
  7. Stok Barang & Bahan
  8. Daftar Belanja Bahan
- **Uang:**
  9. Buku Kas Harian
  10. Laporan Laba Bulanan
  11. Utang Piutang
  12. Data Pelanggan & Repeat Order
- **Promosi:**
  13. Katalog WA
  14. Caption & Balas Chat (template, tanpa AI)
  15. Kalender Promo

## Yang sudah jadi
- `paket-umkm/01-hitung-hpp/index.html`: Kalkulator HPP & Harga Jual. Pratinjau: https://claude.ai/artifact/HPtGrpdWa5A214DJp68Tmh
  - Konversi satuan bahan, harga per tempat jualan + potongan, harga reseller, cek untung/rugi harga sekarang, target pcs per hari.
  - Simpan produk (localStorage key `hpp_umkm_v1`, draft di `hpp_umkm_v1_draft`), kode cadangan, kirim ringkasan ke WA, cetak.
  - Sudah dites di ukuran HP dan laptop.
  - Contoh: risoles mayo, HPP Rp 3.135, harga disarankan Rp 4.500.
- `paket-umkm/landing-page/index.html`: draft landing page (bundle/satuan/resell, FAQ keberatan). Pratinjau: https://claude.ai/artifact/4KT8w5Pb3riuEro4a71tjT
  - Jangan dipakai untuk iklan sebelum semua aplikasinya jadi.
  - Nama brand belum ada. Form checkout nanti diganti form Scalev.
- `CLAUDE.md` (root): pedoman kerja (think first, simple, surgical, verified).

## Langkah berikutnya: Batch 1
Beranda + Kasir + Stok (produk jadi) + Buku Kas + Laporan Laba, datanya nyambung dengan HPP. Tiap fitur dites dengan skenario, misalnya jual 3 risol @4.500 → total Rp 13.500, stok −3, masuk kas.

**Menunggu jawaban user:**
1. Boleh tambah produk langsung di Kasir tanpa HPP? (saran: boleh)
2. Stok bahan baku ditunda ke Batch 2? (saran: ya)
3. Kasir hanya tunai, atau ada pilihan QRIS/transfer untuk pencatatan?

## Hal lain
- Batch 2: Nota, Pesanan, Utang Piutang, Pelanggan, Belanja Bahan.
- Batch 3: Promo, Modal, Katalog, Caption, Kalender.
- Penutup: portal, mode instal + offline (manifest, service worker, ikon), panduan PDF, mockup iklan, landing final.
- Potongan marketplace 10% dan ojol 20% di aplikasi HPP hanya angka awal yang bisa diubah user, bukan data resmi.
- Tombol Cetak tidak jalan di pratinjau Claude, tapi jalan normal di file yang dihosting sendiri.
- Domain `imronads.my.id` dan `cdn.scalev.com` sudah ditambahkan ke environment Default (bisa dihapus).
