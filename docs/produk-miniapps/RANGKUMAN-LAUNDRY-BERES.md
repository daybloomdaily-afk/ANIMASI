# Rangkuman Laundry Beres (17 Des 2026)
Baca file ini di awal sesi baru. Branch kerja: **`claude/nifty-newton-us4nsx`** (lanjutan dari `claude/laundry-beres-rencana`; Tahap C & D hanya ada di sini) (repo `daybloomdaily-afk/ANIMASI`).

## Keputusan pemilik
- Nama final **Laundry Beres**; cek PDKI dilewati (cukup tidak ada kompetitor di Play Store & Meta).
- Rp99rb "harga perkenalan" (tanpa harga coret), toko Scalev **miniapps**, produk terpisah, di bawah halaman "Usaha digital".
- Mode 1 HP (offline, tanpa login) + mode tim maks 2 HP (owner + admin), sinkron lewat Worker + D1, tanpa domain (workers.dev).
- Pemilik: "kerjakan saja, atur sendiri" → eksekusi Tahap A tanpa review per tugas.
- Spec: `docs/produk-miniapps/design-paket-laundry.md` · Rencana: `docs/produk-miniapps/rencana-laundry-beres.md`.

## Status: Tahap A (inti) + Tahap B (bonus) selesai, BELUM deploy
| Bagian | File | Tes |
|---|---|---|
| Aplikasi PWA (kasir, anti tertukar + foto, status & WA, tagih/pengingat 3-7-30, karyawan PIN + riwayat + setoran, kas & laporan laba/HPP/titik impas, pelanggan + deposit, cadangan, mode tim) | `paket-umkm/laundry/` | `node --test tes/hitung.test.mjs` 14/14 · `node --test --test-concurrency=1 tes/hp.spec.mjs` 7/7 |
| Gerbang Worker paket `laundry`, huruf nota per HP (A, B, C…), `/laundry/saya`, `/laundry/sinkron` (D1) | `paket-umkm/mini/cf/worker.js`, `wrangler.toml` | `cd paket-umkm/mini && python3 build.py && node tes-laundry.js` 19/19 (termasuk 2 HP offline→online di browser) · regresi `node tes-worker.js` 50/50 |
| Build: `laundry/` disalin ke `mini/dist/laundry/` | `paket-umkm/mini/build.py` | — |
| **Tahap B** Fitur Pro: langganan berkuota, komplain/cuci ulang (rugi masuk laba), stok otomatis, absensi, daftar hitam, pelanggan tidur (menu Lainnya → Fitur Pro) | `laundry/app.js`, `hitung.js` | hitung 21/21 · hp.spec 9/9 |
| **Tahap B** Alat bonus (dimuat hanya saat dibuka): kalkulator harga & balik modal, simulasi buka laundry, poster daftar harga, S&K siap tempel, kartu stamp | `laundry/alat/*.html` | termasuk di hp.spec (T10) |
Tangkapan layar: `docs/produk-miniapps/layar-laundry-beres-*.png` (1–4 inti, 5–7 bonus).

## Tahap C (PDF panduan) selesai, menunggu cek pemilik
- Isi: `docs/produk-miniapps/panduan-laundry-beres-1.md` (Buka laundry dari nol: hitungan, modal & mesin, lokasi, balik modal, NIB lewat OSS, harga awal, ceklis buka) dan `-2.md` (Jalankan biar untung: SOP terima–serah, HPP/harga per kg, tarif minimal & pembulatan, ganti rugi, komplain, anti kabur 3/7/30, langganan, promosi lokal, awasi karyawan, rutinitas owner). Tiap bab ada kotak "Di aplikasi". Lampiran: aktivasi, mode tim, "gagal di WiFi pakai data seluler", ganti HP, cadangan.
- PDF: `paket-umkm/mini/panduan-pdf/laundry-beres-1.pdf` (11 hlm) dan `-2.pdf` (11 hlm), A5 potret, huruf isi 11 pt. Buat ulang: `node paket-umkm/mini/panduan-pdf/laundry.js`.
- KBLI tidak ditulis pasti: OSS memakai KBLI 2025 sejak Juni 2026; pembaca disuruh cari "penatu" di OSS (dulu 96200).
- Ditemukan: petunjuk HP kedua di aplikasi (`vTim`) bilang "nomor pesanan + email", padahal halaman aktivasi meminta email + nomor WA. Disamakan saat Tahap E (teks aktivasi).

