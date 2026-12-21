# Riset & Validasi AI Mini App — Pebisnis Lokal (UMKM)
Tanggal: 2026-12-21 · Pasar: kekayaan (bisnis) · Mode: teks saja

## LANGKAH 1 — Top 5 ide

### 1. Generator Kalender Konten Jualan 30 Hari
- Input → output: profil usaha → kalender 30 hari (tema, hook, caption, CTA, ide visual) khusus usaha itu.
- Bentuk app: generator.
- Skor: 26/30 · Build 1.
- Bukti demand (produk statis): caption bank & paket template konten dijual di Selar (365 Caption Bank, 500 Social Media Content Templates, 30 caption Desember); artikel "50+ contoh caption jualan" (majoo) & "formula konten jualan harian" (ukmindonesia) → keluhan "harus bikin konten tiap hari".
- Trigger moment: awal bulan / omzet turun / habis lihat kompetitor rajin posting.
- Field form: jenis usaha & produk andalan · kota/area · target pembeli · keunggulan/USP · gaya bahasa (santai/sopan/lucu) · platform (IG/TikTok/FB/WA Status) · momen bulan ini (gajian, Ramadan, libur sekolah).
- Report: tabel 30 hari + 30 caption siap salin + 10 hook cadangan + 5 ide konten testimoni.
- Moat vs ChatGPT: prompt expert (formula AIDA/soft-selling, rotasi pilar konten edukasi-testimoni-promo), 1x isi → 30 hari, bahasa lokal.
- Query validasi: EN "content calendar for small business", "never know what to post"; ID "ide konten jualan", "bingung mau posting apa"; gap "AI content calendar", "generator caption jualan", "aplikasi konten UMKM".

### 2. Script Closing WhatsApp Personal
- Input → output: produk + harga + keberatan pembeli → 30+ balasan chat per situasi (tanya harga, "mahal", "nanti dulu", ghosting, follow-up, upsell) dengan nama & produk user.
- Bentuk app: generator.
- Skor: 26/30 · Build 1.
- Bukti demand: banyak kit script WA berbayar di Selar (50 DM Closing Scripts, WhatsApp Sales Reply Kit 100+ balasan, Sales Bundle 140+ scripts); ebook ID "Closing Script — agar customer langsung transfer" (Krizal Erdiyan, Scribd).
- Trigger moment: banyak chat masuk tapi tidak transfer; habis pasang iklan CTWA.
- Field form: produk & harga · siapa pembelinya · keberatan paling sering · bonus/garansi yang ada · gaya bicara · metode bayar/kirim.
- Report: script per tahap funnel chat (sapa → gali → tawar → handle keberatan → closing → follow-up H+1/H+3/H+7) + script upsell/repeat order.
- Moat: script disesuaikan produk & keberatan nyata, bukan template generik "[nama produk]".
- Query validasi: EN "close more sales on whatsapp", "customers ask price then disappear"; ID "chat ditanya harga terus hilang", "teknik closing whatsapp"; gap "AI whatsapp sales script", "generator script closing".

### 3. Planner Promo Anti-Boncos
- Input → output: HPP, harga, margin, omzet, tujuan promo → 3 program promo + hitungan untung/rugi + target penjualan minimal (break-even) + copy pengumuman.
- Bentuk app: planner + hitungan di app.
- Skor: 25/30 · Build 2 (hitungan JS di app).
- Bukti demand: artikel ukmindonesia soal UMKM terjebak siklus diskon (ramai saat diskon, sepi saat normal); pain "toko sepi" berulang di artikel majoo/ukmindonesia. Bukti produk berbayar ID masih ASUMSI → wajib dicek di Ads Library.
- Trigger moment: toko sepi, mau ikut momen (11.11, Harbolnas, Ramadan), habis promo malah rugi.
- Field form: jenis usaha · produk & harga · HPP/modal per item · omzet rata-rata · tujuan (pelanggan baru/habiskan stok/repeat order) · momen/tanggal.
- Report: 3 opsi promo (diskon/bundling/gratis ongkir/beli 2) dengan tabel margin sesudah promo, jumlah minimal terjual, risiko, + caption pengumuman.
- Query validasi: EN "promotion ideas small business slow sales", "discount killing profit"; ID "toko sepi pembeli", "ide promo usaha"; gap "promo calculator", "kalkulator diskon untung".

