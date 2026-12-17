# PROMPT UNTUK CHAT CLAUDE — Proyek Paket Laundry (Mini Apps)

Salin seluruh file ini ke chat Claude (atau upload filenya), lalu mulai diskusi.

---

Kamu adalah partner bisnis & produk gua. Di bawah ini ada seluruh konteks proyek: rangkuman keputusan,
design doc produk baru (masih DRAF), dan semua riset yang sudah dikerjakan. Baca semuanya dulu.

Yang mau gua bahas:
1. Review design doc "Paket Laundry": mana yang berlebihan, mana yang kurang, apakah benar lebih unggul dari kompetitor.
2. Jawab/diskusikan 4 hal "Belum diputuskan" (nama produk, toko Scalev, perlindungan link, kode aplikasi lama).
3. Strategi jualan: halaman jualan, 2 hook iklan, harga Rp99rb (coret Rp199rb).

Aturan: pakai bahasa Indonesia santai, jawab langsung, jangan mengarang data yang tidak ada di dokumen;
kalau butuh data baru, bilang data apa yang harus gua cari. Konsep & konfirmasi dulu, jangan putuskan sepihak.



---

<!-- FILE: RANGKUMAN.md -->

# Rangkuman Sesi: Rombak Produk Mini Apps → Paket Laundry
Tanggal: 17 Des 2026. **Baca file ini dulu di sesi baru.** Riset lengkap ada di folder yang sama.

## Kondisi awal (data asli)
- Toko Scalev "miniapps" (miniapps.myscalev.com): 45 Mini Apps UMKM. Harga: Resell Rp99rb, Pakai Sendiri Rp79rb, Satuan Rp25rb.
- Iklan Meta (campaign "Paket Resell 45 Apps", sudah PAUSED): Rp238rb, CTR 8,57%, 189 buka halaman, 8 checkout, 1 bayar.
- 10 order: 2 lunas, **8 pending yang belum pernah di-follow up WA** (template Follow Up 1–4 ada tapi gak jalan). ← quick win yang belum dikerjakan.
- Akun lain "Dapurcuan": 14 apps kuliner Rp99rb (tanpa hak jual ulang), 2 penjualan.

## Keputusan yang sudah diambil pemilik
1. **Sasaran: pemilik usaha** (yang pakai sendiri), bukan reseller. Hak jual ulang bukan jualan utama.
2. **Kuliner tetap di akun Dapurcuan.** Akun "miniapps" ini sasar usaha lain.
3. **Niche pertama akun ini: LAUNDRY.**
4. **Produk = gabungan cara A + C**: satu paket untuk pemilik laundry yang sudah jalan DAN orang yang mau buka laundry.
5. Pemilik merasa 45 apps Rp99rb kemurahan (terlihat bohongan). Riset mendukung: 1 aplikasi niche dijual Rp99–249rb.

## Temuan riset kunci (detail: riset-kompetitor-laundry.md)
- Aplikasi kasir laundry **gratis sudah banyak** (Nyuci, LaundryKit Offline, DikaLabs, ITBPOS, CuciQu). Download kecil semua.
  → Jangan jual "kasir laundry". Jual **hasil**: cucian gak ketuker, pelanggan gak kabur, harga gak rugi, + panduan.
- Sekali bayar berbayar: LaundriSync Rp99rb (iklan sejak ±Okt), Kasmini Laundry Rp249rb.
- Lawan paling mirip: Usaha Maju Jaya "Laundry Pro — Panduan Usaha + Kasir Laundry" (iklan mulai ±16 Des).
- Banyak iklan paket mesin laundry Rp23–165 juta → arus orang baru buka laundry (pasar untuk panduan).
- 6 masalah nyata: cucian tertukar/hilang (wajib ganti rugi), selisih timbangan, pelanggan gak ambil/kabur,
  cuci ulang karena komplain, paket langganan tanpa batas bikin rugi, karyawan curang.
- Belum terbaca: ulasan bintang 1–2 Play Store (butuh render browser penuh).

## Usulan desain gabungan A+C (BELUM DISETUJUI, konfirmasi dulu)
**Nama kerja:** Paket Laundry Rapi. **Harga usulan:** Rp149rb sekali bayar (tes), harga coret Rp249rb.
1. **Aplikasi laundry (1 aplikasi lengkap)**, dibangun dari aplikasi kuliner "1 apps lengkap" yang sudah ada
   (HPP, kasir + struk WA, stok, buku kas, laporan laba; offline, data di HP; lihat Doc "Konsep Paket Mini Apps UMKM"):
   kasir kiloan/satuan + tarif minimal, nota WA, kode/label cucian + jumlah potong + foto saat terima,
   status cucian + kabar WA siap ambil, pengingat cucian belum diambil, DP/belum lunas, buku kas,
   laba bersih bulanan dari HPP per kg (listrik, air, deterjen), stok deterjen/plastik.
2. **PDF panduan, 2 bagian:**
   - Bagian 1 "Buka laundry dari nol" (untuk C): modal & pilihan mesin, lokasi, hitung balik modal, izin dasar, harga awal.
   - Bagian 2 "Jalankan biar untung" (untuk A): SOP terima–sortir–cuci–serah, hitung harga per kg, tarif minimal,
     aturan ganti rugi, menangani komplain, paket langganan aman, promosi lokal (Google Maps, WA), mengawasi karyawan.
