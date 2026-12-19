# Rencana video iklan v3 (L1, L2, L3, M3), 19 Des 2026

Status (19 Des): L1, L2, L3, M3 SELESAI dan DISETUJUI pemilik ("semua sudah oke"). Tidak ada yang diunggah ke Meta.
- Video: `paket-umkm/iklan-v3/{L1,L2,L3,M3}/out/*.mp4` (L1 23 dtk, L2 25 dtk, L3 23 dtk, M3 23 dtk).
- Buat ulang: `cd paket-umkm/iklan-v3/<V> && python3 gen.py && npx --yes hyperframes@0.10.39 render -o out/<V>.mp4`.
- Bagian bersama L2/L3/M3: `paket-umkm/iklan-v3/v3_umum.py` (bingkai HP, kursor tangan, sorotan, ketik, penutup, penulis index.html). L1 berdiri sendiri (`L1/gen.py`).
- Gambar layar = frame dari klip rekaman asli (`paket-umkm/iklan/video-19des/klip/`, tidak di git). Rekaman layar asli kecepatan normal dipakai di L1 (nota → kas) dan L3 (panduan PDF).
- Musik latar = musik v10 volume 8% (pemilik belum konfirmasi). Teks bawah masuk area tombol Reels/TikTok (aman untuk feed).
- Langkah berikut: unggah/pasang iklan hanya setelah pemilik minta (JANGAN unggah tanpa izin). Sisa tugas pemilik ada di bagian "Yang masih menunggu pemilik".
Branch: `claude/zen-curie-kh0cwk` (lanjutan dari `claude/nifty-newton-us4nsx`).

## Kenapa v1/v2 ditolak
- Dibuat dari rekaman layar yang dipercepat lalu ditempel (`paket-umkm/iklan/video-19des/susun.js`). Pemilik selalu memakai **Remotion / HyperFrames**, bukan rekaman layar (aturan sudah dicatat di `CLAUDE.md` repo).
- Rekaman terlalu cepat, animasi tidak sejalan dengan narasi, isi layar sulit dimengerti.
- Tidak ada kursor, tidak ada ikon yang muncul, tidak ada suara klik dan koin.
- v2: warna latar sudah berganti per adegan (ini dipertahankan), tapi gerakannya tetap kacau.

## Gaya acuan: 3 iklan DapurCuan milik pemilik
File: `/root/.claude/uploads/.../DC-IKLAN-A/B/C.mp4` (hanya di sesi lama; minta pemilik unggah ulang kalau perlu dilihat lagi).
Yang DITIRU (gaya animasi, bukan warna):
1. **Satu frasa VO = satu aksi.** Contoh A: "Masukkan bahan dan harganya" → kursor tangan mengetuk kolom "Nama bahan", kolomnya disorot garis oranye, teks terketik huruf per huruf. "Tepung, mentega, telur, gula" → tiap kata, kolom harga berikutnya diketuk dan angkanya terketik.
2. **Kursor tangan** (ikon tangan menunjuk) bergerak halus ke target, mengetuk (mengecil sebentar + lingkaran riak), lalu angkanya muncul.
3. **Layar aplikasi asli di dalam bingkai HP**, diperbesar pelan ke bagian yang sedang dibahas; layar bergulir halus, tidak meloncat.
4. **Hasil disorot**: angka hasil (mis. "Modal per porsi Rp6.104") diberi kotak oranye dan muncul dengan efek pop.
5. **Judul pembuka kata per kata** sesuai VO ("Jualan tiap / hari rame," → "tapi pas dihitung… / untungnya ke mana?").
6. **Takarir per frasa** di kotak gelap bawah, kata yang sedang diucapkan berubah warna (gaya karaoke).
7. **Ikon aplikasi beterbangan lalu tersusun jadi grid** (C), ikon yang sedang disebut membesar dan diberi bingkai oranye, yang lain meredup.
8. **Kartu masalah** muncul satu per satu (B: "Pesanan 50 kotak × Rp25.000" → "Kotak, sendok, tisu +Rp2.500" → "Harga ayam naik +Rp2.000" → kartu hijau tua besar "Rp225.000 bocor"), lengkap dengan label "Angka contoh".
9. **Penutup**: logo → nama paket → harga besar muncul bertahap → pil keterangan → panah ke bawah memantul.
10. **Efek suara**: klik setiap ketukan, ketik saat angka diketik, ting/koin saat hasil atau harga muncul, whoosh/pop saat ikon atau kartu masuk.

Warna (BUKAN dari referensi, tidak satu warna): latar berganti per adegan.
- Laundry Beres: biru, toska, kuning, ungu, pink.
- 45 Mini Apps: ungu, biru muda, hijau, kuning tua, merah muda.

