# Laporan tugas penjual, 23 Des 2026

Tugas: `docs/TUGAS-PENJUAL-23DES.md`. Yang tidak disentuh: Laundry Beres, iklan Meta, kode 45 aplikasi, dan alamat usaha-digital-app.pages.dev.

## A. Panduan: selesai dan tayang
- **`panduan-online.html`**
  - Netlify Drop sekarang pilihan pertama ("Disarankan"); Cloudflare Drop jadi cadangan.
  - Peringatan "link workers.dev bisa diblokir sebagian WiFi" muncul di kartu pilihan dan di langkah Cloudflare.
  - Ditambahkan kalimat "Data pembeli terikat ke link. Saat update, pakai situs yang sama supaya link tetap."
  - Kotak "Jangan tutup halaman sebelum klik Claim" ada di langkah Netlify dan Cloudflare.
- **`member.html`**: langkah 3 untuk reseller sekarang mengarahkan pembeli ke tab **Cara pakai (ikon ?)** di tiap aplikasi.
- **PDF dibuat ulang**: `panduan-lengkap.pdf` (19 hal., isi baru ada) dan `panduan.pdf` (12 hal.).
  - Skrip PDF sempat macet karena dialog "Kartu pamer" menutupi tombol. Skrip saya perbaiki dengan satu baris; halaman member tidak diubah.
- **Deploy** (deployment `25967ecd`): 6 file, yaitu 3 halaman member, panduan online-kan, dan 2 PDF.
  - Kode Worker dan kode aplikasi tidak berubah. Video tetap 50 mp4.

## B + C. /promo satu paket Rp99.000: tayang (tampilan `4536157`)
**Scalev**
- Harga varian 682375 diubah dari Rp149.000 jadi **Rp99.000**. ID varian dan link akses tetap.
- Deskripsi produk 526583 diperbarui: tambah "Boleh untuk usaha sendiri", plus kalimat bantuan WiFi/WA (247 karakter).
- Varian 682374 (Pakai Sendiri) **tidak dihapus**, hanya tidak dipakai lagi di halaman.

**Halaman**
- Judul, subjudul, dan tombol "Ambil 45 Aplikasinya — Rp99.000" persis sesuai tugas.
- Satu kartu harga hasil gabungan isi dua kartu, ditambah "Boleh juga dipakai untuk usahamu sendiri."
- "4 pembeli = balik modal", dan catatan "bukan jaminan" tetap ada.
- FAQ, bar bawah, dan judul tab sudah dirapikan.
- Meta deskripsi pratinjau link (diatur di `kirim.py`) masih menulis Rp149.000; sudah diganti.
- Form hanya memakai varian **682375**.

**Cek di halaman asli, HP 390 px**
- 1 kartu harga, 1 pilihan di form, total **Rp99.000**.
- "149" dan "Pakai Sendiri" tidak ada di halaman. "149" hanya tersisa di nama file gambar, yang tidak tampil.
- Demo kasir terbuka.
- Piksel jalan: `fbq` dimuat, PageView, DemoBuka, LihatForm.
- Tidak ada error JS. Tidak ada pesanan yang dibuat.

**Catatan:** skrip piksel dimuat saat uji, jadi Meta mungkin mencatat 2–3 kunjungan uji.

**Tes lokal (lulus)**
| Tes | Hasil |
|---|---|
| /promo | 36/36, tes disesuaikan ke satu paket |
| Demo | 80/80 |
| Aplikasi | 0 ❌ |
| Alur dan merek | lulus |

**Tetap ada:** petunjuk bayar, garansi 7 hari, WA 085166662517, aturan hak jual ulang, dan link Laundry Beres. Tidak ada harga coret, hitung mundur, atau testimoni.

## D. Video M2: belum bisa, terhambat suara
- **Gemini TTS ditolak** (401 `API_KEY_SERVICE_BLOCKED`): kunci Google yang tersambung tidak diizinkan untuk layanan ini.
- Kata "termasuk" tidak pernah diucapkan suara itu di VO mana pun, jadi kalimat baru tidak bisa disusun dari rekaman yang ada. Saya tidak memalsukan suara dengan potongan kata.
- **Sudah disiapkan:**
  - Teks layar penutup: Rp99.000 · Sekali bayar · Sudah termasuk hak jual ulang · Cek di link.
  - Waktu muncul teks layar mengikuti kalimat baru.
  - Naskah VO di `buat_vo.py` dan `vo_waktu.py`.
  - Uji `gen.py` dengan waktu perkiraan berjalan baik. Belum dirender.
  - `out/M2.mp4` lama (dipakai iklan) tidak disentuh, dan tidak ada yang diunggah ke Meta.

## Yang perlu pemilik lakukan
1. **Untuk video M2, pilih salah satu:**
   - kirim rekaman kalimat akhir (atau seluruh VO M2) dengan suara yang sama, sebagai `paket-umkm/iklan/vo/M2.mp3`;
   - atau izinkan Generative Language API di kunci Google yang tersambung.
   Setelah itu, render cukup satu perintah (lihat `docs/LAPORAN-SIAP-IKLAN.md`, langkah C). Perlu memasang `faster-whisper` dulu.
2. Iklan Meta yang aktif masih menyebut Rp149.000 (M2 dan lainnya). Sesuai tugas, iklan tidak saya sentuh.