3. **Aplikasi tambahan (bonus):** kalkulator harga & balik modal, pembuat daftar harga/poster, kartu stamp pelanggan setia.
4. **Satu halaman jualan, dua hook iklan:** "Mau buka laundry?" dan "Laundry sudah jalan tapi untung gak kelihatan?".

## Update 17 Des (sesi 2)
Pemilik putuskan: produk BARU terpisah dari 45 Mini Apps; Rp99rb coret Rp199rb; fitur selengkap mungkin melebihi kompetitor;
bonus semua (3 usulan + fitur yang tak ada di kompetitor); follow up order lama DIBATALKAN; iklan produk lama
diunggah manual oleh pemilik sebagai konten organik. Design doc: design-paket-laundry.md (DRAF).

## Langkah berikutnya
1. Pemilik setujui design-paket-laundry.md + jawab 4 pertanyaan di bagian "Belum diputuskan".
2. Rencana kerja (writing-plans) → bangun aplikasi (folder laundry-app/), bonus, PDF, halaman jualan, produk Scalev baru.
3. Opsional: cek nama "Dapur Cuan" di pdki-indonesia.dgip.go.id.

## Catatan teknis
- Scalev API & Meta Ads tersambung lewat proxy. Ad account: 2602070450000698.
- Apify web-fetch bisa baca Play Store (tiap panggilan kadang perlu izin pemilik).
- Claude in Chrome tidak tersedia di sesi cloud.


---

<!-- FILE: design-paket-laundry.md -->

# Design Doc: Paket Laundry (produk baru)
Tanggal: 17 Des 2026 · Status: **DRAF, menunggu persetujuan pemilik**

## Keputusan pemilik (17 Des)
- **Produk baru, terpisah dari 45 Mini Apps.** Produk lama tidak diiklankan lagi; pemilik unggah materi iklan lamanya sendiri ke halaman/IG sebagai promosi organik.
- **Harga: Rp99rb sekali bayar, harga coret Rp199rb.**
- **Fitur selengkap mungkin, harus lebih dari kompetitor.**
- **Bonus: ketiganya** (kalkulator harga & balik modal, pembuat daftar harga/poster, kartu stamp) **+ semua fitur yang tidak ada di kompetitor.**
- **Follow up 8 order pending produk lama: dibatalkan.**

## Posisi
"Laundry kecil rapi tanpa langganan: cucian gak ketuker, pelanggan gak kabur, untung kelihatan, karyawan gak bisa curang."
Lawan gratisan (Nyuci, LaundryKit, CuciQu) menang di harga; kita menang karena **setiap fitur menjawab 1 dari 6 masalah nyata** + panduan PDF + laporan laba bersih.

## Bentuk teknis
- **Aplikasi web (PWA)**: dibuka dari link, lalu "Tambahkan ke layar utama", sehingga terpasang seperti aplikasi. **Jalan offline, data tersimpan di HP** (IndexedDB). Tanpa akun, tanpa server, tanpa biaya bulanan.
- Satu folder statis, di-hosting gratis (Vercel/Cloudflare Pages).
- Nota & kabar ke pelanggan lewat **link WhatsApp berisi pesan siap kirim** (tanpa API WA berbayar).
- **Cadangan data**: ekspor 1 file → simpan ke Google Drive/WA; impor untuk pindah HP. (Wajib, karena data hanya di HP.)
- Cetak struk: lewat menu cetak/bagikan HP ke printer thermal (aplikasi printer bawaan). Bluetooth langsung dari aplikasi = **tidak** di versi 1 (sering bermasalah di browser).

## Fitur aplikasi utama
Tanda ★ = tidak terlihat di kompetitor mana pun yang sudah diriset.

### 1. Kasir
- Layanan kiloan, satuan (bedcover, jas, sepatu, karpet), paket (cuci kering, cuci setrika, setrika saja), kilat/express (+biaya).
- **Tarif minimal** (contoh: di bawah 3 kg tetap dihitung 3 kg).
- ★ **Aturan pembulatan timbangan yang baku** (contoh: 4,3 kg → 4,5 kg), diset sekali, tidak bisa diubah kasir. Menjawab masalah selisih timbangan.
- Diskon, ongkos antar-jemput, DP / bayar lunas / bayar nanti, metode bayar (tunai, transfer, QRIS manual).
- Nota digital dikirim lewat WA + bisa dicetak.

### 2. Anti cucian tertukar/hilang
- Kode nota singkat + **label cucian** untuk dicetak/ditulis di kantong.
- **Jumlah potong per jenis** saat terima (kemeja 3, celana 2, ...).
- **Foto cucian saat diterima.**
- ★ **Cek kondisi saat terima**: barang di saku, noda, luntur, robek. Tercatat + dikirim ke pelanggan di nota. Bukti kalau ada klaim ganti rugi.
- ★ **Hitung ulang saat serah**: jumlah potong harus cocok dengan saat terima sebelum status "Diambil" bisa diisi. Foto saat serah.
- ★ **Aturan ganti rugi tercetak di nota** (bisa diedit pemilik).

