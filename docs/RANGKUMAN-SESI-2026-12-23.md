# Rangkuman sesi 23 Des 2026 (baca ini dulu di sesi baru)

Branch: `claude/zen-curie-kh0cwk`. Laporan detail: `docs/LAPORAN-PENJUAL-23DES.md`, `docs/LAPORAN-TEKS-WA-22DES.md`,
`docs/LAPORAN-ALAMAT-PERMANEN-DAN-WA-22DES.md`, `docs/LAPORAN-CEK-HAK-JUAL-ULANG.md`.

## Sudah tayang
- **Alamat permanen** https://usaha-digital-app.pages.dev
  - Untuk pembeli baru 45 Apps dan Laundry. Meneruskan ke Worker `mini-apps` lewat service binding.
  - Link akses di 4 produk Scalev sudah diarahkan ke alamat ini.
- **WA admin** 085166662517 di semua tombol. Teks otomatis tombol WA dibedakan: calon pembeli vs sudah beli.
- **Panduan reseller**
  - Netlify Drop jadi pilihan pertama, dengan peringatan bahwa workers.dev bisa diblokir.
  - Ada kalimat "data terikat link" dan kotak "Jangan tutup halaman sebelum klik Claim".
  - Halaman member mengarahkan ke tab Cara pakai. PDF sudah dibuat ulang.
- **/promo (418914)**
  - **Satu paket: 45 Mini Apps + Hak Jual Ulang Rp99.000, varian 682375.** Harga di Scalev sudah 99.000.
  - Varian 682374 (Pakai Sendiri) tidak dihapus, hanya tidak dipakai halaman.
  - `kirim.py` VARIAN=[682375].

## Selesai 22 Des malam: video M2 harga baru
- VO ElevenLabs (Arirang) dipasang di `paket-umkm/iklan/vo/M2.mp3`; Whisper: 55 kata cocok semua.
- `gen.py` diperbaiki: adegan sosmed dulu berakhir di kata "Hak" (naskah lama), kini di "Sembilan", supaya harga muncul saat VO menyebutnya.
- Hasil: `paket-umkm/iklan-v3/M2/out/M2-99rb.mp4` (25 dtk). Belum diunggah ke Meta.

## (Catatan lama) video M2 (kalimat akhir harga baru)
- Pemilik akan membuat **VO utuh M2 di ElevenLabs** (suara wanita), lalu mengirim mp3-nya.
- Naskah VO ada di `paket-umkm/iklan-v3/vo_waktu.py` (NASKAH M2). Teks layar penutup sudah disiapkan di `M2/gen.py`.
- **Langkah setelah mp3 diterima**
  1. Simpan sebagai `paket-umkm/iklan/vo/M2.mp3`. File lama masih ada di riwayat git.
  2. `pip install faster-whisper` (setiap sesi baru).
  3. Jalankan perintah ini, lalu cek kata yang beda:
     ```bash
     cd paket-umkm/iklan-v3 && python3 vo_waktu.py M2
     ```
  4. Render ke **file baru**, jangan menimpa `out/M2.mp4` yang dipakai iklan:
     ```bash
     cd paket-umkm/iklan-v3/M2 && python3 gen.py && npx --yes hyperframes@0.10.39 render -o out/M2-99rb.mp4
     ```
  5. Kirim ke pemilik. **Jangan unggah ke Meta.**
- Gemini TTS tidak dipakai lagi (butuh billing). Kunci Vertex AI yang tercatat di chat sebaiknya dihapus pemilik di
  https://console.cloud.google.com/apis/credentials?project=799716319753

## Catatan
- Iklan Meta yang aktif dan `iklan/MATERI-IKLAN-19DES.md` masih menyebut Rp149.000. Sengaja tidak diubah.
- Deploy file aplikasi selalu lewat API, hanya file yang berubah (lihat laporan 22 Des). Jangan `wrangler deploy`, karena 50 mp4 tidak ada di repo.

## Tambahan 22 Des malam (2)
- **G1 gambar iklan** `paket-umkm/iklan/gambar/G1.html` → `G1.png` 1080×1350 (Chromium/Playwright, tanpa AI gambar).
  Font Poppins lokal di `gambar/font/`. Tata letak dihitung JS (judul dilebarkan 960 px, panah ke logo KJ).
  Render ulang: buka HTML di Playwright viewport 1080×1350, tunggu `window.__siap`, screenshot.
- **M3 penutup**: "Mulai" → "Satu paket", "Pakai sendiri atau hak jual ulang" → "Sudah termasuk hak jual ulang".
  Hasil `paket-umkm/iklan-v3/M3/out/M3-99rb.mp4` (suara identik dengan M3.mp4). `out/M3.mp4` tidak diubah.
- Belum diunggah ke Meta.
