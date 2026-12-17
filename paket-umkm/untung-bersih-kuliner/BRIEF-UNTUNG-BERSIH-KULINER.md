# BRIEF: Untung Bersih – edisi Kuliner (1 aplikasi, dijual terpisah)

> **Untuk Claude (chat):** file ini berisi semua data produk "Untung Bersih Kuliner" yang sudah dibuat di sesi Claude Code (10–12 Des 2026).
> **Ini BUKAN "Paket Mini Apps UMKM 45 aplikasi"** (produk resell yang sekarang sedang diiklankan). Ini **1 aplikasi gabungan khusus UMKM kuliner**, rencananya dijual terpisah ke pemilik usaha kuliner.
> Tugas di chat: bantu bos menyusun konsep jualan sampai siap jual (posisi, harga, halaman jualan, iklan, alur beli & akses, panduan). Konsep dan konfirmasi dulu, baru eksekusi. Jangan mengarang keputusan.
> Gaya bicara ke pemilik: santai, "gua/lu", panggil **bos**.

Lampiran di paket ini:
- `app/index.html` → kode aplikasinya (1 file, ±236 KB). Bisa dibuka langsung di browser untuk dicoba.
- `screenshot/01–17` → tampilan tiap halaman di HP (data contoh "Warung Bu Sari").
- `supabase/` → skrip database sinkron HP + laptop + panduannya.
- `riset-lengkap.md` → kutipan asli catatan riset & keputusan (lebih detail dari brief ini).

---

## 1. Ringkasan produk

| | |
|---|---|
| Nama | **Untung Bersih** (merek payung), edisi pertama **Untung Bersih Kuliner** |
| Bentuk | Web app (PWA) untuk HP. Dipasang dari browser ke layar utama, tanpa Play Store. Jalan offline. |
| Target | Pemilik usaha kuliner kecil: warung makan, jajanan/kue, minuman, katering kecil, yang jualan langsung + WA + ojol (GoFood/GrabFood/ShopeeFood). |
| Janji utama | **Tahu untung bersih yang asli, setelah modal bahan dan potongan ojol.** Plus promosi pakai AI gratisan tanpa API key. |
| Link live (versi tes) | https://paket-umkm.vercel.app |
| Status | **Aplikasi sudah jadi (15 fitur) dan sudah dites. Belum pernah dijual.** Fokus bos pindah ke paket resell 45 app pada 11 Des, jadi bagian "siap jual" belum dikerjakan. |

## 2. Isi aplikasi (semua sudah jadi ✅)

Satu aplikasi, data saling nyambung: menu & resep diisi sekali di HPP, lalu dipakai di Kasir, Stok, Laporan, Katalog, dan Prompt AI.