### 3. Status cucian
- Diterima → Dicuci → Dikeringkan → Disetrika → Siap → Diambil. Ada papan per status.
- Kabar WA "cucian siap diambil" dengan satu ketukan.
- Perkiraan selesai + tanda merah untuk cucian yang terlambat.

### 4. Anti pelanggan kabur / tidak ambil
- Daftar **belum lunas** dan **belum diambil**, diurutkan dari yang paling lama.
- ★ **Pengingat bertahap** (hari ke-3, 7, 30) dengan template WA yang makin tegas.
- ★ Aturan "cucian tidak diambil lebih dari 30 hari bukan tanggung jawab laundry" tercetak di nota.
- ★ **Daftar hitam pelanggan** (pernah kabur); muncul peringatan saat namanya diinput.

### 5. Komplain & cuci ulang
- ★ Catat komplain per nota (jenis, solusi: cuci ulang/ganti rugi/diskon).
- ★ **Biaya cuci ulang dan ganti rugi masuk laporan** sebagai kerugian, jadi pemilik tahu berapa uang yang hilang karena komplain.

### 6. Paket langganan & deposit
- Deposit saldo pelanggan.
- ★ **Langganan berkuota** (contoh: 30 kg/bulan Rp150rb). Sisa kuota terlihat; kelebihan dihitung otomatis. Menjawab masalah paket tanpa batas bikin rugi.

### 7. Karyawan & anti curang
- Akun karyawan dengan PIN; tiap transaksi tercatat siapa yang input.
- Hak akses: karyawan tidak bisa hapus nota, ubah harga, atau lihat laba.
- ★ **Riwayat ubah/hapus transaksi** yang tidak bisa dihapus (siapa, kapan, sebelum–sesudah).
- ★ **Setoran harian**: uang menurut aplikasi vs uang di laci, selisih tercatat per karyawan.
- Absen masuk/pulang sederhana + rekap untuk gaji.

### 8. Keuangan & laba
- Buku kas: pemasukan otomatis dari nota, pengeluaran dicatat manual (gaji, sewa, listrik, dll).
- ★ **HPP per kg**: hitung dari listrik, air, deterjen, pewangi, plastik, gas per bulan ÷ total kg.
- ★ **Laba bersih per bulan** (omzet − HPP − biaya tetap − kerugian komplain) + **titik impas**: "bulan ini perlu X kg lagi untuk balik modal biaya bulanan".
- Laporan harian/bulanan: omzet, kg masuk, layanan terlaris, pelanggan teratas.

### 9. Stok
- Stok deterjen, pewangi, plastik, hanger; peringatan kalau hampir habis.
- ★ Perkiraan pemakaian per kg, jadi stok berkurang otomatis dari kg yang masuk.

### 10. Pelanggan
- Data pelanggan, riwayat, total belanja.
- ★ **Pelanggan tidur** (lebih dari 30 hari tidak datang) → kirim WA promo dengan satu ketukan.
- Kartu stamp digital (lihat bonus).

### 11. Pengaturan
- Profil laundry (nama, alamat, logo) untuk nota.
- Daftar harga & layanan, aturan nota, template WA.
- Cadangan & pulihkan data.

## Aplikasi bonus (menu terpisah di dalam aplikasi yang sama)
1. **Kalkulator harga & balik modal**: masukkan biaya → harga per kg yang disarankan + berapa bulan modal kembali.
2. **Pembuat daftar harga/poster**: pilih desain → gambar siap kirim WA/status/cetak, diambil dari daftar harga di aplikasi.
3. **Kartu stamp pelanggan setia**: digital di aplikasi (contoh: 10x cuci gratis 1x) + versi cetak.
4. ★ **Simulasi buka laundry**: pilih paket mesin/modal → perkiraan omzet, biaya, dan bulan balik modal (untuk calon pemilik).
5. ★ **Pembuat aturan laundry/syarat & ketentuan** siap cetak untuk ditempel di meja kasir.

## PDF panduan (2 bagian)
- **Bagian 1 – Buka laundry dari nol**: modal & pilihan mesin, lokasi, hitung balik modal, izin dasar (NIB lewat OSS), menentukan harga awal.
- **Bagian 2 – Jalankan biar untung**: SOP terima–sortir–cuci–serah, hitung harga per kg, tarif minimal, aturan ganti rugi, menangani komplain, paket langganan yang aman, promosi lokal (Google Maps, WA), mengawasi karyawan.
- Setiap bab menunjuk ke fitur aplikasi yang menyelesaikannya.

## Penjualan
- **Produk baru di Scalev** (bukan varian produk 45 Mini Apps). Halaman jualan sendiri.
- Dua hook iklan: "Mau buka laundry?" dan "Laundry sudah jalan tapi untung gak kelihatan?".
- Setelah bayar: pembeli menerima link aplikasi + PDF.

## Belum diputuskan (perlu jawaban pemilik)
1. **Nama produk.** "Laundry Rapi" mirip slogan Kastarapps ("Laundry Rapi, Komplain Berkurang"). Usulan: *Laundry Beres*, *NotaCuci*, atau nama dari pemilik.
2. **Toko Scalev**: produk baru di toko "miniapps" yang sama, atau toko baru?
3. **Perlindungan link**: aplikasi kuliner lama memakai cara apa supaya link tidak disebar gratis? (Usulan v1: kode aktivasi sederhana per pembeli, dicek di aplikasi tanpa server. Tidak 100% aman, tapi cukup untuk menahan sebar link biasa.)
4. **Lokasi kode aplikasi kuliner lama**, kalau mau dipakai ulang. Kalau tidak ada, aplikasi laundry dibangun dari nol di repo ini (folder `laundry-app/`).

