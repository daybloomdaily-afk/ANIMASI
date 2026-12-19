# Ringkasan Laundry Beres untuk didiskusikan (19 Des 2026)

## Produknya
- **Laundry Beres**: aplikasi kasir laundry di HP (PWA, jalan offline), dijual **sekali bayar Rp99.000**, ditulis sebagai "harga perkenalan" (tanpa harga coret).
- Dijual di Scalev, toko "Apps's Store", sebagai produk terpisah dari "45 Mini Apps UMKM".
- Setelah bayar, pembeli aktivasi dengan **email + nomor WA** yang diisi saat membeli.
- Bisa dipakai **1 HP** atau **mode tim 2 HP** (owner + admin, data tersinkron). Kalau ganti HP, pembeli bisa melepas HP terlama sendiri, maksimal 1x tiap 30 hari.

## Isi yang didapat pembeli
- **Aplikasi inti:**
  - kasir/nota kiloan & satuan, anti tertukar, status cucian + kabari lewat WA
  - tagih yang belum bayar, karyawan, kas
  - laporan laba, pelanggan & deposit
- **Fitur Pro:** langganan berkuota, komplain & cuci ulang, stok sabun, absensi, daftar hitam, pelanggan tidur + WA promo.
- **5 alat bonus:** simulasi buka laundry, kalkulator harga & balik modal, poster daftar harga, S&K siap tempel, kartu stamp.
- **2 PDF panduan (A5, masing-masing 11 halaman):**
  - Bagian 1 "Buka laundry dari nol"
  - Bagian 2 "Jalankan biar untung"
  - Keduanya dibuka dari menu Lainnya di aplikasi.

## Status: siap jualan
| Bagian | Status |
|---|---|
| Aplikasi + 5 alat | Selesai, live |
| PDF panduan | Selesai, ada di dalam aplikasi |
| Halaman jualan | Live: https://miniapps.myscalev.com/laundry-beres |
| Produk Scalev | Aktif, Rp99.000, sudah masuk toko |
| Aktivasi & mode tim | Live; diuji pakai data pesanan asli: 13/13 lulus |
| Pixel Meta | Terpasang di halaman jualan (sama dengan /promo) |
| Iklan | **Belum dibuat** |

Isi halaman jualan, berurutan:
1. Bagian pembuka berisi harga dan tangkapan layar.
2. Enam masalah laundry beserta jawabannya.
3. Fitur dengan tangkapan layar asli.
4. Mode 1 HP / 2 HP.
5. Bonus: kotak ikon "Yang kamu dapat" ditambah dua kolom, "Mau buka laundry" dan "Laundry sudah jalan".
6. Harga, formulir bayar, dan 10 tanya-jawab.

Formulirnya sama dengan /promo: tanpa ketik ulang email, cara bayar berupa tombol, pesan salah per kolom.

## Yang perlu diputuskan / dibahas
1. **Iklan:**
   - Target: calon pemilik laundry, atau laundry yang sudah jalan? Bisa juga dua iklan terpisah.
   - Bentuk: video, gambar, atau carousel?
   - Berapa budget hariannya?
2. **Garansi:** halaman 45 Mini Apps punya "Garansi Berfungsi", sedangkan Laundry Beres belum menulis garansi apa pun. Mau dipakai juga?
3. **Layanan bantuan:** sekarang hanya formulir lapor di halaman aktivasi, tanpa chat admin. Cukup, atau perlu WA admin?
4. **Batas waktu "harga perkenalan":** belum ditulis. Mau ada tanggal berakhir (dan harga sesudahnya berapa)?
5. **Cara bayar:** toko tidak punya OVO. Halaman Laundry sudah dibersihkan dari tulisan OVO, tapi /promo masih menyebut OVO. Mau dirapikan?
6. **Angka di PDF:** modal, tarif, dan balik modal semuanya contoh. Perlu dicek kewajarannya untuk pasar sasaran.
7. **KBLI di PDF:** sengaja tidak ditulis pasti karena OSS memakai daftar KBLI 2025. Pembaca diarahkan mencari kata "penatu" (kode lama 96200).
8. **Pesanan uji 261219FDROWZE** belum dibayar. Bisa dibiarkan kedaluwarsa, atau dibayar kalau mau mencoba aktivasi di HP sendiri.

## Ide langkah berikutnya
- Materi iklan Meta: 2–3 variasi per target, pakai tangkapan layar asli.
- Video pendek demo kasir: terima cucian sampai nota WA, durasi 15–30 detik.
- Pantau angka setelah iklan jalan: kunjungan → isi form → checkout → bayar. Event Pixel `Gagal_*` menunjukkan kolom mana yang sering salah.