## Tahap D (halaman jualan) selesai, menunggu cek pemilik, BELUM dikirim ke Scalev
- "Halaman Usaha digital" = landing Scalev toko miniapps (page 418914 `/promo`, dari `paket-umkm/landing/`). Laundry Beres dibuat sebagai **halaman Scalev baru** di toko yang sama (slug rencana `laundry-beres`), memakai ulang form checkout landing lama yang sudah teruji (cek salah ketik email, ketik ulang email, validasi WA, e-wallet pertama, event pixel `produk:laundry`).
- File: `paket-umkm/landing-laundry/src.html` → `python3 build.py` → `dist/landing.html` (±175 KB, gambar layar webp inline). Tes: `node tes.js` 20/20 (360×740 tanpa scroll samping, tanpa harga coret/klaim terlarang, semua tombol ke form `#beli`, pesanan tiruan ke varian benar).
- Pratinjau (privat, tombol bayar belum tersambung): https://claude.ai/artifact/Xor8ZJfuPvzn8MtHQ9Ug6W · tangkapan layar `docs/produk-miniapps/jualan-laundry-beres-*.png/jpg`.
- Kirim ke Scalev (Tahap E, butuh izin pemilik): buat produk dulu → `LAUNDRY_VARIAN_UID=variant_xxx python3 build.py` → `LAUNDRY_VARIAN_ID=<angka> python3 kirim.py` (buat halaman) → jalankan lagi `kirim.py <PAGE_ID>` supaya pixel Meta terpasang. `kirim.py` menolak jalan kalau varian masih penanda.
- Tidak dicantumkan (belum diputuskan pemilik): garansi, layanan bantuan/chat admin, batas waktu harga perkenalan.

## Tahap E: langkah 1–5 selesai (19 Des), tinggal langkah 6 (uji di HP pemilik)
**Sudah dikerjakan (lokal, sudah di-push):**
- Branch digabung dengan `cool-ramanujan` (Worker live 16 Des: `/statistik`, pengaman video, 50 video pulih). Tanpa ini deploy dari branch Laundry akan menghapus fitur live. Landing `/promo` tetap versi bos (`src-bos.html`).
- 50 video tutorial ditarik dari KV ke `paket-umkm/video-iklan/out/tutorial/` (di-ignore, hanya ada di sesi ini; sesi baru harus tarik lagi, lihat catatan 13 Des di RANGKUMAN.md). `build.py` → pengaman deploy lolos (50 mp4 + 2 PDF).
- Aktivasi bertuliskan "Laundry Beres" kalau dibuka dari `/laundry/`; menu Lainnya → Panduan PDF (PDF terkunci cookie laundry); petunjuk HP kedua = email + nomor WA; email pengingat bayar menyebut Laundry Beres. VERSI sw `lb-2026-12-19a`.
- Tes: tes-worker 50/50 (`cf/.dev.vars` harus SCALEV_API port 8788 untuk tes ini, 8789 untuk tes-laundry), tes-laundry 22/22, hp.spec 9/9, hitung 21/21.
- Skrip produk: `paket-umkm/landing-laundry/buat-produk.py` (tanpa `--kirim` = hanya tampil).