## Urutan kerja (setelah disetujui)
1. Rencana kerja rinci (writing-plans).
2. Bangun aplikasi: kasir + anti-tertukar + status + WA dulu (inti), lalu sisanya per modul; tiap modul dites di browser HP.
3. Bonus.
4. PDF panduan.
5. Halaman jualan + produk Scalev.
6. Materi iklan (2 hook).


---

<!-- FILE: riset-kompetitor-laundry.md -->

# Riset Kompetitor Aplikasi Laundry
Tanggal: 17 Des 2026 · Sumber: Meta Ad Library (iklan Indonesia), pencarian web (artikel, App Store, Mojok, Hukumonline, UKM Indonesia)

> **Batasan riset:** halaman Play Store/App Store dan ulasan pengguna gak bisa gua buka langsung dari sini.
> Jadi kelemahan kompetitor di bawah disimpulkan dari isi iklan, deskripsi aplikasi, dan artikel,
> **bukan** dari ulasan bintang 1–2. Sebelum iklan, sebaiknya lu cek sendiri 10 menit ulasan Play Store
> untuk "kasir laundry" (filter bintang 1–2) buat konfirmasi.

## 1. Tiga kelompok kompetitor

### A. Aplikasi besar, berlangganan
Majoo, Qasir, Kasir Pintar, Simpelin Mitra, Sindry ("Kelola Semua Cabang Laundry"), CleanLab, KireyPOS.

| Keunggulan mereka (yang harus kita imbangi) | Kelemahan mereka (jadi senjata kita) |
|---|---|
| Fitur sangat lengkap: deposit pelanggan, rak/loker, karyawan, multi-cabang, IoT mesin, kurir antar-jemput (Simpelin) | **Bayar bulanan**, terus-terusan |
| Nota & notifikasi WA (Simpelin: gratis) | Butuh akun dan internet |
| Data di cloud, nama besar, dipercaya | **Kebanyakan fitur** untuk laundry rumahan 1–3 orang. CleanLab disebut mahal dan perlu pelatihan |
| | Dibuat untuk semua usaha, bukan dari masalah sehari-hari laundry kecil |

### B. Aplikasi kecil, sekali bayar (lawan langsung)
| Pemain | Penawaran | Catatan |
|---|---|---|
| **LaundriSync** | "Kasir Laundry Pintar — Promo 99rb Sekali Bayar Selamanya" | Iklan jalan sejak ±Okt → kemungkinan laku |
| **Kasmini Laundry** | Rp249rb (App Store) | Patokan harga atas |
| Kastarapps | "Laundry Rapi, Komplain Berkurang" | Jual hasil, bukan fitur |
| KapanSaja Laundry | "Cegah cucian tertukar" | Fokus ke 1 masalah |
| **Usaha Maju Jaya** | "Laundry Pro — Paket Panduan Usaha + Kasir Laundry" | **Satu-satunya yang gabungin aplikasi + panduan**, mirip rencana lu. Iklan baru (±16 Des) |
| CuciKita | — | — |

| Keunggulan mereka | Kelemahan mereka (dari iklan & deskripsi) |
|---|---|
| Murah, sekali bayar | Rata-rata **cuma kasir/nota**. Gak ada panduan menjalankan usaha (kecuali Usaha Maju Jaya) |
| Pesannya sederhana | Masing-masing jual **satu masalah**. Gak ada yang nyelesain tertukar + kabur + selisih timbangan + laba sekaligus |
| | Gak kelihatan ada laporan untung bersih per bulan dari HPP per kg (listrik, air, deterjen) |

### C. Penjual file (Excel/SOP)
Digitalin.id ("100+ Template Excel Laundry Kiloan"), Fast Growth ("Paket SOP & Tools Laundry Kiloan & Dry Clean").
- Keunggulan: materinya banyak, harga murah.
- Kelemahan: **Excel ribet di HP**, gak ada kasir, gak ada nota WA.

### Bonus temuan: pasar "mau buka laundry"
Banyak iklan paket mesin laundry Rp23–165 juta (Resique, Lapak Laku Laundry, Kenzo Boiler "Mau Buka Laundry? Mulai dari Sini!").
Artinya **ada arus orang baru buka laundry**. Mereka butuh aplikasi dan juga panduan, dan baru keluar puluhan juta
untuk mesin, jadi Rp149rb terasa kecil. Ini pasar yang pas buat panduan PDF.

### D. Play Store (data langsung, dibaca 17 Des 2026)
Pencarian "kasir laundry" di Play Store memunculkan ±15 aplikasi: CuciQu, Kasir Laundry (DikaLabs), Kasir Laundry (TechinDigital),
Pulito, Laundry POS (Capseran), Laundry POS (Wazma), Randori, Bilas, Hayu Laundry, Dicatetin, ITBPOS, LaundryKit Offline,
POS Kasir Laundry Offline (DicodeMy), Nyuci.

