# RANGKUMAN — repo ANIMASI

> Dibaca otomatis di awal tiap sesi. Detail lengkap proyek Mini Apps UMKM ada di `RANGKUMAN-PAKET-UMKM.md` (F1–F51). File ini cuma ringkasan + status terbaru.

## Isi repo
- `paket-umkm/`: proyek utama. Isinya 45 mini apps UMKM (`mini/`), landing Scalev (`landing/`), iklan gambar (`iklan/`), video iklan + tutorial Remotion (`video-iklan/`).
- `mesin-4-tak/`, `lampu-kuning/`, `preview-gaya/`, `preview-mobil-3d/`: animasi otomotif tema Celebes Auto (proyek lama).

## Status terbaru (12 Des 2026)
- Iklan Meta tayang: kampanye `120251216550400069`, 6 iklan (2 gambar + V1–V4), penempatan dikunci FB+IG (F50).
- **Iklan baru V5 & V6 (versi 4, pengganti iklan jelek)**: `paket-umkm/iklan/IKLAN-FLOW-V5-V6.md`, 19 langkah berurutan (G01–G07 png, V5-01..05, V6-01..05, hook cadangan V5-H2/V6-H2).
  - Revisi bos: tiap klip 10 detik, total maksimal 50 detik. Hasil generate sebelumnya ada benda muncul tiba-tiba dan banyak adegan diam.
  - Perbaikan:
    - tidak ada gerakan pura-pura memegang benda
    - tiap prompt punya daftar isi ruangan ("Scene inventory"), sama persis dengan gambar awal
    - timestamp gerakan + dialog tiap 2–3 detik, kamera push-in terus
  - Pola 5 babak: hook, masalah, solusi, bukti/cara, penawaran.
  - V5 = Mei "Masih jualan ebook?", V6 = Nisa (hijab) "Usaha tanpa stok". Suara dari Flow, edit pakai HyperFrames. Tanpa angka profit.
  - ✅ Klip V5-01..05 sudah diterima dan dirakit di HyperFrames: `paket-umkm/iklan-hf-v5/` (47,1 detik, 1080×1920).
    - HP pindah tangan ternyata ada di SEMUA 5 klip (01: 2,0–2,7 s, 02: 1,3–1,9, 03: 3,0–3,7, 04: 4,0–4,4, 05: 2,0–2,7) plus lompatan HP di tiap sambungan klip. Semua ditutup kartu motion grafik (panel "COBA JUJUR", kartu ebook DISIMPAN, mockup kasir, kartu 45 + montase layar, kartu harga). Kartu masuk 0,24 s sebelum sambungan.
    - Komposisi dibuat oleh `gen.py` (jalankan ulang setelah ubah waktu/teks). Klip mp4 tidak di-commit (assets/klip di .gitignore, transcode 1080×1920 24fps -g 12 loudnorm −16).
    - Subtitle dari naskah (whisper & Gemini diblokir), jadi kalau Veo bilang kata lain, subtitle bisa beda.
    - Revisi SFX (bos): ganti ke yang lembut dari pack bos. SFX dipilih Claude sendiri (bos minta "sesuaikan aja"): whoosh rotasi Swoosh 1/Swoosh 3/Swoosh 21, pop Bubble + UI pop-up, montase Pop spreen, harga = koin kecil + Plin, centang/CTA = Strum reward. File di `assets/sfx-pack/` (kode W1/W10/W4/P6/P4/P2/P8/K1/K2/K5).
  - ✅ V6 (Nisa) dirakit: `paket-umkm/iklan-hf-v6/` (46,5 detik), generator `gen.py`. Trim awal klip 01 (0,55 s) dan 02 (1,05 s, buang kardus yang hilang). Kartu penutup di semua sambungan (pindah ruangan, HP di tangan → di meja). Kartu 45 menutup adegan ambil HP di klip 03.
  - Render final V5 & V6 (`renders/V5-final.mp4`, `renders/V6-final.mp4`, tidak di-commit). Setelah itu: upload ke Meta sebagai iklan PAUSED.
- **Pack SFX bos (135 file, 7,5 MB)** disimpan di `aset-umum/sfx/` (branch ini). Belum di branch default `claude/tender-euler-1cvtrj`, jadi sesi baru belum otomatis dapat. Catatan: repo ANIMASI publik.
- **Setup tools (rangkuman bos 12 Des):**
  - Pilihan bos: humanizer, impeccable, find-skills, graphify, HyperFrames, Vercel CLI, ffmpeg.
  - ✅ Terpasang di sesi ini (setelah izin bos): skill humanizer, impeccable, find-skills, graphify, hyperframes, hyperframes-cli + CLI vercel, graphify, ffmpeg. Aturan no. 6 masuk `~/.claude/CLAUDE.md`.
  - Container sesi bersifat sementara: skill di `~/.claude/skills` hilang di sesi baru kecuali bos pasang setup script di Settings (masih ⏳ dari rangkuman tools).
- Hyper MCP (plugin hyper-marketing) gagal nyambung: host `app.hyperfx.ai` diblokir jaringan environment.

## Langkah berikutnya
1. Bos generate langkah 1–19 (+ opsional 20–23) di Flow, lalu upload dengan nama file sesuai dokumen.
2. V5: tunggu persetujuan preview → render final (`render -q delivery`) → iklan PAUSED di ad set `120251216552310069`. V6: tunggu klip.
3. Nilai iklan lama setelah 2–3 hari tayang FB/IG saja (F50).