### 4. HPP + Harga Jual + Strategi Harga
- Input → output: daftar bahan, porsi, biaya lain, harga kompetitor → HPP per porsi, 3 opsi harga (aman/kompetitif/premium), food cost %, saran hemat biaya.
- Bentuk app: analyzer + hitungan di app.
- Skor: 23/30 · Build 2.
- Bukti demand: ebook HPP dibagikan POS (Nutapos "Strategi Perhitungan HPP dan Harga Jual"); topik HPP jadi pertanyaan umum pebisnis kuliner pemula (online-pajak, industry.co.id).
- Risiko: kalkulator HPP gratis sudah ada (Accurate) → moat harus di strategi & saran, bukan hitungan.
- Field form: produk · bahan + harga beli + takaran · jumlah porsi per batch · gas/listrik/kemasan · tenaga kerja · harga kompetitor · margin target.
- Query validasi: EN "how to price menu items", "food cost calculator"; ID "cara hitung HPP", "harga jual biar untung"; gap "AI pricing calculator", "kalkulator HPP".

### 5. Paket Optimasi Google Maps (Google Bisnisku)
- Input → output: profil usaha → deskripsi profil ber-keyword lokal, kategori utama/sekunder, 12 Google Posts, 10 template balas ulasan (positif/negatif), daftar Q&A, checklist foto.
- Bentuk app: generator + assessment checklist.
- Skor: 23/30 · Build 1.
- Bukti demand: banyak program pelatihan/pendampingan Google Business Profile untuk UMKM (kampus/PKM); di luar ada banyak AI tool berbayar untuk balas ulasan Google (ReplyWaiter, ReviewReplyGPT, Marqii). Produk berbayar ID masih ASUMSI.
- Trigger moment: buka usaha baru, kalah di Maps dari tetangga, dapat ulasan bintang 1.
- Field form: nama & jenis usaha · kota/kecamatan · layanan/menu utama · keunggulan · jam buka · ulasan terakhir (opsional, teks).
- Query validasi: EN "rank higher on google maps", "get more google reviews"; ID "usaha tidak muncul di google maps", "cara naik di google maps"; gap "AI google business profile", "tools google maps bisnis".

---

## LANGKAH 2–3 — Validasi Meta Ads Library (dicek 22 Des 2026)
Metode: connector `ads_library_search` (ID + US, ACTIVE) → hasil connector urut terbaru & banyak noise, jadi umur iklan dicek di Ads Library lewat Chrome (urut impresi). Landing page TIDAK dibuka; harga/isi diambil dari teks iklan.
Catatan EN/US: query "content calendar", "DM scripts", "promotion ideas for small business" → noise (coach, drama, novel). Pemain relevan US: tidak ketemu via Ads Library di sesi ini.

### Ide 1 — Generator Kalender Konten Jualan 30 Hari → 🟢 BANGUN
- Demand ID: ramai. Jariyah Digital: 20+ iklan aktif, iklan tertua 10 Jul 2026 (165 hari = emas), banyak varian. KontenLab ID baru masuk dengan produk statis yang persis sama (5 iklan, 20 Des 2026).
- Demand EN: tidak ketemu di Ads Library (US noise).
- Gap: pemain = PDF/bundle statis + "prompt untuk ChatGPT". Ada "AI caption generator" tapi hanya bonus di niche konten Islami. AI mini app khusus UMKM/pebisnis lokal: tidak ketemu.
- Versi app: profil usaha (produk, kota, target, USP, gaya, platform, momen) → kalender 30 hari + 30 caption jadi + hook + ide testimoni. Pembeda vs KontenLab: hasil jadi per usaha, bukan prompt yang harus dijalankan sendiri.

