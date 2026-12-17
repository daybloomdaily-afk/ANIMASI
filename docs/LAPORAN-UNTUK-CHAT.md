# Laporan kondisi kode untuk produk "Paket Laundry"

Dibuat 17 Des 2026 dari sesi Claude Code (cloud). Tidak ada kode yang diubah.

## Ringkasan (baca ini dulu)
- **Kode "Untung Bersih Kuliner" TIDAK ADA di repo GitHub mana pun yang bisa diakses akun ini.**
- Login Supabase, setup.sql, batas 2 perangkat, CONFIG.wajibLogin, domain, SMTP: **tidak ditemukan sama sekali**.
- Kode 45 Mini Apps (termasuk laundry) juga **tidak ditemukan**. Yang ada cuma landing page penjualannya (artifact), berisi daftar & deskripsi 45 app.
- Catatan di repo RadjaFarm bilang: **aplikasi dikerjakan user di akun Claude lain**. Kemungkinan besar kodenya ada di akun/PC lain.
- Satu-satunya kode aplikasi yang bisa dibaca: **AnimaKit Studio** (PWA offline + kode lisensi). Polanya bisa jadi acuan.

## Yang sudah diperiksa
| Sumber | Hasil |
|---|---|
| `daybloomdaily-afk/ANIMASI` (repo ini) | Animasi mesin/otomotif. Tidak ada kode app. |
| `daybloomdaily-afk/RadjaFarm` (main + 4 branch) | Konten reels + catatan. Ada `SERAH-TERIMA-APP.md`. Tidak ada kode app. |
| `daybloomdaily-afk/animakit-studio` | PWA AnimaKit Studio (lihat poin 3 & 5). |
| Pencarian kode GitHub: kuliner, laundry, supabase, wajibLogin | 0 hasil. |
| Google Drive: laundry, Untung Bersih, supabase | 0 hasil. |
| Artifact claude.ai milik user | Ada LP "45 Aplikasi Siap Jual", "Konsep Paket Mini Apps UMKM", "Hitung HPP & Harga Jual", dll. Isinya halaman jualan, bukan kode app. |

## 1. Lokasi kode "Untung Bersih Kuliner"
- **Tidak ditemukan.** Tidak ada repo, folder, atau file yang menyebut "Untung Bersih" / "kuliner".
- Petunjuk: `RadjaFarm/CLAUDE.md` (branch `claude/eager-cerf-cys5mf`): "Aplikasi (mini app, LP, pixel/iklan app) dikerjakan user di akun lain."
- Petunjuk lain: `SERAH-TERIMA-APP.md` → "Kode app ayam kemungkinan di PC Windows (folder `LP/`)."
- Stack, lib IndexedDB, dan struktur file: **tidak bisa dilaporkan**, karena kodenya tidak ada di sini.

## 2. Login + sinkron Supabase
- **Tidak ditemukan**: cara kerja, tabel, `setup.sql`, batas 2 perangkat, `CONFIG.wajibLogin`, status deploy, domain, status SMTP.
- Tidak ada satu pun file yang menyebut "supabase" di 3 repo yang bisa diakses.

## 3. Perlindungan link (supaya tidak disebar gratis)
- Versi kuliner: **tidak ditemukan**.
- Yang ada adalah pola di **AnimaKit Studio** (`animakit-studio/app/js/lisensi.js`):
  - Pembeli memasukkan kode `AK-XXXX-XXXX-XXXX`.
  - Aplikasi hanya menyimpan sidik jari SHA-256 (`salt + kode`) di `lisensi-data.js`. Kode aslinya tidak ada di aplikasi.
  - Kode yang valid disimpan di `localStorage` dan dicek ulang setiap kali app dibuka. Kode yang dicabut ikut mati setelah deploy ulang.
  - Ada mode Demo (fitur dibatasi) dan mode PRO.
  - Buat atau cabut kode: `node tools/buat-kode.mjs 100` / `--cabut KODE`. Daftar kode asli ada di `private/kode-lisensi.csv`, jadi repo harus private.
  - **Kelemahan** (tertulis di README-nya): satu kode tetap bisa dipakai bareng-bareng, karena tidak ada server dan tidak ada batas perangkat.

## 4. Aplikasi laundry di produk 45 Mini Apps
- **Lokasi file kode: tidak ditemukan.**
- Yang diketahui hanya dari daftar `APPS` di artifact LP "45 Aplikasi Siap Jual Atas Namamu" (claude.ai/artifact/4pQQnx1sEQefWdhD5adtR8):
  - **Nota Laundry** (kategori Khusus Usaha): nota kiloan & satuan, estimasi selesai otomatis, status cucian, kabari pelanggan "cucian siap" lewat WA.
  - **Hitung Tarif Laundry** (Harga & Modal): modal cuci per kg (deterjen, pewangi, listrik, air, plastik, tenaga), lalu tarif kiloan dan express.
