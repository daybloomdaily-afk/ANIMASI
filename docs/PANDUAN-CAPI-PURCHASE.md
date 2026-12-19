# Panduan: supaya event "Purchase" masuk ke Meta (20 Des 2026)

**Masalahnya:** sudah ada 3 pesanan lunas di `/promo` (terakhir #261220JFWWYBJ, 20 Des), tapi di piksel
"Mini Apps UMKM" (1486442350310288) event **Purchase jumlahnya 0**.
Penyebabnya: di Scalev, piksel itu **Conversion API = mati** dan **token = kosong**.
Pembeli membayar di halaman DOKU, bukan di LP, jadi Purchase hanya bisa dikirim Scalev lewat server (Conversions API),
dan untuk itu Scalev perlu token.

Total waktu: sekitar 5 menit. Token cukup ditempel di Scalev, **jangan ditempel di chat**.

---

## Langkah 1: buat token di Meta Events Manager

1. Buka link ini (login pakai akun Facebook yang memegang piksel):
   **https://business.facebook.com/events_manager2/list/dataset/1486442350310288/settings**
   - Kalau muncul halaman kosong atau error, buka https://business.facebook.com/events_manager2 ,
     lalu di daftar kiri klik piksel **Mini Apps UMKM** (ID 1486442350310288), lalu tab **Settings / Pengaturan**.
2. Gulir ke bagian **Conversions API** → cari **"Set up direct integration"** / **"Siapkan integrasi langsung"**.
3. Klik **Generate access token** / **Buat token akses**.
   - Kalau tombolnya abu-abu: akun Anda belum jadi admin piksel. Buka Business Settings → Data Sources → Datasets/Pixels →
     Mini Apps UMKM → tambahkan diri Anda dengan akses penuh, lalu ulangi.
4. Token muncul (teks panjang, diawali `EAA...`). Klik **Copy**. Token ini hanya ditampilkan sekali,
   jadi biarkan tab ini terbuka sampai Langkah 2 selesai.

## Langkah 2: tempel token di Scalev

1. Buka dashboard Scalev: **https://app.scalev.id**, lalu masuk ke bisnis yang tokonya "miniapps".
2. Cari menu pengaturan piksel: biasanya **Pengaturan → Pixel / Analytics → Facebook Pixel**.
   (Saya tidak bisa melihat tampilan dashboard Scalev. Kalau namanya beda, cari halaman yang menampilkan daftar piksel.)
3. Klik piksel **Mini Apps UMKM (1486442350310288)** → **Edit**.
4. Nyalakan **Conversion API**.
5. Tempel token di kolom **Conversion Token / Access Token**.
6. Kolom **Test Event Code** biarkan kosong.
7. Klik **Simpan**.

## Langkah 3: kabari saya

Cukup tulis "token sudah dipasang" di chat. Setelah itu saya akan:
1. Cek lewat API bahwa piksel di Scalev sudah `Conversion API = aktif` dan tokennya terisi (nilai tokennya tidak saya baca).
2. Kirim ulang event Purchase untuk pesanan 20 Des (#261220JFWWYBJ) lewat fitur "trigger purchase" Scalev.
   Pesanan 12–13 Des kemungkinan ditolak Meta karena umurnya sudah lebih dari 7 hari, dan itu tidak apa-apa.
3. Cek di Meta bahwa **Purchase** sudah muncul di piksel.
4. Cek apakah iklannya dioptimasi untuk pembelian. Kalau ya, Meta baru bisa belajar dari pembeli setelah perbaikan ini.

---

### Status lain dari pengecekan 20 Des
- `/promo` dan `/laundry-beres` bisa dibuka normal (HTTP 200).
- Pesanan #261220JFWWYBJ: Pakai Sendiri Rp99.000, lunas via DANA, status Selesai, link download terkirim, UTM iklan fb tercatat.
- Laundry Beres: 1 pesanan belum dibayar (19 Des, tanpa UTM), belum ada yang lunas.