## Teknik
- **HyperFrames**, mengikuti pola `paket-umkm/iklan-hf-v10` (gen.py → compositions/*.html, timeline GSAP, `hf_umum.py`: `Kata.t()` untuk waktu kata VO, `captions()` untuk takarir karaoke, helper `pop/up/tap`). Render: `npx --yes hyperframes@0.10.39 render`.
  Skill `/hyperframes` tidak terpasang di sesi ini; kalau perlu, pemilik jalankan `npx hyperframes skills update hyperframes`.
- **Layar aplikasi**: screenshot asli per langkah (Playwright, HP 390x844 @2x, data contoh) + posisi kolom target (boundingBox) disimpan ke JSON. Script baru: `paket-umkm/iklan-v3/ambil-layar.js`.
  Di animasi: layar A (kolom kosong) → kursor ketuk → teks terketik di atas kolom → ganti ke layar B (sudah terisi).
- **Rekaman layar asli (arahan pemilik 19 Des)**: boleh dipakai untuk adegan yang perlu menjelaskan cara pakai, kecepatan normal,
  ditaruh di dalam bingkai HP di komposisi HyperFrames/Remotion (tetap ada kursor, sorotan, takarir, SFX). Sumber: `paket-umkm/iklan/video-19des/klip/*.mp4`
  (19 klip, 780x1688, 2,7–7,2 dtk). Semua digabung untuk dicek: `paket-umkm/iklan/video-19des/out/rekaman-asli-semua.mp4` (1 mnt 47 dtk).
  Kalau klip lebih panjang dari jatah frasa VO, dipotong ke bagian yang dibahas, BUKAN dipercepat.
- **Ikon 45 aplikasi**: `paket-umkm/iklan-hf-v10/assets/ikon/ikon.json` + svg (warna gradasi per aplikasi sudah ada).
- **VO**: `paket-umkm/iklan/vo/L1, L2, L3, M3.mp3` (dipakai apa adanya). Waktu kata sudah ditranskrip (lihat storyboard di bawah).
- **SFX**: `paket-umkm/iklan-hf-v10/assets/sfx-pack/` (klik, ketik, ting, kasir = koin) + `aset-umum/sfx/` (Pops, Whooshes). Tanpa musik berhak cipta.
- **Aturan tempo**: tidak ada gerak lebih cepat dari ucapan; setiap hasil ditahan minimal 0,8 detik; kursor bergerak 0,4–0,6 detik.

## Storyboard (waktu = detik VO)

### L1 "Uangnya ke mana?" (VO 21,5 dtk)
| Waktu | VO | Layar |
|---|---|---|
| 0–1,7 | Laundry ramai tiap hari, | Judul muncul kata per kata. Di bawahnya ikon keranjang cucian & nota bertambah (pop, suara pop). |
| 1,7–4,3 | tapi akhir bulan, uangnya ke mana? | Baris kedua judul; ikon uang terbang keluar dompet (whoosh). |
| 4,3–5,8 | Pakai Laundry Beres, | Logo Laundry Beres pop, HP masuk dari bawah menampilkan daftar cucian. |
| 5,8–8,4 | setiap nota masuk, kas langsung tercatat. | Kursor ketuk "Simpan nota" (klik) → pindah ke Buku kas, angka "Masuk Rp…" disorot oranye + koin. |
| 8,4–10,3 | Listrik, air, dan sabun | Kartu Listrik / Air / Sabun muncul satu per satu sesuai kata (pop). |
| 10,3–12,4 | dihitung jadi modal per kilo. | Layar Laporan: kursor ketuk kolom listrik, angka terketik (ketik), lalu "HPP per kg Rp1.885" disorot (ting). Label "Angka contoh". |
| 12,4–15,0 | Akhir bulan, laba bersihnya kelihatan. | Zoom ke kartu "Laba bersih", angka naik dari 0 (koin). |
| 15,0–18,6 | Lengkap dengan berapa kilo lagi supaya balik modal. | Kotak kuning "Perlu 38 kg lagi" disorot, angka 38 pop. |
| 18,6–akhir | Sekali bayar tanpa langganan. Cek di link. | Penutup: logo, "Laundry Beres", Rp99.000 (koin), pil "Harga perkenalan · 100 pembeli pertama", panah. |

### L2 "Cucian ketuker" (VO 23,2 dtk)
| Waktu | VO | Layar |
|---|---|---|
| 0–2,2 | Cucian pelanggan ketuker? | Judul kata per kata; dua ikon baju bertukar posisi (whoosh). |
| 2,2–3,6 | Urusannya panjang. | Baris kedua judul. |
| 3,6–6,2 | Hah, bisa sampai ganti rugi. | Kartu "Pelanggan komplain" → kartu merah besar "Ganti rugi" (impact). |
| 6,2–8,3 | Di Laundry Beres, tiap cucian masuk | HP masuk, form Nota baru; kursor ketuk Nama, nama terketik. |
| 8,3–11,7 | dapat kode, jumlah potong, dan foto. | Tiap kata: kode nota disorot → kursor isi jumlah potong (kemeja 3, kaos 4…) → ikon kamera + foto muncul (suara kamera). |
| 11,7–14,9 | Waktu diambil, jumlahnya dicek ulang dulu. | Layar "Hitung ulang sebelum serah": isi kurang 1 → teks merah "Belum cocok" → isi benar → tombol hijau "Cocok, serahkan" diketuk (klik + ting). |
| 14,9–16,8 | Cucian sudah siap. | Status berubah ke "Siap diambil" (pop). |
| 16,8–19,9 | Kabari pelanggan lewat WhatsApp, sekali ketuk. | Kursor ketuk "Kabari siap (WA)", gelembung pesan WA muncul (ting). |
| 19,9–akhir | Jalan di HP tanpa internet, sekali bayar. | Ikon HP + sinyal dicoret, lalu penutup harga. |

### L3 "Mau buka laundry" (VO 20,9 dtk)
| Waktu | VO | Layar |
|---|---|---|
| 0–3,9 | Mau buka laundry, tapi bingung modalnya balik kapan? | Judul kata per kata; ikon mesin cuci + tanda tanya + kalender. |
| 3,9–6,8 | Laundry Beres punya simulasi buka laundry. | HP: menu Alat bonus, kursor ketuk "Simulasi buka laundry". |
| 6,8–9,0 | Masukkan modal mesin dan tarif, | Kursor ketuk Modal awal, terketik 25.000.000 → ketuk Harga per kg, terketik 7.000 (ketik). Label "Angka contoh". |
| 9,0–11,6 | langsung kelihatan perkiraan balik modalnya. | Gulir ke "Perkiraan per bulan", "Balik modal ±18 bulan" disorot oranye (ting). |
| 11,6–14,0 | Dapat panduan buka laundry dari nol, | Sampul PDF panduan pop, halaman membuka seperti buku. |
| 14,0–18,3 | plus aplikasi kasirnya, siap dipakai begitu buka. | Layar kasir: kursor ketuk layanan, total muncul (kasir/koin). |
| 18,3–akhir | Sekali bayar, Rp99.000. | Penutup harga. |

### M3 "45 aplikasi" (VO 20,8 dtk)
| Waktu | VO | Layar |
|---|---|---|
| 0–2,1 | Satu paket, 45 aplikasi, | 45 ikon beterbangan lalu tersusun jadi grid (pop beruntun), angka 45 menghitung naik (ting). |
| 2,1–4,7 | buat warung, kasir dan hitung modal, | Ikon Kasir & Hitung HPP membesar + bingkai oranye, lainnya meredup → HP kasir: ketuk Nasi Goreng, total naik (kasir/koin). |
| 4,7–7,8 | buat laundry, nota dan status cucian, | Ikon Nota Laundry disorot → layar nota laundry, status "Siap diambil" pop. |
| 7,8–10,7 | buat bengkel, catat servis dan stok, | Ikon Nota Servis & Stok disorot → layar servis, lalu stok "Menipis" berkedip. |
| 10,7–13,2 | semua jalan di HP, sekali bayar, | Grid kembali, semua ikon dapat centang beruntun (ting). |
| 13,2–15,0 | pakai sendiri untuk usahamu, | HP kasir dengan nama "Toko Contoh". |
| 15,0–19,1 | atau versi hak jual ulang, jual lagi atas namamu. | Kursor ketuk "Ganti merek", nama terketik "Rina Apps", header berganti (ketik + ting). |
| 19,1–akhir | Lihat daftar lengkapnya di link. | Penutup: logo grid, "45 Mini Apps", "mulai Rp99.000", panah. |

## Langkah kerja sesi berikutnya
1. Konfirmasi konsep ini dengan pemilik (atau ubah sesuai masukan).
2. Buat `paket-umkm/iklan-v3/` (salin pola `iklan-hf-v10`): ambil-layar.js → screenshot + posisi kolom; gen.py per video; render.
3. Render L1 dulu → kirim ke pemilik untuk dicek → baru L2, L3, M3.
4. Cek: tiap frasa VO ada aksinya, kursor terlihat, SFX terdengar, teks terbaca di HP, durasi = VO + ±1 dtk.
5. Commit + push, kirim video. JANGAN unggah ke Meta.

## Yang masih menunggu pemilik (dari tugas A–D)
1. Tambahkan produk Pakai Sendiri (526582) ke toko di Scalev, lalu jalankan `bash paket-umkm/landing/terbitkan-paket-baru.sh` (terbitkan /promo + ubah harga paket jual ulang ke Rp149.000).
2. Token Conversions API dari Events Manager → tempel di pixel Scalev → cek Purchase lewat Test Events.
3. Nyalakan pengingat bayar Follow Up 1–4 secara manual di Scalev.
4. Putuskan nasib video lama V3/V5 (masih ada "naik 1 Januari" + harga coret).
Detail: `docs/LAPORAN-MATERI-IKLAN-2026-12-19.md`.