- Klaim LP untuk semua app: jalan offline di HP, ganti merek (nama, logo, WA) lewat satu form, unduh ZIP, hosting gratis (Cloudflare Drop).

## 5. Bisa dipakai ulang vs harus dibuat baru
Karena kode kuliner & 45 app tidak ada di sini, penilaian ini **berdasarkan deskripsi saja, belum dicek ke kodenya**.

**Kemungkinan bisa dipakai ulang (kalau kodenya ditemukan):**
- Kasir → app "Kasir Simpel" (struk, kirim ke WA/PDF, rekap omzet).
- Nota WA → "Nota & Invoice" (nomor otomatis, DP & sisa), "Nota Laundry".
- Buku kas → "Buku Kas Harian".
- Laporan laba → bagian rekap omzet/laba di app-app tersebut.
- Pelanggan & tagih WA → "Data Pelanggan & Repeat Order", "Utang Piutang".

**Yang sudah ada kodenya dan bisa langsung jadi acuan (AnimaKit):**
- Service worker offline: `app/sw.js` (cache `VERSI`, jaringan dulu lalu cache).
- Manifest PWA + ikon: `app/manifest.webmanifest`, `app/icons/`.
- Kode lisensi tanpa server: `app/js/lisensi.js` + `tools/buat-kode.mjs`.
- Config penjual: `app/js/config.js` (link checkout, WA admin).
- Catatan: AnimaKit pakai `localStorage`, **bukan IndexedDB**, dan **tidak punya fitur cadangan data**.

**Harus dibuat baru (tidak ada di kode mana pun yang ditemukan):**
- Mode tim: sinkron maksimal 2 HP (backend, tabel, aturan akses).
- Login dan pembatasan perangkat.
- Penyimpanan IndexedDB + antrean sinkron offline.
- Cadangan/pulihkan data (ekspor/impor).
- Penomoran nota yang aman saat 2 HP sama-sama offline.

## 6. Masalah / utang teknis
- **Dari kode yang ditemukan (AnimaKit):** satu kode lisensi bisa dipakai banyak orang; daftar kode ikut tersimpan di repo; `VERSI` di `sw.js` harus dinaikkan manual setiap deploy.
- **Contoh dari pemilik, belum bisa dikonfirmasi dari kode:**
  - Nomor nota bisa kembar kalau dua HP offline. Kode penomorannya tidak ditemukan, jadi tidak bisa dicek.
  - Proyek Supabase gratis dijeda kalau 1 minggu tidak dipakai. Ini batasan paket gratis Supabase secara umum, bukan temuan dari kode user.
- **Catatan:** produk 45 app di LP diklaim "jalan offline, tanpa server". Kalau Paket Laundry menambah sinkron Supabase, sifat produknya ikut berubah (butuh server dan biaya).

## 7. Yang TIDAK ditemukan
- Kode "Untung Bersih Kuliner" (repo, folder, stack, lib IndexedDB, struktur file).
- `setup.sql`, nama tabel Supabase, URL/proyek Supabase.
- Logika login dan batas 2 perangkat.
- `CONFIG.wajibLogin`.
- Status deploy, domain, hosting app kuliner.
- Status SMTP (email login/OTP).
- Cara app kuliner melindungi link.
- File kode 45 Mini Apps, termasuk Nota Laundry & Hitung Tarif Laundry.
- Kode kasir, nota WA, buku kas, laporan laba, cadangan data, service worker milik app kuliner.
- Bukti nyata bug nomor nota kembar.
- Isi doc "Konsep Paket Mini Apps UMKM" (artifact tipe Docs, tidak dibaca di sesi ini).

## Langkah berikutnya yang disarankan
1. Cek akun Claude lain / PC Windows (folder `LP/`) untuk menemukan kode kuliner & 45 app.
2. Kalau sudah ketemu, push ke repo GitHub (private), lalu jalankan ulang laporan ini.

## Repo GitHub untuk dibaca chat
- Laporan ini: **`daybloomdaily-afk/ANIMASI`**, branch `claude/amazing-pasteur-y1k2tc`, file `docs/LAPORAN-UNTUK-CHAT.md`. Repo ini publik.
- Acuan PWA + lisensi: `daybloomdaily-afk/animakit-studio` (private).