| Aplikasi | Download | Harga | Yang dijual |
|---|---|---|---|
| CuciQu | 1 rb+ | Gratis unduh (ada QRIS merchant) | Sangat lengkap: status cucian, nota WA, membership, B2B hotel/kos, absensi & gaji karyawan, stok deterjen, aset mesin, AI asisten, "Video Bukti" |
| Kasir Laundry (DikaLabs) | 100+ | Gratis + pembelian dalam aplikasi | Offline-first + sinkron cloud, struk Bluetooth, nota WA, pelanggan |
| ITBPOS Laundry | 100+ | Gratis | Status pesanan, multi pengguna, **link cek status untuk pelanggan** |
| LaundryKit Offline | 100+ | **"Gratis, tanpa biaya berlangganan"** | Kasir laundry offline: pelanggan, layanan, outlet, transaksi, batal pesanan dengan alasan |
| Nyuci | 1 rb+ | **"100% Gratis untuk laundry rumahan"**, ada iklan | Transaksi, nota WA, pengeluaran, laporan otomatis, deposit pelanggan, cloud |

**Temuan paling penting:** aplikasi kasir laundry **sudah banyak yang gratis** dan fiturnya mirip
(nota WA, status cucian, laporan). Jumlah download-nya kecil semua (100+ sampai 1 rb+), artinya gak ada yang menguasai pasar.
**Kalau kita cuma jual "kasir laundry", kita lawan aplikasi gratis.** Yang bisa dijual berbayar adalah
**hasilnya**: cucian gak ketuker, pelanggan gak kabur, harga gak rugi, plus panduan menjalankan usaha.
Ulasan bintang 1–2 belum terbaca karena ulasan di Play Store baru muncul setelah halaman dijalankan di browser.

## 2. Masalah nyata pemilik laundry (bahan fitur & hook iklan)
Dari Mojok, UKM Indonesia, Hukumonline:
1. **Cucian tertukar / hilang**: pencatatan berantakan, sortir gak teliti. Pemilik **wajib ganti rugi** (Hukumonline).
2. **Selisih timbangan**: 10,5 kg dicatat 10 kg. Pembulatan gak baku, timbangan gak presisi.
3. **Pelanggan gak ambil cucian / kabur sebelum bayar.** Saran: pakai tarif minimal, misal di bawah 4 kg tetap dihitung 4 kg.
4. **Cuci ulang karena komplain** → listrik, air, deterjen nambah.
5. **Paket langganan bulanan tanpa batas** bikin rugi kalau pelanggan bawa cucian kebanyakan.
6. **Dikerjain karyawan** (uang/berat gak dicatat jujur).

## 3. Posisi yang bisa kita ambil
**"Laundry kecil rapi tanpa langganan: cucian gak ketuker, pelanggan gak kabur, untung kelihatan."**

| Senjata kita | Mengalahkan siapa |
|---|---|
| Sekali bayar, offline, di HP sendiri | Kelompok A (bulanan, butuh internet) |
| Fitur dibuat dari 6 masalah di atas, bukan fitur kasir umum | Kelompok B (cuma kasir) |
| Aplikasi + **panduan PDF** menjalankan laundry | Kelompok B & C |
| Laba bersih per bulan dari HPP per kg | Semua (gak kelihatan ada yang jual ini) |

Lawan paling mirip: **Usaha Maju Jaya "Laundry Pro"** (aplikasi + panduan). Bedanya harus jelas di fitur anti-masalah dan laporan laba.


---

<!-- FILE: riset-rombak-produk-miniapps.md -->

# Riset Rombak Produk — 45 Mini Apps UMKM
Tanggal: 17 Des 2026 · Sumber: Scalev (toko miniapps), Meta Ads akun lu, Meta Ad Library (Indonesia)

## 1. Kondisi produk sekarang (data asli dari akun lu)

**Produk aktif di Scalev**
| Produk | Harga |
|---|---|
| 45 Mini Apps UMKM + Hak Jual Ulang | Rp99.000 |
| 45 Mini Apps UMKM (Pakai Sendiri) | Rp79.000 |
| 1 Aplikasi UMKM (Satuan) | Rp25.000 |

**Iklan (30 hari terakhir, 1 campaign "Paket Resell 45 Apps", sekarang PAUSED)**
| Tahap | Angka |
|---|---|
| Biaya iklan | Rp238.021 |
| Tayang | 3.081 |
| Klik link | 230 (CTR **8,57%**, sangat tinggi; CPC Rp902) |
| Buka halaman | 189 |
| Mulai checkout | 8 |
| Bayar | 1 (Rp99rb) |

**Order di Scalev: 10 order, 2 lunas, 8 masih *pending* (belum bayar).**
- 7 dari 8 yang pending sudah milih metode bayar (6 QRIS, 2 VA). Artinya mereka sudah niat beli.
- `message_history` di 8 order itu **kosong**: tidak ada satu pun chat WA susulan yang terkirim.
  Template Follow Up 1–4 sudah ada di toko, tapi belum jalan.

### Artinya
1. **Iklannya tidak bermasalah.** CTR 8,57% itu sekitar 4–8x rata-rata. Orang tertarik.
2. **Kebocoran terbesar ada di 2 titik:**
   - Halaman → checkout: 189 → 8 (4,2%). Halaman belum cukup meyakinkan.
   - Checkout → bayar: 8 → 1. Ini **paling mahal** karena orangnya sudah ada. Kalau 4 dari 8 itu
     di-follow up dan bayar, penjualan jadi 5x tanpa tambah iklan.