| advertiser | iklan aktif | umur iklan tertua | "[N] ads use" | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| Jariyah Digital | 20+ (halaman 1 hasil) | 165 hari (10 Jul 2026) | tidak ketemu | iklan → jariyahdigital.com | Rp197.000 sekali bayar | STATIS + bonus AI tool | "posting 1-2 minggu, terus mati karena kehabisan ide?" |
| KontenLab ID | 5 | 2 hari (20 Des 2026) — abaikan (<7 hari) | tidak ketemu | iklan → kontenlab.shopkonvert.com, PDF ke email | Rp99.000 | STATIS (PDF + 30 prompt) | "Feed jualan kosong lagi minggu ini?" |
| Kelas Kreator Muslimah | ≥1 | 14 hari (8 Des 2026) | tidak ketemu | iklan → creatormuslimah.id | tidak ketemu | KELAS + kalender 30 hari | "nggak PD tampil wajah?" |
| Mesin AI | ≥1 | 20 hari (2 Des 2026) | tidak ketemu | iklan → mesinai.net | tidak ketemu | AI-APP (video), bonus kalender | niche psikologi |

### Ide 2 — Script Closing WhatsApp Personal → 🟡 butuh angle beda
- Demand ID: ramai, tapi diisi SaaS chatbot AI WhatsApp. Cekat.AI: iklan tertua 9 Jun 2026 (196 hari), satu kreatif dipakai 6 iklan. Halo AI lewat kreator: iklan sejak 1 Nov 2026 (51 hari). Produk statis "script closing" di ID: tidak ketemu iklan aktif (bukti statis cuma di Selar/Scribd dari Langkah 1).
- Demand EN: tidak ketemu di Ads Library.
- Gap: AI sudah ada, tapi berupa langganan bot otomatis (setup, mahal). Belum ketemu: generator script sekali bayar untuk pemilik usaha yang tetap membalas chat sendiri.
- Versi app: produk + harga + keberatan → script per tahap chat + follow-up H+1/3/7. Angle: "tanpa langganan bot, tetap balas sendiri tapi pakai kata-kata yang closing."

| advertiser | iklan aktif | umur iklan tertua | "[N] ads use" | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| Cekat.AI | 2+ terlihat | 196 hari (9 Jun 2026) | 6 | iklan → cekat.ai | tidak ketemu | AI SaaS (bot WA) | "closingannya bisa 3x lipat" |
| Halo AI (via kreator) | 4+ terlihat | 51 hari (1 Nov 2026) | tidak ketemu | iklan → klik WhatsApp | tidak ketemu | AI SaaS (bot WA) | "Maaf kak chatnya tenggelem" |
| HaloMarketer.com | ≥1 | ~4 tahun (23 Des 2022) | 2 | iklan → webinar Zoom gratis | gratis (lead magnet) | WEBINAR | "pola penjualan meningkat" |

### Ide 3 — Planner Promo Anti-Boncos → ⚪ cek manual, pasar tipis
- Demand ID (produk info berbayar): sepi. Query "strategi promo"/"ide promo"/"diskon rugi" isinya franchise, trading, dan produk promo, bukan produk yang mengajari strategi promo.
- Sudah ada AI: ESB OLIN (aplikasi AI untuk kuliner, merekomendasikan promo & kombinasi menu; iklan sejak 22 Nov 2026, 30 hari). Ini SaaS B2B, bukan mini app.
- Demand EN: tidak ketemu.
- Saran: jangan dijual sendiri. Jadikan modul/bonus di paket mini apps UMKM.

| advertiser | iklan aktif | umur iklan tertua | "[N] ads use" | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| ESB ID (OLIN) | ≥1 | 30 hari (22 Nov 2026) | tidak ketemu | iklan → esb.id | tidak ketemu | AI SaaS (F&B) | "Jangan sampai omzetmu ikutan downgrade" |
| Bliss.id | 2 | 36 hari (16 Nov 2026) | 2 | iklan → link bio/DM | tidak ketemu | SaaS loyalty | "poin double setiap weekend" |

## BANGUN DULUAN: Ide 1 — Generator Kalender Konten Jualan 30 Hari
Alasan: satu-satunya ide dengan demand berumur panjang (165 hari) yang pemainnya masih format statis/prompt. Kompetitor terbaru (KontenLab Rp99rb) menjual PDF + prompt, sementara app ini memberi hasil jadi untuk usaha si pembeli.
Keputusan akhir di tangan user.

### Gugur (alasan singkat)
- SOP karyawan generator (22): template SOP gratis melimpah, demand berbayar lemah.
- Balas ulasan tunggal: output pendek, ChatGPT gratis cukup → dilebur ke #5.
- Business plan generator: lebih cocok ke calon pebisnis, bukan pebisnis lokal aktif.
