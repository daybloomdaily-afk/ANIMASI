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
- Cek Meta Ads Library gagal:
  - API-nya butuh verifikasi.
  - Plugin hyper-marketing gagal konek.
  - Halaman Ads Library diblokir untuk scraper.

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