**Progres 19 Des (pemilik: "jalankan langkah 1-4"):**
- ✅ Langkah 1: produk Scalev **Laundry Beres** id **533755**, varian id **696615**, unique_id **`variant_zB7_WB_msOWzgvTli2Kegvcr`**, Rp99.000, digital, `self_file_urls` = `https://mini-apps.untungbersih.workers.dev/laundry/`. Belum masuk toko (langkah 2, pemilik).
- ✅ Secret Worker `LAUNDRY_VARIAN=696615` tersimpan (kode live belum memakainya).
- ✅ Langkah 3: pemilik menambah izin D1 ke token `pages-deploy`. D1 `laundry-beres` id `b6642002-2be9-4ce5-872e-5f115e59ba55` (sudah di `wrangler.toml`).
- ✅ Langkah 4: **deploy Worker versi `787f40e3`** (rollback: `npx wrangler@4 rollback b48e1a99-9f48-4c17-8fdf-30eee5cb1507` = kode lama + secret). KV dicek: 50 mp4 + 2 PDF panduan + 3 PDF bonus utuh, hanya aktivasi.html lama diganti, + 22 file Laundry. Dari luar: `/aktivasi` 200, `/statistik` 200, `/laundry/` & PDF 401 tanpa cookie (benar).
- ✅ Langkah 2: pemilik menambah produk ke toko "Apps's Store".
- ✅ Form halaman jualan disamakan dengan `/promo` (pemilik: "samakan form kalau lebih bagus"): tanpa ketik ulang email, cara bayar = tombol radio, pesan salah per kolom, isian tersimpan (`lb:isian`), event `Gagal_*`. Rincian diskon `/promo` TIDAK dibawa (harga coret). Tes landing 23/23.
- ✅ Langkah 5: halaman Scalev **id 426419** (`page_7a55189e0a44bad7`) → **https://miniapps.myscalev.com/laundry-beres**, terbit, pixel Meta 64882 (PageView/ViewContent saat buka, InitiateCheckout/AddPaymentInfo saat form). Dicek dari luar: varian asli, harga Rp99.000 dari Scalev, 8 tombol bayar (dana, shopeepay, qris, 5 VA), tanpa scroll samping, tanpa error JS.
- Toko TIDAK punya OVO → tulisan "OVO" dihapus dari halaman Laundry. Catatan: `/promo` masih menulis "OVO" (belum diubah, menunggu pemilik).
- Pratinjau artifact (privat): https://claude.ai/artifact/Xor8ZJfuPvzn8MtHQ9Ug6W
- ✅ Langkah 6 (19 Des): pemilik membuat pesanan uji **261219FDROWZE** (DANA, BELUM dibayar → Worker benar menolak "belum lunas"). Pemilik tidak punya HP kedua → Claude menguji pakai data pesanan ASLI itu (ditandai lunas hanya di tes) lewat Worker lokal: `node paket-umkm/mini/uji-pesanan-asli.js <order.json>` → **13/13**: aktivasi email+WA di HP1 (A), HP2 (B), HP3 ditawari lepas HP terlama → aktif (C), HP1 terkunci, HP2 tetap jalan, PDF terbuka, 45 Mini Apps tertutup untuk pembeli Laundry, pesanan belum bayar ditolak. Kode Worker live (787f40e3) = kode yang diuji. Catatan: pesanan uji pakai nama asli pemilik → bisa dapat email pengingat bayar (ke email pemilik sendiri).
- ✅ Halaman jualan: deretan ikon "Yang kamu dapat dalam 1 pembelian" (aplikasi + 5 alat + Fitur Pro + 2 PDF) dan ikon berwarna di tiap baris bonus (permintaan pemilik). Sudah terkirim ke Scalev (pixel tetap 64882) + pratinjau.
- Kirim ulang halaman sesudah ubah `src.html`: `cd paket-umkm/landing-laundry && LAUNDRY_VARIAN_UID=variant_zB7_WB_msOWzgvTli2Kegvcr python3 build.py && node tes.js && LAUNDRY_VARIAN_ID=696615 python3 kirim.py 426419`.

