# Rangkuman Laundry Beres (17 Des 2026)
Baca file ini di awal sesi baru. Branch kerja: **`claude/laundry-beres-rencana`** (repo `daybloomdaily-afk/ANIMASI`).

## Keputusan pemilik
- Nama final **Laundry Beres**; cek PDKI dilewati (cukup tidak ada kompetitor di Play Store & Meta).
- Rp99rb "harga perkenalan" (tanpa harga coret), toko Scalev **miniapps**, produk terpisah, di bawah halaman "Usaha digital".
- Mode 1 HP (offline, tanpa login) + mode tim maks 2 HP (owner + admin), sinkron lewat Worker + D1, tanpa domain (workers.dev).
- Pemilik: "kerjakan saja, atur sendiri" → eksekusi Tahap A tanpa review per tugas.
- Spec: `docs/produk-miniapps/design-paket-laundry.md` · Rencana: `docs/produk-miniapps/rencana-laundry-beres.md`.

## Status: Tahap A (INTI) selesai, BELUM deploy
| Bagian | File | Tes |
|---|---|---|
| Aplikasi PWA (kasir, anti tertukar + foto, status & WA, tagih/pengingat 3-7-30, karyawan PIN + riwayat + setoran, kas & laporan laba/HPP/titik impas, pelanggan + deposit, cadangan, mode tim) | `paket-umkm/laundry/` | `node --test tes/hitung.test.mjs` 14/14 · `node --test --test-concurrency=1 tes/hp.spec.mjs` 7/7 |
| Gerbang Worker paket `laundry`, huruf nota per HP (A, B, C…), `/laundry/saya`, `/laundry/sinkron` (D1) | `paket-umkm/mini/cf/worker.js`, `wrangler.toml` | `cd paket-umkm/mini && python3 build.py && node tes-laundry.js` 19/19 (termasuk 2 HP offline→online di browser) · regresi `node tes-worker.js` 50/50 |
| Build: `laundry/` disalin ke `mini/dist/laundry/` | `paket-umkm/mini/build.py` | — |
Tangkapan layar: `docs/produk-miniapps/layar-laundry-beres-*.png`.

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
- Tahap B (bonus: fitur Pro + alat), C (PDF 2 bagian), D (halaman jualan), E (produk Scalev + deploy) — lihat rencana.
