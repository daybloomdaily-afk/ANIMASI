# Panduan dari skill bos (diringkas 11 Des)

Sumber: `bikin-html-landing-page`, `landing-page-lengkap`, `bikin-offer`, `copywriting-bible-faceless`, `pasang-gerbang-bayar-scalev`, `bikin-ads-dari-landing-page-faceless`, `ai-video-ads`, `flow-autopilot`, `pasang-pixel-orderhero`, `validasi-ide-produk`, `riset-ilmu-produk`, `produksi-*`, `ide-*`. Yang dipakai: versi terbaru (zip 11 Nov untuk offer, LP, validasi, ide, produksi mini app).

## 1. Urutan kerja (pipeline bos)
1. Ide → validasi (Meta Ads Library: demand ramai + belum ada versi app) → riset ilmu → produksi app.
2. Gerbang bayar → **bikin-offer**.
3. **copywriting-bible-faceless** (riset kata-kata pembeli, 6P, bank hook) → **landing-page-lengkap** (copy 13 blok + prompt gambar, file .md).
4. **bikin-html-landing-page** (copy dipakai apa adanya → HTML → pasang & publish → cek di browser).
5. Pixel Meta sampai event Purchase → iklan faceless (4 script video + 2 copy + 2 gambar) → video AI (Veo/Flow).

Mini Apps UMKM sudah lewat langkah 1–2. Langkah 3 (offer + copy) **dilewati** waktu draf landing pertama dibuat → perlu diulang.

## 2. Offer (bikin-offer)
- 1 produk utama, **1 janji**. Judul ≤3 kata. Subjudul: **"Cara [hasil] tanpa [hambatan spesifik] — cukup [waktu konkret]."**
- **3 bonus**, masing-masing mematikan satu keraguan: metode ("cara ini nggak jalan buatku"), eksternal ("nggak punya waktu/alat/ilmu"), internal ("aku gaptek/nggak disiplin").
- **Urgency harus nyata** (harga benar-benar naik di tanggal itu). Countdown palsu dilarang.
- Garansi **bersyarat & terukur**. Value stack masuk akal (total ratusan ribu–±2 juta), plus pembanding ke uang yang sudah keluar ("= 2x makan siang").
- **Tes "bodoh kalau nggak beli"** 7 poin: hasil jelas · yakin berhasil · hasil pertama cepat · usaha "tinggal…" · harga receh · semua keberatan terjawab · nggak beli lebih mahal.

## 3. Copy landing page 13 blok (landing-page-lengkap)
1. Pre-hero: momen sakit yang spesifik / fakta yang benar + pertanyaan personal.
2. Eyebrow (untuk siapa) + headline **"hasil … tanpa X, Y, Z"** + subheadline dengan **nama mekanisme**. Tulis 5 headline, pilih 1, sisanya untuk hook iklan.
3. CTA pertama **dengan harga di tombol** + 1 baris garansi. Total 4–6 CTA + sticky.
4. Belief shift: "Kebanyakan orang pikir X, justru Y", plus 2–3 contoh nyata yang bisa dicek (nama, tahun).
5. Diagnosis: 3–5 kesalahan **bernama**, tidak menyalahkan pembaca.
6. Hitungan rugi (ROI) dengan angka jujur ("kira-kira").
7. Otoritas → versi faceless: kecil, jujur (kenapa produk dibuat, cara diuji).
8. Kualifikasi: 3 persona + **"BUKAN untuk kamu kalau…"**.
9. Curiosity bullets bernama dari isi produk asli.
10. Bukti: hanya testimoni asli; kalau belum ada → "Contoh hasil — bukan testimoni".
11. Offer stack + harga + **"kenapa semurah ini"** (alasan jujur).
12. FAQ yang menjawab keberatan sekaligus menjual ulang.
13. Penutup: ulang hitungan blok 6 → "itu tukarannya" → CTA terakhir.
- Footer: hasil tiap orang beda, bukan janji penghasilan, "Halaman ini bukan bagian dari Facebook atau Meta Platforms, Inc."
- Edit pass: 5C (jelas, ringkas, konkret, gaya ngobrol, irama), buang pola khas AI ("bukan X tapi Y" berlebihan, daftar-tiga demi ritme), **cek aturan Meta** (tanpa janji hasil/penghasilan, bahkan dalam bentuk negasi).

## 4. HTML (bikin-html-landing-page)
- Copy masuk **verbatim**, tanpa menambah klaim/urgency.
- Mobile-first, satu file, font sistem, sticky CTA setelah hero, efek muncul saat scroll, warna aksen per niche (keuangan/usaha → navy).
- Tanpa gambar pun halaman harus utuh (mockup HP pakai CSS). Jangan publish `<img>` yang rusak.
- Komentar "CATATAN SEBELUM PUBLISH" di atas file.
- Selesai = **dicek di URL publik**: gambar termuat, semua tombol ke checkout, tidak ada geser samping, klik 1 CTA sampai form terbuka.

## 5. Scalev (pasang-gerbang-bayar-scalev)
- Produk harus **ada di dalam store** (diatur di dashboard), metode bayar lewat PayLink (QRIS, VA, e-wallet).
- Checkout Page: email **wajib**, quantity 1, PayLink ON, **redirect setelah bayar** ke halaman sukses.
- Sales page → tombol ke Checkout Page.
- Webhook (paket Basic ke atas): `order.created` + `payment.received`. Kita tidak memakai webhook, karena Worker mengecek pesanan langsung lewat API Scalev.
- **Jangan tes di Preview Scalev** (jaringan diblokir); selalu tes di URL publik.
- Wajib **1 transaksi nyata** dengan harga kecil sebelum iklan, lalu kembalikan harganya.

## 6. Iklan (untuk nanti)
- Format **faceless/reporter**: Trend Report, Shock Analogy + Diagnosis, Secret Discovery, Tale of Two; 2 copy (Counterintuitive Claim, Discovery Story); 2 gambar (Contrast gelap, Problem Callout terang).
- Pixel Meta sampai **Purchase** sebelum iklan jalan.
- Video AI: storyboard → keyframe per scene → prompt video per scene (Veo/Omni), versi clean & edited.

## 7. Bedanya dengan keputusan bos sebelumnya (perlu konfirmasi)
- Skill menganjurkan **garansi uang kembali bersyarat**; keputusan bos F23 = **Garansi Berfungsi tanpa uang kembali**. Draf tetap mengikuti F23.
- Skill: **1 offer, 1 janji**; kita punya 3 paket. Usul: Pakai Sendiri sebagai offer utama di halaman, Satuan & Resell sebagai pilihan tambahan.
- Countdown 31 Des hanya boleh kalau harga **benar-benar naik** setelahnya.
