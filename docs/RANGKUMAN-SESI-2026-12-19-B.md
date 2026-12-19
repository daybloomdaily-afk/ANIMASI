# Rangkuman sesi 19 Des 2026 (B): siap iklan M1 & M2

Branch: `claude/zen-curie-kh0cwk` (semua sudah di-commit & push). Tidak ada yang diunggah ke Meta.
Detail lengkap: `docs/LAPORAN-SIAP-IKLAN.md`. Aturan iklan: `CLAUDE.md` repo + `docs/RENCANA-VIDEO-IKLAN-V3.md`.

## Keputusan pemilik
- Conversions API dilewati. Iklan dioptimasi ke InitiateCheckout; penjualan dihitung dari UTM pesanan Scalev.
- M1 = VO pria, M2 = VO wanita. **Sesi berikutnya: pemilik memasukkan VO buatannya sendiri** (Gemini TTS dari sesi ini tidak dipakai).

## Status
| | Status |
|---|---|
| A1 /promo | ✅ Live: Rp99.000 (682374) & Rp149.000 (682375), tanpa harga coret, hitung mundur, Satuan. |
| A2 UTM | ✅ Scalev otomatis menyimpan utm_* dari URL ke `metadata` pesanan (/promo & /laundry-beres). Tidak ada perbaikan. |
| A3 Laporan | ✅ `python3 paket-umkm/landing/laporan-utm.py [--sejak YYYY-MM-DD]` (pesanan & lunas per utm_content). |
| B VO | ⏭️ Diganti VO pemilik. (Kunci Gemini di sesi ini ditolak; kalau suatu saat mau pakai `paket-umkm/iklan/vo/buat_vo.py`, network secret harus pakai header `x-goog-api-key`.) |
| C Video | ✅ **Final 19 Des (sesi C): `M1/out/M1.mp4` & `M2/out/M2.mp4` dengan VO pemilik.** Sebelumnya: 🟡 Komposisi HyperFrames M1/M2 selesai, still dicek, lint bersih. Baru ada draf tanpa VO: `paket-umkm/iklan-v3/M{1,2}/out/M{1,2}-draf-tanpa-VO.mp4`. |
| D | ✅ Teks iklan M1/M2 + parameter URL UTM di `paket-umkm/iklan/MATERI-IKLAN-19DES.md`. |

## Langkah sesi berikutnya
1. Pemilik mengunggah VO. Simpan sebagai `paket-umkm/iklan/vo/M1.mp3` dan `M2.mp3`
   (format lain: `ffmpeg -i <file> -b:a 192k paket-umkm/iklan/vo/M1.mp3`). Potong hening di awal/akhir kalau ada.
2. Cek naskah: `vo_waktu.py` menyamakan Whisper dengan naskah di `NASKAH` (isi sama dengan naskah M1/M2 dari pemilik).
   Kalau kalimat VO pemilik berbeda, perbarui `NASKAH` di `paket-umkm/iklan-v3/vo_waktu.py` dulu. Kata yang dipakai gen.py sebagai patokan waktu
   (mis. M1: Banyak, Padahal, Satu, Simpel, jalan, tanpa, Pakai, atau, namamu, Cek; M2: Coba, Kasir, Ada, Ganti, nama, logonya, merekmu, Posting, demonya, sosmed, taruh, bio, Hak, seratus, Cek) harus ada di VO.
3. Per video (di `paket-umkm/iklan-v3`):
   ```
   python3 vo_waktu.py M1          # vo.wav + words.json dari Whisper, cetak kata yang beda (Whisper small sering salah dengar, nilai dulu)
   cd M1 && python3 gen.py && npx --yes hyperframes@0.10.39 snapshot --at=$(python3 ../titik.py M1) --no-end
   ```
   Periksa still: teks terpotong, tumpang tindih, layar kosong, aksi sejalan dengan kata. Lalu
   `npx --yes hyperframes@0.10.39 render -o out/M1.mp4`. Ulangi untuk M2.
4. Durasi target 22–27 dtk (DUR = VO + 2,6 dtk di M1, + 2,2 dtk di M2).
5. Kirim M1.mp4 & M2.mp4 ke pemilik, perbarui laporan, commit & push. Jangan unggah ke Meta tanpa izin.

## Catatan teknis
- HP di M1/M2 lebih kecil (`V3_HP=480,270`, diatur di `m12_umum.py`) supaya takarir (y 1400–1520) di atas 20% bawah; teks penting x < 950.
- Layar aplikasi diambil ulang dengan `node paket-umkm/iklan-v3/ambil-layar.js M1` (lalu salin ke M2/assets/app).
- Whisper: faster-whisper "small" ada di cache lokal; audio didekode lewat ffmpeg (PyAV bawaan tidak cocok).
- Masih menunggu pemilik dari sesi lama: pengingat bayar Follow Up 1–4 di Scalev, nasib video lama V3/V5 (ada tenggat & harga coret).