**Urutan langkah keluar (tiap langkah butuh izin):**
1. Claude: `python3 buat-produk.py --kirim` → catat id produk, id varian (angka) & unique_id.
2. Pemilik: dashboard Scalev → Toko "Apps's Store" → Produk → tambah "Laundry Beres" (tidak ada API).
3. Claude: `npx wrangler@4 d1 create laundry-beres` → isi `database_id` di `wrangler.toml`; `wrangler secret put LAUNDRY_VARIAN` = id varian angka.
4. Claude: deploy Worker (`cd paket-umkm/mini && python3 build.py && cd cf && CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=bd7048aeab1ded4355d47b75596e3488 npx wrangler@4 deploy`). Menyentuh pembeli 45 Mini Apps juga; isinya = live + Laundry. Sesudahnya cek KV: 50 mp4 + PDF masih ada.
5. Claude: `LAUNDRY_VARIAN_UID=… python3 build.py && LAUNDRY_VARIAN_ID=… python3 kirim.py` (halaman baru `miniapps.myscalev.com/laundry-beres`), lalu `kirim.py <PAGE_ID>` untuk pixel.
6. Uji: sesi ini tidak bisa membuka *.workers.dev (diblokir proxy) → pemilik yang mencoba di HP. Pesanan uji (nama "Tes…", tidak dikirimi pengingat) dibuat dari halaman jualan; karena QRIS tidak bisa ditandai lunas manual, Claude menulis record KV `o:<nomor>` paket laundry (`tes:true`) seperti 11 Des. HP1 → huruf A, HP2 → B, HP3 → tawaran lepas HP terlama. Hapus record tes sesudahnya.

## Sebelum bisa dipakai pembeli (butuh persetujuan pemilik)
1. Buat database D1: `npx wrangler@4 d1 create laundry-beres` → isi `database_id` di `wrangler.toml`.
2. Buat produk "Laundry Beres" di Scalev (Tahap E) → isi ID varian ke secret `LAUNDRY_VARIAN`. (Nama produk yang mengandung "Laundry Beres" juga dikenali.)
3. Deploy Worker. **Tarik dulu video dari KV** (catatan lama: deploy `[site]` menimpa isi bucket).
4. Halaman aktivasi (`mini/src/aktivasi.html`) masih bertuliskan "Mini Apps UMKM"; teks untuk pembeli Laundry perlu disesuaikan (Tahap E).

## Catatan teknis penting
- Data per-HP (`atur/hp`: huruf, nomor nota, rev, mode) tidak pernah disinkron; pengaturan bersama (`atur/atur`) ikut.
- Sinkron: maks 40 baris per request (batas 50 query D1 gratis), tiap 2 menit + 5 detik setelah ubah + saat dibuka. Yang terakhir diubah menang.
- Endpoint sinkron hanya cek tanda tangan cookie (tanpa baca KV) supaya hemat; HP yang sudah dilepas masih bisa sinkron sampai cookienya kedaluwarsa. Diterima demi kuota.
- Foto ≤100 KB, tidak ikut sinkron, opsi hapus otomatis 30 hari setelah diambil.
- Tinjauan akhir: self-review (tanpa reviewer terpisah).

## Langkah berikutnya
- Tahap E langkah 6: uji pembelian + aktivasi di HP pemilik (lihat urutan di atas). Sesudah lulus: iklan / promosi (tanya pemilik).
- Setiap ubah file aplikasi: naikkan `VERSI` di `laundry/sw.js` (sekarang `lb-2026-12-17b`) lalu `python3 build.py`.

## Cara lanjut di sesi baru
Ketik di sesi baru:
> Baca `docs/produk-miniapps/RANGKUMAN-LAUNDRY-BERES.md` di branch `claude/nifty-newton-us4nsx` (repo daybloomdaily-afk/ANIMASI), lalu lanjut Tahap E (produk Scalev) sesuai `docs/produk-miniapps/rencana-laundry-beres.md`.

Semua aset ada di repo (tidak perlu unduh apa pun):
- Kode aplikasi: `paket-umkm/laundry/` (+ hasil build `paket-umkm/mini/dist/laundry/`)
- Worker & sinkron: `paket-umkm/mini/cf/worker.js`, `wrangler.toml`, tes `paket-umkm/mini/tes-laundry.js`
- Design doc, rencana, rangkuman, tangkapan layar (`layar-laundry-beres-1..7.png`), catatan keputusan teknis (`catatan-keputusan-laundry-beres.md`): `docs/produk-miniapps/`
- Laporan kode lama: `docs/LAPORAN-UNTUK-CHAT.md` (branch `claude/amazing-pasteur-y1k2tc`)
