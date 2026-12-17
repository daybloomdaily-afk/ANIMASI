# Rangkuman Proyek: Paket Mini Apps UMKM

---
## ⭐ UPDATE TERBARU (11 Des 2026): BACA INI DULU
> **Gaya bicara ke pemilik:** santai, "gua/lu", panggil **bos**. Jangan "Bapak/Ibu".
Bagian ini menggantikan isi lama di bawahnya kalau ada yang bertentangan.

### A. Konsep dari pemilik (sudah diputuskan)
1. **1 aplikasi lengkap** berisi semua kebutuhan niche + **fitur AI prompt promosi**. Pembeli pakai AI gratisan mereka sendiri, tanpa API key dan tanpa kuota.
2. **Mini app satuan dijual murah** sebagai pintu masuk, karena sudah lebih mudah dibanding Excel. Dari satuan, pembeli diarahkan ke bundle yang jauh lebih hemat.
3. **Paket resell (izin jual lagi) dijual dari awal** dengan harga lebih tinggi.
   - Alasan pemilik: kebanyakan pembeli resell tidak akan sanggup jualan sampai ke Meta Ads, dan kita sudah untung dari harga yang mereka bayar.
   - Pasar akan cepat ramai seperti pola PDF dulu, jadi lebih baik masuk duluan.
4. **Fokus 1 niche.**
5. Bersaing dengan mencari kekurangan dan keluhan pembeli kompetitor, lalu menjadikannya keunggulan kita.

### B. Hasil validasi (Meta Ads Library ID + video iklan kompetitor)
- **Pasar terbukti ada.**
  - ±95 iklan aktif "aplikasi UMKM sekali bayar". Beberapa sudah jalan 20–40 hari (Cookinian 38 hari, Jualan Untung 22–26 hari).
  - Pemilik cek sosmed Cookinian: komentar bagus dan banyak peminat.
- **Pasar padat.** Pemain baru muncul hampir tiap hari. Harga Rp35–99rb sekali bayar. "Sekali bayar, tanpa bulanan" sudah jadi kalimat semua orang.
- **Cookinian** (fierlab.com/cookinian), Paket Pro Rp99rb sekali bayar, niche F&B/bakery.
  - Fitur: kasir, HPP per resep, bahan & stok, laporan, pelanggan, supplier.
  - Sudah punya menu "Asisten AI" + "Generator Prompt" (status *Pemeliharaan*), Kuota AI 0/200.
  - Kelihatannya login/cloud.
  - Unggul karena memberi **konsultasi masakan**. Ini tidak bisa kita tandingi, karena pemilik paham teknis aplikasi, bukan masakan.
- **AI prompt bukan pembeda unik.**
  - Arkansa Store menjual "108 Prompt AI + Excel HPP" Rp79rb.
  - Tapi produk prompt/konten AI adalah iklan paling awet: Ammar Store 221 hari ("terjual 5rb+"), AIBOOST 178 hari, Gadtra 149 hari. Artinya **permintaannya kuat**.
- **Pembeda yang mungkin:** prompt yang **otomatis terisi data usaha pembeli** (produk, harga, untung, promo) dari dalam aplikasi, tanpa kuota dan tanpa API key. Ini masih hipotesis.
- **Belum terbukti:** angka penjualan kompetitor dan keluhan pembeli. Ads Library tidak menampilkan komentar.

### C. Peta niche (Meta Ads Library, iklan aktif)
| Niche | Pemain | Kepadatan | Butuh keahlian non-teknis? |
|---|---|---|---|
| F&B / makanan | Cookinian, Hitung HPP Rp49rb, NutriBake, UntunGo, Jualan Untung, mywaktuku | 🔴 paling padat | Ya (resep, konsultasi) |
| Warung / sembako | SimpelKasir, Juragan Kasir, Digital Preneur (±128 hari) | 🔴 pemain lama | Tidak |
| Laundry | Aplikasi UMKM Wahyu Rp69rb, Hakharudigital | 🟡 mulai ramai | Tidak |
| Salon / barbershop | Digital Teknologi Indonesia, Posly | 🟡 sedang | Tidak |
| Bengkel | BengkelRapi, Mekanio, Otorize, Levelwise (mayoritas langganan) | 🟡 sedang | Sedikit |
| **Penjual online / reseller / olshop** | Templatepengusaha.id | 🟢 paling sepi | Tidak, isinya teknis jualan online |

**Rekomendasi Claude: penjual online (reseller, dropshipper, olshop rumahan).**
- Sesuai keahlian pemilik (Scalev, OrderHero, Meta Ads, potongan marketplace).
- AI prompt promosi paling relevan di niche ini.
- Saingannya paling sedikit.

Risikonya:
- Sepi bisa juga berarti pasarnya kecil (belum terbukti).
- Penjual besar sudah memakai BigSeller atau Jubelio.

Alternatif kedua: bengkel.

### D. Yang harus diputuskan pemilik berikutnya
1. ~~Pilih niche~~ → **TERBARU: UMKM kuliner + paket resell (bagian F)**. Bagian E (penjual online) jadi arsip riset.
2. Setelah niche dipilih, Claude menyusun ulang:
   - Daftar aplikasi
   - Harga satuan / bundle / resell
   - Desain fitur AI prompt

   Hasilnya ditulis di file ini untuk dicek **sebelum eksekusi**.
3. Repo: sesi Claude Code berikutnya bekerja di repo ANIMASI, branch sesinya sendiri. File UMKM lama ada di branch `claude/magical-meitner-n7wcug`.

### F. KONSEP v3: UMKM kuliner + resell (DRAFT, menunggu konfirmasi) 💡❓
Menggantikan bagian E. Bagian E tetap disimpan sebagai arsip riset.

#### F1. Logika pemilik (sudah diputuskan)
Sumber: komentar di iklan Imron Ads "40 Aplikasi AI".
- Ada pembeli yang mengeluh "udah beli tapi nggak kepake", dan ada yang tanya "aplikasinya apa aja?". Artinya **pembeli mau aplikasi yang benar-benar berguna**.
- Banyak yang tanya "bisa dijual lagi?". Artinya **banyak orang mencari produk digital untuk dijual ulang**.
- **Target: UMKM kuliner.**
  - Mereka butuh aplikasinya untuk usaha sendiri.
  - Fitur AI dipakai untuk promosi usaha mereka.
  - Banyak dari mereka juga ingin tambahan uang dari digital, jadi mereka sekaligus calon reseller.
- **Paket resell maksimal Rp299rb.**

Bukti tren "paket aplikasi AI + jual ulang": Imron Ads, Nishima Media, R-digital (77 aplikasi, Rp59rb), Produk VIP, monetifystore. **Semua baru jalan 1–5 hari** dan kelihatannya menjual paket yang sama. Ini gelombang baru, jadi harus cepat masuk.

#### F2. Masukan Claude
- **Kenapa niche kuliner bisa jalan (walau paling padat):** kita tidak bersaing di konsultasi masak seperti Cookinian. Kita bersaing di **untung bersih setelah potongan ojol** (GoFood / GrabFood / ShopeeFood, potongan ±20%+) dan **promosi pakai AI**. Dua hal itu sesuai keahlian pemilik. App HPP yang sudah jadi juga sudah punya harga per channel ojol.
- **Jumlah 15 aplikasi sudah pas.** Jangan ikut perang jumlah 40 / 77.
  - Komentar "sebutkan 2 dari 40" menunjukkan angka besar justru bikin curiga.
  - Kurang dari ±12 kelihatan kecil dibanding kompetitor. Lebih dari 15 kualitasnya turun dan waktu bikinnya lama.
  - Angle iklan: **"15 aplikasi yang beneran kepake tiap hari, bukan 77 yang nggak kepake."**
- **Satuan cukup 5 aplikasi**, jangan semua 15.
  - Kalau semua 15 dijual satuan: pembeli bingung, halaman jualan ribet, dan bundle jadi kurang menarik.
  - Pilih 5 yang paling terasa sakitnya (lihat F3).

#### F3. Daftar 15 aplikasi (1 aplikasi gabungan, data saling nyambung)
⭐ = dijual satuan juga.

| # | Aplikasi | Masalah yang diselesaikan |
|---|---|---|
| **Harga & modal** |||
| 1 ⭐ | Hitung HPP & Harga Jual (langsung / WA / GoFood / GrabFood / ShopeeFood) | Nggak tahu modal asli, jual di ojol malah rugi. ✅ sudah ada versi awal. |
| 2 | Cek Promo & Diskon | "Promo ojol 20% / beli 2 gratis 1, masih untung?" |
| 3 | Modal Usaha & Balik Modal | Butuh modal berapa, kapan balik modal |
| **Jualan harian** |||
| 4 ⭐ | Kasir Sederhana | Tap menu, total, kembalian, struk ke WA |
| 5 | Nota & Invoice WA | Pesanan nasi kotak / hampers: DP & pelunasan |
| 6 | Catatan Pesanan / PO | Pesanan numpuk di chat, lupa deadline |
| 7 ⭐ | Stok Bahan | Bahan habis mendadak |
| 8 | Daftar Belanja Bahan | Mau bikin 200 porsi, belanja apa saja (dari resep di HPP) |
| **Uang** |||
| 9 ⭐ | Buku Kas Harian | Uang usaha campur uang dapur |
| 10 | Laporan Laba Bulanan | Untung asli per channel: langsung vs ojol |
| 11 | Utang Piutang | Lupa tagih, ada tombol tagih via WA |
| 12 | Pelanggan & Repeat Order | Follow-up pelanggan lama |
| **Promosi** |||
| 13 | Menu / Katalog WA | Menu + harga siap kirim ke status / grup |
| 14 ⭐ | **Generator Prompt Promosi AI** | Prompt **otomatis terisi** nama menu, harga, keunggulan, batas diskon aman. Tombol Salin + Buka ChatGPT / Gemini. Tanpa API key dan langganan. |
| 15 | Kalender Promo | Tanggal gajian, tanggal kembar, Ramadan. Langsung nyambung ke prompt #14. |

Jenis prompt untuk #14:
- Caption IG / FB / status WA
- Deskripsi menu GoFood / GrabFood
- Ide foto menu pakai HP
- Script video TikTok / Reels
- Balas chat pemesan
- Balas ulasan bintang 1
- Broadcast repeat order
- Teks iklan Meta
- Ide menu promo
- Nama paket / bundling menu

#### F4. Jawaban untuk keraguan di komentar kompetitor
| Keraguan | Jawaban kita (dipakai di iklan & landing page) |
|---|---|
| "Udah beli tapi nggak kepake" | Langsung terisi contoh data kuliner. Ada video 15 detik per aplikasi. Beranda menampilkan untung hari ini. Semua dites di HP murah sebelum dijual. |
| "Sebutkan aplikasinya apa aja" | Daftar 15 aplikasi + video demo ditampilkan di iklan dan landing page. |
| "AI-nya bayar bulanan?" | Ditulis tegas: tanpa API key, tanpa langganan, pakai ChatGPT / Gemini gratis. |
| "Bisa dijual lagi?" | Ya, lewat paket Resell (F5). |

#### F5. Paket & harga
| Paket | Isi | Harga usulan |
|---|---|---|
| Satuan (5 aplikasi ⭐) | 1 aplikasi | Rp25rb |
| **Bundle** | 15 aplikasi + panduan + video | **Rp99rb** (tes Rp79rb) |
| Order bump | Kumpulan prompt tambahan / template konten kuliner | +Rp29rb |
| **Resell** | Bundle + ZIP + ganti nama / logo sendiri + panduan hosting gratis + **materi iklan siap pakai** + hak jual lagi | **Rp299rb** (opsi harga perkenalan batch pertama Rp199rb) |
| Upgrade | Satuan → Bundle → Resell | Bayar selisih |

Catatan:
- **Iklan dibagi 2.**
  - Iklan pemakai (UMKM kuliner) → Bundle.
  - Iklan peluang usaha ("produk digital siap jual") → Resell.
  - Landing page resell dipisah dari landing page pemakai.
- Satuan Rp25rb sebaiknya jangan diiklankan sendirian, karena biaya iklan per pembelian kemungkinan lebih besar. Satuan jadi pilihan di checkout, lalu ditawari upgrade ke Bundle setelah bayar.
- **Jangan janjikan penghasilan** ("pasti cuan Rp…") di iklan maupun di materi iklan untuk reseller. Selain nggak jujur, Meta sering menolak iklan seperti itu.
- Materi iklan untuk reseller sekalian dibuat oleh kita supaya reseller sanggup jualan. Ini bisa jadi pembeda paket resell kita.

#### F5b. Tangga harga ✅ DISETUJUI pemilik (12 Des)
Menggantikan tabel F5.

| Tangga | Isi | Harga |
|---|---|---|
| 1. Satuan (pancingan) | 15 aplikasi, dijual per aplikasi | Rp27rb (pemilik: Rp19–27rb). Yang diiklankan cukup 2–3 (HPP, Prompt AI). |
| 2. Lengkap | 1 mini app di HP, 15 fitur, data saling nyambung | Rp99rb (pemilik: Rp99–149rb). Naik ke Rp149rb kalau tes laku. |
| 3. Resell | Semua aplikasi (satuan + lengkap) + ganti nama & logo + panduan hosting + hak jual lagi **aplikasinya** + **bonus: panduan & tutorial iklan Meta (PDF + video YouTube) dan template iklan** | Rp499rb, harga perkenalan Rp299rb untuk batch pertama |

Keputusan pemilik:
- **Yang boleh dijual lagi hanya aplikasi + rebranding.** Panduan dan tutorial iklan adalah materi pemilik: hanya untuk dipakai pembeli, **tidak boleh dijual lagi**. Ini harus ditulis di lisensi.
- Panduan iklan dibuat Claude:
  - PDF.
  - Video yang diunggah ke YouTube pemilik.
  - Isinya berdasarkan cara setting iklan yang sudah dipakai pemilik.
- Alasan pemilik: kursus iklan yang dia ikuti Rp2 juta. Materi ini jadi pembeda paket resell yang tidak bisa disalin reseller.

Catatan Claude:
- Video: Claude bisa membuat naskah + slide + video bergaya slide dengan teks / suara. **Rekaman layar Ads Manager harus direkam pemilik sendiri**, karena Claude tidak bisa membuka akun iklan pemilik di browser. Screenshot langkah-langkahnya juga sebaiknya dari akun pemilik.
- Jangan pakai klaim "senilai Rp2 juta" seperti harga coret. Yang boleh dan jujur: "kursus iklan sejenis biasanya Rp1–2 juta".
- Tutorial tidak boleh menjanjikan hasil atau penghasilan.

#### F8. RENCANA KERJA BATCH 1 (draft untuk dicek, BELUM dikerjakan) ❓

**Tujuan batch 1:** 1 mini app di HP yang sudah bisa didemokan dan dipakai harian, cukup untuk mulai tes iklan.

**Isi batch 1 (7 bagian):**

| # | Bagian | Yang bisa dilakukan pembeli | Selesai kalau… |
|---|---|---|---|
| 0 | Beranda | Lihat omzet, untung bersih hari ini, stok menipis | Angka di beranda sama dengan data kasir & buku kas |
| 1 | Hitung HPP & Harga Jual | Resep → modal per porsi → harga untuk langsung / WA / GoFood / GrabFood / ShopeeFood | Contoh risoles: modal Rp3.135, sama dengan versi lama |
| 4 | Kasir | Tap menu → total → kembalian → struk ke WA | Penjualan otomatis masuk buku kas & mengurangi stok bahan |
| 7 | Stok Bahan | Stok masuk / keluar, peringatan menipis | Stok berkurang otomatis dari penjualan (pakai resep HPP) |
| 9 | Buku Kas | Uang masuk / keluar, usaha vs pribadi | Saldo cocok dengan hitungan manual |
| 10 | Laporan Laba | Untung per hari / bulan, per channel, menu paling untung / rugi | Untung = omzet − modal − potongan ojol − biaya |
| 14 | Prompt Promosi AI | Pilih menu + jenis konten → prompt terisi otomatis → Salin / Buka ChatGPT / Gemini | 10 jenis prompt, semua terisi data asli |

**Teknis (sesuai konsep yang sudah disetujui):**
- **Satu file aplikasi web untuk HP.**
  - Bisa diinstal ke layar utama dan jalan offline (PWA).
  - Data tersimpan di HP (IndexedDB).
  - Ada kode cadangan untuk pindah HP.
- **Dasar kode:** app HPP lama di branch `claude/magical-meitner-n7wcug` (`paket-umkm/01-hitung-hpp/index.html`, 31 KB), dikembangkan jadi aplikasi gabungan.
- **Sistem modul:** satu kode sumber menghasilkan:
  - Versi Lengkap.
  - Versi Satuan (1 modul saja).
  - Versi Resell (nama & logo diganti lewat satu blok pengaturan).
- **Contoh data kuliner** sudah terisi saat pertama dibuka, supaya tidak "beli tapi nggak kepake". Ada tombol "hapus contoh, mulai pakai".
- **Lokasi kerja:** folder `paket-umkm/` di repo ANIMASI, branch sesi Claude.

**Cara cek tiap tahap (pemilik bisa langsung buka):**
1. Setiap bagian selesai → Claude kirim **link pratinjau** + screenshot tampilan HP.
2. Dites di layar HP kecil (360 px), dan alur kasir → stok → buku kas → laporan dites otomatis.
3. Pemilik coba di HP sendiri sebelum lanjut ke bagian berikutnya.

**Urutan pengerjaan:**
1. Kerangka aplikasi + Beranda + data produk / resep bersama (dari HPP lama).
2. Kasir → Stok → Buku Kas (alur data nyambung).
3. Laporan Laba.
4. Prompt Promosi AI.
5. PWA (ikon + offline) + kode cadangan + tes HP murah.

**Setelah batch 1 (belum dikerjakan):**
- Batch 2–3: 8 aplikasi sisanya.
- Versi satuan.
- Landing page baru (kuliner, 3 tangga harga).
- PDF & naskah video panduan iklan.
- Lisensi resell.

**Perlu jawaban pemilik sebelum mulai:**
1. Rencana batch 1 ini oke?
2. Nama brand (dipakai di aplikasi & landing page). Kalau belum ada, Claude pakai nama sementara.
3. Contoh data: usaha kuliner apa? Misalnya risoles / kue basah, sesuai versi lama.

#### F7. Cek video Cookinian (rekaman pemilik, 1:07)
- Isinya tutorial: Beranda (omzet, untung bersih), Bahan & stok, Kalkulator HPP (modal Rp2.400 per potong), Kasir (tunai, struk, kirim WA), Laporan keuangan otomatis. Harga Paket Pro Rp98–99rb sekali bayar.
- **Semua tampilan di video adalah layar laptop** (menu samping, tabel lebar). **Belum terbukti tidak bisa dipakai di HP.** Bisa saja webnya menyesuaikan layar HP. Claude tidak bisa membuka fierlab.com (diblokir jaringan sesi). Pemilik perlu cek sendiri di HP.
- Kalau benar tidak nyaman di HP, ini jadi keunggulan kita: "dirancang untuk HP dulu".

#### F6. Yang perlu dikonfirmasi pemilik
1. Kuliner sebagai niche final? (Atau "misalnya" = masih terbuka?)
2. Daftar 15 aplikasi (F3) oke?
3. Satuan cukup 5 aplikasi ⭐, harga Rp25rb?
4. Resell Rp299rb, pakai harga perkenalan Rp199rb atau tidak?
5. Nama brand.
6. Urutan kerja: rekomendasi Claude adalah batch 1 dulu (beranda + HPP + Kasir + Stok + Buku Kas + Laporan + Prompt AI), lalu cepat dites ke pasar. Paket ini sedang jadi tren, jadi kecepatan masuk pasar penting.

