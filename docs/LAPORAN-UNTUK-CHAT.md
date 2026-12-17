# Laporan kondisi kode untuk produk "Paket Laundry" (REVISI)

Dibuat 17 Des 2026. Tidak ada kode yang diubah.
**Revisi:** versi pertama laporan ini salah, karena hanya memeriksa 1 dari 9 branch repo ANIMASI. Semua kodenya ternyata ada di repo ini.

## 0. Prompt siap pakai untuk chat Claude (sudah ada)
- **`docs/produk-miniapps/PROMPT-CHAT-CLAUDE.md`** di branch `claude/great-heisenberg-517fkt` (±32 KB).
  Isinya: prompt pembuka, rangkuman keputusan, design doc Paket Laundry (DRAF), dan semua riset laundry. Bisa langsung di-upload ke chat.
- Link: https://github.com/daybloomdaily-afk/ANIMASI/blob/claude/great-heisenberg-517fkt/docs/produk-miniapps/PROMPT-CHAT-CLAUDE.md
- Di folder yang sama: `design-paket-laundry.md`, `RANGKUMAN.md`, `riset-kompetitor-laundry.md`, dan riset lainnya.

## Peta branch (repo `daybloomdaily-afk/ANIMASI`)
| Branch | Isi |
|---|---|
| `claude/pensive-clarke-yvhmzh` (terbaru, 17 Des) | **Kode utama**: app kuliner `paket-umkm/app/`, `paket-umkm/supabase/`, 45 Mini Apps `paket-umkm/mini/`, landing, iklan, `RANGKUMAN-PAKET-UMKM.md`, `RANGKUMAN.md` |
| `claude/cool-ramanujan-w11imn`, `claude/eloquent-brown-ygte1n` | Versi lebih lama dari isi yang sama |
| `claude/great-heisenberg-517fkt` | Rombak produk → Paket Laundry: prompt, design doc, riset |
| `claude/practical-ptolemy-txwr04` | Riset laundry (versi sebelum design doc) |
| `claude/magical-meitner-n7wcug` | App HPP lama (cikal bakal app kuliner) |
| `claude/admiring-darwin-0vnmhj` | Riset produk digital & validasi ide |

## 1. Aplikasi "Untung Bersih Kuliner"
- **Lokasi:** `paket-umkm/app/` di branch `pensive-clarke`. Arsip brief + screenshot: `paket-umkm/untung-bersih-kuliner/`.
- **Live:** https://paket-umkm.vercel.app (project Vercel `paket-umkm`, root `paket-umkm/app`).
- **Stack:** HTML/CSS/JS murni dalam **1 file `index.html`** (±185 KB), tanpa framework, tanpa build.
  - Data: **IndexedDB langsung (tanpa library)**, disimpan sebagai 1 objek `D`.
  - Pengaturan ukuran huruf disimpan di `localStorage`.
  - PDF dibuat dengan penulis PDF buatan sendiri (tanpa library), jalan offline.
- **File utama:** `index.html`, `sw.js` (cache offline, VERSI `ub-…`), `manifest.webmanifest`, `ikon/`.
- **Fitur (15):** HPP & harga per kanal, kasir + struk (gambar/cetak 58–80 mm/WA), stok, buku kas, laporan laba, nota/invoice, pesanan + DP, utang piutang, pelanggan, belanja bahan, katalog, prompt promosi AI, konsultan AI (prompt), cadangan/pulihkan, 15 jenis PDF + Excel.
- **Cara ganti niche:** dirancang sebagai merek payung. Niche lain cukup ganti `edisi` + data contoh di `CONFIG`.