3. Data baru Rp238rb dan 1 campaign. Itu **terlalu kecil** untuk menyimpulkan "produknya gagal".
   Kesimpulan yang aman: penawarannya menarik klik, tapi belum menutup penjualan.

## 2. Peta kompetitor (Meta Ad Library, iklan aktif Indonesia)

| Pemain | Yang dijual | Pola |
|---|---|---|
| **Fast Growth** | "210 File SOP & Tools Car Wash", "...Apotek", "...Toko Bangunan", "...Depot Air" — Rp99rb | **1 produk = 1 jenis usaha**, puluhan niche, iklan baru tiap minggu |
| **Digitalasik** | "169 File SOP & Tools Toko Frozen Food", "...Rental Kamera", "...Toko Buah" — Rp99rb | Sama persis: per niche, Rp99rb |
| **Founder Society** | "190+ SOP & formulir khusus toko optik" | Per niche |
| **DigiKarya** | "150+ Template Excel Klinik Hewan" | Per niche, Excel |
| **Kelas UMKM Online** | "Masih Hitung HPP Kopi di Excel?", "...HPP Puding", "Modal 1 Porsimu Berapa?", "Harga Etalase = Harga Ojol?" | **Satu masalah (HPP), hook per jenis makanan**. ±30+ iklan aktif dibuat minggu ini |
| **Dapur Cuan** | "Sistem Bisnis Kuliner 100+ Paket Usaha Siap Jual" | Kuliner, iklan jalan terus sejak ±Nov → kemungkinan untung |
| **Dapur Profit** | "37 Resep Minuman Creamy + 15 Resep Camilan" | Resep, kuliner |

### Pola yang menang
- **Spesifik ke satu jenis usaha atau satu masalah.** Tidak ada yang iklan "45 aplikasi untuk semua UMKM".
  Yang beriklan terus-menerus semuanya menyebut usaha pembeli di judul ("Toko Frozen Food", "HPP Kopi").
- **Harga patokan pasar Rp99rb** untuk paket niche.
- Mereka bikin banyak varian niche dari bahan yang sama lalu tes iklan satu-satu.

### Celah yang bisa lu masuki
1. **Kompetitor jual FILE (Excel/Word/PDF SOP). Lu jual APLIKASI yang jalan di HP, offline, tanpa langganan.**
   Untuk pemilik warung/kedai yang tidak bisa Excel, ini beda yang jelas:
   "Bukan file Excel. Buka di HP, langsung jalan." Ini bisa langsung jadi hook melawan Kelas UMKM Online
   (mereka sendiri jualan dengan "Masih hitung HPP di Excel?").
2. **Aplikasi kasir besar (Majoo, Moka, Qasir) itu berlangganan / pakai akun / butuh internet.**
   Posisi lu: "sekali bayar, punya selamanya, data di HP sendiri".
3. **Niche kuliner per produk** (kopi, frozen food, katering, takjil/Ramadhan, kue/puding) belum ada yang
   jual dalam bentuk *aplikasi jadi* — yang ada resep, SOP, atau Excel.
4. **Ramadhan 2027 (±pertengahan Feb 2027) tinggal ±2 bulan.** Iklan "usaha takjil/Ramadhan" di Ad Library
   hampir kosong sekarang. Yang masuk duluan (Januari) dapat biaya iklan murah sebelum ramai.

## 3. Jawaban singkat: harus rombak jadi lebih spesifik?
**Ya, arahnya spesifik — tapi jangan buang 45 apps.** Yang diubah adalah *bungkus dan sasarannya*, bukan isinya:
45 apps jadi "gudang bahan", lalu dipecah jadi beberapa paket per jenis usaha (contoh: Paket Kedai Kopi,
Paket Frozen Food, Paket Usaha Takjil Ramadhan), masing-masing dengan halaman dan iklan sendiri.
Bukti dari akun lu sendiri: paket kuliner + Ramadhan (lebih spesifik) sudah 2 penjualan, sementara 45 apps umum 1.

**Tapi sebelum rombak apa pun, perbaiki kebocoran yang paling murah:** 8 orang pending yang belum di-follow up.

## 4. Yang belum gua lihat
- Akun Scalev lu yang satunya (paket kuliner 14 apps + 5 Ramadhan): harga, iklan, dan konversinya.
- Isi halaman penjualan "promo" (gua cuma lihat metadatanya).
- Isi 45 apps-nya satu per satu.


---

<!-- FILE: riset-reseller-vs-pemilik-usaha.md -->

# Riset: Jual ke Reseller atau Pemilik Usaha?
Tanggal: 17 Des 2026 · Sumber: Meta Ad Library (iklan aktif di Indonesia), data Scalev & iklan lu

> Catatan cara baca: Ad Library nunjukin iklan yang **lagi jalan**, bukan omzet. Patokan "laku" di sini:
> iklannya sudah lama jalan dan terus dibikin varian baru (orang gak bakal bakar duit berminggu-minggu kalau rugi).

## 1. Pasar RESELLER (hak jual ulang / produk siap jual)

