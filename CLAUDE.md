# CLAUDE.md (repo ANIMASI)

## Aturan pemilik untuk video iklan (wajib)

- Iklan video SELALU dibuat dengan **Remotion** (`paket-umkm/video-iklan`) atau **HyperFrames** (`paket-umkm/iklan-hf-v*`, bantuan bersama `paket-umkm/hf_umum.py`).
  JANGAN membuat iklan dari rekaman layar yang dipercepat lalu ditempel (cara `paket-umkm/iklan/video-19des` versi 19 Des ditolak pemilik).
- Rekaman layar asli BOLEH dipakai kalau adegannya perlu untuk menjelaskan cara pakai, dengan syarat: kecepatan normal (tidak dipercepat),
  ditempatkan di dalam komposisi Remotion/HyperFrames (bingkai HP, kursor, sorotan, takarir, SFX), dan sejalan dengan VO.
  Rekaman mentah per adegan: `paket-umkm/iklan/video-19des/klip/` (gabungan untuk dicek: `out/rekaman-asli-semua.mp4`).
- Tampilan aplikasi boleh diambil dari aplikasi asli (screenshot per langkah), tapi geraknya dianimasikan di Remotion/HyperFrames:
  kursor tangan yang mengetuk, sorotan kolom, angka yang terketik, zoom halus, ikon yang muncul/terbang.
- Gaya acuan: iklan DapurCuan milik pemilik (`docs/RENCANA-VIDEO-IKLAN-V3.md`). Yang ditiru gaya animasinya, BUKAN warnanya; warna jangan cuma satu.
- Animasi harus sejalan dengan narasi (VO): satu frasa = satu aksi yang jelas, tidak ada rekaman yang dipercepat.
- Pakai efek suara: klik (ketukan), ketik (mengetik), ting/kasir-koin (angka/hasil muncul). Aset: `paket-umkm/iklan-hf-v10/assets/sfx-pack/`, `aset-umum/sfx/`.
