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
