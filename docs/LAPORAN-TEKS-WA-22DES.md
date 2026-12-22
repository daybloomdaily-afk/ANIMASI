# Laporan: teks otomatis tombol WA dibedakan (22 Des 2026)

Tujuan: dari pesan pertama, pemilik langsung tahu pengirimnya **calon pembeli** atau **sudah beli**.
Yang diubah hanya teks pesan. Nomor tetap 6285166662517. Harga, desain, iklan, alur bayar, dan link akses tidak berubah.

## Teks lama → teks baru
| File | Link | Teks lama | Teks baru |
|---|---|---|---|
| `landing/src-bos.html` (/promo) | 3 | Halo Usaha Digital, saya mau tanya 45 Mini Apps | Halo Usaha Digital, saya mau tanya sebelum beli 45 Mini Apps |
| `landing-laundry/src.html` (/laundry-beres) | 3 | Halo, saya mau tanya Laundry Beres | Halo Usaha Digital, saya mau tanya sebelum beli Laundry Beres |
| `mini/src/aktivasi.html` (tombol bantuan aktivasi) | 1 | Halo, saya mau tanya Laundry Beres | Halo Usaha Digital, saya sudah beli dan butuh bantuan aktivasi. Email saat beli: |
| `mini/src/inti.js` `_tanyaAdmin` (45 aplikasi) | 1 | Halo admin ${MEREK.nama}, saya mau tanya soal aplikasi ${APP.judul}: | Halo admin ${MEREK.nama}, saya pengguna aplikasi ${APP.judul}, mau tanya: |
| `mini/src/hub.html` (beranda daftar aplikasi) | 1 | Halo admin '+MEREK.nama+', saya mau tanya soal aplikasinya. | Halo admin '+MEREK.nama+', saya lihat halaman daftar aplikasi, mau tanya: |

- **Demo Kasir:** tidak punya tombol WA. Di build demo, `kirimWA` dihapus dan `MEREK.wa` dikosongkan, jadi tidak ada yang diubah.
- **Ganti Merek (resell):** teks aplikasi dan beranda tetap memakai `${MEREK.nama}`. Tes merek lulus.
- **Tombol WA lain yang dicek dan sengaja tidak diubah:**
  - Tombol WA di 45 aplikasi ke pelanggan si pengguna (struk, tagihan, pengingat). Itu bukan pesan ke admin.
  - `promosi.html`: teks promosi milik reseller.
  - `laundry/hitung.js`: pesan ke pelanggan laundry.
  - `app/index.html`: produk lama, nomor admin kosong, jadi tombolnya tidak tampil.
  - `worker.js`: link WA pembeli di email notifikasi ke pemilik.

## Tes (semua lulus)
| Tes | Hasil |
|---|---|
| `mini/tes.js` | 0 ❌ |
| `tes-merek.js` | lulus |
| `tes-demo.js` | 80/80 |
| `tes/demo-worker.mjs` | lulus |
| `tes/pengingat.mjs` | lulus |
| /promo `tes.js` | 34/34 (ditambah cek: 3 link berteks baru) |
| /laundry-beres `tes.js` | 32/32 (cek lama disesuaikan ke teks baru) |
| Laundry aplikasi | 0 gagal |

## Deploy dan publish
**Aplikasi**
- 48 file diunggah: 45 aplikasi, beranda, aktivasi, dan `sw.js`. Kode Worker tidak berubah. Deployment `f6aebef8`.
- Versi cache `mini-fb2b52245c` → `mini-159494d046`, jadi HP pembeli lama ikut dapat versi baru. Data di HP tidak disentuh.
- Penyimpanan situs tetap memuat **50 mp4 + 7 PDF**. Sesudah deploy, repo dan yang tayang tidak berbeda.

**/promo (418914)**
- Sebelum dikirim: live = repo, persis. Bedanya hanya 3 teks.
- Sesudah dikirim: tampilan `4534316` = `dist`, persis. CSP tetap memuat alamat Pages.

**/laundry-beres (426419)**
- Sebelum dikirim, live berbeda dari repo:
  - editor Scalev sudah memindah 14 foto ke CDN-nya;
  - editor menambahkan `crossorigin="anonymous"`.
- Foto CDN **identik byte per byte** dengan foto di repo, dan tidak ada beda lain. Repo saya samakan dengan live (URL CDN + crossorigin), seperti /promo dulu.
- Hasil build = live persis, kecuali 3 teks. Ukuran halaman tetap 43 KB, tidak membengkak jadi 660 KB.
- Sesudah dikirim: tampilan `4534318` = `dist`, persis. Varian form tetap 696615, dan event form tetap kosong seperti sebelumnya.

**Cek di halaman asli (browser HP 390 px)**
- /promo: 3 link WA, nomor 6285166662517, teks baru, tidak ada error, tidak ada gambar gagal dimuat.
- /laundry-beres: 3 link WA, nomor 6285166662517, teks baru, foto tampil 15/15, tidak ada error.
- Alamat lama dan alamat Pages: aktivasi dan beranda memakai teks baru, `sw.js` versi baru, `/kasir` tanpa login tetap 401.