## 2. Login + sinkron Supabase
- **File:** `paket-umkm/supabase/setup.sql` + `PANDUAN-SUPABASE.md`. Kode sinkron ada di `paket-umkm/app/index.html`.
- **Aktif hanya kalau `CONFIG.supabaseUrl` + `supabaseKey` diisi.** Kalau kosong, aplikasi tetap offline biasa. (Keduanya sudah terisi di production.)
- **Login:** email pembeli → kode 6 angka dari email (tanpa password). Email harus ada di daftar pembeli.
- **Tabel:** `pembeli` (email yang boleh login), `perangkat` (maks 2), `data_usaha` (1 salinan data per akun). Semua dikunci Row Level Security.
- **Batas 2 perangkat:** perangkat ke-3 diminta mengeluarkan salah satu perangkat lama. Perangkat yang dikeluarkan tetap punya data, tapi berhenti sinkron.
- **Sinkron:** 6 detik setelah ada perubahan, tiap 1 menit, saat app dibuka, saat internet kembali, dan lewat tombol "Sinkron sekarang".
  - Aturan gabung: yang terakhir diubah menang. Stok dijumlahkan selisihnya. Nomor nota diambil yang terbesar.
- **Admin:** `#/admin` untuk menempel/menghapus email pembeli. Ada halaman kebijakan privasi di `#/privasi`.
- **Supabase:** project "Mini APPS", paket Free, region Singapore. setup.sql sudah dijalankan. Sudah di production sejak 11 Des.
- **`CONFIG.wajibLogin`: TIDAK ADA** di kode mana pun (sudah dicari di semua branch). Kalau ini maksudnya opsi "wajib login dulu", fitur itu belum dibuat. Sekarang login bersifat opsional.
- **Belum beres:**
  - Template email Supabase harus diisi `{{ .Token }}`. Kalau tidak, email berisi link, bukan kode, dan login gagal. Belum dicek.
  - **SMTP belum ada.** Email bawaan Supabase hanya bisa beberapa email per jam. Rencananya Resend + domain.
  - Domain `untungbersih.com` **belum dibeli**.
  - Tes login di HP + laptop oleh pemilik **ditunda** sampai mau jualan.
  - Pendaftaran email pembeli masih manual (belum ada webhook dari Scalev).

## 3. Perlindungan link (supaya tidak disebar gratis)
- **App kuliner (Vercel):** tidak ada gerbang. Link bisa dibuka siapa saja. Yang dibatasi hanya sinkron (butuh email terdaftar, maks 2 perangkat).
- **45 Mini Apps (Cloudflare Worker `mini-apps.untungbersih.workers.dev`)**, kode di `paket-umkm/mini/cf/worker.js`:
  - Semua app, halaman member, video, dan Ganti Merek dikunci. Tanpa aktivasi → halaman aktivasi (401).
  - Aktivasi = **nomor pesanan + email Scalev**. Worker mengecek ke API Scalev (pesanan harus lunas, produknya cocok).
  - Setelah aktif: cookie `akses` bertanda tangan HMAC, berlaku 400 hari. **Maks 2 perangkat per pesanan** (dicatat di KV).
  - Ganti HP: reset mandiri 1x/30 hari (perangkat terlama dilepas), atau admin reset di `/aktivasi?admin`.
  - Paket Satuan: hanya app yang dibeli yang terbuka.
- **Ini pola terbaik yang sudah jalan** dan bisa dipakai ulang untuk Paket Laundry.

## 4. Aplikasi laundry di 45 Mini Apps
- **Sumber:** `paket-umkm/mini/src/apps/laundry.js` dan `tarif-laundry.js`. Hasil build: `paket-umkm/mini/dist/laundry.html` (±67 KB) dan `tarif-laundry.html`.
- **Nota Laundry:**
  - Daftar layanan (kiloan/satuan/express + lama pengerjaan).
  - "+ Cucian masuk": nama, WA, layanan, berat/jumlah. Total dan estimasi selesai dihitung otomatis.
  - Status Diterima → Dicuci → Siap diambil → Diambil, lalu tombol "Kabari siap" ke WA.
  - Nota ke WA atau PDF. Sudah dibayar/sisa, catatan (parfum, noda, jumlah potong). KPI nota & omzet hari ini, tanda cucian telat.