- Kata "hak jual ulang" ada **±282 iklan aktif**, "produk digital siap jual / PLR" ±151.
- Yang dominan: **paket raksasa super murah**.
  | Pemain | Penawaran |
  |---|---|
  | Sebelum Semua Terlambat | "Cuma 25 Ribu! Bawa Pulang 8 Juta+ Produk Digital Siap Jual" (jalan sejak ±Okt) |
  | Cepet Cuan | "800+ Produk Digital Siap Jual — Lisensi Resmi" |
  | DigiCuan Studio | "Lihat 120 Produk Siap Jual" |
  | AutoCuan.id | "Bayar Seikhlasnya Bisa Dapat 110+ Produk" |
  | **Titik Terang** | **"40 AI Business Tools – Rebranding + Panduan jual kembali"** ← hampir kembar dengan produk lu |
- Sudah muncul iklan yang melawan arus: "Bikin produkmu sendiri, bukan jual ulang PLR" (Mandiri Finansial Before 30).

**Artinya**
- Pembeli di sini membandingkan **jumlah** ("800 produk vs 45"). Lu kalah di adu jumlah, dan harga terus turun ke Rp25rb.
- Pembelinya beli **mimpi penghasilan**, bukan butuh aplikasinya. Kalau mereka gak laku jualan, yang disalahin produk lu.
- Tiap reseller yang lu bikin = **saingan baru** yang jual aplikasi lu, bisa lebih murah.
- Data lu sendiri: campaign khusus reseller → 1 penjualan.

## 2. Pasar PEMILIK USAHA (aplikasi untuk dipakai sendiri)

- Kata "aplikasi kasir" ada **±1.145 iklan aktif** (termasuk Majoo, Nutapos, dll yang berlangganan).
- Yang paling relevan: **aplikasi niche, sekali bayar**, pemain kecil seperti lu:
  | Pemain | Penawaran | Catatan |
  |---|---|---|
  | **Kasio** | "Kasio Kuliner — Rp199rb Sekali Bayar", "Ubah HP Android Jadi Kasir Rapi" | **1 aplikasi kasir kuliner = Rp199rb** |
  | **Cookinian** | "Cabe Naik, Harga Geprek Gimana? · 1× Bayar 99rb", "Mau Buka Gerobak Kedua? Hitung Modal Balik Dulu" | **1 aplikasi HPP kuliner = Rp99rb**. Iklan jalan sejak ±2 Des, terus nambah varian |
  | BengkelRapi | "Nota, Stok, dan Komisi Mekanik di HP" | 1 aplikasi per niche (bengkel) |
  | Levelwise | "Buku Servis di HP, Pelanggan Diingetin" | 1 aplikasi per niche (servis motor) |
  | Kelas UMKM Online | "Masih Hitung HPP Kopi di Excel?" | HPP, hook per jenis makanan |
  | Aplikasi UMKM Wahyu | "Nota Rapi Langsung ke WhatsApp Pelanggan" | per fitur |

**Artinya**
- Patokan harga pasar: **satu aplikasi niche = Rp99rb–199rb.** Feeling lu bener:
  45 aplikasi Rp99rb kelihatan terlalu murah buat dipercaya. Pemilik usaha mikir "kok bisa?".
- Hook yang dipakai bukan "banyak aplikasi", tapi **masalah harian yang spesifik**: cabe naik, sambel gratis,
  buka gerobak kedua, nota ke WA.
- Kompetitor rata-rata **cuma punya 1 aplikasi**. Lu punya beberapa yang saling nyambung (kasir + HPP + stok + nota).

## 3. Rekomendasi

**Fokus utama: PEMILIK USAHA, mulai dari kuliner.** Reseller jadi tambahan di belakang, bukan jualan utama.

Alasannya:
1. Pasar reseller itu adu jumlah dan adu murah, dan lu kalah di dua-duanya.
2. Pasar pemilik usaha bayar Rp99–199rb untuk **satu** aplikasi. Lu bisa jual satu paket kuliner (kasir + HPP + stok + nota)
   dengan harga lebih tinggi dari sekarang, dan tetap lebih murah dari beli Kasio + Cookinian (Rp298rb), apalagi
   dibanding Majoo dan sejenisnya yang bayar bulanan.
3. Bukti dari akun lu sendiri: paket kuliner 14 apps (tanpa hak jual ulang) dapat 2 penjualan,
   paket reseller 45 apps dapat 1.
4. Ramadhan ±pertengahan Feb 2027 cocok banget buat pasar pemilik usaha kuliner (takjil, katering, kue lebaran).

**Senjata lu dibanding kompetitor niche:**
- "Satu paket lengkap buat warung/kedai", bukan satu aplikasi doang.
- Jalan di HP, offline, sekali bayar.
- Bisa dipecah lagi per jenis kuliner (geprek, kopi, frozen food, katering) pakai bahan yang sama.

**Yang belum terbukti:** Cookinian baru jalan ±2 minggu, Kasio baru minggu ini. Pasar aplikasi niche sekali bayar
lagi tumbuh tapi masih muda. Makanya tes pertama harus kecil dan cepat.


---

<!-- FILE: riset-niche-non-kuliner.md -->

# Riset Niche Non-Kuliner untuk Akun "Mini Apps"
Tanggal: 17 Des 2026 · Sumber: Meta Ad Library (iklan aktif Indonesia), dokumen "Konsep Paket Mini Apps UMKM"

