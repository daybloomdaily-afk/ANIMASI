# Rangkuman Laundry Beres (17 Des 2026)
Baca file ini di awal sesi baru. Branch kerja: **`claude/laundry-beres-rencana`** (repo `daybloomdaily-afk/ANIMASI`).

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
- Tahap D (halaman jualan), E (produk Scalev + deploy) — lihat rencana. PDF ikut di pesan setelah bayar (Tahap E).
- Setiap ubah file aplikasi: naikkan `VERSI` di `laundry/sw.js` (sekarang `lb-2026-12-17b`) lalu `python3 build.py`.

## Cara lanjut di sesi baru
Ketik di sesi baru:
> Baca `docs/produk-miniapps/RANGKUMAN-LAUNDRY-BERES.md` di branch `claude/laundry-beres-rencana` (repo daybloomdaily-afk/ANIMASI), lalu lanjut Tahap D (halaman jualan) sesuai `docs/produk-miniapps/rencana-laundry-beres.md`.

Semua aset ada di repo (tidak perlu unduh apa pun):
- Kode aplikasi: `paket-umkm/laundry/` (+ hasil build `paket-umkm/mini/dist/laundry/`)
- Worker & sinkron: `paket-umkm/mini/cf/worker.js`, `wrangler.toml`, tes `paket-umkm/mini/tes-laundry.js`
- Design doc, rencana, rangkuman, tangkapan layar (`layar-laundry-beres-1..7.png`), catatan keputusan teknis (`catatan-keputusan-laundry-beres.md`): `docs/produk-miniapps/`
- Laporan kode lama: `docs/LAPORAN-UNTUK-CHAT.md` (branch `claude/amazing-pasteur-y1k2tc`)