### E. (ARSIP) KONSEP v2: niche penjual online (DRAFT, belum dieksekusi) 💡❓

#### E1. Riset ulang: niche dipersempit
Hasil cari ulang di Meta Ads Library (ID, iklan aktif) menunjukkan niche ini **tidak sepi**. Yang ramai justru satu sub-niche yang spesifik:

> **Seller marketplace kecil (Shopee / TikTok Shop + WA) yang omzetnya jalan tapi nggak tahu untung bersihnya.**

| Pengiklan | Yang dijual | Lama iklan jalan |
|---|---|---|
| Akun Bisnis | "Kalkulator Ajaib… hitung biaya Shopee & Tokopedia" | ±245 hari |
| Asique.advertising | "Kalkulator Ajaib, 10 menit bisa nentuin harga jual" | ±240 hari |
| Ceklaba.com | "Jualan laris tapi uang habis? Biaya tersembunyi marketplace" (ada coba gratis) | ±210 hari |
| LapakGrow | "Omzet naik tapi profit tipis?", "ROAS ideal produk kamu" | ±210 hari |
| FinKami | Analytics keuangan marketplace (platform) | ±65 hari |
| Fast Growth | "Paket SOP & Tools Seller Online / Marketplace" | ±40 hari |
| Thrift By Mrgstoree | "Auto hitung harga jual, anti rugi" | ±20 hari |
| CuanMeter | Kalkulator harga & laba Shopee & TikTok Shop | ±3 hari (pemain baru) |
| Ryan Lars | Coaching scale Shopee (bukan app, tapi masalahnya sama: ROAS, untung tipis) | baru |

Kesimpulan:
- Iklan yang jalan **200+ hari** adalah sinyal terkuat di seluruh riset kita. Itu lebih awet dari Cookinian (38 hari) dan setara produk prompt AI (149–221 hari). Jadi **masalah "untung bersih marketplace" terbukti laku**.
- Keluhan yang diangkat semua iklan sama: **"omzet naik / jualan laris, tapi untungnya tipis atau hilang"**. Ini jadi hook utama kita.
- Kompetitor terpecah:
  - Ada yang cuma kalkulator satu fungsi.
  - Ada yang platform analitik atau langganan (FinKami, Ceklaba, BigSeller).
  - **Belum ketemu yang menjual paket lengkap, sekali bayar, untuk seller kecil.** Ini celah kita.
- **Belum terbukti:** harga dan isi produk Akun Bisnis, Ceklaba, dan LapakGrow (snapshot iklannya belum dibuka), serta keluhan pembeli mereka.

**Target pembeli (dipersempit):**
- Jualan barang jadi di Shopee / TikTok Shop / WA. Bisa reseller, dropshipper, atau brand rumahan.
- Dikerjakan 1–2 orang, 5–50 pesanan per hari.
- Belum pakai BigSeller atau Jubelio karena ribet atau mahal.
- Bukan F&B, jadi tidak butuh keahlian masak. Cocok dengan keahlian pemilik: potongan marketplace, ROAS, Meta Ads, Scalev / OrderHero.

#### E2. Janji utama produk
> **"Tahu untung bersih asli tiap pesanan, setelah potongan admin, voucher, ongkir, iklan, dan retur. Sekali bayar, jalan di HP."**

#### E3. Isi 1 aplikasi (12 fitur, 5 kelompok)
Data produk diisi sekali, lalu otomatis dipakai di semua fitur.

| # | Fitur | Masalah yang diselesaikan |
|---|---|---|
| **Harga & untung** |||
| 1 | Kalkulator Harga Jual per Channel | Harga beda untuk Shopee, TikTok Shop, Tokopedia, WA/COD. Potongan admin **bisa diedit sendiri** karena marketplace sering ganti tarif. |
| 2 | Cek Promo & Voucher | "Ikut flash sale, diskon 20%, gratis ongkir, masih untung?" Ada batas diskon maksimal per produk. |
| 3 | Kalkulator Iklan (BEP ROAS) | Batas ROAS supaya iklan nggak boncos (Shopee Ads, GMV Max, Meta Ads). |
| **Pesanan harian** |||
| 4 | Rekap Pesanan Semua Channel | Input cepat, status dikemas / dikirim / selesai / retur, kirim nota ke WA. |
| 5 | Untung Bersih Harian | Otomatis dari pesanan. Beranda menampilkan "hari ini untung Rp…". |
| 6 | Stok Barang | Peringatan stok menipis. Ada mode dropship (stok di supplier). |
| 7 | Retur & Barang Rusak | Kerugian retur ikut terhitung, nggak cuma dilupakan. |
| **Uang** |||
| 8 | Buku Kas + Saldo Marketplace | Uang usaha vs pribadi, plus dana tertahan / belum cair. |
| 9 | Laporan Laba Bulanan | Per channel dan per produk. **Produk mana yang ternyata rugi.** |
| **Pelanggan & reseller** |||
| 10 | Pelanggan & Repeat Order | Data pembeli WA, tombol follow-up. |
| 11 | Harga Reseller / Dropshipper + Katalog WA | Harga bertingkat, katalog siap kirim ke status atau grup. |
| **Promosi (AI)** |||
| 12 | Generator Prompt Promosi | Lihat E4. |