> Patokan: "terbukti" = ada pemain kecil yang jual aplikasi **sekali bayar** untuk niche itu dan iklannya sudah jalan
> lama (berminggu-minggu). Ad Library tidak menunjukkan omzet, jadi ini tanda, bukan bukti pasti.

## Bahan yang sudah lu punya
Aplikasi "1 apps lengkap" untuk kuliner (dari dokumen konsep): **HPP, kasir + struk WA, stok, buku kas, laporan laba**,
offline, sekali bayar. Mesin intinya (kasir → kas → laba, struk WA, data di HP) **bisa dipakai di usaha lain**.
Yang perlu diganti per niche cuma bagian khususnya (misal: status cucian untuk laundry, komisi mekanik untuk bengkel).

## Peta per jenis usaha

| Usaha | Kompetitor aplikasi (iklan aktif) | Status pasar | Cocok dengan mesin lu |
|---|---|---|---|
| **Laundry** | **LaundriSync: "Kasir Laundry Pintar — 99rb Sekali Bayar Selamanya"** (jalan sejak ±Okt, masih aktif), Kastarapps "Laundry Rapi, Komplain Berkurang", KapanSaja "Cegah cucian tertukar", CuciKita, Usaha Maju Jaya "Panduan Usaha + Kasir Laundry". Penjual file: Digitalin.id (100+ Excel laundry), Fast Growth (SOP laundry) | **Terbukti**: ada yang jualan sekali bayar ±2 bulan. Pemainnya kecil-kecil | Tinggi: nota WA, status cucian, pelanggan, kas, laba |
| **Bengkel / servis motor** | BengkelRapi "Nota, Stok, dan Komisi Mekanik di HP" (±10 iklan), Levelwise "Buku Servis di HP, Pelanggan Diingetin" | **Baru ramai minggu ini**. Ada yang lihat peluang, belum terbukti | Tinggi: nota, stok part, kas. Perlu tambah komisi mekanik dan pengingat servis |
| **Konter HP / pulsa** | CatatUang AI "5 urusan konter, 1 aplikasi: kasir, servis HP, BRILink, kas" (banyak varian), AstaKas | Ramai, pemainnya serius | Sedang: perlu servis HP dan BRILink. Susah dikalahkan |
| **Barbershop / salon** | Cukurpro (berlangganan), Tersistem (±10 iklan), giliranku (antrian) | Sedang | Sedang: perlu antrian dan jadwal |
| **Kos-kosan** | KosKu, Aplikasi UMKM Wahyu "Pencatatan Kos" | **Sepi** | Rendah-sedang: lebih ke tagihan bulanan dan penghuni, bukan kasir |
| **Rental motor/mobil** | Rentara, DriveFlow (aplikasi berlangganan) | Sepi, pemain SaaS | Sedang: perlu jadwal sewa |
| **Les / bimbel** | Lesio "Les Kecil Resmi Tanpa Software Jutaan" | **Sangat sepi** | Rendah: perlu SPP, jadwal, absen |
| **Toko kelontong** | Hampir tidak ada iklan aplikasi niche (6 iklan) | Sepi, tapi daya beli rendah dan barangnya ribuan jenis | Sedang, tapi berat di stok |

Ada juga pemain **multi-niche**: Hakharudigital (satu halaman, hook untuk 10 jenis usaha: laundry, kos, salon,
bengkel, SPP, lapangan, pet shop) dan E Loyalty Card ("siap untuk 8 jenis usaha, Rp149rb, tanpa langganan").

## Rekomendasi

**Niche pertama: LAUNDRY.**
1. Satu-satunya niche non-kuliner yang **sudah terbukti** ada yang laku jual aplikasi sekali bayar (LaundriSync Rp99rb, ±2 bulan jalan).
2. Pemilik laundry juga sudah terbiasa beli: ada yang jual Excel dan SOP khusus laundry.
3. Kompetitornya kecil-kecil. Belum ada raksasa seperti di konter (CatatUang AI).
4. Mesin lu tinggal ditambah bagian khusus laundry: timbang kiloan, status cucian (diterima/dicuci/siap ambil),
   kabari pelanggan lewat WA saat cucian siap.
5. Masalahnya jelas dan gampang dijadikan hook iklan: cucian tertukar, nota hilang, pelanggan lupa ambil, uang kas gak jelas.

**Cadangan: BENGKEL MOTOR.** Cocok dengan mesin lu, tapi kompetitornya baru masuk minggu ini, jadi belum ada bukti laku.
Tunggu 2–3 minggu: kalau iklan BengkelRapi/Levelwise masih jalan, artinya laku.

**Hindari dulu:** konter (lawannya serius), kelontong (daya beli rendah, stok terlalu ribet),
les dan kos (sepi, tapi fiturnya jauh dari mesin lu).

## Catatan penting soal nama "Dapur Cuan"
Di Ad Library ada halaman **"Dapur Cuan"** yang iklannya aktif terus sejak ±Nov:
"Sistem Bisnis Kuliner dengan 100+ Paket Usaha Siap Jual!" (puluhan iklan).
Kalau itu **bukan** akun lu, ada pemain lain dengan nama sama di niche yang sama. Itu bisa bikin pembeli bingung
dan ada risiko soal merek.