- **Hitung Tarif Laundry:** modal per kg (deterjen, pewangi, listrik, air, plastik, tenaga) → tarif kiloan & express.
- **Teknis:** tiap app = 1 file HTML, data di `localStorage`, tanpa login/Supabase, dibangun dengan `mini/build.py`.

## 5. Bisa dipakai ulang vs harus dibuat baru
**Pakai ulang dari app kuliner (`paket-umkm/app/index.html`):**
- Kerangka app + menu bawah, penyimpanan IndexedDB, `CONFIG` + `edisi`.
- Kasir + struk (gambar/cetak/WA), nota/invoice + DP, buku kas, laporan laba, stok, pelanggan, utang piutang.
- Penulis PDF, ekspor Excel, cadangan/pulihkan file, service worker + manifest.
- **Sinkron Supabase + batas 2 perangkat + admin pembeli**, cocok dengan "mode tim maks 2 HP".

**Pakai ulang dari 45 Mini Apps:**
- Logika Nota Laundry (layanan, status cucian, estimasi selesai, Kabari siap via WA) dan Hitung Tarif Laundry.
- Gerbang aktivasi Worker (nomor pesanan + email Scalev, 2 perangkat).

**Harus dibuat baru / diubah:**
- Pindahkan logika laundry ke kerangka app kuliner (IndexedDB + sinkron), karena versi mini pakai localStorage.
- Fitur dari design doc yang belum ada di kode mana pun: kode/label cucian, jumlah potong + foto saat terima, pengingat cucian belum diambil, tarif minimal, HPP per kg yang masuk ke laporan laba, stok deterjen/plastik.
- Gerbang akses untuk app gabungan. App kuliner di Vercel belum punya gerbang.
- Nomor nota yang aman untuk 2 HP offline (lihat poin 6).

## 6. Masalah / utang teknis yang diketahui
- **Nomor nota kembar:** kalau 2 perangkat sama-sama offline, bisa muncul nomor yang sama (misal #00012 di HP dan laptop). Transaksinya tidak hilang. Tercatat di F15.
- **Supabase Free dijeda kalau tidak dipakai ±1 minggu** (aturan paket gratis). Tidak ada penanganan khusus di kode. Kalau penuh, naik ke paket ±US$25/bulan.
- **SMTP belum ada**, sehingga login lewat email belum siap untuk banyak pembeli.
- **Template email `{{ .Token }}`** belum dicek.
- **Vercel Hobby tidak boleh untuk komersial.** Ini alasan 45 apps dipindah ke Cloudflare. App kuliner masih di Vercel.
- **workers.dev diblokir di WiFi pemilik** (jalan di data seluler). Domain belum dibeli.
- **Deploy 45 apps butuh video tutorial** yang tidak ada di repo (harus ditarik dari KV dulu). Kalau tidak, deploy menghapus video.
- Repo ANIMASI **publik**, padahal berisi kode jualan. Kunci rahasia (admin, Scalev) tidak di repo.
- Data `.wrangler/state` (sqlite lokal) ikut ter-commit di `paket-umkm/mini/cf/`.

## 7. Yang TIDAK ditemukan
- `CONFIG.wajibLogin` (tidak ada di branch mana pun).
- Gerbang akses untuk app kuliner di Vercel.
- Webhook Scalev → daftar pembeli Supabase (masih manual).
- Bukti SMTP sudah dipasang (belum).
- Fitur laundry lanjutan dari design doc (label/kode cucian, foto, pengingat belum diambil).

## Repo GitHub untuk dibaca chat
- **`daybloomdaily-afk/ANIMASI`** (publik).
  - Prompt: branch `claude/great-heisenberg-517fkt`, `docs/produk-miniapps/PROMPT-CHAT-CLAUDE.md`.
  - Kode: branch `claude/pensive-clarke-yvhmzh`.
  - Laporan ini: branch `claude/amazing-pasteur-y1k2tc`, `docs/LAPORAN-UNTUK-CHAT.md`.
