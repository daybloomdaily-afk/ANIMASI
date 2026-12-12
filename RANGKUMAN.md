# RANGKUMAN — repo ANIMASI

> Dibaca otomatis di awal tiap sesi. Detail lengkap proyek Mini Apps UMKM ada di `RANGKUMAN-PAKET-UMKM.md` (F1–F51). File ini cuma ringkasan + status terbaru.

## Isi repo
- `paket-umkm/`: proyek utama. Isinya 45 mini apps UMKM (`mini/`), landing Scalev (`landing/`), iklan gambar (`iklan/`), video iklan + tutorial Remotion (`video-iklan/`).
- `mesin-4-tak/`, `lampu-kuning/`, `preview-gaya/`, `preview-mobil-3d/`: animasi otomotif tema Celebes Auto (proyek lama).

## Status terbaru (12 Des 2026)
- Iklan Meta tayang: kampanye `120251216550400069`, 6 iklan (2 gambar + V1–V4), penempatan dikunci FB+IG (F50).
- **Iklan baru V5 & V6 (karakter "Mei", video dari Flow)**: draf naskah + prompt gambar/video ada di `paket-umkm/iklan/IKLAN-FLOW-V5-V6.md`.
  ❓ Menunggu bos:
  - setuju naskah
  - hook V6 pakai "aku" atau versi cadangan
  - suara (langsung dari Flow / ElevenLabs Voice Changer)
  - nama Mei / Mei Store
- **Setup tools (rangkuman bos 12 Des):**
  - Pilihan bos: humanizer, impeccable, find-skills, graphify, HyperFrames, Vercel CLI, ffmpeg.
  - ✅ Terpasang di sesi ini (setelah izin bos): skill humanizer, impeccable, find-skills, graphify, hyperframes, hyperframes-cli + CLI vercel, graphify, ffmpeg. Aturan no. 6 masuk `~/.claude/CLAUDE.md`.
  - Container sesi bersifat sementara: skill di `~/.claude/skills` hilang di sesi baru kecuali bos pasang setup script di Settings (masih ⏳ dari rangkuman tools).
  - ⚠️ Keputusan bos "HyperFrames (bukan Remotion)" bentrok dengan permintaan edit V5/V6 pakai Remotion. Semua video lama (V1–V4, 50 tutorial) dibuat di Remotion. Perlu ditanya: V5/V6 tetap Remotion atau pindah HyperFrames?
- Hyper MCP (plugin hyper-marketing) gagal nyambung: host `app.hyperfx.ai` diblokir jaringan environment.

## Langkah berikutnya
1. Bos jawab ❓ V5/V6, lalu generate klip di Flow dan kirim `V5-C1..C6, V5-HB, V5-HC, V6-…` (mp4).
2. Edit → pratinjau → iklan PAUSED di ad set `120251216552310069`.
3. Nilai iklan lama setelah 2–3 hari tayang FB/IG saja (F50).
