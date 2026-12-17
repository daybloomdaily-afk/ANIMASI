# SDD ledger — plan: docs/produk-miniapps/rencana-laundry-beres.md
Scope: Tahap A (Tugas 1-8), pemilik minta langsung kerjakan tanpa review per tugas.
Ruling: Nama final "Laundry Beres", cek PDKI dilewati — keputusan pemilik 17 Des — risiko merek kalau ternyata terdaftar.
Ruling: Basis kode digabung (merge) dari pensive-clarke ke branch claude/laundry-beres-rencana — rencana butuh paket-umkm/ — merge besar (222 MB tree) tapi tanpa konflik.
Pre-flight: T2 nomorNota pakai atur.huruf dari T1; T6 mengisi atur.huruf dari Worker (/laundry/saya) — cocok. T5 db.simpan riwayat dipakai T6 antrean — cocok. T7 labaBulan kerugian=0 di Tahap A (komplain di T9).
Ruling: Aplikasi ditulis baru (bukan menyalin 236 KB index.html kuliner) dengan pola & gaya kuliner — lebih ringan dan bisa dites per modul — risiko: sebagian fitur kosmetik kuliner (tema, logo di struk PNG) belum ikut.
Ruling: Seluruh tampilan Tahap A ditulis sekali di app.js; logika murni (hitung.js) TDD penuh RED→GREEN (14 tes), tampilan dites per tugas sesudahnya — risiko: tes UI ditulis setelah kode.
Ruling: Pengaturan dibagi atur/atur (ikut sinkron) dan atur/hp (huruf, nomor nota, rev, mode; tidak pernah dikirim) — supaya nomor nota tiap HP tidak tertimpa — tidak ada.
Ruling: Ekspor laporan pakai CSV (dibuka Excel), bukan xlsx kuliner — lebih sederhana — kalau pemilik minta .xlsx, salin fungsi xlsx kuliner.
Ruling: Font Google tidak dipakai (system-ui) supaya offline penuh dan ringan.
Task 1: complete (tes: node --test tes/hp.spec.mjs → 1/1 pass)
Task 2-5,7,8: Ruling: Ditemukan race render (layar lama menimpa layar baru setelah simpan) — ditambah penjaga basi() per layar — tanpa ini admin bisa melihat layar yang salah.
Task 5: Ruling: field riwayat 'oleh' tertimpa id pengguna oleh db.simpan → diganti 'siapa' — riwayat kini menampilkan nama.
Task 7: Ruling: kerugian komplain = 0 di Tahap A (fitur komplain di Tugas 9 bonus).
Task 2: complete; Task 3: complete; Task 4: complete; Task 5: complete; Task 7: complete; Task 8: complete (commit 8c8c39c; tes: node --test tes/hp.spec.mjs → 7/7, tes/hitung.test.mjs → 14/14)
Task 6: Ruling: maks 40 baris per kirim (bukan 200) — D1 gratis batasi 50 query per request — klien mengulang otomatis, upload awal besar butuh beberapa request.
Task 6: Ruling: tabel D1 dibuat otomatis oleh Worker (CREATE IF NOT EXISTS sekali per isolate), schema-laundry.sql tidak dibuat — tanpa langkah migrasi manual bagi pemilik.
Task 6: Ruling: tarik sejak=0 ikut mengembalikan data milik perangkat sendiri + nomor nota lanjut dari nomor tertinggi berhuruf sama — HP yang dipasang ulang tidak kehilangan data / tidak membuat nomor kembar.
Task 6: Ruling: sinkron yang tumpang-tindih diantrekan (bukan dilewati) — perubahan terbaru selalu ikut.
Task 6: fixed bug antreSemua (transaksi IndexedDB tertutup karena await) — ketahuan dari tes 2 HP.
Task 6: complete (commit 5c115e3; tes: node tes-laundry.js → 19/19; regresi tes-worker.js → 50/50; hp.spec 7/7; hitung 14/14). Deploy BELUM.
Final review: self-review (subagen tidak dipakai tanpa permintaan pemilik). Temuan dicatat di RANGKUMAN-LAUNDRY-BERES.md: sinkron tanpa cek KV (HP dilepas masih bisa sinkron), teks aktivasi masih "Mini Apps", VERSI sw.js harus dinaikkan tiap deploy.
Task 9: Ruling: kuota langganan dihitung dari nota sejak langganan dimulai (30 hari); pembayaran paket masuk buku kas — nota sebelum langganan tidak memotong kuota.
Task 9: Ruling: pelanggan daftar hitam tidak diberi tombol WA promo pelanggan tidur.
Task 9: Ruling: pelanggan dicocokkan lewat no. WA lebih dulu (nama beda tapi WA sama = orang yang sama) — perilaku lama, dipertahankan.
Task 9: complete (commit 0e68a02; hp.spec 8/8, hitung 19/19)
Task 10: fixed bug SW: semua navigasi dijawab index.html sehingga halaman alat tidak bisa dibuka — kini hanya halaman utama; VERSI sw dinaikkan ke lb-2026-12-17b.
Task 10: Ruling: target & hadiah kartu stamp disimpan di localStorage HP (tidak ikut sinkron) — pengaturan kecil, tidak perlu antar-HP.
Task 10: complete (commit 6b035d7; hitung 21/21, hp.spec 9/9, tes-laundry 19/19)