| # | Fitur | Isi | Gambar |
|---|---|---|---|
| 0 | Beranda | Untung bersih hari ini, omzet, potongan ojol, jumlah transaksi, "Perlu perhatian" (pesanan dekat & piutang telat), donat "ke mana uang omzet", grafik untung 7 hari, menu paling laku, stok menipis, peringatan harga rugi | 01 |
| 1 | Hitung HPP & Harga Jual | Resep dari daftar bahan bersama → modal per porsi → harga untuk langsung / WA / GoFood / GrabFood / ShopeeFood (potongan bisa diubah). Kategori menu + varian (mis. Level 5, Jumbo). Contoh: risoles modal Rp3.135 | 03 |
| 2 | Cek Promo & Diskon | Diskon %, potongan, subsidi ongkir, beli X gratis Y → untung per porsi & porsi yang harus dijual | 11 |
| 3 | Modal & Balik Modal | Rencana modal + BEP, PDF untuk pengajuan KUR | 15 |
| 4 | Kasir | Pilih tempat jualan, tap menu (kategori, cari, varian), bayar Tunai/QRIS/Transfer/saldo ojol/**Bon**, uang pas, kembalian, struk (gambar PNG ke WA / cetak 58–80 mm / teks WA) dengan logo usaha, batal transaksi (stok kembali) | 02 |
| 5 | Nota & Invoice | Nota & invoice PDF (stempel LUNAS / BELUM LUNAS), info rekening | – |
| 6 | Pesanan / PO | DP, tenggat, invoice, selesai → stok & laporan, sisa → piutang | 07 |
| 7 | Stok Bahan | Berkurang otomatis dari resep, stok masuk/keluar, filter menipis, stok masuk berharga → Buku Kas + update HPP | 04 |
| 8 | Daftar Belanja | Rencana porsi × resep − stok → daftar belanja, "sudah dibeli" → stok + kas | 13 |
| 9 | Buku Kas | Penjualan masuk otomatis (sudah dipotong ojol), uang masuk/keluar manual, "Ambil untuk pribadi" | 05 |
| 10 | Laporan Laba | Hari ini / 7 hari / bulan ini / bulan lalu; omzet − potongan ojol − HPP − biaya = laba bersih; untung per menu & per tempat jualan; kirim WA; **ekspor Excel** (8 sheet) | 06 |
| 11 | Utang Piutang | Piutang pelanggan & utang supplier, tagih via WA, surat tagihan PDF | 08 |
| 12 | Pelanggan | Otomatis dari pesanan/bon, "Sapa lagi" untuk yang >30 hari tidak order | 16 |
| 13 | Katalog WA | Menu + harga siap kirim, PDF katalog | 14 |
| 14 | **Prompt Promosi AI** | 10 jenis (caption, deskripsi ojol, ide foto, script video, balas chat, balas ulasan bintang 1, broadcast, teks iklan Meta, ide promo tetap untung, nama paket). Prompt **otomatis terisi data usaha asli** (menu, harga per kanal, keunggulan, kota, batas diskon sebelum rugi). Tombol Salin / Buka ChatGPT / Buka Gemini. **Tanpa API key, tanpa kuota.** | 09 |
| 15 | Kalender Promo | 90 hari: gajian, tanggal kembar, hari besar → nyambung ke prompt | 12 |
| + | Konsultan Usaha AI | Skor kesehatan usaha 0–100 (dihitung offline) + 8 pertanyaan siap pakai berisi data asli untuk ditempel ke ChatGPT/Gemini | 10 |

**Fitur pendukung:**
- **15 PDF otomatis** dibuat offline: nota, invoice, laba rugi, buku kas, HPP per menu, daftar harga, stok opname, belanja, katalog, surat tagihan, rekap utang piutang, rencana modal (KUR), rencana promo 90 hari, daftar pelanggan.
- Data contoh "Warung Bu Sari" (risoles, ayam geprek, es teh) + tombol "Hapus contoh, mulai pakai".
- Tampilan bisa diatur (⚙): mode terang/gelap, ukuran huruf 3 tingkat, huruf mudah dibaca, 9 warna tema + warna sendiri.
- Cadangan file JSON (kirim ke WA/Drive) + pengingat kalau >7 hari belum dicadangkan.
- **Sinkron HP + laptop** lewat Supabase: login email + kode 6 angka, maks 2 perangkat per email, tetap jalan offline. Ada halaman admin "Kelola pembeli" (tempel daftar email pembeli) dan kebijakan privasi.

**Sudah dites:** semua halaman di layar 360 px tanpa error (3 ukuran huruf, mode gelap); alur kasir → stok → kas → laporan cocok hitungan manual; 15 PDF valid; Excel dibuka di LibreOffice; offline di emulasi HP murah (muat pertama ±2,9 dtk, berikutnya ±0,2 dtk); **dites bos di HP asli dalam mode pesawat: lolos**.

## 3. Keputusan bos yang sudah ada

1. Niche **kuliner**. Bersaing bukan di konsultasi masak (itu kekuatan Cookinian), tapi di **untung bersih setelah potongan ojol** + **promosi AI**.
2. Nama **Untung Bersih** (10 Des). Domain untungbersih.com masih kosong per 10 Des (belum dibeli). Merek di PDKI / Play Store / IG belum dicek.
3. 15 fitur sudah pas. Jangan ikut perang jumlah 40/77 aplikasi. Angle: "15 fitur yang beneran kepake tiap hari".
4. **Sinkron HP + laptop sudah termasuk di harga sekali bayar** (bukan upgrade). HP untuk kasir, laptop untuk admin.
5. **Aplikasi ini TIDAK dijual sebagai produk resell** (11 Des, F14). Ini produk inti. Produk resell dibuat terpisah (dan itu sekarang jadi Paket 45 Mini Apps).
6. Tidak boleh ada janji penghasilan, testimoni palsu, countdown palsu, atau harga coret palsu.

## 4. Harga (pernah diusulkan, belum final untuk produk ini)

- Tangga harga yang disetujui bos 12 Des (F5b):
  - Satuan Rp27rb per fitur, sebagai pancingan.
  - **Lengkap Rp99rb sekali bayar**, naik ke Rp149rb kalau laku.
  - Resell Rp299–499rb.
- Setelah keputusan no. 5, yang relevan untuk produk ini tinggal: **Lengkap Rp99rb** (tes Rp79rb?) + mungkin Satuan.
- Pembanding:
  - Cookinian Paket Pro Rp99rb sekali bayar.
  - Majoo Starter Rp249rb/bulan/outlet.
  - Template Excel Rp9–79rb.
  - Kalkulator HPP web gratis.
- Catatan biaya iklan: Rp49rb terlalu tipis untuk biaya iklan per pembelian. Biaya iklan per pembelian yang asli hanya ketahuan dari tes.

## 5. Kompetitor & posisi

**Cookinian** (fierlab.com/cookinian, Rp99rb, F&B/bakery):
- Kasir, HPP 5 langkah, stok, keuangan, pesanan, produksi, varian, supplier, multi-cabang.
- Asisten AI di dalam aplikasi (kuota 200) dan Generator Prompt.
- Tampilannya layar laptop, pakai login/cloud.

**Keunggulan kita:**
- Dirancang untuk HP dulu dan jalan offline.
- Potongan ojol dihitung per tempat jualan.
- 15 PDF otomatis.
- Bon dan utang piutang, lengkap dengan surat tagihan.
- Cek promo, kalender promo, modal & BEP (untuk pengajuan KUR), daftar belanja, katalog WA.
- Prompt AI terisi data asli, **tanpa kuota**.
- Ukuran huruf dan mode gelap.

**Yang tidak kita punya:**
- AI chat langsung di dalam aplikasi (butuh API = biaya per pemakai).
- Peta meja.
- Multi-cabang.
- Data supplier.
- Modul produksi.

**Pemain lain di niche F&B:** Hitung HPP Rp49rb, NutriBake, UntunGo, Jualan Untung, mywaktuku. Ini niche paling padat.

## 6. Keraguan pembeli (dari komentar iklan kompetitor) → jawaban

| Keraguan | Jawaban Untung Bersih |
|---|---|
| Takut ditipu, "beneran dikirim?" | Akses langsung lewat email, demo gratis sebelum beli |
| Ditinggal setelah beli, "cara pakainya gimana?" (paling sering) | Perlu: panduan di aplikasi, video pendek per fitur, jalur bantuan. **Belum dibuat untuk produk ini** |
| Isinya nggak jelas | 1 aplikasi, daftar fitur + screenshot + demo data contoh |
| Biaya tersembunyi, "AI bayar bulanan?" | Sekali bayar. AI = salin prompt ke ChatGPT/Gemini gratis. Semua fitur lain jalan tanpa AI |
| Takut akses hilang | Jalan offline di HP + cadangan file + sinkron. Perlu kalimat jaminan yang jujur |
| "Banyak tapi dangkal" | 1 aplikasi yang dalam untuk F&B |

## 7. Pelajaran dari jualan Paket 45 Mini Apps (11–14 Des) yang bisa dipakai ulang

- **Toko & checkout:**
  - Sudah ada toko Scalev "Apps's Store" (miniapps.myscalev.com) dan Pixel Meta 1486442350310288.
  - InitiateCheckout dipicu saat form dikirim. Trigger Purchase "completed" baru ditambah 13 Des.
- **Alur akses pembeli** (Cloudflare Worker `mini-apps`):
  - Aktivasi cukup pakai email + nomor WA pembelian.
  - Maks 2 perangkat, dan pembeli bisa reset sendiri 1x/30 hari.
  - Untung Bersih punya sistem sendiri (Supabase + daftar email pembeli). Nanti perlu diputuskan mau pakai yang mana, atau digabung.
- **Bantuan tanpa admin WA** (F44, untuk produk Rp99rb):
  - Pakai tutorial video + PDF, chat Asisten AI (Cloudflare Workers AI gratis), dan form Lapor Gangguan.
  - Catatan: di F17 bos sempat memilih WA dukungan 085166662517 untuk Untung Bersih. Jadi perlu dipilih ulang mana yang dipakai.
- **Iklan:**
  - Tempat tayang Advantage+ menghabiskan biaya di Audience Network: klik tidak sengaja, CPM ±Rp280rb. Sekarang dikunci **hanya Facebook + Instagram** (tanpa Marketplace, Threads, dan Audience Network).
  - Hasil 12–14 Des: Rp111rb → 116 orang buka landing → 3 mulai checkout → 3 pesanan → **1 lunas**.
  - Kebocoran terbesar: pembeli salah ketik email lalu tidak bayar. Landing sudah diberi "ketik ulang email" + tombol kirim link bayar ke WA sendiri.
- **Video iklan:**
  - Yang disukai bos: pendek **18–27 detik**, SFX hanya untuk benda yang kelihatan di layar, tidak meniru hook/pola kompetitor.
  - VO dibuat bos di ElevenLabs. Video dirakit di HyperFrames/Remotion.
- **Gaya iklan yang tidak boleh:** klaim penghasilan, menyuruh "jual ke warung", meniru iklan orang.

## 8. Yang masih kurang sebelum siap jual (untuk dibahas di chat)

1. **Posisi vs Paket 45:**
   - Paket 45 sudah berisi app kasir/stok/utang untuk UMKM umum. Untung Bersih harus jelas bedanya: khusus kuliner, data nyambung, untung setelah ojol, sinkron HP + laptop.
   - Perlu diputuskan apakah dijual di toko/landing yang sama atau terpisah, dan apakah pembeli Paket 45 ditawari Untung Bersih (atau sebaliknya).
2. **Harga final:** Rp79rb / Rp99rb / Rp149rb? Ada versi Satuan atau tidak? Ada order bump (mis. paket prompt / template konten kuliner)?
3. **Akses & pengiriman:**
   - Pembeli dapat link apa? (Sekarang paket-umkm.vercel.app terbuka untuk semua, karena sinkron hanya untuk email terdaftar.)
   - Pilih salah satu: kunci aplikasinya, atau biarkan terbuka sebagai demo dan sinkron jadi nilai berbayar.
   - Cara email pembeli masuk ke daftar Supabase: manual, atau otomatis dari Scalev lewat Worker.
4. **Login email asli:**
   - Template email Supabase harus berisi `{{ .Token }}`.
   - Pasang SMTP (Resend + domain), karena email bawaan Supabase dibatasi beberapa email per jam.
5. **Domain & merek:** beli untungbersih.com? Cek PDKI, Play Store, dan IG.
6. **Bantuan setelah beli:** panduan di dalam aplikasi, video tutorial per fitur, panduan PDF, Asisten AI / WA. Pilih modelnya.
7. **Halaman jualan** khusus kuliner yang menjawab keraguan di §6, dengan tombol "Coba demo".
8. **Materi iklan:** gambar, video, dan teks untuk pemilik warung (bukan untuk calon reseller).
9. **Kalimat jaminan/garansi** yang jujur (mis. Garansi Berfungsi seperti Paket 45, atau uang kembali 7 hari).
10. Nomor nota bisa sama kalau HP dan laptop sama-sama offline. Ini batasan yang perlu ditulis jujur ke pembeli.

## 9. Catatan teknis (untuk Claude Code nanti)

- **Lokasi file:**
  - Repo `daybloomdaily-afk/ANIMASI`, folder `paket-umkm/app/`.
  - Supabase di `paket-umkm/supabase/`.
  - Catatan lengkap di `RANGKUMAN-PAKET-UMKM.md`: bagian A–F8 (baris 1–239) dan F9–F20 (baris 544–759).
- **Deploy:**
  - Vercel project `paket-umkm` (`prj_TiMc9hUByv5OWnvb7u9OJB3lXcy1`), root `paket-umkm/app`.
  - Untuk link utama: `create_deployment` target production.
- **Supabase:** project "Mini APPS" `https://ihsgaujltgrwyduzikks.supabase.co` (Free, Singapore). Admin = radjafarm517@gmail.com.
- **Setiap ubah `index.html`:** naikkan `VERSI` di `sw.js` (sekarang `ub-2026-12-12a`), supaya HP pemakai mendapat versi baru.
- **Rebrand / edisi niche lain:** ganti blok `CONFIG` di `index.html` (nama, edisi, data contoh).