Yang dibuang dari daftar lama (karena untuk F&B / toko fisik): Kasir tap, Daftar Belanja Bahan, Modal & Balik Modal, Kalender Promo (masuk ke #12). Nota digabung ke #4.

Yang bisa dipakai ulang: app HPP yang sudah jadi sudah punya harga per tempat jualan (marketplace / ojol), jadi bisa jadi dasar fitur #1.

#### E4. Desain fitur AI Prompt Promosi
- **Cara kerja:**
  1. Pilih produk dan jenis konten.
  2. Aplikasi menyusun prompt yang **sudah terisi data asli** dari dalam app: nama produk, harga, keunggulan, target pembeli, batas diskon aman (dari #2).
  3. Tombol **Salin** dan **Buka ChatGPT / Gemini**.
  4. Tanpa API key, tanpa kuota, karena memakai AI gratisan pembeli sendiri.
- **Jenis prompt (awal ±10 kategori):**
  - Judul produk SEO Shopee / TikTok Shop
  - Deskripsi produk
  - Caption IG / FB / status WA
  - Script video TikTok 15–30 detik
  - Balas chat calon pembeli
  - Balas komplain / ulasan bintang 1
  - Ide promo tanggal kembar & gajian
  - Broadcast repeat order
  - Teks iklan Meta
  - Riset kata kunci produk
- **Pembeda dari "108 prompt" kompetitor:** prompt mereka template kosong yang harus diisi sendiri. Prompt kita **terisi otomatis dan tahu angka untungnya**. Contoh: AI tidak akan menyarankan diskon yang bikin rugi, karena batasnya ikut dikirim di prompt.

#### E5. Paket & harga (usulan)
| Paket | Isi | Harga usulan |
|---|---|---|
| **Satuan (pintu masuk)** | Salah satu: Kalkulator Harga & Promo (#1–3) **atau** Generator Prompt (#12) | Rp 25–29rb |
| **Bundle (produk utama)** | 12 fitur + panduan | **Rp 99rb** (tes Rp 79rb) |
| Order bump | Video tutorial + "SOP harian seller" | +Rp 29rb |
| Upgrade | Satuan → Bundle | Bayar selisih |
| **Resell (dijual dari awal)** | Bundle + ZIP + panduan rebrand & hosting + materi iklan + hak jual lagi | Rp 249–349rb |

Catatan tradeoff (perlu diputuskan pemilik):
- **Satuan Rp 25rb sulit untung kalau diiklankan sendiri**, karena biaya iklan per pembelian kemungkinan di atas itu. Ada 2 pilihan:
  - Satuan **hanya tampil di halaman checkout bundle** sebagai pilihan murah.
  - Satuan diiklankan dengan order bump + upsell bundle langsung setelah bayar.
- Resell sebaiknya pakai **landing page terpisah**, supaya pembeli biasa tidak melihat harga resell lalu menunggu barang murah dari reseller.

#### E6. Posisi vs kompetitor
| | BigSeller / Jubelio / FinKami | Kalkulator satuan (Akun Bisnis, CuanMeter, dll.) | **Kita** |
|---|---|---|---|
| Target | Seller menengah-besar | Semua | Seller kecil 1–2 orang |
| Bayar | Langganan | Sekali (diduga) | Sekali |
| Isi | Lengkap, sinkron API | 1 fungsi | 12 fitur saling nyambung + AI prompt |
| Belajar | Ribet | Gampang | Gampang |

Batasan yang harus jujur disampaikan:
- **Tidak sinkron otomatis** dengan Shopee / TikTok Shop. Pesanan diinput manual atau cepat.
- Data tersimpan di HP sendiri.

#### E7. Risiko
- Tarif potongan marketplace sering berubah. Solusi: tarif bisa diedit, dan ada preset yang diperbarui gratis.
- Input pesanan manual bisa terasa capek kalau pesanan di atas ±50 per hari. Karena itu target pembelinya dibatasi seller kecil.
- CuanMeter baru masuk, jadi sub-niche ini mulai dilirik pemain baru.
- **Kalkulator biaya marketplace banyak yang gratis.** Shopee punya Kalkulator Biaya resmi di Seller Centre, dan ada juga kalkulator dari kiakrikil dan EchoTik. Jadi produk kita **tidak boleh dijual sebagai "kalkulator" saja**. Nilai jualnya harus ada di rekap untung harian, laporan per produk, dan AI prompt.
- Harga kompetitor belum ketemu: web search tidak menemukan apa pun, dan ceklaba.com tidak bisa dibuka dari sesi cloud. Pemilik akan cek manual lewat link iklan (E9).

#### E8. Yang perlu diputuskan pemilik
1. Setuju sub-niche **seller marketplace kecil (Shopee / TikTok Shop + WA)**?
2. Setuju daftar 12 fitur (E3)? Ada yang mau ditambah atau dibuang?
3. Satuan: diiklankan sendiri, atau hanya jadi pilihan di checkout? Satuan yang mana?
4. Harga resell: Rp 249rb, Rp 299rb, atau Rp 349rb?
5. Nama brand.
6. Riset lanjutan sebelum eksekusi: buka snapshot iklan Akun Bisnis, Ceklaba, dan LapakGrow (harga dan isi). Pemilik bisa juga cek komentar di sosmed mereka untuk cari keluhan, seperti yang dilakukan di Cookinian.

#### E9. Link iklan kompetitor (untuk cek komentar)
| Kompetitor | Iklan (Ads Library) | Halaman FB |
|---|---|---|
| Akun Bisnis (±245 hari) | https://www.facebook.com/ads/library/?id=923230187351430 · https://www.facebook.com/ads/library/?id=2033676387492308 | https://www.facebook.com/410577982774964 |
| Asique.advertising (±240 hari) | https://www.facebook.com/ads/library/?id=1612442290032323 | https://www.facebook.com/1075456762312363 |
| Ceklaba.com (±210 hari) | https://www.facebook.com/ads/library/?id=960606640230000 | https://www.facebook.com/1082307111634996 |
| LapakGrow (±210 hari) | https://www.facebook.com/ads/library/?id=2893255207692918 · https://www.facebook.com/ads/library/?id=2147595172448848 | https://www.facebook.com/663121660215290 |
| FinKami (±65 hari) | https://www.facebook.com/ads/library/?id=1095686183388293 | https://www.facebook.com/507464972440904 |
| Fast Growth (±40 hari) | https://www.facebook.com/ads/library/?id=1123744027062906 | https://www.facebook.com/639327129264655 |
| Thrift By Mrgstoree (±20 hari) | https://www.facebook.com/ads/library/?id=2199822780889393 | https://www.facebook.com/1794210427457172 |
| CuanMeter (baru) | https://www.facebook.com/ads/library/?id=1178354434724168 | https://www.facebook.com/1614283441758772 |

> Bagian di bawah ini adalah rangkuman lama (10 Des). Daftar 15 aplikasi di bawah dibuat untuk UMKM umum/F&B dan akan disesuaikan setelah niche dipilih.
---

Dokumen ini buat dibawa ke chat Claude untuk **matangin konsep dulu** sebelum dieksekusi.
Sumber: sesi Claude Code "Analisis link untuk mini apps" (10 Des 2026) + isi repo.

> Tanda status: ✅ sudah jadi · 💡 usulan Claude, **belum dikonfirmasi pemilik** · ❓ perlu diputuskan

---

## 1. Ide dasar
Jual paket **mini apps (web app)** untuk UMKM lewat checkout (Scalev / OrderHero), diiklankan di Meta Ads.
Pemicunya: produk sejenis lagi ramai dijual murah (contoh: #JualAjaDeh, 40 app Rp 49rb + bump Rp 15rb).

## 2. Temuan riset kompetitor
- Kebanyakan app kompetitor = **satu halaman form → AI nulis hasil**. Gaya tampilannya mirip hasil Gemini Canvas, yang dijual sebagai **link**, dan biaya AI ditanggung akun Google pembeli. Ini dugaan dari tampilannya, belum terbukti 100%.
- Murah karena 1 app dibuat dalam hitungan menit dan biaya per order nol. Untungnya dari volume iklan dan order bump.
  - Contoh hitungan dari screenshot mereka: Rp 4,74 jt / 46 order ≈ Rp 103rb per order.
- **Kelemahan mereka (peluang kita):**
  - Isinya dangkal.
  - Sering minta API key.
  - Nggak dites sebelum dijual.
  - Hasil hilang begitu browser ditutup.
  - Link bisa disebar sembarangan.
- **Celah:** hampir nggak ada yang jual **per niche, isinya dalam, dan kualitas terjamin**.
- **Pembanding harga:**

  | Pembanding | Harga |
  |---|---|
  | Majoo Starter (aplikasi kasir) | Rp 249rb/bulan/outlet |
  | Template Excel UMKM di Lynk.id | Rp 9–79rb |
  | Kalkulator HPP web | gratis |
  | Lisensi resell AI | Rp 97–874rb |

- **Data iklan kompetitor di Meta Ads Library belum didapat.** API-nya ditolak (akun belum verifikasi identitas) dan halaman web Ads Library nolak dibuka otomatis.
- Komentar dari iklan: ada keberatan "ada aplikasi gratis, kenapa bayar?". Jawaban ini udah dimasukin ke FAQ landing page.

## 3. Posisi produk 💡
- **Kepakai tiap hari, bukan generator caption.**
- **Jalan offline, tanpa API key, tanpa langganan AI.**
- **Data saling nyambung:** produk diisi sekali di HPP, terus kepakai di Kasir, Stok, Katalog, dan Laporan.
- Mobile-first, bisa diinstal di HP (PWA), ada tombol kirim WA, dan kode cadangan buat pindah HP.
- Batasan yang harus jujur disampaikan ke pembeli:
  - Data tersimpan di HP masing-masing, tanpa sinkron cloud.
  - Untuk usaha kecil (1 orang/1 HP), bukan pengganti aplikasi kasir multi-outlet.

## 4. Daftar 15 aplikasi 💡
| # | Aplikasi | Masalah yang diselesaikan | Status |
|---|---|---|---|
| **Harga & modal** ||||
| 1 | Hitung HPP & Harga Jual | Nggak tahu modal asli, jual kemurahan | ✅ |
| 2 | Cek Promo & Diskon | "Diskon 20% + gratis ongkir masih untung?" | |
| 3 | Modal Usaha & Balik Modal | Butuh modal berapa, balik modal kapan | |
| **Jualan harian** ||||
| 4 | Kasir Sederhana | Tap produk, total, kembalian, struk ke WA | |
| 5 | Nota & Invoice WA | Nota pesanan, DP, pelunasan | |
| 6 | Catatan Pesanan / PO | Pesanan numpuk di chat, lupa deadline | |
| 7 | Stok Barang & Bahan | Kehabisan barang | |
| 8 | Daftar Belanja Bahan | Mau bikin 200 pcs, belanja apa aja (pakai resep dari HPP) | |
| **Uang** ||||
| 9 | Buku Kas Harian | Uang usaha campur uang pribadi | |
| 10 | Laporan Laba Bulanan | Sebenarnya untung berapa bulan ini | |
| 11 | Utang Piutang Pelanggan | Lupa tagih, ada tombol tagih via WA | |
| 12 | Data Pelanggan & Repeat Order | Nggak follow up pelanggan lama | |
| **Promosi** ||||
| 13 | Katalog WA | Daftar produk + harga buat status/broadcast | |
| 14 | Caption & Balas Chat | Template isi-sendiri, tanpa AI | |
| 15 | Kalender Promo | Tanggal gajian, tanggal kembar, ide promo | |

## 5. Bentuk aplikasi: digabung jadi satu 💡❓
Usulan terakhir (menunggu persetujuan):
- **Satu aplikasi berisi 15 fitur**, dibagi 4 kelompok.
  - Layar beranda menampilkan ringkasan hari ini, misalnya omzet dan stok menipis.
- Ringan: app HPP 31 KB (±10 KB terkompres), jadi 15 fitur diperkirakan **±0,5 MB**.
  - Transaksi disimpan di IndexedDB.
  - Perlu dites di HP Android murah atau lama.
- **Sistem modul:** satu kode sumber menghasilkan 3 versi.
  - Bundle (15 fitur)
  - Satuan (1 fitur)
  - Resell (brand gampang diganti)
- **Tidak pakai kunci fitur** di dalam app, karena tanpa server gampang dibobol.

## 6. Harga & paket 💡
| Paket | Isi | Harga |
|---|---|---|
| **Bundle (diiklankan)** | 15 fitur + panduan | **Rp 99rb** (tes promo Rp 79rb) |
| Satuan | Hanya HPP / Kasir / Stok / Buku Kas | Rp 19–25rb per aplikasi |
| Order bump | Video tutorial + template caption | +Rp 29rb |
| Resell | ZIP + panduan rebrand & hosting + marketing kit + hak jual lagi | Rp 249–299rb |
| Upgrade | Satuan → Bundle, Pakai → Resell | Bayar selisih |

Alasan:
- Rp 49rb terlalu tipis buat nutup biaya iklan.
  - Ilustrasi: biaya iklan Rp 50rb per pembelian → harga Rp 49rb rugi, harga Rp 99rb sisa ±Rp 49rb.
  - Biaya iklan per pembelian yang asli baru ketahuan dari tes.
- Lisensi resell harus terpisah supaya pasar sendiri nggak rusak.
- Rp 79rb vs Rp 99rb sebaiknya ditentukan lewat A/B test di Meta.
- Jangan pakai harga coret palsu. Bandingkan dengan yang nyata, misalnya "kasir langganan Rp 249rb/bulan".

## 7. Cara pembeli pakai & pengiriman 💡
- Hosting gratis (Netlify Drop / Netlify / Vercel), lalu pembeli dapat link.
  - Android: menu ⋮ → "Tambahkan ke layar utama".
  - iPhone: Share → "Tambah ke Layar Utama".
- Isi kiriman per paket:
  - Bundle: link portal/aplikasi + PDF panduan.
  - Satuan: link aplikasinya saja.
  - Resell: link download ZIP + panduan.
- Link pratinjau Claude hanya untuk cek, **bukan untuk jualan**.

## 8. Yang sudah jadi ✅
Semua ada di repo `daybloomdaily-afk/ANIMASI`, branch `claude/magical-meitner-n7wcug`.
- **`paket-umkm/01-hitung-hpp/index.html`: Hitung HPP & Harga Jual**
  - Fitur:
    - Bahan dengan konversi satuan
    - Harga per tempat jualan (langsung/WA, marketplace, ojol)
    - Cek untung/rugi harga sekarang
    - Harga reseller
    - Target penjualan harian
    - Simpan banyak produk
    - Kode cadangan
    - Kirim WA
    - Rebrand lewat blok `CONFIG`
  - Tes dengan contoh risoles mayo: modal Rp 3.135/pcs, harga disarankan Rp 4.500, harga Rp 4.000 di ojol cuma untung Rp 65.
  - Belum ada: ikon, manifest, dan mode offline (PWA).
  - Potongan marketplace 10% dan ojol 20% hanya angka awal, bukan data resmi.
  - Pratinjau: https://claude.ai/artifact/HPtGrpdWa5A214DJp68Tmh
- **`paket-umkm/landing-page/index.html`: draft landing page**
  - Isi:
    - Hero dengan mockup HP
    - Masalah pembeli
    - 15 app dalam 4 kelompok
    - Alur data nyambung
    - Perbandingan harga
    - Pilihan paket + order bump
    - FAQ (termasuk "kenapa bayar kalau ada yang gratis")
  - Sengaja **tanpa testimoni dan countdown palsu**.
  - ⚠️ Halaman ini menjanjikan 14 app lain, data nyambung, dan mode offline yang **belum ada**. **Jangan dipakai iklan sebelum semuanya jadi.**
  - Pratinjau: https://claude.ai/artifact/4KT8w5Pb3riuEro4a71tjT

## 9. Rencana pengerjaan 💡
1. **Batch 1 (inti):** beranda + data produk bersama + HPP + Kasir + Stok + Buku Kas + Laporan Laba. Contoh data usaha F&B.
2. **Batch 2:** Nota, Pesanan, Utang Piutang, Pelanggan, Belanja Bahan.
3. **Batch 3:** Promo, Modal, Katalog, Caption, Kalender.
4. **Penutup:**
   - PWA (ikon + offline)
   - Panduan PDF
   - Struktur ZIP resell
   - Gambar mockup iklan
   - Landing page final
   - Tes di HP murah

## 10. Keputusan yang perlu diambil ❓
1. **Setuju daftar 15 aplikasi?** Ada yang mau diganti atau dibuang?
2. **Satu aplikasi gabungan** (bundle) vs aplikasi terpisah?
3. **Harga:** Bundle Rp 99rb / promo Rp 79rb? Satuan dijual atau tidak? Resell Rp 249–299rb?
4. **Nama brand** produk (landing page masih kosong).
5. **Repo:** tetap di repo ANIMASI atau pindah ke repo baru khusus UMKM?
6. **Contoh data & niche utama:** F&B dulu (risoles, kue, minuman) atau umum?
7. **Platform checkout:** Scalev atau OrderHero? Bisa kirim kode/link unik per pembeli otomatis?
8. **Perlu sistem akses** (kode lisensi) atau cukup link? Tanpa server, link/kode tetap bisa disebar.
9. **Hosting & domain:** Netlify/Vercel? Pakai domain sendiri?
10. **Urutan:** lanjut Batch 1 dulu, atau beresin HPP (PWA) + landing page dulu?

## 11. Catatan lain
- Ada repo terpisah `daybloomdaily-afk/animakit-studio`, berisi **AnimaKit Studio** (generator prompt animasi 25 gaya). Ini proyek lain, bukan proyek UMKM. Disimpan, tidak dipakai di sini.
- Aturan kerja (CLAUDE.md, panduan Karpathy) sudah dipasang di environment cloud: **konsep & konfirmasi dulu, baru eksekusi**.

#### F9. Status batch 1 + kandidat nama (10 Des) ✅ tahap 1–6 (semua fitur)
- **F8 disetujui** pemilik. Dibangun dulu di **Vercel** (belum jualan). Nanti pindah ke Scalev.
- **Link hidup:** https://paket-umkm.vercel.app
  - Project Vercel `paket-umkm`, team Daybloom.
  - Root `paket-umkm/app`, deploy dari branch sesi.
- **Tahap 1 SELESAI:**
  - Kerangka aplikasi dengan menu bawah.
  - Beranda: untung bersih hari ini, omzet, potongan ojol, per tempat jualan, paling laku, stok menipis, peringatan harga rugi.
  - Menu & HPP dengan resep yang memakai daftar Bahan bersama.
  - Harga per tempat jualan (langsung / WA / GoFood / GrabFood / ShopeeFood).
  - Tempat jualan & potongannya bisa diubah.
  - Data contoh + tombol "Hapus contoh, mulai pakai".
  - Data disimpan di IndexedDB.
  - Cek: risoles = Rp3.135 ✅. Tes 360 px lolos, tidak ada error.
- **Tahap 2 SELESAI (10 Des):**
  - Kasir: pilih tempat jualan, tap menu, bayar (Tunai / QRIS / Transfer / saldo ojol), kembalian, struk ke WA. Transaksi bisa dibatalkan, stok ikut kembali.
  - Stok: berkurang otomatis dari resep. Ada stok masuk / keluar dan filter menipis. Stok masuk yang diisi harga otomatis tercatat di Buku Kas dan bisa memperbarui harga HPP.
  - Buku Kas: penjualan masuk otomatis (sudah dipotong potongan ojol). Ada uang masuk / keluar manual, kategori "Ambil untuk pribadi", dan periode hari ini / 7 hari / bulan ini.
  - Tes otomatis lolos: stok terigu berkurang 25 g untuk 2 risoles, kembalian benar, saldo kas di aplikasi = hitungan manual, batal transaksi mengembalikan stok, tidak ada error di 360 px.
- **Koreksi pemilik + tahap 3 SELESAI (10 Des):**
  - Tema warna bisa dipilih pemakai: 9 pilihan + warna sendiri. Warna teks di atas tema menyesuaikan otomatis.
  - Beranda punya 2 grafik:
    - Donat "Ke mana uang omzet hari ini" (untung bersih / modal / potongan ojol, warna sudah divalidasi aman buta warna).
    - Batang "Untung bersih 7 hari", bisa diketuk.
  - Struk ala usaha besar:
    - Isi: logo usaha (upload), nama, alamat, telp, no. nota berurutan, rincian item, total, kembalian, catatan bawah.
    - Bisa dikirim sebagai **gambar PNG** (share ke WA), **dicetak** (kertas 58/80 mm), atau dikirim sebagai teks WA.
    - Pengaturan ada di Lainnya → Tampilan & struk.
    - Catatan: printer thermal Bluetooth biasanya butuh aplikasi perantara (misal RawBT).
  - Laporan laba:
    - Periode hari ini / 7 hari / bulan ini / bulan lalu.
    - Rincian laba: omzet − potongan ojol − HPP = laba kotor, dikurangi biaya operasional dari Buku Kas = laba bersih.
    - Untung per menu (batang berurutan + saran), per tempat jualan, kirim ke WA.
- **Tahap 4 Prompt Promosi AI: selesai.** #/prompt — 10 jenis (caption, deskripsi ojol, ide foto, script video, balas chat, balas ulasan bintang 1, broadcast, teks iklan Meta, ide promo tetap untung, nama paket). Prompt otomatis terisi nama usaha, menu, harga per kanal, keunggulan menu, kota, target, gaya bahasa, promo; ide promo/paket ikut data modal + batas diskon sebelum rugi. Tombol Salin / Buka ChatGPT / Buka Gemini (tanpa API key). Link dari Laporan (menu paling untung) dan Lainnya.
- **Tahap 5 PWA + cadangan: SELESAI (10 Des).**
  - Ikon dirancang Claude: latar merah merek, 3 batang naik (untung) + kilau ✦ (bersih). File di `app/ikon/` (SVG sumber + PNG 192/512 + apple-touch 180). Pemilik boleh minta ganti.
  - `manifest.webmanifest` + `sw.js`: bisa "Tambahkan ke layar utama", jalan **tanpa internet** setelah dibuka sekali. Font Google ikut disimpan.
  - Ada versi baru → muncul bar "Versi baru tersedia · Perbarui". ⚠️ **Setiap ubah index.html, naikkan `VERSI` di `sw.js`**, kalau tidak HP pemakai tetap pakai versi lama.
  - Minta browser tidak menghapus data otomatis (`navigator.storage.persist`).
  - Cadangan (Lainnya → Cadangan data): file `untung-bersih-cadangan-TANGGAL.json` (langsung dibagikan ke WA/Drive kalau HP mendukung, kalau tidak masuk Download). Pulihkan dari file = ganti semua data, ada konfirmasi berisi tanggal & jumlah menu/bahan/transaksi. File salah ditolak.
  - Pengingat di Beranda kalau >7 hari belum dicadangkan (hanya untuk data asli yang sudah ada transaksi).
  - Tes otomatis (emulasi Moto G4, 360 px, CPU 4× lebih lambat, 3G lambat): muat pertama ±2,9 dtk, muat berikutnya ±0,2 dtk, offline jalan + kasir bisa transaksi, cadangan → hapus → pulihkan kembali utuh (3 menu, 15 bahan, 68 transaksi, ±21 KB), pengingat muncul, tawaran versi baru jalan, tidak ada error.
  - Belum: tes di HP Android murah **asli** (pemilik).
- **Tahap 6 SELESAI (10 Des): semua fitur sisa + PDF otomatis.** Pemilik bilang "beresin aja pokoknya" + minta PDF otomatis untuk bagian yang biasa butuh dokumen.
  - Fitur baru (route): Pesanan/PO `#/pesanan` (DP, invoice, selesaikan → stok & laporan, sisa → piutang), Utang piutang `#/utang` (piutang & utang supplier, tagih WA, bayar → Buku Kas), Pelanggan `#/pelanggan` (otomatis dari pesanan/bon, "Sapa lagi" untuk yang >30 hari tidak order), Daftar belanja `#/belanja` (dari rencana porsi × resep − stok, tombol "sudah dibeli" → stok + kas), Katalog WA `#/katalog`, Cek promo `#/promo` (diskon %, potongan, subsidi ongkir, beli X gratis Y → untung/porsi & porsi yang perlu dijual), Modal & BEP `#/modal`, Kalender promo `#/kalender` (90 hari: gajian, tanggal kembar, hari besar; Ramadan/Lebaran/Idul Adha/Imlek = perkiraan).
  - Kasir: metode bayar **Bon (utang)** → otomatis jadi piutang. Beranda: kartu "Perlu perhatian" (pesanan ≤2 hari & piutang lewat jatuh tempo). Tampilan: kolom **Info pembayaran** (rekening) untuk invoice/tagihan.
  - Aturan kas: DP pesanan langsung masuk kas ("Uang muka pesanan"); saat selesai, baris penjualan = omzet − DP − sisa belum dibayar (ongkir dianggap dibayar ke kurir). Bon tidak menambah kas sampai dibayar.
  - **PDF otomatis** (penulis PDF mini buatan sendiri, tanpa pustaka, jalan offline, A4 + logo + nomor halaman, bisa dibagikan ke WA): Nota, Invoice pesanan (stempel LUNAS/BELUM LUNAS), Laporan laba rugi, Buku kas (saldo berjalan), Rincian HPP per menu, Daftar HPP & harga semua menu, Stok (kolom cek fisik untuk stock opname), Daftar belanja, Katalog, Surat tagihan, Rekap utang piutang, Rencana modal & balik modal (untuk pengajuan KUR), Rencana promo 90 hari, Daftar pelanggan.
  - Tes otomatis lolos: 17 halaman tanpa error di 360 px, 15 PDF valid (dicek pdftotext/pdfinfo + dilihat visual), alur Bon → bayar sebagian, pesanan baru + DP → selesai jadi piutang, belanja → stok; saldo kas cocok hitungan manual.
  - `sw.js` VERSI → `ub-2026-12-10b`. index.html ±185 KB.
- **Deploy:** push ke branch hanya membuat preview; untuk link utama pakai Vercel `create_deployment` target production dengan `deploymentId` preview terbaru (project `prj_TiMc9hUByv5OWnvb7u9OJB3lXcy1`, team `team_vRvj82NZwLYw8MfIpiby505w`).
- **Berikutnya:** pemilik tes di HP asli (pasang ke layar utama, mode pesawat, PDF ke WA). Lalu sisa "Penutup" di §9: panduan PDF untuk pembeli, struktur ZIP resell, mockup iklan, landing page final (sekarang janji 15 fitur sudah terpenuhi), versi Satuan.
- **Nama aplikasi ✅ DIPUTUSKAN: "Untung Bersih"** (10 Des).
  - Merek payung untuk banyak niche: edisi pertama **Untung Bersih Kuliner**. Niche lain nanti memakai kode yang sama, cukup ganti `edisi` + data contoh di CONFIG.
  - Domain untungbersih.com masih kosong per 10 Des (belum dibeli).
  - Riset kandidat lain (arsip):
  - Kandidat yang domain .com-nya masih kosong per 10 Des dan tidak ditemukan sebagai aplikasi: Untung Bersih, Racik Untung, Takar Untung, Porsi Untung, Juragan Dapur, Menu Untung, Bumbu Untung.
  - Dihindari: nama berawalan "Pawon", karena mirip **Pawoon** (aplikasi kasir besar).
  - Domain .com sudah terpakai: untungin, hitunguntung, larisin, kasirwarung, takarin, racikin, dapurjuragan.
  - Belum dicek: merek terdaftar di PDKI (pdki-indonesia.dgip.go.id), Play Store, dan Instagram. Cek manual sebelum final.

#### F10. Revisi dari tes HP pemilik (11 Des)
- **Garis bawah di menu Lainnya dihapus** (baris menu = link, belum diberi `text-decoration:none`; ikut membereskan daftar Menu).
- **Pilihan ukuran huruf** di Lainnya → Tampilan & struk: Normal / Besar (115%) / Sangat besar (125%). Pakai CSS `zoom`, disimpan di `localStorage` `ub-ukuran` (per HP, tidak ikut cadangan). Mode besar: tabel dirapatkan + `overflow-x:hidden`. 130% ditolak karena tabel Beranda/Laporan melebar di 360 px.
- Tes: 17 halaman × 3 ukuran di 360 px tanpa error & tanpa geser samping; gambar struk jalan. `sw.js` VERSI → `ub-2026-12-11a`. Sudah di production.
- **Tes HP asli pemilik:** mode pesawat lolos. PDF tetap dibuat offline; kirim ke WA menunggu sinyal. Itu normal (WA perlu internet), bukan bug.
- **Pertanyaan pemilik: fitur AI vs kompetitor** (riset web 11 Des, belum dicek ke situs resmi):
  - Majoo: "AI Assistant Manager" lewat WA, add-on ±Rp 149–499rb/bulan/outlet + live chat AI.
  - Teman AI (UMKMall): chat AI + panduan HPP, foto produk, rencana 7/30/90 hari.
  - Moka, Qasir, Kasir Pintar, BukuWarung: tidak ditemukan fitur AI.
  - Produk "prompt AI" murah: template kosong.
  - Posisi kita: prompt terisi otomatis dari data usaha + batas diskon aman, gratis tanpa API key. Belum ada: AI langsung di dalam aplikasi (chat/tanya data, foto produk) → butuh API key/server = biaya per pemakai. Menunggu keputusan pemilik.

#### F11. Banding ulang Cookinian (video 1:07, ditonton ulang 11 Des) + menu gerigi
- **Fitur Cookinian yang terlihat (semua layar laptop, ada login/akun, "Paket & Billing", PRO):**
  - AI: **Asisten AI di dalam aplikasi (kuota 200)** + Generator Prompt (label "Pemeliharaan").
  - Beranda: omzet, order aktif, untung bersih, margin, rata-rata/transaksi, stok rendah, grafik 7/30/90 hari, produk terlaris.
  - Kasir: kategori menu, tab Peta Meja, tunai/QRIS, tombol uang pas, struk ber-barcode → salin/WA/PDF/cetak/Bluetooth.
  - Kalkulator HPP 5 langkah (info → bahan → biaya operasional → yield & markup → review), template resep.
  - Bahan & stok: stok opname, pergerakan, perkiraan, pembelian, konversi satuan.
  - Keuangan: ringkasan, laba rugi, arus kas, margin & biaya, analisis menu, per cabang, piutang; ekspor Excel; indikator kesehatan.
  - Lain: Pesanan, Produksi, Varian, Promo, Pelanggan, Supplier, multi-cabang.
  - Harga: **Rp99rb sekali bayar** (sama dengan rencana kita).
- **Keunggulan kita:** HP dulu + jalan offline, potongan ojol per tempat jualan, 14 PDF otomatis, bon/utang piutang + surat tagihan, cek promo, kalender promo, modal & BEP (KUR), daftar belanja, katalog WA, prompt AI terisi data asli **tanpa kuota**, ukuran huruf/mode gelap.
- **Kekurangan kita:** Asisten AI di dalam aplikasi, varian produk, produksi, data supplier, peta meja, multi-cabang, ekspor Excel, stok opname di dalam aplikasi, kategori menu & uang pas di kasir, sinkron antar-HP.
- **Usulan (menunggu pemilik):** tutup yang murah dan sesuai target warung/ojol: (1) prompt "Konsultan usaha AI" (jawaban untuk Asisten AI mereka, tanpa kuota), (2) kategori menu + tombol uang pas di kasir, (3) ekspor Excel/CSV, (4) varian. Lewati multi-cabang & peta meja. Harga tetap Rp99rb, promo Rp79rb.
- **Menu gerigi ✅ (11 Des):** tombol ⚙ di header (semua halaman) → `#/atur`: mode layar (Ikut HP/Terang/Gelap), ukuran huruf, jenis huruf (Bawaan / Mudah dibaca = Atkinson Hyperlegible / Huruf HP), warna tema, "Kembalikan ke bawaan". Disimpan di localStorage (`ub-mode`, `ub-ukuran`, `ub-huruf`); warna tetap di `D.set.tema`. Di Lainnya, "Tampilan & struk" jadi "Struk & info usaha". `sw.js` → `ub-2026-12-11b`. Tes 18 halaman mode gelap + besar: tanpa error, tanpa geser samping.

#### F12. Menutup kekurangan vs Cookinian (11 Des) ✅
Pemilik setuju 4 usulan F11 ("buat aja, lebih bagus dari kompetitor, jangan bikin berat").
- **Konsultan usaha AI** `#/konsultan` (Lainnya, Beranda, link dari Laporan):
  - Skor kesehatan 0–100 + daftar cek, dihitung offline dari data bulan ini: untung bersih %, tren omzet/hari vs bulan lalu, harga rugi/tipis, porsi ojol & selisih untung ojol vs langsung, biaya operasional vs laba kotor, ambil pribadi vs untung, piutang lewat tempo, stok menipis, cadangan. Tiap poin ada saran + link.
  - 8 pertanyaan siap pakai (analisis + rencana 30 hari, kebocoran uang, harga per menu, omzet +20%, ojol vs WA, gaji aman, hemat bahan, tulis sendiri). Prompt berisi data asli (laporan bulan ini & lalu, tiap menu + varian + terjual, per kanal, hasil cek). Tanpa kuota (beda dengan Asisten AI Cookinian kuota 200).
- **Kasir:** chip kategori (muncul kalau ada kategori), kolom cari (kalau >8 menu), pilih varian lewat dialog. Kunci keranjang `idMenu~idVarian`. Item jual menyimpan `v` + nama "Menu · Varian". Laporan per menu tetap digabung per menu. "Uang pas" ternyata sudah ada.
- **Menu & HPP:** kolom Kategori (datalist) + kartu "6. Varian": nama, + harga jual, + modal. Data contoh: geprek (Level 5, Jumbo), es teh (Jumbo), kategori Makanan/Minuman/Camilan.
- **Ekspor Excel** (tombol di Laporan, ikut periode yang dipilih): .xlsx asli buatan sendiri (zip tanpa kompresi + CRC32, tanpa pustaka, offline). 8 sheet: Ringkasan, Penjualan per item, Untung per menu, Per tempat jualan, Buku kas, Menu & HPP (+varian), Stok bahan, Utang piutang. Dicek openpyxl + LibreOffice.
- Ukuran index.html 190 → 214 KB (±70 KB setelah dikompres). `sw.js` → `ub-2026-12-11c`. Tes: alur kasir varian → bayar → nota PDF, konsultan, Excel, editor varian; semua halaman × 3 ukuran huruf tanpa error.

#### F13. ❓ Pertanyaan pemilik: login di 2 HP / HP + laptop
- Sekarang: data di 1 perangkat (IndexedDB). Aplikasi **sudah bisa dibuka di laptop** (browser), tapi datanya terpisah dari HP.
- Scalev / OrderHero hanya menjual & mengirim link/akses. **Mereka tidak menyediakan login atau database untuk aplikasi.** Sinkron butuh server + database milik kita.
- Pilihan (menunggu keputusan pemilik), lihat jawaban chat 11 Des:
  - A. Tetap 1 perangkat + cadangan/pulihkan file (sekarang, gratis).
  - B. Sinkron cloud + login (mis. Supabase/Firebase): bisa HP + laptop sekaligus, link tidak bisa disebar sembarangan. Biaya server bulanan naik sesuai jumlah pembeli; kerja ±beberapa sesi; perlu kebijakan privasi.
  - C. Sinkron sebagai upgrade berbayar/langganan kecil di atas paket Rp99rb.

#### F14. ✅ Keputusan pemilik: sinkron HP + laptop (11 Des)
- **Sinkron HP + laptop masuk ke harga Rp99rb sekali bayar** (bukan upgrade). HP untuk kasir, laptop untuk admin warung.
- **Supabase**, login pakai email pembeli (link/kode ke email, tanpa password). **Maks 2 perangkat per email.**
- Tetap jalan offline; sinkron otomatis saat ada sinyal + tombol "Sinkron sekarang". Cadangan file tetap ada.
- Mulai dari Supabase gratis. Ide pemilik "buat akun baru kalau penuh": Claude menyarankan jangan (kemungkinan melanggar aturan Supabase + aplikasi jadi rumit membagi pembeli ke banyak server); kalau penuh, naik ke paket berbayar ±US$25/bln. Pemilik menilai kemungkinan penuh kecil.
- **Aplikasi ini TIDAK dijual untuk reseller.** Ini produk inti. Paket resell (F5b) ditunda; nanti dibuat produk terpisah khusus reseller, atau dijual kalau penjualan sudah turun.
- **Rancangan teknis (draft Claude):**
  - Data tetap 1 blob `D` di IndexedDB. Tiap data (menu, bahan, transaksi, dll.) diberi waktu ubah; data dihapus diberi tanda hapus.
  - Server menyimpan 1 salinan per akun. Saat sinkron: ambil salinan server → gabung per data (yang terakhir diubah menang; transaksi tidak bentrok) → kirim balik.
  - Tabel `pembeli` (email yang boleh login) + `perangkat` (maks 2) + `data_usaha` (salinan per akun), dikunci Row Level Security.
- **Menunggu dari pemilik:** (1) buat akun + project Supabase, kirim Project URL + anon key; (2) cara daftar email pembeli: manual dulu / webhook Scalev-OrderHero; (3) layanan kirim email login (email bawaan Supabase dibatasi beberapa email/jam → perlu SMTP mis. Resend gratis).

#### F15. ✅ Sinkron HP + laptop SUDAH DIBUAT (kode), menunggu Supabase pemilik (12 Des)
- **File baru:** `paket-umkm/supabase/setup.sql` (tabel + fungsi + kunci akses) dan `paket-umkm/supabase/PANDUAN-SUPABASE.md` (langkah untuk pemilik).
- **Di aplikasi** (`index.html`, aktif hanya kalau `CONFIG.supabaseUrl` + `supabaseKey` diisi; kalau kosong, aplikasi sama persis seperti sebelumnya):
  - Lainnya → **Akun & sinkron HP–laptop** (`#/akun`): masuk dengan email → kode 6 angka dari email → selesai. Email harus ada di daftar pembeli.
  - Maks **2 perangkat**. Perangkat ke-3 diminta mengeluarkan salah satu perangkat lama. Perangkat yang dikeluarkan tetap menyimpan datanya, tapi berhenti sinkron.
  - Sinkron otomatis 6 detik setelah ada perubahan, tiap 1 menit, saat aplikasi dibuka lagi, dan saat internet kembali. Ada juga tombol "Sinkron sekarang". Status tampil di footer.
  - Penggabungan per data: perubahan yang terjadi di satu sisi langsung diambil. Kalau dua sisi mengubah data yang sama, perangkat yang sinkron terakhir yang menang. Stok bahan dijumlahkan selisihnya; nomor nota diambil yang terbesar. Data contoh tidak pernah dikirim (perangkat baru yang masih data contoh langsung memakai data server).
  - **Kelola pembeli** (`#/admin`, hanya email admin): tempel banyak email sekaligus, cari, dan hapus (akses langsung dicabut).
  - **Kebijakan privasi** (`#/privasi`).
  - Kalau sudah login dan sinkron, pengingat cadangan file disembunyikan. Tombol "Lihat contoh lagi" juga disembunyikan saat login.
  - `sw.js` → `ub-2026-12-12a`.
- **Tes (semua lolos):**
  - SQL di Postgres 16 lokal dengan auth tiruan: hak akses, batas 2 perangkat, versi/bentrok, admin, dan pencabutan akses.
  - 12 tes penggabungan data.
  - 31 cek ujung ke ujung (Playwright, HP + laptop + tablet + admin, server tiruan): login, kode salah, email asing, laptop menerima data HP, transaksi kasir HP muncul di laptop, ubahan laptop sampai di HP, HP offline + laptop sama-sama menambah data lalu digabung, perangkat ke-3, token diperbarui, admin, keluar akun.
  - Semua halaman tanpa config: 0 error.
- **Catatan:** dua perangkat yang offline bersamaan bisa membuat nomor nota yang sama (misalnya #00012 di HP dan laptop). Transaksinya tetap terpisah dan tidak hilang.
- **Belum di-deploy ke production.** Menunggu Project URL + anon key dari pemilik, lalu isi CONFIG → deploy → tes dengan email asli.
- **Langkah berikutnya:**
  1. Pemilik mengikuti PANDUAN-SUPABASE.md.
  2. Claude mengisi CONFIG, deploy, lalu tes login dengan email asli.
  3. Sebelum iklan: SMTP (Resend + domain).

#### F16. ✅ Supabase tersambung & sudah di production (11 Des)
- Project Supabase **"Mini APPS"** (org daybloom-afk, Free, Singapore): `https://ihsgaujltgrwyduzikks.supabase.co`. Publishable key sudah dipasang di CONFIG (aman di browser).
- Pemilik menjalankan setup.sql di SQL Editor. **Admin = radjafarm517@gmail.com** (juga terdaftar sebagai pembeli).
- Dicek dari sesi: email admin dikenali, email asing ditolak, tabel tidak bisa dibaca dari luar, fungsi data menolak yang belum login. Tes aplikasi ke Supabase asli: email asing ditolak, 0 error.
- Host `ihsgaujltgrwyduzikks.supabase.co` ditambahkan ke network environment Default (untuk tes).
- **Production:** paket-umkm.vercel.app = commit 002859f (deployment `dpl_2kZ1yFfxtfPRKQfWSxDvq9sGv8G5`).
- **Belum dicek:** template email "Magic link" + "Confirm signup" harus berisi `{{ .Token }}`. Kalau belum diubah, email berisi link, bukan kode, dan login di aplikasi tidak bisa.
- **Langkah berikutnya:**
  1. Pemilik tes login di HP + laptop dengan radjafarm517@gmail.com.
  2. Sebelum jualan: SMTP (Resend + domain), karena email bawaan Supabase hanya bisa beberapa email per jam.

#### F17. 💡 Fakta baru: pain dari komentar iklan kompetitor (11 Des)
Sumber: 9 screenshot komentar dari pemilik. Iklannya "40 aplikasi AI siap jual" (Imron Ads, 636 suka, 52 kali dibagikan) dan sejenisnya. Tes login/SMTP **ditunda** sampai mau jualan.

| # | Pain (contoh komentar asli) | Jawaban Untung Bersih |
|---|---|---|
| 1 | **Takut ditipu**: "Beneran dikirim? Saya pernah beli course nggak dikirim", "Udah bayar tapi gak direspon", "Dusta dusta", "Sama aja bo ong" | Akses langsung lewat email + bukti/testimoni. Demo gratis sebelum beli. ❓ Perlu no. WA admin yang aktif membalas. |
| 2 | **Ditinggal setelah beli**: "Ada mentornya? Mau tanya cara gunakan gak ada respon", "Ada no hp admin?", "Ada WA group edukasi?", "Ada tutorial video?", "Cara pakainya bagaimana" (paling banyak muncul) | ❓ Belum ada: panduan di dalam aplikasi, video tutorial singkat, dan WA dukungan. |
| 3 | **Isinya tidak jelas**: "Aplikasi apa?", "Tools nya apa aja", "Ini AI buat bikin apa?", "Sebutkan 2 dari 40 aplikasi yang UMKM bisa manfaatkan", "Demo aplikasi donk", "Format aplikasinya apa", "Size filenya berapa" | 1 aplikasi, fokus warung/F&B. Ada demo dengan data contoh. Bentuknya web app, dipasang dari browser (tidak perlu Play Store). |
| 4 | **Biaya tersembunyi**: "Berbayar lagi nggak?", "Paket bulanan AI-nya gratis?", "AI pakai key siapa, biaya per pemakaian?", "Mana yang jalan tanpa AI?" | Sekali bayar Rp99rb. AI cukup salin prompt ke ChatGPT/Gemini gratis, tanpa API key dan tanpa biaya. Semua fitur lain jalan tanpa AI. |
| 5 | **Takut aksesnya hilang**: "Beneran lifetime?", "Akses permanen?" (kompetitor menjawab "mengikuti kebijakan google", jawaban yang lemah), "Takutnya sudah dibeli tapi tak bisa digunakan" | Aplikasi tetap jalan offline di HP. Ada cadangan file. ❓ Perlu kalimat jaminan yang jujur. |
| 6 | **Banyak tapi dangkal**: "40 AI, jangan-jangan kalah sama 1 AI di luar", "Fitur yang cukup untuk membuat pengusaha F&B beralih dari yang gratisan?" | Ini peluang utama: 1 aplikasi yang dalam untuk F&B (kasir, HPP, untung bersih per menu, ojol). |
| 7 | **Ingin menjual ulang/ganti merek**: "Bisa dijual kembali?", "Lisensinya resmi?", "Cara ganti namanya/brand?", "Bisa jualan hanya dari HP?" | Permintaannya ada. Sesuai F14: **tidak** untuk produk inti, nanti dibuat produk terpisah. |
| 8 | Harga: "Hrg brp", "Brapa duitan" | Tulis harga jelas di iklan (Rp99rb sekali bayar). |

**Koreksi konteks (dari pemilik):** semua komentar itu berasal dari 1 iklan Imron Ads, "Masih jualan ebook? Siap-siap kalah sama yang jual TOOLS AI". Isinya: 40 aplikasi AI siap jual, ganti nama merek, "Profit Rp2.900.000+", akses selamanya, garansi update tools, dukungan komunitas. Di IG ada 314 suka dan 76 komentar; di FB 636 suka dan 52 kali dibagikan. **Penontonnya calon reseller/pebisnis digital, bukan pemilik warung.** Ada beberapa kejanggalan di iklan itu: "40 aplikasi" tapi "download 29 tools"; janji "akses selamanya" tapi dibalas "mengikuti kebijakan google"; dan klaim penghasilan.
- Pain 1, 2, 4, dan 5 (kepercayaan, bantuan, biaya, akses) berlaku untuk **semua** produk digital, jadi tetap dipakai untuk Untung Bersih.
- Pain 3 dan 6 (isi jelas, berguna, bukan sekadar banyak) adalah celah untuk **produk resell yang jujur**: aplikasinya benar-benar berguna, bisa didemokan, tanpa janji penghasilan.
- Pain 7: permintaan resell besar sekali. Ini bukti untuk produk resell terpisah (F14), bukan untuk mengubah Untung Bersih.

**Kesimpulan:** Pembeli tidak ragu soal ide aplikasinya. Mereka ragu soal **kepercayaan + bantuan setelah beli + kejelasan isi + biaya**. Penjualnya kompetitor tidak menjawab hal-hal ini. Iklan dan halaman jualan kita harus menjawab 8 pain di atas.

**Usulan langkah (menunggu konfirmasi pemilik):**
- A. Halaman jualan + FAQ yang menjawab pain 1–8 (+ tombol "Coba demo gratis").
- B. Panduan di dalam aplikasi (langkah pertama + "Cara pakai" per menu) dan tombol WA bantuan.
- C. Naskah video tutorial pendek (3–5 video) + naskah iklan berdasarkan pain ini.
- ✅ Keputusan pemilik: **WA dukungan = 085166662517** (WA Bisnis, wa.me/6285166662517), chat pribadi dulu, **belum pakai grup** (diatur nanti).
- ❓ Masih terbuka: kalimat jaminan (mis. garansi uang kembali 7 hari?).

#### F18. Status keseluruhan & yang masih kurang (11 Des)
**Sudah jadi ✅:** aplikasi Untung Bersih Kuliner (paket-umkm.vercel.app) dengan 15 fitur, offline/PWA, PDF + Excel, konsultan AI (prompt), tema & ukuran huruf, sinkron HP + laptop (Supabase), kelola pembeli (admin), kebijakan privasi.

**Masih kurang sebelum jualan (urutan usulan):**
1. Panduan di dalam aplikasi + tombol WA bantuan (B). WA sudah ada.
2. Halaman jualan + FAQ dari pain F17 (A), dengan tombol demo.
3. Checkout (Scalev/OrderHero) + cara email pembeli masuk ke daftar Supabase (manual dulu / webhook otomatis). ❓
4. Login asli: template email Supabase `{{ .Token }}` + tes HP/laptop (pemilik, ditunda sampai mau jualan).
5. SMTP Resend + domain (untungbersih.com belum dibeli). ❓
6. Video tutorial + naskah iklan (C), panduan PDF untuk pembeli.
7. Kalimat jaminan/garansi. ❓
8. Cek merek "Untung Bersih" (PDKI, Play Store, IG), manual oleh pemilik.
9. Versi Satuan Rp27rb (F5b): masih dipakai atau dibatalkan? ❓ Paket Resell ditunda (F14).

#### F19. ✅ Keputusan pemilik: produk resell dimajukan (11 Des)
- Iklan bergaya "peluang usaha" seperti iklan Imron, **tanpa angka penghasilan**. Halaman jualan berisi semua tawaran: aplikasi satuan, Untung Bersih Lengkap (produk utama), dan bundle resell.
- Pemilik tidak peduli reseller menjual ke siapa. Fokusnya: **produk yang benar-benar berguna dan menjawab pain di komentar** (F17).
- ❓ Isi paket (aplikasi apa saja, cukup 15 atau tambah niche lain) masih dibahas.

#### F20. Riset jumlah aplikasi paket resell (11 Des)
Sumber: Meta Ads Library (ID, iklan aktif) + pencarian web.
| Pemain | Jumlah | Catatan |
|---|---|---|
| Imron Ads | "40 aplikasi" (unduhan 29 tools) | ≥10 iklan aktif. Iklan pertama ±6 Nov (±35 hari). Iklan baru 9 Des "Beli 40 Aplikasi Siap Jual" → kemungkinan besar laku. |
| Nishima Media | "40 Aplikasi AI Siap Pakai & Dijual" | Mulai 10 Des, meniru angka 40. |
| R-digital | 77 aplikasi, Rp59rb | Dari riset F1. |
| CreatorSuite ID | 51 app white-label | Bentuknya dashboard. |
| Ratakan AI Bundle | 10 software white-label | |
| Paket PLR campuran | 500 sampai "1 juta+" produk, Rp50rb | Ebook/template campur. |
| Pembanding non-resell | ARIAL "3 Tools UMKM dalam 1 Aplikasi"; Digitera kasir Rp79rb + **garansi uang kembali** | |

**Kesimpulan:** angka patokan pasar sekarang **40**. Angka yang jauh lebih besar (77, 500) dipakai produk asal-asalan. Keluhan di komentar menunjukkan angka besar tidak membuat orang percaya.
- 💡 Usulan Claude: **40 mini app UMKM**. Jumlahnya sama dengan patokan pasar, tapi menang di isi: semua untuk UMKM, semua bisa dicoba, ada daftar tulisan lengkap, ada support WA.
- Semua app dibangun dari 1 kerangka bersama supaya cepat dan seragam.
- ❓ Menunggu keputusan pemilik soal jumlah dan daftar.

## F21 — Paket resell "Mini Apps UMKM": 45 app, batch 1 (20 app) jadi

**Keputusan (dari bos):**
- Jumlah **45 app** (beda dari Imron 40). Untung Bersih TIDAK masuk paket resell.
- Tiap app = 1 file HTML, offline, data di HP (localStorage), tanpa login/Supabase. AI = salin prompt ke ChatGPT/Gemini.
- Isi paket resell: 45 app · alat Ganti Merek (nama/logo/warna/WA → ZIP) · panduan online-in app gratis · halaman jualan siap pakai + link demo · materi promosi · panduan pakai tiap app (bisa ganti merek) · lisensi tertulis · bonus panduan iklan Meta (tidak boleh dijual ulang) · support WA + update gratis. Kirim: email link ZIP + halaman member.
- Tier "pakai sendiri" (45 app tanpa hak jual ulang & Ganti Merek) — diusulkan, bos bilang "oke setuju" (konfirmasi ulang saat bahas harga).

**Daftar 45 app** (✅ = sudah dibuat batch 1):
Umum: ✅kasir · ✅nota/invoice · ✅buku kas · ✅stok · ✅pesanan/PO+DP · ✅utang piutang · ✅pelanggan+sapa ulang · ✅katalog WA · ✅prompt promosi AI · ✅HPP · ✅harga marketplace/ojol · ✅cek promo · ✅modal & balik modal · ✅gaji & absen · kalender promo + ide konten
Niche: skala resep · daftar belanja bahan · paket catering · ✅nota laundry · tarif laundry · ✅antrean & booking (salon/barber, sudah termasuk komisi) · komisi kapster (gabung/ganti) · ✅nota servis + pengingat · ✅rekap olshop · untung reseller/dropship · ✅tagihan kos · ✅surat penawaran · arisan · pakan & panen · grosir vs eceran
Tambahan 31–45: kartu stempel/poin · label harga+barcode · pajak UMKM 0,5% · jadwal shift · nota jahit+ukuran · nota percetakan · nota konter pulsa/servis HP · rental alat · target penjualan · cicilan/kredit · harga repack · bagi hasil/patungan · supplier+banding harga · nama usaha & slogan (AI) · pengingat tagihan usaha
(Catatan: "komisi kapster" sudah tercakup di antrean → slot bisa diganti app lain saat batch 2.)

**Teknis (`paket-umkm/mini/`):**
- `src/inti.js` + `src/inti.css` = kerangka bersama (form, sheet, PDF offline, WA, cadangan JSON, data usaha bersama `mini:usaha`, halaman Bantuan + tombol WA admin).
- `src/merek.js` blok `/*MEREK*/…/*/MEREK*/` → nanti diganti alat Ganti Merek. Nama sementara **"Mini Apps UMKM"** ❓ (belum diputuskan bos).
- `src/apps/<slug>.js` per app; `src/urutan.json` urutan; `python3 build.py` → `dist/` (hub index.html + 20 app + sw.js).
- Tes: `node tes.js` (asap 360px) & `OUT=dir node tes-alur.js` (PDF valid, WA, buat data baru) — semua ✅.
- Hosting: project Vercel terpisah **mini-apps-umkm** (root `paket-umkm/mini/dist`, tanpa build) → https://mini-apps-umkm-daybloom1.vercel.app

**Langkah berikutnya:** bos cek 20 app → revisi → batch 2 (25 app) → alat Ganti Merek + ZIP → panduan, lisensi, landing page.
**Belum diputuskan ❓:** nama merek paket resell · harga tiap tier (satuan / pakai sendiri / resell) · kalimat garansi.

## F22 — Revisi tampilan batch 1 (permintaan bos)

**Dikerjakan:**
- Nama merek sementara → **"Untung Bersih"** (nama kita). Versi reseller nanti pakai alat Ganti Merek.
- Tampilan baru semua app: ikon garis profesional (bukan emoji) dalam ubin warna per kategori, huruf & tombol lebih besar, kartu dengan bayangan halus, lembar bawah beranimasi.
- **Tema Terang / Gelap / Otomatis** di ⚙ Pengaturan (berlaku untuk semua app + halaman depan).
- **Asisten AI di 19 app** (tombol "AI" di kepala app): 4 tugas khusus per app + "Tanya bebas". Prompt otomatis berisi data app (JSON ringkas) → Salin / buka ChatGPT / Gemini. Tugas ada di `src/ai.json`.
- Halaman depan baru: hero gelap elegan + 3 mockup HP, angka ringkas, filter kategori, kartu app dengan **screenshot asli** tiap app (`node foto.js` → `dist/img/`), bagian keunggulan, cara pakai, ajakan WA.
- Tes: tes.js ✅, tes-alur.js ✅, tes AI + tema tiap app ✅.

**Usulan menunggu persetujuan bos ❓:**
- Harga: Satuan Rp15rb/app · Paket Pakai Sendiri (45 app) Rp39rb · Paket Resell (45 app + Ganti Merek + hak jual ulang + materi jualan) Rp79rb harga perkenalan (coret Rp149rb) · Untung Bersih Lengkap tetap Rp99rb.
- Garansi: "Garansi Berfungsi" (bukan uang kembali) — lihat kalimat di laporan ke bos.

**Berikutnya:** revisi dari bos → batch 2 (25 app) → alat Ganti Merek + ZIP → landing page jualan + panduan + lisensi.

## F23 — 45 app lengkap + warna per app + riset harga ulang (11 Des)

**Keputusan bos:**
- Tampilan batch 1 oke. Warna dibuat beragam → **tiap app punya warna khas** (16 warna bergiliran, di `build.py` `PALET`, dipakai ubin ikon, tombol, PDF, halaman depan).
- **Garansi Berfungsi disetujui** (perbaiki/kirim ulang, tanpa uang kembali). Perbaikan = tugas Claude.
- Harga: bos minta cek kompetitor dulu supaya tidak terkesan murahan → **masih menunggu keputusan** (lihat bawah).

**Dikerjakan:**
- 25 app baru → total **45 app**: kalender-promo, skala-resep, belanja, catering, tarif-laundry, **titip-jual (pengganti "komisi kapster", sudah tercakup di antrean)**, reseller, arisan, ternak (pakan & panen), grosir, stempel, label-harga (barcode Code128 dicocokkan dengan pustaka python-barcode), pajak (PPh final 0,5%, bebas Rp500 jt untuk pribadi + catatan cek ke kantor pajak), shift, jahit, percetakan, konter, rental, target, cicilan, repack, bagi-hasil, supplier, tagihan, nama-usaha (AI).
- Tugas AI (4 per app) untuk semua app kecuali prompt-ai & nama-usaha (keduanya memang app AI).
- Ikon baru: star, barcode, percent, target, layers, leaf, key, chef, ruler, coins.
- Tes: `node tes.js` 46/46 ✅, `tes-alur.js` 25 app baru ✅ (PDF valid, WA, buat data baru). Screenshot `node foto.js` 45.
- Belum dites: scan barcode label pakai scanner fisik.

**Riset harga (11 Des):**
| Pembanding | Harga |
|---|---|
| Paket 40–77 app murah (JualAjaDeh, R-digital) | Rp49–59rb |
| Cookinian Pro (1 app F&B) | Rp99rb |
| Lisensi resell produk digital (AdCanvas, MiniDoc, Viproc) | Rp257–513rb |
| Loyalty Apps paket reseller (web app) | Rp499rb (coret Rp799rb) |
| Paket AI Jualan UMKM (7 paket) | Rp249rb |
| Imron Ads #JualAjaDeh! 2 (imronads.my.id/jualajadeh-2, dicek 11 Des) | **Rp49rb** (40 app + hak rebranding & jual ulang) + order bump kelas cara bikin **Rp15rb** ("normal Rp49rb"). Klaim "1 Juta Sehari". Bayar QRIS/e-wallet/bank. Tidak ada teks garansi. Detail lain di gambar. |
Kesimpulan: usulan F22 (resell Rp79rb, pakai sendiri Rp39rb, satuan Rp15rb) **terlalu murah**, di bawah paket asal-asalan. Usulan baru menunggu bos:
- Satuan Rp25rb · Pakai Sendiri (45 app) Rp79rb · Resell (45 app + Ganti Merek + hak jual + materi) **Rp299rb harga perkenalan** (normal Rp499rb, sesuai F5b) · Untung Bersih Lengkap Rp99rb.

**Berikutnya:** bos cek 45 app di HP → putuskan harga → alat Ganti Merek + ZIP → landing page jualan + panduan + lisensi.

**Update setelah cek Imron:** pasar resell ada di Rp49rb, jadi Rp299rb terlalu jauh. Usulan Claude: Satuan Rp25rb · Pakai Sendiri Rp79rb · Resell **Rp199rb perkenalan** (naik ke Rp299rb kalau laku) · order bump ±Rp15–29rb. Menunggu bos ❓
**✅ Keputusan bos (11 Des): harga awal** Satuan Rp25rb · Pakai Sendiri Rp79rb · Resell Rp199rb (perkenalan) · order bump ±Rp15–29rb. Naik kalau sudah laris.

## F24 — Keputusan bos sebelum alat Ganti Merek (11 Des)
- **Warna:** tetap warna khas tiap app. Reseller cuma ganti **nama, logo, WA** (+ kalimat kaki).
- **Checkout: Scalev.**
- Konsep alat Ganti Merek disetujui bos ("kerjain aja semua").

**✅ Alat Ganti Merek SUDAH JADI** (`paket-umkm/mini/src/ganti-merek.html` → `dist/ganti-merek.html`):
- Reseller isi nama merek, WA (08… otomatis jadi 62…), logo (dikecilkan jadi PNG 256px), kalimat kaki (kosong = otomatis). Pratinjau langsung (halaman depan / contoh app). Isian tersimpan di HP.
- Tombol **Unduh ZIP**: dibuat di browser (tanpa server, tanpa pustaka). Isi 1 folder `<nama-merek>/`: 46 html + sw.js + 45 gambar + logo.png. ±2,7 MB. Alat sendiri TIDAK ikut ZIP.
- Cara kerja: ganti blok `/*MEREK*/…/*/MEREK*/` di tiap html; sw.js dapat versi baru (+ logo.png ikut disimpan offline).
- `MEREK.logo` baru: logo tampil di bilah atas halaman depan + jadi ikon tab (halaman depan & app). Ubin ikon di dalam app tetap ikon app.
- Screenshot halaman depan diambil ulang dengan merek netral **"Toko Contoh"** tanpa kalimat kaki (`foto.js`) → cocok untuk merek siapa pun.
- Tes `node tes-merek.js` ✅ semua: ZIP valid, tidak ada sisa "Untung Bersih"/WA lama, nama+WA+logo baru tampil, offline jalan. `tes.js` & `tes-alur.js` ✅.
- ⚠️ Sekarang alat bisa dibuka siapa saja yang tahu link-nya (`/ganti-merek.html`, tidak tercantum di halaman depan, noindex). Nanti dikunci lewat halaman member Scalev.

**Berikutnya:** panduan online-kan app gratis (hosting) → halaman member (akses dari Scalev) → landing page jualan + panduan pakai + lisensi + materi promosi.

## F25 — Panduan online-kan + Remotion (11 Des)
- **Panduan online-kan** `paket-umkm/mini/src/panduan-online.html` → `dist/panduan-online.html` (gambar di `src/panduan/`). Isi: siapkan ZIP · bandingkan hosting (Cloudflare Drop disarankan: pengunjung tak terbatas, wajib klaim 60 menit; Netlify Drop cadangan: kuota 300 kredit/bln ≈3.000 kunjungan lalu situs berhenti, link berpassword sebelum klaim; Vercel ✗ non-komersial; Tiiny ✗ 3 MB) · langkah Cloudflare · langkah Netlify · setelah online · update · kalau gagal. Bos minta semua pilihan + kekurangan, user pilih sendiri.
- ZIP Ganti Merek sekarang **tanpa folder pembungkus** (index.html langsung di akar ZIP, syarat hosting drop). Panduan bilang: ZIP jangan diekstrak, langsung unggah.
- ✅ Uji upload nyata (ZIP "Toko Contoh", situs sementara, tidak diklaim → hilang sendiri 60 menit): Cloudflare Drop & Netlify Drop BERHASIL, 92 file, index.html di akar. Screenshot semua langkah (pilih ZIP → Accept ToS → uploading → "Your site is ready"/"Voilà" + tombol Claim) sudah di panduan.
- Fakta: Cloudflare: link `drop-xxxx.<acak>.workers.dev`, tombol Claim + "Copy claim link" (rahasia), 60 menit. Netlify: 60 menit, dikunci password `My-Drop-Site` sampai diklaim, klaim pakai paket gratis.
- Belum bisa difoto: langkah daftar akun & klaim (butuh email asli) → ditulis teks saja. Cara update Cloudflare setelah klaim belum dicek → panduan pakai cara pasti: Drop ulang = link baru. Netlify: Deploys → seret ZIP baru (link tetap).
- Situs preview Cloudflare menolak browser otomatis (cek bot), jadi isi situs tidak bisa dicek dari sandbox; pengunjung biasa normal.
- Host Cloudflare & Netlify sudah ditambahkan ke jaringan environment.
- **Remotion terpasang** di `paket-umkm/video-iklan/` (render 9:16 jalan, pakai Chromium bawaan: `npx remotion render src/index.ts <id> out/x.mp4`). Untuk video iklan "model viral" → konsep menunggu bos.
- Video iklan: bos mau **suara AI energik, meyakinkan, tapi ramah/bersahabat**. Masih ditanya: iklan untuk paket mana (Resell 199rb / Pakai Sendiri 79rb / keduanya).

## F26 — Video iklan #1 (11 Des)
- ✅ Keputusan bos: iklan pertama untuk **paket Resell Rp199rb**.
- Draf konsep 30 detik: `paket-umkm/video-iklan/KONSEP-IKLAN-RESELL.md`. Menunggu bos ❓: harga coret, nama merek, pilihan suara AI (Edge TTS gratis / ElevenLabs), musik.
- TTS belum terpasang di sandbox (cuma ffmpeg).

## F27 — Video tutorial 48 video (11 Des)
- **Keputusan bos:** video iklan ditunda sampai akhir (bos akan kirim iklan kompetitor sebagai contoh, lalu kita buat versi kita + suara AI). Sekarang: **video tutorial semua** = 45 video cara pakai app + 3 video reseller (Ganti Merek, Online-kan, Pasang di HP). Isi: **teks di layar + musik**, tanpa suara.
- Alur buat ulang:
  1. `cd paket-umkm/mini && node rekam-tutorial.js [slug…]` → rekam layar app (merek netral "Toko Contoh", 390×844 @2x, tanggal format Indonesia) mengikuti 4–5 langkah `bantu` tiap app. Aksi khusus per langkah di `tutorial-aksi.js` (ketuk/sorot/isi/gulir/tab).
  2. `node rekam-reseller.js` → bahan 3 video reseller (alat Ganti Merek asli; screenshot panduan Cloudflare/Netlify; ilustrasi menu Chrome/Safari).
  3. `cd ../video-iklan && node render-tutorial.mjs [slug…]` → `out/tutorial/NN-slug.mp4` (R1–R3 untuk reseller). ±40 detik render per video.
  4. `python3 galeri/buat.py` → halaman galeri.
- Komposisi: `video-iklan/src/Tutorial.tsx` (1080×1920, intro ikon+judul, HP dengan layar app, teks langkah dengan kata tebal berwarna, animasi jari ketuk / sorot, penutup). Musik buatan sendiri `video-iklan/musik/buat-musik.py` → `public/latar.mp3` (bebas lisensi).
- Bahan rekaman (`public/tutorial/`) dan video (`out/`) TIDAK di-git (besar, bisa dibuat ulang).
- ✅ 48 video selesai (21 menit, 151 MB) dan diterbitkan di galeri artifact: https://claude.ai/artifact/Gb9oH7B6tcV4m31GctSm92 (putar + tombol Unduh). Unggah per tahap karena batas 64 MB per publish.
- Berikutnya: bos cek video → revisi → (nanti) video iklan dari contoh iklan kompetitor + suara AI.

## F28 — Langkah berikutnya: member → landing → promosi (11 Des)
- ✅ Galeri video lengkap dicek: 48 video + 48 poster + index (97 file).
- ✅ Keputusan bos: akses member = **link rahasia dulu, login email nanti** · landing page = **3 paket mini apps** (Satuan 25rb / Pakai Sendiri 79rb / Resell 199rb), Untung Bersih tetap halaman sendiri · urutan **Member → Landing → Promosi**. Video iklan paling akhir.
- Draf konsep member + lisensi: `paket-umkm/KONSEP-MEMBER.md`. Menunggu bos ❓: setuju isi/lisensi, cara jual Satuan di Scalev, hosting (saran pindah Cloudflare Pages karena Vercel Hobby non-komersial), video di hosting atau YouTube.
- ✅ Bos setuju (11 Des): isi + lisensi sesuai draf · Satuan = 1 produk Scalev, pembeli pilih app di form · hosting pindah **Cloudflare Pages** · video di hosting sendiri.
- ✅ Halaman member jadi (build.py → `dist/m/<kode>/`, kode di `src/member.json`): Satuan, Pakai Sendiri, Resell (+ Ganti Merek & panduan online-kan, sudah dipindah dari akar). Video di `dist/m/<kode-video>/` (mp4 tidak di-commit; build menyalin dari `video-iklan/out/tutorial`). robots.txt melarang /m/. Tes: 3 halaman tanpa error, video putar, preview + ZIP Ganti Merek jalan.
- Berikutnya: deploy ke Cloudflare Pages (butuh token API Cloudflare dari bos) → isi link member di Scalev → landing page 3 paket.
- ✅ **ONLINE di Cloudflare Workers** (11 Des): https://mini-apps.untungbersih.workers.dev (akun Cloudflare bos, subdomain workers.dev `untungbersih`).
  - Kenapa bukan Pages: upload Pages/Assets pakai JWT yang ditimpa proxy sandbox (token disuntik ke header Authorization). Solusi: Worker + Workers Sites (KV) di `paket-umkm/mini/cf/` (worker.js dukung Range → video jalan di iPhone). Project Pages `mini-apps-umkm` dibuat tapi kosong.
  - Deploy ulang: `cd paket-umkm/mini && python3 build.py && cd cf && CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=bd7048aeab1ded4355d47b75596e3488 npx wrangler@4 deploy` (butuh video di `video-iklan/out/tutorial`).
  - Link member: Satuan `/m/s-qkt45srr7rmq/` · Pakai Sendiri `/m/p-p2treze33838/` · Resell `/m/r-avrpxdzxw52s/`.
  - Tes live lolos: 3 halaman member tanpa error, video putar (206 Range), Ganti Merek preview + ZIP, panduan online-kan, `/ganti-merek.html` di akar = 404.
  - ⚠️ Deploy lama di Vercel (mini-apps-umkm-daybloom1.vercel.app) masih membuka /ganti-merek.html → perlu dihapus/diredeploy setelah bos pindah total.
- Berikutnya: bos pasang 3 produk di Scalev (link member di atas sebagai produk digital) → landing page 3 paket.
- ✅ **WA admin diganti → 082292033555** (wa.me/6282292033555), keputusan bos 11 Des: nomor 085166662517 sudah dipakai di akun lain. Sudah diganti di merek.js (semua 45 app + demo) dan halaman member, sudah di-deploy. Bos sedang isi Profil Bisnis Scalev (verifikasi).

## F29 — Ringkasan untuk sesi baru (11 Des) ⭐ BACA INI DULU
**Status selesai:**
- 48 video tutorial (galeri: https://claude.ai/artifact/Gb9oH7B6tcV4m31GctSm92). Video iklan DITUNDA sampai semua beres; bos akan kirim iklan kompetitor sebagai contoh, pakai suara AI.
- Halaman member 3 paket + lisensi ONLINE di Cloudflare Workers: https://mini-apps.untungbersih.workers.dev
  - Satuan `/m/s-qkt45srr7rmq/` · Pakai Sendiri `/m/p-p2treze33838/` · Resell `/m/r-avrpxdzxw52s/` (Ganti Merek + panduan online-kan hanya di Resell).
  - Cara deploy ulang & alasan bukan Pages: lihat F28. Token Cloudflare tersimpan di environment (network secret api.cloudflare.com).
- WA admin = **082292033555** (sudah di semua app & member).

**Sedang dikerjakan bos:** isi Profil Bisnis Scalev (verifikasi). Teks sudah kuberikan: kategori Produk Digital, deskripsi, produk 3 paket, Produksi sendiri, dikirim oleh Scalev, langsung setelah bayar, kebijakan refund = tidak ada refund + Garansi Berfungsi.

**Belum jelas:** bos sempat tidak bisa buka link workers.dev (dari sandbox jalan normal). Sudah minta coba incognito / ganti jaringan / tunggu 30 menit, lalu kirim screenshot error + nama provider. Kalau diblokir ISP → usul beli domain (untungbersih.com) & sambungkan ke Cloudflare. ❓ tunggu kabar bos.

**Langkah berikutnya (urutan disetujui bos: Member → Landing → Promosi):**
1. Pastikan link bisa dibuka bos (lihat di atas).
2. Bantu bos buat 3 produk digital di Scalev; isi produk = link member; Satuan pakai kolom pilihan nama app.
3. Landing page 3 paket (Satuan 25rb / Pakai Sendiri 79rb / Resell 199rb, Untung Bersih Lengkap tetap halaman sendiri). FAQ dari pain F17, tanpa janji penghasilan. **Buat konsep dulu → konfirmasi bos → baru bangun.**
4. Materi promosi reseller (caption, gambar, halaman jualan siap pakai) → taruh di halaman member Resell.
5. Matikan deploy lama Vercel (mini-apps-umkm-daybloom1.vercel.app, masih membuka /ganti-merek.html) — minta izin bos dulu.
6. Terakhir: video iklan.

## F30 — Claude tersambung ke Scalev (11 Des)
- API key Scalev disimpan sebagai network secret (host api.scalev.com) di environment Default. Panggil dengan header `Authorization: Bearer proxy-injected`.
- Tes: `GET https://api.scalev.com/v3/products` → 200, daftar produk masih kosong.
- Keputusan bos: landing page nanti dibuat **sekalian di Scalev**, jangan dulu dibangun terpisah.
- ✅ 3 produk digital dibuat lewat API (belum dipasang ke toko/halaman): Satuan id 526581 (Rp25rb), Pakai Sendiri 526582 (Rp79rb), Resell 526583 (Rp199rb). Pengiriman = `self_file_urls` berisi link member. Toko: "Apps's Store" id 107725.
- Dokumentasi API: https://dev.scalev.com/llms.txt (host docs/dev.scalev.com sudah diizinkan).
- ⚠️ Pertanyaan bos: link Pakai Sendiri rawan disebar? Jawaban: ya, dan lebih besar lagi, **semua 45 app sekarang publik** di akar workers.dev (mis. /kasir.html). Link member hanya menambah video/panduan/lisensi. ❓ Bos pilih cara pengamanan (lihat chat).
- 🔍 Link workers.dev: dari WiFi bos timeout, dari data seluler HP **terbuka** → diblokir provider WiFi. Keputusan bos: pakai workers.dev dulu, bos cek beli domain di **Rumahweb** (cukup domain saja, tanpa hosting) → nameserver diarahkan ke Cloudflare → Claude pasang custom domain ke Worker + ganti link di 3 produk Scalev.

## F31 — Struk kasir + keputusan pengamanan (11 Des) ⭐ BACA INI UNTUK SESI BARU
**✅ Selesai & live:** Kasir Simpel punya struk gaya toko besar (`src/apps/kasir.js`: `kanvasStruk`, `cetak`, `gambar`, form `aturStruk`).
- Struk digambar di kanvas: logo usaha (dari ⚙ Data usaha, hitam-putih), nama usaha besar, alamat/WA, no. nota, tanggal, item, subtotal, TOTAL besar, bayar/kembali, TERIMA KASIH, tulisan bawah (bisa diatur), barcode Code128 nomor nota.
- Tombol di lembar transaksi: 🖨️ Cetak struk (window.print, gambar selebar 48/72 mm) · 🖼️ Kirim gambar struk (PNG, share/unduh) · ⚙ Atur struk (kertas 58/80 mm, tulisan bawah, logo & barcode on/off) · teks WA & PDF tetap ada.
- Printer Bluetooth Android: lewat aplikasi RawBT (hint di Atur struk). Belum dites dengan printer fisik.
- Tes: tes.js 46/46 ✅, tes-alur kasir ✅, tes-merek ✅ (path tes diperbaiki ke folder member Resell). Sudah deploy ke workers.dev.
- ⚠️ Video tutorial kasir (01-kasir.mp4) belum menampilkan fitur cetak → rekam ulang nanti.

**Keputusan bos soal pengamanan (disetujui, BELUM dikerjakan):**
- Aktivasi pakai **nomor pesanan + email Scalev**, maks **2 perangkat** per pesanan (reset lewat WA admin kalau ganti HP).
- **Semua app dikunci**, termasuk alamat umum (mis. /kasir.html). Tidak ada app demo. Demo untuk calon pembeli = **cuplikan video singkat saja** (supaya model app tidak bisa ditiru).
- Satuan: hanya 1 app yang dibeli yang terbuka. Resell: ZIP Ganti Merek tetap bebas (sesuai lisensi).
- Domain: tetap workers.dev dulu (diblokir di WiFi bos, jalan di data seluler); beli domain di Rumahweb setelah ada penjualan.

**Rancangan teknis aktivasi (untuk sesi berikut):**
1. Worker (`cf/worker.js`): semua `*.html` app + `/m/*` butuh cookie token bertanda tangan (HMAC, secret Worker). Tanpa token → halaman aktivasi.
2. `POST /aktivasi` {nomor pesanan, email} → Worker panggil Scalev API (`GET /v3/orders…`, key disimpan sebagai secret Worker) → cek lunas + produk (526581 Satuan / 526582 Pakai Sendiri / 526583 Resell; Satuan: app pilihan dari pesanan) → simpan daftar perangkat di KV (maks 2) → set cookie (paket, app yang boleh, id pesanan).
3. Service worker: app tetap jalan offline setelah aktif.
4. Perlu dicek dulu: format nomor pesanan & field email/produk/varian di respon Scalev order (lihat https://dev.scalev.com/llms.txt), cara pembeli Satuan memilih app (varian 45 pilihan atau kolom form).
5. Halaman demo publik: cuplikan ±15 detik dari 48 video tutorial.

## F32 — Aktivasi pembeli ONLINE (11 Des) ⭐ BACA INI UNTUK SESI BARU
**✅ Selesai & live di https://mini-apps.untungbersih.workers.dev**
- Semua 45 app (`/kasir.html` dll.), halaman member `/m/*`, video, dan Ganti Merek **dikunci**. Tanpa aktivasi → muncul halaman aktivasi (status 401). Yang tetap terbuka: `/` (katalog), `/aktivasi`, `sw.js`, `robots.txt`, `img/`.
- Pembeli isi **nomor pesanan + email** (Satuan: sekalian **pilih 1 app** di form yang sama — keputusan bos: "yang mudah, jangan dipersulit"; app tidak bisa diganti, kecuali admin). Maks **2 perangkat** per pesanan.
- Kode: `mini/cf/worker.js` (cookie `akses` bertanda tangan HMAC, umur 400 hari; cek Scalev `GET /v3/orders?search=<nomor>&search_field=order_id` lalu `GET /v3/orders/{id}`; lunas = payment_status paid/settled atau status completed; paket dari varian 682373 Satuan / 682374 Pakai Sendiri / 682375 Resell, cadangan dari nama produk). Pesanan yang sudah aktif disimpan di KV `AKTIVASI` (id 1949c654b8fe45f79d8fe6645e9cc468): email, paket, app, daftar perangkat. Halaman: `mini/src/aktivasi.html` (build.py → `dist/aktivasi.html`).
- Akses: Satuan → app pilihannya + member Satuan + video. Pakai Sendiri → semua app + member Pakai + video. Resell → semua + member Resell & Pakai + video.
- Offline: `src/sw.js` menyimpan halaman satu per satu (app yang dikunci dilewati). Bug ditemukan & diperbaiki: respons 401 yang tidak dibaca membuat instal offline macet.
- **Reset perangkat (ganti HP):** buka `/aktivasi?admin` → isi kunci admin + nomor pesanan → Reset. Kunci admin sudah diberikan ke bos lewat chat (TIDAK disimpan di repo).
- Secret Worker: `RAHASIA` ✅, `ADMIN_KUNCI` ✅, **`SCALEV_KEY` ❌ belum** → sampai diisi, aktivasi menjawab "Server pesanan sedang sibuk".
- Tes lokal (Scalev tiruan) lolos semua: Satuan/Resell, pilih app, app lain tetap terkunci, perangkat ke-3 ditolak, email salah, belum lunas, nomor tidak ada, cookie palsu, reset admin, offline. tes.js 46/46 ✅, tes-alur ✅, tes-merek ✅.
- Tes lokal: `cf/.dev.vars` (tidak di-commit) berisi RAHASIA, ADMIN_KUNCI, SCALEV_KEY, `SCALEV_API=http://127.0.0.1:8788` (alamat Scalev tiruan) → `npx wrangler@4 dev`.

**Menunggu bos:**
1. Isi `SCALEV_KEY` di Cloudflare (Workers & Pages → mini-apps → Settings → Variables and Secrets → Add → Secret). Nilai = API key Scalev (butuh izin order:list & order:read).
2. Setelah itu: tes dengan 1 pesanan asli/percobaan → cek format nomor pesanan & data email/varian di respon asli.
3. ⚠️ Deploy lama Vercel (mini-apps-umkm-daybloom1.vercel.app) masih membuka semua app tanpa kunci → perlu izin bos untuk dihapus.
4. Rekam ulang video kasir (fitur cetak) & cuplikan demo ±15 detik (masih rencana F31).

## F33 — Landing page promo akhir tahun (11 Des)
- ✅ API key Scalev sudah dipasang bos di Cloudflare (`SCALEV_KEY`). Tes live: aktivasi menjawab "nomor pesanan tidak ditemukan" (Scalev tersambung).
- Permintaan bos: landing page mengikuti gaya https://kreasipintar.com/am/1, copywriting yang menjual (FOMO), harga coret, promo akhir tahun. ⚠️ Situs contoh diblokir jaringan sandbox → belum bisa dilihat; draf dibuat dengan gaya landing produk digital umum (hero biru gelap, stabilo kuning, harga merah, tombol hijau besar).
- Harga coret (usulan Claude, bisa diubah): Satuan ~~Rp49rb~~ Rp25rb · Pakai Sendiri ~~Rp149rb~~ Rp79rb · Resell ~~Rp499rb~~ Rp199rb. Hitung mundur sampai **31 Des 2026 23.59 WIB** → setelah itu harga harus benar-benar naik (atau tanggal diubah), supaya promo tetap jujur.
- Isi: bar promo + hitung mundur · hero · 6 masalah (pain) · galeri 8 screenshot app · daftar 45 app per kategori · tabel banding · 3 paket · 4 langkah setelah bayar + Garansi Berfungsi · 9 FAQ · form checkout Scalev (pilih paket, nama, WA, email, cara bayar → `Scalev.checkout.createOrder`). Tanpa testimoni palsu & tanpa janji penghasilan.
- Kode: `paket-umkm/landing/src.html` → `python3 build.py` (gambar webp inline, daftar app, ID varian) → `dist/landing.html` → `python3 kirim.py` (buat HTML Checkout Page di Scalev, toko 107725, slug `promo`; `python3 kirim.py <page_id>` untuk versi baru).
- Pratinjau (tanpa checkout): https://claude.ai/artifact/4pQQnx1sEQefWdhD5adtR8
- ❗ Belum terkirim ke Scalev: pertama ditolak Cloudflare Scalev (403 kode 1010 untuk User-Agent Python), percobaan berikut menunggu izin bos.
- Catatan: produk belum terpasang di toko (`GET /v3/stores/107725/products` kosong) dan tidak ada API untuk memasangnya → kalau halaman checkout menolak varian, bos pasang 3 produk ke toko "Apps's Store" lewat dashboard.
- Berikutnya: terbitkan di Scalev → tes 1 pesanan asli (sekalian tes aktivasi) → sesuaikan gaya dengan situs contoh (butuh screenshot dari bos atau host diizinkan).

## F34 — Skill bos dipelajari (11 Des)
- Bos kirim skill lengkapnya (ide → validasi → offer → copy → HTML → pixel → iklan). Ringkasan yang dipakai: `paket-umkm/PANDUAN-DARI-SKILL-BOS.md`.
- Draf landing F33 melewati tahap **bikin-offer + copy 13 blok** → usul diulang mengikuti pipeline (lihat bagian 7 file panduan untuk hal yang perlu dikonfirmasi: garansi, 1 offer utama, harga benar-benar naik 1 Jan).
- Masih menunggu izin bos: kirim landing ke Scalev lewat curl, hapus deploy lama Vercel.

## F35 — Landing page versi 2 (11 Des 2026)
Keputusan bos: garansi tetap Garansi Berfungsi (tanpa uang kembali) · Pakai Sendiri Rp79rb = offer utama · harga coret promo akhir tahun, dijanjikan naik 1 Januari · coret Resell Rp299rb (Rp499rb hanya kalau ada tutorial lengkap sampai ngiklan) · ikuti persis model kreasipintar.com/am/1.
- Offer: `paket-umkm/landing/offer.md` (janji utama, 3 bonus, value stack Rp347rb → Rp79rb, hitungan rugi).
- Halaman: `paket-umkm/landing/src.html` → `python3 build.py` → `dist/landing.html`. Gaya gelap + lime (#090a08 / #c9ed3a). Urutan: nav, hero sebelum/sesudah (buku tulis vs app kasir), demo kasir 4 langkah, kartu fitur, galeri tampilan asli, marquee, angka, masalah + perbandingan + hitungan rugi, cocok buat siapa + BUKAN untuk, isi 45 app, kenapa murah, 3 bonus, kartu harga + hitung mundur 31 Des 23:59 WIB, Satuan/Resell, garansi, form checkout Scalev, FAQ, "Stop Sebentar", footer + disclaimer Meta, bar bawah.
- Pratinjau: https://claude.ai/artifact/4pQQnx1sEQefWdhD5adtR8
- Dites: Playwright 390px, tanpa error JS, tanpa geser samping.

Langkah berikutnya:
1. Bos setujui copy dan bonus. Bonus #1 "Peta Mulai 7 Hari" BELUM ADA, harus dibuat sebelum jualan.
2. Izin kirim ke Scalev lewat curl (slug promo). Produk perlu dimasukkan ke toko 107725 di dashboard.
3. Tes 1 transaksi nyata + aktivasi.
4. Hapus situs Vercel lama (masih menunggu izin).

## F36 — Ganti arah: jual Paket Resell (11 Des 2026)
Bos: yang dijual sekarang **45 aplikasi siap jual lagi** (meniru model kompetitor imronads.my.id/jualajadeh-2: 40 aplikasi AI, Rp97rb → Rp49rb). Satuan & Pakai Sendiri DITUNDA, nanti dijual terpisah.
Keputusan: Resell **Rp99rb, harga coret Rp199rb**, naik 1 Januari · materi promosi dibuat sebelum iklan · tampilan tetap gelap-lime · Garansi Berfungsi.
- Offer baru: `paket-umkm/landing/offer.md`. Value stack Rp695rb → Rp99rb, dengan 4 bonus: materi promosi, panduan online-kan, 48 video, WA + garansi.
- Halaman (`src.html`) ditulis ulang. Isinya:
  - hero sebelum/sesudah ganti merek
  - demo Ganti Merek 4 langkah
  - 3 cara jualan, pain "jam 8 malam, mau jualan apa", perbandingan
  - ilustrasi "4 pembeli = balik modal" (diberi label bukan jaminan)
  - cocok buat siapa, BUKAN untuk, 45 app, kenapa murah
  - bonus, harga + hitung mundur, form (hanya varian Resell), FAQ, Stop Sebentar + P.S.
- Pratinjau: https://claude.ai/artifact/4pQQnx1sEQefWdhD5adtR8

Langkah berikutnya:
1. Buat Materi Promosi (caption + gambar per app + halaman jualan yang ikut Ganti Merek). Taruh di halaman member Resell, ganti tulisan "menyusul".
2. Ubah harga varian Resell di Scalev dari 199000 ke 99000 (perlu izin). Halaman membaca harga dari Scalev.
3. Kirim halaman ke Scalev lewat curl (perlu izin), lalu tes 1 transaksi + aktivasi.
4. Hapus situs Vercel lama (perlu izin).

## F37 — Eksekusi "kerjain semua" (11 Des 2026)
Sudah selesai:
- Harga varian Resell (682375) di Scalev: **Rp99.000**. Caranya: `PATCH /v3/products/526583/variants/bulk {"field":"price","value":99000}`.
- Situs Vercel lama (project mini-apps-umkm) **di-pause**. Sekarang menjawab 503 DEPLOYMENT_PAUSED. Kalau mau dihapus permanen, lewat dashboard Vercel.
- **Materi Promosi** (`mini/src/promosi.html` → `/m/<resell>/promosi.html`, terkunci untuk Resell, 401 tanpa aktivasi). Isinya:
  - 4 caption paket, poster 1080×1350, dan caption + gambar untuk 45 app
  - otomatis memakai nama/WA/logo dari Ganti Merek, plus link toko & harga isian pembeli
  - tombol unduh PNG
- Tulisan "menyusul" di halaman member sudah dihapus. Worker sudah di-deploy. tes.js dan tes-merek lulus.
- Landing: ditambah bagian "Cek 6 Hal Ini Dulu" (keunggulan vs paket siap jual lain, tanpa menyebut kompetitor). Teks bonus #1 disesuaikan dengan isi nyata.
- `landing/kirim.py` sekarang mengirim lewat curl, hanya untuk varian Resell.

TERTAHAN:
- Kirim ke Scalev ditolak: `"Products contain items not available in Store Context"`. Produk Resell belum dimasukkan ke toko "Apps's Store" (107725), dan API Scalev tidak punya endpoint untuk itu.
  → Bos: dashboard Scalev → Toko "Apps's Store" → Produk → tambahkan "Mini Apps UMKM - Resell".
  → Setelah itu jalankan `cd paket-umkm/landing && python3 kirim.py`.

Berikutnya:
- Terbitkan ke Scalev → tes 1 transaksi + aktivasi → pasang pixel Meta → iklan.

## F38 — Landing terbit di Scalev (11 Des 2026)
- Bos sudah memasukkan produk Resell ke toko "Apps's Store". `kirim.py` berhasil membuat page **418914** (`page_41c0fecf56aec0e3`), slug `promo`, status terbit.
- Kemungkinan URL-nya: https://miniapps.myscalev.com/promo (domain toko `miniapps.myscalev.com`). Belum bisa dicek dari sesi karena host diblokir proxy.
- Untuk update berikutnya: `python3 kirim.py 418914`, supaya tidak membuat page baru.

Berikutnya:
- Tes 1 transaksi + aktivasi (dilakukan Bos dari HP, karena butuh pembayaran nyata).
- Pasang pixel Meta, lalu iklan. Budget dan target harus dikonfirmasi Bos dulu.

## F39 — Galeri berjalan + pesanan tes (11 Des 2026)
- Landing: galeri 10 gambar yang digeser manual diganti **2 baris berjalan otomatis** berisi semua 45 app (arah berlawanan, berhenti saat disentuh, ketuk untuk memperbesar). Gambar 180px webp, halaman jadi 377 KB. Sudah terbit di Scalev (display 4470196) + pratinjau artifact.
- `kirim.py`: endpoint versi baru diperbaiki → `/pages/{id}/page-displays`.
- Pesanan tes dibuat lewat API: **261211KVKTNWW** (QRIS, Rp99rb, email bos, nama "TES INTERNAL"). Scalev MENOLAK menandai lunas secara manual untuk pesanan QRIS (change-status diam saja, PATCH: "Cannot edit order with payment method qris"). Toko hanya punya QRIS + VA, tanpa transfer manual.
  - Pilihan A: bos bayar QRIS sendiri lewat link pesanan → uang masuk saldo Scalev sendiri (kena biaya QRIS kecil).
  - Pilihan B: bos aktifkan "Transfer Bank" manual di toko → Claude buat pesanan tes baru + tandai lunas via API.
- Popup nama+kota acak: DITOLAK (aktivitas palsu = menyesatkan pembeli, juga melanggar kebijakan iklan Meta). Alternatif jujur ditawarkan.

## F40 — Hasil "coba semua" (11 Des 2026)
- Transfer manual: TIDAK bisa diaktifkan lewat API. PATCH store diam saja, dan toko belum punya `payment_accounts` (rekening belum terhubung ke toko "Apps's Store"). Bos harus mengaktifkannya di dashboard.
- ✅ (DIPERBAIKI: bos menambahkan SCALEV_KEY, tes live: pesanan tes → "belum lunas", nomor palsu → "tidak ditemukan") ~~Aktivasi rusak~~: Worker mendapat **401 dari Scalev**, jadi `SCALEV_KEY` di Cloudflare sudah tidak berlaku (dicabut/diganti). Semua pembeli tidak bisa aktivasi. Respon 502 sekarang menyertakan `kode` (mis. "scalev 401") untuk diagnosa, dan Worker mengirim User-Agent. Sudah di-deploy.
  → Bos: buat API key Scalev baru (scope order:list + order:read), lalu ganti secret `SCALEV_KEY` di Cloudflare (Workers → mini-apps → Settings → Variables).
- Meta: akun iklan 2602070450000698 (IDR, aktif) **belum ada metode pembayaran** dan **belum ada pixel**. Membuat pixel ditolak: Pixel Terms of Service belum disetujui → bos setujui di Events Manager.
- Pesanan tes 261211KVKTNWW masih belum lunas (QRIS).

## F41 — Tes aktivasi tanpa bayar (11 Des 2026)
- Bank Transfer & No Payment di Scalev berstatus "Unavailable", jadi pesanan tes tidak bisa ditandai lunas. Bos tidak mau bayar QRIS.
- Jalan pintas: record KV `o:261211kvktnww` ditulis langsung (paket resell, `tes:true`). Worker melewati cek Scalev kalau record sudah ada.
- Tes live ✅: aktivasi → "Berhasil diaktifkan" → `/m/r-avrpxdzxw52s/`. Tanpa cookie /kasir.html, member, ganti-merek, promosi = 401; dengan cookie = 200. Slot perangkat terpakai 1/2 ("tes-claude").
- Logika paket dicek dengan pesanan asli: orderlines varian 682375 → resell ✅. Yang BELUM teruji: cek "lunas" pada pembayaran sungguhan (baru terjadi di penjualan pertama).
- Setelah tes selesai, hapus record: `npx wrangler@4 kv key delete "o:261211kvktnww" --namespace-id 1949c654b8fe45f79d8fe6645e9cc468 --remote`.

## F42 — Pixel Meta terpasang (11 Des 2026)
- Bos membuat pixel di Events Manager: **1486442350310288 "Mini Apps UMKM"** (akun iklan 2602070450000698).
- Pixel didaftarkan di Scalev: fb-pixel id **64882** (tanpa CAPI).
- Halaman promo (page 418914, display 4470489) memakai tracking_config baru Scalev: assets.fb=[64882], page_open → PageView + ViewContent, form_submit → InitiateCheckout.
  - `kirim.py <page_id>` sekarang mengambil tracking_config + revisi terbaru, lalu memasang pixel otomatis. Kolom pixel legacy tidak lagi dikirim, karena memicu 409.
- Purchase: diatur Scalev di level toko (non_cod_purchase_triggers: confirmed / upload bukti). Event dikirim ke pixel yang tersimpan di pesanan. Dicek lagi saat penjualan pertama (Events Manager).
- Berikutnya: bos buka halaman sekali → cek pixel menyala (last_fired_time) → bos tambah metode pembayaran di akun iklan → tentukan budget → buat kampanye.

## F43 — Persiapan iklan Meta (11 Des 2026) ⭐ BACA INI UNTUK SESI BARU
- Pixel 1486442350310288 sudah menyala (last_fired 06:51 PST, dari halaman promo).
- Akun iklan 2602070450000698: saldo prabayar Rp300rb sudah diisi bos. Budget yang diputuskan: **Rp50rb/hari** (±6 hari).
- Halaman FB yang ada hanya "Radja Farm Digital" (1472222419305561, IG radjafarm517) → kurang cocok. Bos memilih **buat halaman baru dengan nama umum** (supaya bisa dipakai untuk produk lain nanti). Claude mengusulkan 5 nama. **Bos memilih "Usaha Digital" (username @usahadigital.id, tersedia)**.
- Konsep iklan (menunggu persetujuan bos):
  - 3 gambar 4:5 dari tampilan app asli: "45 Aplikasi Siap Jual Atas Namamu" / sebelum-sesudah Ganti Merek / harga Rp99rb coret Rp199rb s.d. 31 Des
  - 3 variasi teks
  - kampanye Sales, CBO Rp50rb/hari, Indonesia 21+, Advantage+ audience & placement
  - optimasi InitiateCheckout dulu (event Purchase belum pernah menyala)
  - dibuat dalam keadaan PAUSED/draft, bos cek dulu sebelum tayang
- Aturan bos: pakai gaya /caveman + CLAUDE.md (konsep dulu, konfirmasi, hasil berupa link/file, rangkuman sebelum /clear).
- Status terakhir: bos sedang membuat halaman FB "Usaha Digital" (tipe: Pelaku bisnis; kategori Produk/Layanan Digital; bio "Alat & aplikasi siap pakai untuk UMKM. Praktis, sekali bayar.").
- Langkah berikut (sesi baru):
  1. Cek halaman baru muncul di `ads_get_user_pages` → catat page_id.
  2. Pandu bos: buat IG @usahadigital.id, sambungkan ke halaman, lalu sambungkan halaman ke akun iklan 2602070450000698.
  3. Buat logo + 3 gambar iklan 4:5 + 3 teks → tunjukkan ke bos (link artifact).
  4. Buat kampanye draft (Sales, CBO Rp50rb/hari, Indonesia 21+, InitiateCheckout, pixel 1486442350310288, link https://miniapps.myscalev.com/promo) → bos cek → aktifkan.
  5. Bersihkan record tes KV `o:261211kvktnww` kalau sudah tidak dipakai.
- Update sesi baru (11 Des 2026): halaman **"Usaha Digital Id" page_id 1477575028774205** sudah muncul di `ads_get_user_pages` (bisa dipakai iklan dari akun 2602070450000698). IG @usahadigital.id belum ada (IG yang tersambung ke akun iklan baru radjafarm517). Menunggu bos: setuju konsep iklan + keputusan IG.
- Cek berikutnya: IG **usahadigitalid517** (id 17841469931832516) sudah tersambung ke halaman 1477575028774205 dan akun iklan. Akun iklan ACTIVE, ada metode bayar, min budget harian Rp18.454. Pixel 7 hari terakhir: hanya PageView 1 + ViewContent 1; InitiateCheckout & Purchase belum menyala. Konsep iklan ikut skill bos (2 teks Counterintuitive Claim/Discovery Story + 2 gambar Contrast gelap/Problem Callout terang). Menunggu bos kirim referensi iklan. Claude sudah kasih prompt foto profil (logo) untuk digenerate bos di GPT.

- Lanjutan F43 (11 Des): logo bos dipasang di FB + IG (@usahadigitalid517, username .id sudah dipakai orang). Bos kirim 2 iklan kompetitor (imronads "#JualAjaDeh": poster padat, sebelum/sesudah, 3 langkah, CTA besar).
- Keputusan bos: total iklan = 2 video Flow (Claude kasih prompt) + 2 video Remotion (Claude edit, maks 45 detik, hook→CTA singkat) + 2 gambar. Gambar dulu, video sesudahnya. Belum ada referensi video → pakai pola terbukti + skill.
- ✅ Draf 2 gambar + 2 teks: `paket-umkm/iklan/` (gambar-1/2.html → `node render.js` → PNG 1080×1350, aset di `iklan/aset/`, teks di `TEKS-IKLAN.md`). Pratinjau: https://claude.ai/artifact/KqdB2cMYWQgiwGVH5tvS67 . Menunggu bos cek.
- Berikutnya: konsep 4 video (2 Remotion: Secret Discovery + Tale of Two; 2 Flow: Trend Report + Shock Analogy) → bos setuju → render/prompt → kampanye PAUSED.
- v2 gambar+teks (bos: jangan mirip kompetitor; tonjolkan keunggulan, "aplikasi UMKM yang kepake tiap hari", dan jawab keluhan komentar F17): Gambar 1 = timeline sehari di warung 07.00–21.00 (Stok, Kasir, Utang, Buku Kas) + daftar pembeli. Gambar 2 = 6 keraguan dari komentar kompetitor dijawab (isi apa, kepake, biaya/API, ganti merek, akses hilang, bingung). Teks A = "aplikasi paling dicari justru yang membosankan"; Teks B = "cek 6 hal sebelum beli". Pratinjau sama (versi 2).
- v3 (bos: v2 terlalu banyak tulisan): gambar dibuat minim teks, 1 hook + 1 visual besar + 3 centang + harga + tombol. Gambar 1 gelap = "45 Aplikasi UMKM Atas Nama Merekmu" (HP Toko Contoh → HP merek kamu). Gambar 2 terang = "Beli paket aplikasi, ujungnya nggak kepake?" → grid 12 ikon aplikasi harian (+34 lainnya). Teks A/B dipendekkan (±50 kata). Gambar 2 dibuat dari Python (ikon dari data.json tutorial) — kalau diubah, ubah generator di riwayat git/ulang. Pelajaran: iklan = sedikit kata, visual yang bicara.
- v4 (bos kirim 2 skill: `bikin-ads-dari-landing-page` + `bikin-ai-video-ads`; isi dirangkum di `paket-umkm/iklan/ads-pack-usaha-digital.md`): mode FACELESS. Belief shift = "paket aplikasi gagal bukan karena jumlahnya kurang, tapi karena nggak dipakai tiap hari". Mechanism = "Aturan Pakai Harian". Gambar 1 Transformation gelap (oranye aksen) "Jual aplikasi yang dipakai UMKM tiap hari" + 3 panah bukan/bukan/cuma. Gambar 2 Problem Callout terang "Beli paket aplikasi siap jual, tapi ujungnya nggak kepake?" → "Yang dicari UMKM itu aplikasi harian" + 6 ikon. Copy A Counterintuitive + Copy B Origin Story versi pembaca. Prompt GPT Image ada di ads pack. Video: bos minta maks 45 detik (3 beat × 15 detik), skill video = storyboard + keyframe + prompt CLEAN/EDITED (Omni Flash / Flow).
- v5 (11 Des, sesi baru): bos kirim iklan imronads "#JualAjaDeh" (poster padat, banyak komentar) → gambar dibuat **pola poster** itu tapi isi keunggulan kita, TANPA angka profit. Gambar 1 gelap "Jualan produk digital? Jual yang dipakai UMKM tiap hari!" (Daripada begini: tools dicoba sekali/API/bingung/nggak dibantu → Jadi begini: 45 app harian, offline, ganti merek 1 formulir, 48 tutorial+WA) + 3 langkah (Ambil Paket → Ganti Merek → Online-kan) + banner CTA. Gambar 2 terang "Pengin punya aplikasi atas nama sendiri? Nggak perlu bikin dari nol!" (daripada coding/developer/server). Generator: `paket-umkm/iklan/buat-gambar.py` → `node render.js`.
- ✅ **4 video Remotion** (bos: semua pakai Remotion, ≤45 dtk, VO dari ElevenLabs dibuat bos): `video-iklan/src/naskah.ts` (naskah + durasi), `src/Iklan.tsx` (adegan per video), komposisi `V1-KaryaUntukUMKM` (dulu V1-AturanPakaiHarian), `V2-DuaPembeli`, `V3-BukuTulis`, `V4-PayungKemarau` (37–41 dtk). Naskah VO: `video-iklan/NASKAH-VO.md`. Lembar cek: `node lembar-iklan.mjs` (perlu `npx esbuild src/naskah.ts --format=esm --outfile=out/naskah.mjs` dulu). Preview ½ resolusi tanpa VO: `npx remotion render src/index.ts <id> out/iklan-preview/<id>.mp4 --scale=0.5`.
- Pratinjau (gambar v5 + 4 video + naskah + teks): https://claude.ai/artifact/KqdB2cMYWQgiwGVH5tvS67 (versi 6).
- Berikutnya: bos cek gambar & video, kirim V1–V4.mp3 dari ElevenLabs → potong per adegan dari jeda (ffmpeg silencedetect) → isi `lama` tiap baris di naskah.ts + tambah <Audio> VO → render full 1080×1920 → kampanye PAUSED.
- Revisi bos (11 Des): V1 jangan singgung komentar/kompetitor → jadi **"Karya untuk UMKM"** (ekonomi sulit, cari tambahan penghasilan; UMKM masih nyatet manual; kami bikin 45 app; jual atas namamu; bantu UMKM + peluang cuan tambahan; sengaja dibikin murah). V4: "admin WA kalau bingung" diganti "48 video tutorial langkah demi langkah". **Aturan bos: sebisa mungkin pembeli TIDAK hubungi WA kecuali ada gangguan** → gambar v5 masih menyebut admin WA (menunggu keputusan bos). Usulan Claude (menunggu bos): bonus panduan PDF dikirim ke email setelah beli + disclaimer batasan.

## F44 — Tanpa layanan WA: tutorial lengkap + chat AI (11 Des 2026) ⭐ BACA INI UNTUK SESI BARU
**Prinsip bos:** harga Rp99rb → **TIDAK ada layanan WA/admin standby**. Semua dijawab oleh tutorial (video + PDF, boleh panjang/banyak, asal sesuai janji & lengkap dari awal sampai akhir) + chat AI. Bos hanya cek laporan gangguan.
**Status iklan:** naskah VO final (V1 Karya untuk UMKM, V2, V3, V4) → bos sedang generate di ElevenLabs, akan kirim `V1.mp3`–`V4.mp3`. Gambar v5 + teks A/B + ads pack sudah bebas "admin WA" (pratinjau https://claude.ai/artifact/KqdB2cMYWQgiwGVH5tvS67 versi 8). Begitu MP3 datang: potong per baris pakai `ffmpeg -af silencedetect`, isi `lama` tiap baris di `video-iklan/src/naskah.ts`, tambah `<Audio src="vo/Vx.mp3">` di `Iklan.tsx`, musik diturunkan (±0,12), render full 1080×1920 (`npx remotion render src/index.ts <id> out/iklan/<id>.mp4`), kirim/publish.

**Keputusan bos (11 Des):**
1. **Chat AI** = Cloudflare Workers AI gratis (akun CF bos yang sudah ada), di halaman member. Jawab dari isi panduan/FAQ saja; batasi ±20 pertanyaan/hari per pesanan; kalau pertanyaannya keluhan/error → arahkan ke form Lapor Gangguan.
2. **Ganti HP** = "skenario paling aman" → Claude pilih **reset mandiri 1x/30 hari**: kalau 2 slot penuh, aktivasi di HP baru (nomor pesanan + email) melepas perangkat TERLAMA (urutan pertama di `rec.perangkat`), simpan `rec.resetTerakhir`; kalau <30 hari → tolak dengan pesan tanggal boleh lagi. ⚠️ Saat ini cookie `akses` cukup tanda tangan saja → perangkat yang dilepas masih bisa akses. Supaya benar-benar aman: masukkan id perangkat ke cookie & cek masih ada di `rec.perangkat` (KV read per request; cache di memori Worker beberapa menit).
3. **Lapor gangguan** = form di halaman member (app, apa yang error, langkah, HP/browser, opsional screenshot kecil) → POST `/lapor` → simpan KV `l:<waktu>:<order>` → bos lihat daftar di `/aktivasi?admin` (pakai ADMIN_KUNCI). Batasi 5 laporan/hari per pesanan.
4. **WA di landing** ("Ada pertanyaan sebelum beli?") → **hapus** (`landing/src.html` baris ±489), lalu kirim ulang ke Scalev (cara di F38). Juga hapus semua "Chat WA admin" di `mini/src/member.html`, `mini/src/aktivasi.html`, kalimat "Tanya admin soal upgrade" (member Satuan), dan "Garansi Berfungsi + bantuan WA" di daftar isi member. **JANGAN** hapus tombol "Tanya admin" di app/hub/ganti-merek: itu WA milik reseller untuk pembelinya.

**Yang harus dibuat (urutan):**
1. Worker (`mini/cf/worker.js`): reset mandiri + cek perangkat di cookie, `/lapor`, `/tanya` (Workers AI: tambah `[ai] binding = "AI"` di wrangler.toml, model Llama instruct terbaru yang ada; system prompt = ringkasan panduan + FAQ + batasan, jawab Bahasa Indonesia singkat, tolak janji penghasilan), daftar laporan untuk admin. Update `tes.js` + tes lokal (`npx wrangler@4 dev`, Scalev tiruan, lihat F32) → deploy (F28/F29).
2. `member.html`: urutan "Mulai di sini" + Video 0, tombol Panduan PDF, FAQ (accordion + cari), **Batasan/disclaimer**, Lapor Gangguan, Tanya Asisten AI. `aktivasi.html`: hapus WA, jelaskan reset mandiri.
3. **Panduan PDF lengkap** (HTML → PDF via Playwright, screenshot asli): 0 Isi paket & yang perlu disiapkan · 1 Aktivasi (2 perangkat, ganti HP mandiri) · 2 Kenali halaman member · 3 Coba app (data contoh, tombol ?, pasang di HP) · 4 Ganti Merek · 5 Online-kan (Cloudflare/Netlify, sudah ada di `panduan-online.html`) · 6 Pasang di HP · 7 Cara nawarin ke UMKM (target, demo pakai data contoh, contoh pesan, menentukan harga sendiri, materi promosi; TANPA janji penghasilan) · 8 Bantu pembelimu (kirim video, data tersimpan di HP pembeli, backup) · 9 FAQ & masalah umum · 10 Batasan & Garansi Berfungsi + cara lapor. Taruh di member + kirim ke email kalau Scalev bisa (cek fitur email/follow-up Scalev; kalau tidak bisa, link PDF ditaruh di halaman terima kasih/aktivasi).
4. **Video baru (Remotion, gaya Tutorial.tsx):** Video 0 "Mulai dari sini" (setelah bayar → aktivasi → member → urutan nonton) dan "Cara nawarin ke UMKM". Masukkan ke galeri/member.
5. **Batasan (disclaimer) yang disetujui konsepnya:** data tersimpan di HP/laptop masing-masing (tidak sinkron antar perangkat, hapus data browser = data hilang kecuali backup); bukan software akuntansi/pajak resmi; tidak ada request fitur/app custom; penjualan & dukungan ke pembeli reseller tanggung jawab reseller; tidak ada jaminan penghasilan; tidak ada layanan chat, bantuan lewat tutorial + chat AI, gangguan teknis lewat form.
6. Hapus record tes KV `o:261211kvktnww` setelah semua tes selesai (F41).

## F45 — F44 urutan 1–6 selesai + VO iklan (11–12 Des 2026) ⭐ BACA INI UNTUK SESI BARU
**Video iklan (VO ElevenLabs):** `video-iklan/public/vo/V1–V4.mp3` (V1 dipercepat 1,03x, V3 1,1x supaya ≤45 dtk; asli di uploads bos). Durasi tiap baris diambil dari timestamp kata Whisper (`faster-whisper` small) → `lama` di `naskah.ts`. `<Audio vo>` + musik 0,12 di `Iklan.tsx`, CTA ditahan 1 dtk. Render full: `out/iklan/*.mp4` (44/43/45/43 dtk). Pratinjau: https://claude.ai/artifact/KqdB2cMYWQgiwGVH5tvS67 (versi 10). Catatan: V3 baris akhir dibaca bos "lagi ada promo akhir tahun, harganya naik lagi 1 Januari" (naskah.ts disesuaikan). V1 ada napas "hah" ±4,6 dtk.
**1. Worker (live, deploy b6d79ea0):**
- Cookie `akses` sekarang berisi id perangkat `d`; tiap request dicek masih ada di `rec.perangkat` (KV, cache memori 3 menit). Cookie lama tanpa `d` → aktivasi ulang (slot sama).
- Reset mandiri: slot penuh → `konfirmasiReset` → tombol "Ya, lepas perangkat terlama" (`lepas:true`) → buang `perangkat[0]`, simpan `resetTerakhir`; <30 hari → 403 + tanggal boleh lagi. Admin reset juga menghapus `resetTerakhir`.
- `POST /lapor` (dari member pakai cookie, atau dari halaman aktivasi pakai nomor+email), maks 5/hari (per pesanan / per IP), simpan `l:<waktu>:<order>` 180 hari, screenshot ≤400KB. `POST /admin/laporan` (ADMIN_KUNCI) → tombol "Lihat laporan gangguan" di `/aktivasi?admin`.
- `POST /tanya`: Workers AI `@cf/meta/llama-4-scout-17b-16e-instruct` (cadangan llama-3.3-70b), system prompt dari `src/bantuan.json` (ringkasan + 27 FAQ + 6 batasan), maks 20/hari per pesanan, keluhan → `[LAPOR]` → tombol isi form. Binding `[ai]` di wrangler.toml. Penghitung harian KV `n:<jenis>:<order>:<tanggal WIB>`.
- Tes: `node mini/tes-worker.js` (Scalev tiruan + wrangler dev, 30/30 ✅, termasuk AI sungguhan). tes.js 46/46, tes-alur, tes-merek ✅. Tes live ✅ lalu record tes dihapus.
**2. Halaman:** `member.html`: Mulai di sini (+Video 0, tombol PDF), FAQ (accordion + cari), Asisten AI, Lapor Gangguan, Batasan, Lisensi, Garansi; semua WA admin dihapus. `aktivasi.html`: tanpa WA, penjelasan + konfirmasi reset mandiri, "Lapor masalah aktivasi". Landing: footer WA dihapus, Bonus #4 & kotak eksklusif jadi "Panduan PDF + Asisten AI 24 jam + Garansi Berfungsi", FAQ baru "Kalau bingung, tanya ke siapa?", "update lewat email" → terkirim ke Scalev (page 418914).
**3. Panduan PDF:** `mini/panduan-pdf/buat.js` (screenshot asli → HTML → PDF). `panduan-lengkap.pdf` (Resell, 18 hal., bab 0–10) di `/m/<resell>/panduan-lengkap.pdf`; `panduan.pdf` (Satuan/Pakai, 12 hal.) di `/m/<video>/panduan.pdf`. Isi FAQ/batasan diambil dari `src/bantuan.json` (satu sumber untuk member, AI, PDF). ❓ Kirim PDF ke email lewat Scalev BELUM dicek (PDF terkunci di member; kalau mau dikirim email perlu bos atur template email Scalev atau kita buat link publik).
**4. Video baru:** `mini/rekam-panduan.js` → `R0-mulai` (Video 0, ±38 dtk, semua paket) + `R4-nawarin` (31 dtk, hanya Resell). Render: `cd video-iklan && node render-tutorial.mjs mulai nawarin`. Poster di `galeri/poster/`. (Halaman galeri lama tidak diperbarui: `galeri/buat.py` butuh file sementara sesi lama.)
**5. Batasan** tampil di member, PDF, dan dipakai AI. **6.** KV bersih (record tes + laporan tes dihapus). ⚠️ HP bos yang dulu aktif dengan pesanan tes ikut terlepas.
**Urutan ulang setelah ubah isi:** `python3 build.py && node panduan-pdf/buat.js && python3 build.py && node tes-worker.js` → deploy (F28).
**Berikutnya:** bos cek video iklan + PDF + halaman member → kampanye Meta PAUSED (F43) → tes 1 pembelian asli.

## F46 — Kampanye Meta DRAFT siap terbit (11 Des 2026) ⭐ BACA INI UNTUK SESI BARU
Bos: "jangan dulu terbitkan, nanti gua aja" → semua masih **DRAFT** di Ads Manager (akun 2602070450000698), belum ada yang tayang/belum keluar biaya. Validasi Meta: semua VALIDATED, 0 error.
- **Kampanye** `120251216550400069` "UD - Paket Resell 45 Apps - Sales - Des26": Penjualan, anggaran kampanye Rp50.000/hari, biaya terendah.
- **Ad set** `120251216552310069` "UD - Indonesia 21+ - Advantage+ - InitiateCheckout": Indonesia, 21–65+, Advantage+ audiens & penempatan, optimasi Initiate Checkout pixel 1486442350310288, tujuan website.
- **6 iklan** (semua link https://miniapps.myscalev.com/promo, tombol "Pesan Sekarang", Page Usaha Digital Id + IG usahadigitalid517, teks utama Copy A + Copy B, 2 judul, 2 deskripsi; peningkatan otomatis Advantage+ dimatikan):
  - Gambar 1 `120251216567210069` (creative 2261342544727899) · Gambar 2 `120251216567240069` (3038891256472938)
  - V1 Karya untuk UMKM `120251216567280069` (1029072340251478) · V2 Dua Pembeli `120251216567290069` (2007611353547311)
  - V3 Buku Tulis `120251216567320069` (2607006223122007) · V4 Payung Kemarau `120251216567360069` (1696755448835704)
- Media: video id V1 1689173686015090, V2 1427125806167362, V3 1443478081140372, V4 1594748429004633; gambar hash 9fc2130e…, 292b32e4…. Diunggah lewat URL sementara di Worker `/img/iklan/` → sudah dihapus lagi (deploy 2f0af8db, cek 404 ✅).
- **Cara terbit (bos):** Ads Manager → filter Draf → kampanye di atas → cek → "Terbitkan". Setelah terbit, Meta review dulu (biasanya beberapa menit–jam) baru tayang.
- **Revisi teks (bos: jangan singgung komentar/iklan lain, gaya poster kompetitor tapi versi kita):** Copy A baru = "Jualan produk digital? Jual yang dipakai UMKM tiap hari." + checklist ✅; Copy B baru = cerita "UMKM masih nyatet di buku tulis → kami bikin 45 app → jual atas namamu". Tanpa janji penghasilan, tanpa WA admin. Creative baru (v2) dipasang ke 6 iklan draft, 0 error: Gambar 1 4715838691986957 · Gambar 2 1034642929716713 · V1 1153095237648458 · V2 1710457184042230 · V3 1157804676739536 · V4 1142636602021708. File `iklan/ads-pack-usaha-digital.md` + pratinjau (versi 11) ikut diganti. Creative lama (v1) tidak dipakai lagi.
- Link cek setelan (Ads Manager, filter draf): https://www.facebook.com/adsmanager/manage/campaigns?act=2602070450000698&selected_campaign_ids=120251216550400069
**Masih terbuka:** kirim PDF lewat email Scalev (belum dicek); galeri video lama belum ditambah R0/R4; tes 1 pembelian asli setelah tayang.

## F47 — Iklan Meta TERBIT (11 Des 2026)

**Status:** kampanye `120251216550400069` sudah diterbitkan (ACTIVE). Saat dicek, set iklan dan 6 iklan masih IN_PROCESS (direview Meta). Anggaran Rp50.000/hari, seluruh Indonesia, **umur 18+** (permintaan bos), Advantage+ audience & penempatan, optimasi InitiateCheckout.
- Ads Manager: https://www.facebook.com/adsmanager/manage/campaigns?act=2602070450000698&selected_campaign_ids=120251216550400069

**Perbaikan sebelum terbit:**
- Deskripsi produk Scalev 526583 Resell, 526582 Pakai Sendiri, 526581 Satuan (produk + varian): "bantuan WA admin" dihapus, sekarang ada cara akses (buka link produk, isi nomor pesanan + email; Satuan + pilih aplikasi).
- `mini/src/panduan-online.html`: "chat admin" diganti Asisten AI + Lapor Gangguan. Worker dideploy (versi 34102556). tes-worker 30/30 lulus.
- Dicek: semua link video/PDF di 3 halaman member ada filenya (50 video termasuk R0-mulai & R4-nawarin, panduan.pdf, panduan-lengkap.pdf).

**Belum / cek berikutnya:**
- Landing miniapps.myscalev.com tidak bisa dibuka dari sesi cloud (diblokir jaringan). Dicek lewat API Scalev: tidak ada "WA admin".
- Belum ada pembelian asli: cek pesanan pertama (lunas → aktivasi → member), dan event Purchase/InitiateCheckout di Pixel.
- Galeri video lama belum ditambah R0/R4. Pembeli tidak terdampak karena kedua video sudah ada di halaman member.
- Setelah 2–3 hari: lihat hasil per iklan, matikan yang boros.

**F47 lanjutan — Satuan di landing (bos minta, buat tes beli murah):**
- `landing/src.html`: pilihan kedua di form "1 Aplikasi Saja (Satuan)" Rp25rb (coret 49rb), catatan di bawah tombol harga, FAQ "Bisa beli 1 aplikasi saja?", garansi tanpa "admin kami bantu". `kirim.py` VARIAN = [682375, 682373]. Tes lokal: 2 pilihan muncul, total ikut berubah, tanpa error.
- ⛔ Kirim ke Scalev ditolak: produk Satuan belum masuk toko "Apps's Store" (tidak bisa lewat API). Bos: dashboard Scalev → Toko "Apps's Store" → Produk → tambah "Mini Apps UMKM - Satuan". ✅ Bos sudah menambahkan, landing terkirim ulang (page 418914 terbit, ada pilihan Satuan, pixel tetap). Berikutnya: bos tes beli Satuan Rp25rb → cek email (nomor pesanan + link) → aktivasi + pilih app → halaman member.

## F48 — Aktivasi cukup email + nomor WA, tombol WA Scalev dimatikan (12 Des 2026)

Bos sudah tes beli Satuan: alur jalan. Lalu bos minta 2 perubahan:

1. **Aktivasi tanpa nomor pesanan: cukup email + nomor WA saat membeli.**
   - `cf/worker.js` → `cariPesananKontak`:
     - Cari di Scalev `GET /v3/orders?search=<email>&search_field=customer_email`.
     - Cocokkan email persis dan nomor WA (dinormalkan: 08…/+62…/8… → 62…).
     - Ambil detail tiap pesanan. Pilih paket tertinggi yang lunas.
     - Kalau semua Satuan, utamakan pesanan yang belum pilih aplikasi, lalu yang sudah aktif di perangkat ini.
   - Pesan galat: email tidak ditemukan (404), WA tidak cocok (403), belum lunas (402), bukan pembelian Mini Apps (403).
   - Data tetap disimpan per pesanan (`o:<nomor>`), jadi pesanan lama tetap jalan.
   - `nomor` masih diterima (untuk admin/reset). Lapor dari halaman aktivasi pakai email + WA (disimpan sebagai `wa:62…` kalau tanpa nomor).
   - `aktivasi.html`: isian Email + Nomor WhatsApp. Kolom nomor pesanan hanya muncul di mode admin (`/aktivasi?admin`).
   - Teks di-update di:
     - FAQ (`bantuan.json`) dan prompt Asisten AI
     - Panduan PDF (2 versi, dibuat ulang)
     - Video 0 "Mulai dari sini" (R0, direkam + render ulang, sudah di dist)
     - landing (FAQ akses + keterangan email; terkirim ulang)
     - deskripsi 3 produk Scalev
   - Tes: tes-worker 35/35 ✅ (termasuk 2 pesanan Satuan, WA beda format, WA salah, email salah).
   - Deploy 686d2739. Tes live pakai pesanan bos `261212LFQLUFU`:
     - WA salah → ditolak; email salah → ditolak.
     - Email + WA (format 08…) → berhasil ke member Satuan (app: utang).
     - Perangkat tes sudah dihapus lagi (sisa 1 = HP bos).
   - Batasan diketahui: pembeli dengan 2+ pesanan Satuan → cookie di 1 perangkat hanya memegang 1 aplikasi (pesanan terakhir yang diaktifkan).
2. **Tombol chat WA admin setelah bayar dihilangkan.** Toko 107725 `is_show_whatsapp` = false (lewat API). Masalah tetap lewat Lapor Gangguan.

**Berikutnya:** bos cek ulang halaman pesanan Scalev (tombol WA sudah hilang?) dan coba aktivasi di HP lain pakai email + WA.

## F49 — Cek ulang semua (12 Des 2026)

Bos: tombol WA Scalev tidak usah dicek lagi (sudah dimatikan lewat API). Minta cek ulang semuanya.

- Build ulang `dist`: tidak ada perubahan (dist = sumber).
- tes-worker 35/35 ✅ · tes.js 46/46 ✅ (45 app + hub) · tes-alur 45/45 ✅ · tes-merek SEMUA LULUS ✅.
- Live `mini-apps.untungbersih.workers.dev`: landing/aktivasi 200, app & 3 halaman member 401 tanpa cookie (terkunci benar), `/aktivasi` email salah → 404 dari Scalev (API tersambung).
- Tidak bisa dicek dari sesi (proxy blokir): halaman Scalev `miniapps.myscalev.com`, dashboard Cloudflare.

**Ditunda (bos: "nanti aja"), sudah disetujui konsepnya:** pembeli Satuan masih melihat 45 app di halaman member (`/m/s-qkt45srr7rmq/`, halaman statis yang sama untuk semua). Hanya app pilihannya yang bisa dibuka, tapi tampilannya membingungkan. Rencana:
1. Setelah aktivasi Satuan → langsung ke app-nya (`ke` = `<app>.html`).
2. Halaman member Satuan hanya tampilkan 1 app miliknya (ambil dari token, mis. endpoint `/saya` di worker) + PDF, Asisten AI, Lapor.
3. Pilihan Lapor Gangguan: hanya app itu.
Lalu tes-worker, deploy, tes live dengan pesanan bos `261212LFQLUFU`.

**✅ Keputusan bos (12 Des):** halaman Satuan **dibiarkan apa adanya** (45 app tampil, 1 yang terbuka) sebagai pembanding untuk pembeli + uji pasar murah vs mahal. Rencana 1–3 di atas batal kecuali bos minta lagi.

**Berikutnya:** besok bos cek hasil iklan Meta (kampanye 120251216550400069, lihat F46–F47).

## F50 — Hasil iklan hari pertama + penempatan dikunci FB & IG (12 Des 2026) ⭐ BACA INI UNTUK SESI BARU

**Hasil kampanye `120251216550400069` (mulai tayang 12 Des 02.33 WITA s/d ±23.30):**
- Biaya Rp42.510 · 152 tayangan · 141 orang · 77 klik link · 61 buka landing · **0 checkout dari iklan · 0 pembelian**.
- Pixel 1486442350310288 (hari itu): PageView 140, ViewContent 120, InitiateCheckout 1 (kemungkinan tes bos), Purchase 0.
- Per iklan: Gambar 2 Rp18.232 (34 buka landing) · V4 Rp8.658 (8) · Gambar 1 Rp4.866 (11) · V1 Rp4.810 (5) · V2 Rp3.869 (2) · V3 Rp2.075 (1).
- **Masalah ditemukan:** 125 dari 152 tayangan dan 73 dari 77 klik dari **Audience Network** (iklan di app/game lain). CTR tidak wajar (Gambar 2: 50 tayang, 41 klik), CPM ±Rp280rb, 73 klik dari 53 orang → banyak klik tidak sengaja. FB cuma 17 tayang, IG 10.

**Perubahan (bos minta, sudah diterapkan & dibaca ulang dari Meta):**
- Ad set `120251216552310069` (nama sekarang "UD - Indonesia 18+ - Advantage+ - InitiateCheckout") → penempatan manual:
  - `publisher_platforms` = facebook, instagram (**tanpa Audience Network, tanpa Threads, tanpa Messenger**).
  - Facebook: feed, right_hand_column, instream_video, story, facebook_reels, facebook_reels_overlay, profile_feed, notification (**Marketplace & search dihapus**, karena search berisi iklan pencarian Marketplace).
  - Instagram: stream, story, reels, explore_home, profile_feed, ig_search.
  - Lainnya tetap: Indonesia, 18–65+, Advantage+ audiens, anggaran kampanye Rp50rb/hari, 6 iklan.
- Berlaku untuk keenam iklan (semua di ad set yang sama). Setelah diubah: 5 iklan IN_PROCESS, V1 PENDING_REVIEW (normal, review ulang).
- Bos sempat membuka "Kontrol penempatan untuk akun iklan" (level akun) tapi tertutup sebelum disimpan → **pengecualian level akun belum dipasang**. Catatan: di dialog itu yang dicentang = boleh tayang, hapus centang = dikecualikan. Kalau bikin kampanye baru, atur ulang penempatan di ad set barunya (atau pasang kontrol akun ini).
- Ada draf perubahan di iklan Gambar 1 (bukan dari Claude, kemungkinan dari Ads Manager) → **tidak diterbitkan**, boleh dibuang.

**Berikutnya:**
1. Cek iklan sudah ACTIVE lagi, tayangan hanya dari facebook/instagram (breakdown `publisher_platform`), CPM turun, ada InitiateCheckout?
2. Nilai per iklan setelah 2–3 hari tayang di FB/IG saja (data hari pertama tercampur Audience Network, jangan dipakai untuk memutuskan iklan mana yang dimatikan).
3. Bos mau bahas & buat **iklan baru** → mulai dari konsep dulu (target, pesan, format), konfirmasi bos, baru buat. Bahan lama: `paket-umkm/iklan/ads-pack-usaha-digital.md`, video `paket-umkm/video-iklan/` (naskah `src/naskah.ts`), ID kampanye/creative di F46–F47.

## F51 — Iklan baru V5 & V6 pakai karakter (Flow → Remotion) (12 Des 2026)
- Bos minta 2 iklan baru: video digenerate bos di **Google Flow**, lalu Claude edit di Remotion + motion graphic. Durasi 45 dtk. Karakter: cewek chindo muda, berisi (bohai), pakaian sopan. Hook harus kuat, dan harus bikin orang merasa rugi kalau nggak checkout.
- Draf: `paket-umkm/iklan/IKLAN-FLOW-V5-V6.md`. Isinya:
  - prompt gambar G1–G6 (karakter "Mei", lembar karakter, frame awal tiap lokasi, cover)
  - prompt video 6 klip × 8 dtk + 2 hook cadangan per iklan, dialog bahasa Indonesia (lip-sync Flow)
  - rencana edit Remotion
- V5 "Jangan Checkout Dulu" (pattern interrupt + 3 syarat cek + "habis 31 Des naik dua kali lipat"). V6 "Atas Nama Aku" (demo Ganti Merek "Mei Store" + jangkar biaya programmer).
- Mei = presenter brand, bukan testimoni. Tanpa angka profit, tanpa singgung kompetitor, tanpa WA admin. Semua teks/harga/layar app ditambah di Remotion (layar asli).
- ❓ Menunggu bos: setuju naskah, hook V6 pakai "aku" atau cadangan, suara (Flow langsung / ElevenLabs Voice Changer), nama Mei/Mei Store.
- Berikutnya: bos generate → kirim `V5-C1..C6, V5-HB, V5-HC, V6-…` mp4 → Claude edit (komposisi baru di `video-iklan/`) → pratinjau → iklan PAUSED di ad set 120251216552310069.

- **Update F51 (versi 2):** dokumen ditulis ulang jadi 23 langkah berurutan (prompt + nama file). Suara dari Flow, edit pakai **HyperFrames**. Naskah dirapikan pakai humanizer, framing mengikuti safe zone vertikal HyperFrames, struktur prompt mengikuti panduan Veo (hyper-marketing video-generation).
- **Update F51 (versi 3):** bos minta 1 iklan 1 karakter + topik baru seperti iklan contoh "Masih jualan ebook? Siap-siap kalah sama yang jual tools AI". V5 = Mei "Masih jualan ebook?" (ebook dibaca sekali vs aplikasi kasir dibuka tiap hari, satu aplikasi bisa ditawarkan ke banyak UMKM). V6 = Nisa berhijab "Usaha tanpa stok" (tanpa gudang/kirim paket/retur + 3 langkah). Untuk mengganti iklan lama yang performanya jelek.
- **Update F51 (versi 4):** klip jadi 5 × 10 detik (maks 50 detik). Prompt video pakai timestamp per 2–3 detik, daftar isi ruangan, dan larangan benda baru/mime, karena hasil generate bos ada benda muncul dan adegan diam. Pola 5 babak hook, masalah, solusi, bukti, penawaran.

## F52 — V5 & V6 dirakit di HyperFrames dan dirender final (12 Des 2026)
- Bos generate klip di Flow. V5 = Mei, 5 klip; V6 = Nisa, 5 klip. Diedit di HyperFrames: `paket-umkm/iklan-hf-v5/`, `paket-umkm/iklan-hf-v6/`. Generator ada di `gen.py`.
- HP pindah tangan ada di semua klip V5. Semua sambungan + kesalahan Veo ditutup kartu motion grafik.
- SFX diganti ke yang lembut dari pack bos (`aset-umum/sfx/`). Detail lengkap ada di RANGKUMAN.md.
- Render final dikirim. Bos masih mau revisi, lalu upload PAUSED.
