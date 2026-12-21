---
name: riset-validasi-produk
description: "Cari ide AI mini app (HTML + OpenRouter, login pembeli) dari ebook/ecourse yang sudah laku di Indonesia, lalu validasi di Meta Ads Library (demand × format gap) sampai verdict 🟢/🟡/🔴. Versi Claude chat: riset lengkap sendiri pakai connector Meta + Claude in Chrome. Output ringkas, hemat token."
---

# Riset & Validasi Produk Digital (gabungan Stage 1 + 2, versi ringkas)

## Produk yang dicari
**AI mini app**: satu file HTML mobile, form personalisasi → prompt expert via OpenRouter → report personal (bisa disimpan PDF). Pembeli login pakai email yang bayar (webhook OrderHero/Scalev).
- Boleh: form bertahap, output panjang, hitungan di app, beberapa mode.
- Tidak boleh: memori lintas sesi, data real-time/API pihak ketiga, chat sebagai produk utama, diagnosis medis/hukum/keuangan spesifik.
- Default untuk Modul 1: **teks saja** (tanpa foto/suara).

## Prinsip inti
- **Ide diturunkan dari produk statis yang SUDAH LAKU** (ebook/kelas/template/webinar). Yang dibeli orang adalah hasilnya, bukan formatnya. AI mini app = hasil yang sama, 2 menit, personal.
- **Ramai ebook/ecourse = demand terbukti (bagus).** Yang menurunkan skor cuma: demand sepi, atau sudah ada pemain AI mini app di format yang sama.
- Jantung produk → bentuk app: template→**generator**, checklist→**assessment/skor**, panduan→**planner**, daftar pilihan→**matcher**, analisis expert→**analyzer**.
- Harus masuk salah satu dari 5 pasar abadi: kesehatan, kekayaan, relationship, agama, hobi.

## HEMAT TOKEN (wajib)
- Jangan tampilkan kandidat, kartu panjang, atau penjelasan metodologi. Proses di kepala, tampilkan hasil.
- Data lengkap dimasukkan ke file markdown hasil (bahan langkah berikutnya). Di chat cukup tabel ringkas.
- Narasi di sela tool call maksimal 1 baris.

## Alur

### LANGKAH 1: Cari ide
1. Kalau user sudah kasih area/niche, langsung jalan. Kalau kosong, tanya 1 hal: area mana (kesehatan/duit-karier/keluarga/agama/hobi/bebas).
2. Riset 6–10 pencarian: produk statis laku di ID (iklan, Lynk/Mayar/Scalev, marketplace), produk & AI tool sejenis di luar (Gumroad/Skool + AI tool berbayar), bahasa keluhan pembeli.
3. Bikin ~30 kandidat input→output di kepala, skor 1–5 di 6 dimensi (maks 30):
   demand terbukti · trigger moment · lompatan waktu/usaha · moat vs ChatGPT gratis · personalisasi nyata (report berubah per input, kalau tidak = gugur) · prolific ("lho, AI bisa bikinin ini?").
   Label build 1–3. Buang skor < 22 dan build 3.
4. Self-check: ebook nyamar? demand cuma asumsi? butuh backend? Ganti yang gugur.
5. **Tampilkan di chat hanya Top 5**, format tabel 1 baris per ide:
   `# | ide (input → output) | pasar | skor/30 | build | bukti demand (1 frasa)`
6. Masukkan ke file hasil: per ide → produk statis yang jadi bukti, trigger moment, field form (3–6), bentuk report, query validasi.
7. Minta user pilih **maks 3** untuk divalidasi.

### LANGKAH 2: Validasi (di chat ini, sekaligus)
Maks 3 ide. Kerjakan sendiri, jangan serahkan ke sesi lain.

**a) Connector Meta Ads Library** (kalau tersedia): `ads_library_search`, countries `["ID"]` lalu `["US"]`, `ad_active_status: ACTIVE`. Per ide 4 query, **bahasa outcome/pain, bukan nama produk**, jangan ulang root word:
- Q1 EN outcome · Q2 EN pain · Q3 ID outcome/pain · Q4 format gap (EN+ID: `AI [x]`, `[x] app/generator/calculator`, `aplikasi/tools [x]`). Hasil nol di Q4 = kabar baik.
Ambil: jumlah iklan aktif, page, judul, `ad_delivery_start_time` (longevity = hari ini − tanggal mulai), varian per page, link `facebook.com/ads/library/?id=[ID]`.
Kalau connector tidak ada, lakukan pencarian yang sama di facebook.com/ads/library lewat Chrome.

**b) Claude in Chrome** untuk 3–5 advertiser terkuat per ide:
- Buka link iklan → "Started running on", "[N] ads use this creative", hook 1–2 baris.
- Klik nama page → jumlah iklan aktif + umur iklan TERTUA (hasil connector urut terbaru, jadi umur asli harus dicek di sini).
- Buka landing page (read-only) → funnel, harga, isi, format STATIS atau AI-APP.
- Pagar: jangan login, jangan isi/submit form, jangan klik beli/daftar/accept, tolak cookie non-esensial. CAPTCHA/login wall → berhenti dan minta user. Data tidak ada → tulis "tidak ketemu", jangan menebak.

Aturan longevity: abaikan iklan < 7 hari, 21+ hari = kuat, 60+ = emas. Advertiser lolos kalau 3+ iklan aktif dan minimal 1 iklan 21+ hari (atau 1 iklan 30+ hari).

### LANGKAH 3: Verdict
Per ide 3–5 baris:

| | Belum ada AI mini app | Sudah ada AI mini app |
|---|---|---|
| Demand ramai | 🟢 bangun | 🟡 butuh angle/segmen beda |
| Demand sepi | 🔴 risiko tinggi | ⚪ cek manual, pasar tipis |

Per ide: verdict · demand ID (n pemain, longevity terlama, contoh) · demand EN (sama) · gap · versi app (input → output).
Tabel per advertiser: `advertiser | iklan aktif | umur iklan tertua | "[N] ads use" | funnel | harga | format | hook`.
Tutup dengan: **BANGUN DULUAN: [1 ide] + alasan 1 baris**. Keputusan akhir di tangan user.
Buat hasil lengkap sebagai **1 file markdown** (`validasi-[tanggal].md`) yang bisa diunduh user dan dibawa ke Claude Code.

## Jangan
- Jangan bikin laporan WA ke mentor/admin.
- Jangan tampilkan 15 kartu ide atau penjelasan teori.
- Jangan klaim longevity/funnel yang tidak dilihat datanya.
- Jangan validasi lebih dari 3 ide per sesi.
