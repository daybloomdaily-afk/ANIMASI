# Rangkuman sesi 19 Des 2026 (C): iklan M1–M3 & L1–L3 di Meta (kampanye DIJEDA)

Branch: `claude/zen-curie-kh0cwk` (semua sudah di-commit & push).
Sumber utama: `paket-umkm/iklan/MATERI-IKLAN-19DES.md` (teks iklan, path video, **tabel semua ID Meta** di bagian "Status di Meta").
Sesi sebelumnya: `docs/RANGKUMAN-SESI-2026-12-19-B.md`. Aturan iklan: `CLAUDE.md` repo.

## Yang selesai di sesi ini
1. VO pemilik (`paket-umkm/iklan/vo/M1.mp3`, `M2.mp3`) dipasang ke M1/M2, dirender: `paket-umkm/iklan-v3/M1/out/M1.mp4` (28,1 dtk), `M2/out/M2.mp4` (25,7 dtk). **Disetujui pemilik.**
2. Meta, akun iklan 2602070450000698 (dicek ulang langsung dari Meta):
   - Kampanye 45 Apps 120251216550400069: **PAUSED**, anggaran turun Rp50.000 → **Rp25.000/hari**, target tidak diubah.
     Ad set 120251216552310069. Iklan ACTIVE hanya **M1, M2, M3** (masih ditinjau Meta). Semua iklan lama (V1–V10, Gambar 1/2/7/8) PAUSED, tidak dihapus.
   - Kampanye baru **UD - Laundry Beres - Sales - Des26** 120251320402930069: **PAUSED**, Rp25.000/hari.
     Ad set 120251320403730069 (Indonesia, saran umur 25-55, Advantage+ audience, piksel 1486442350310288, InitiateCheckout). Iklan **L1, L2, L3** ACTIVE (ditinjau Meta) → /laundry-beres.
   - Draf kampanye "Penjualan" 120251113722500069 tidak disentuh (masih draf, ad set-nya error billing_event).
3. MATERI-IKLAN-19DES.md: path video → `paket-umkm/iklan-v3/{L1,L2,L3,M3}/out/`, saran pakai V3/V5 dihapus, semua ID dicatat.

## Belum ada yang tayang
Kedua kampanye PAUSED. Menayangkan = pemilik menyalakan kampanye di Ads Manager. Jangan dinyalakan tanpa izin pemilik.

## Langkah berikutnya (tunggu keputusan pemilik)
- Cek hasil tinjauan Meta untuk 6 iklan (status IN_PROCESS / PENDING_REVIEW saat sesi ditutup).
- Label "dibuat dengan AI" belum diatur (hanya bisa di Ads Manager, keputusan pemilik).
- Setelah tayang: pantau penjualan per iklan dengan `python3 paket-umkm/landing/laporan-utm.py --sejak YYYY-MM-DD`.
- Kolom "Isi layar" di tabel video MATERI-IKLAN-19DES.md masih teks versi lama, belum dicocokkan dengan video iklan-v3.
- Masih menunggu dari sesi lama: pengingat bayar Follow Up 1–4 di Scalev.

## Catatan teknis Meta (MCP)
- Akun ini pakai **mode draf**: `ads_create_*` hanya membuat draf. Terbitkan dengan `ads_activate_entity` + `object_ids` (hanya objek yang dimaksud) + `publish_as_active=false` (status yang di-stage dipertahankan).
- Jeda saja (`{"status":"PAUSED"}`) pada objek yang sudah terbit langsung berlaku live. Edit lain (mis. anggaran) masuk draf dan harus diterbitkan.
- Unggah video: `ads_create_upload_url` belum tersedia, unggah langsung via Graph API ditolak. Yang jalan: `ads_creative_upload_media` dengan `upload_source=URL` ke raw GitHub
  `https://raw.githubusercontent.com/daybloomdaily-afk/ANIMASI/claude/zen-curie-kh0cwk/<path>` (repo publik).
- Setelan materi iklan bersama: page 1477575028774205, IG 17841469931832516, CTA ORDER_NOW, url_tags UTM (lihat MATERI-IKLAN-19DES.md), Advantage+ creative OFF.
- IDR: anggaran dikirim apa adanya (Rp25.000 = 25000).

## Pembaruan (cek ulang dari Meta, awal sesi berikutnya)
- Kedua kampanye sekarang **ACTIVE** (dinyalakan di Ads Manager, `updated_time` 2026-12-20 02:19 WITA), masing-masing Rp25.000/hari.
- Keenam iklan M1, M2, M3, L1, L2, L3 sudah **lolos tinjauan** (effective_status ACTIVE).
- Saat dicek baru mulai tayang: 45 Apps 4 tayangan / Rp33, Laundry Beres 1 tayangan / Rp7, belum ada klik.
