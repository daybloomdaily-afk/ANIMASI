# Design Doc: Laundry Beres (dulu "Paket Laundry")
Dibuat 17 Des 2026 · Diperbarui 17 Des 2026 · Status: **FINAL dari pemilik** · Tahap A (inti) sudah dibangun, belum deploy
Rencana kerja: [`rencana-laundry-beres.md`](rencana-laundry-beres.md)

## Keputusan final pemilik
- **Nama: Laundry Beres (final).** Tidak ada kompetitor yang memakai nama ini di Play Store dan Meta Ad Library (cek 17 Des). Pemilik memutuskan **tidak perlu cek PDKI** (17 Des).
- **Tempat jual**: halaman "Usaha digital", toko Scalev **miniapps**, sebagai **produk terpisah** (bukan varian 45 Mini Apps).
- **Harga Rp99rb sekali bayar.** Tanpa harga coret palsu; ditulis **"harga perkenalan"**.
- **Target pembeli**:
  1. **Owner jaga sendiri** → **mode 1 HP**: offline, tanpa akun/login (cukup aktivasi 1x saat pertama buka).
  2. **Laundry dengan karyawan** → **mode tim**: maks **2 HP** (owner + admin), data disinkronkan.
- 45 Mini Apps lama tidak diiklankan lagi. Follow up 8 order pending produk lama: dibatalkan.

## Posisi
"Laundry kecil rapi tanpa langganan: cucian gak ketuker, pelanggan gak kabur, untung kelihatan, karyawan tercatat."
Lawan gratisan (Nyuci, LaundryKit, CuciQu) menang di harga; kita menang karena setiap fitur menjawab masalah nyata + panduan PDF + laporan laba bersih.
**Larangan di materi jualan**: jangan klaim "satu-satunya", "pasti tidak bisa curang", "100% aman", atau sejenisnya. Pakai kalimat yang bisa dibuktikan ("tercatat siapa yang mengubah", "ada riwayatnya").

## Bentuk teknis
- **PWA** (link → "Tambahkan ke layar utama"), jalan offline, data di HP (**IndexedDB**), service worker.
- **Dasar kode**: kerangka app kuliner `paket-umkm/app/` (branch `claude/pensive-clarke-yvhmzh`: IndexedDB, struk PNG/teks, cetak, buku kas, laporan, cadangan) + logika **Nota Laundry** (`paket-umkm/mini/src/apps/laundry.js`) dan **Hitung Tarif Laundry** (`tarif-laundry.js`) dari 45 apps.
- **Folder baru: `paket-umkm/laundry/`.**
- **Akses**: gerbang **Cloudflare Worker yang sudah ada** (`mini-apps.untungbersih.workers.dev`, `paket-umkm/mini/cf/worker.js`): aktivasi dengan nomor pesanan + email Scalev, maks 2 perangkat, reset mandiri 1x/30 hari. Ditambah paket baru `laundry`.
- **Sinkron (mode tim)**: lewat **Cloudflare Worker + D1** (bukan Supabase, bukan KV). Identitas = token aktivasi yang sama (nomor pesanan + perangkat). Pembeli cukup aktivasi 1x; **tanpa email OTP, tanpa SMTP**.
- **Nomor nota berawalan huruf per perangkat**: HP pertama `A-0001`, HP kedua `B-0001`. Tidak pernah kembar walau dua HP offline. HP pengganti dapat huruf berikutnya (C, D, …) supaya nomor lama tetap unik.
- **Anggaran nol**: tanpa domain, tetap di `workers.dev`, paket gratis Cloudflare. Panduan pembeli: kalau aktivasi/sinkron gagal di WiFi (ada WiFi yang memblokir workers.dev), pakai data seluler.
- **Ringan**:
  - Foto dikompres ±100 KB (lebar maks ±1000 px, JPEG).
  - Opsi hapus foto otomatis 30 hari setelah cucian diambil.
  - **Foto TIDAK ikut sinkron** (tetap di HP yang memotret).
  - Aplikasi bonus dimuat hanya saat dibuka.
- Nota & kabar ke pelanggan lewat **link WhatsApp berisi pesan siap kirim** (tanpa API WA berbayar).
- **Cadangan data**: ekspor 1 file → simpan ke Drive/WA; impor untuk pindah HP. Wajib ada, juga di mode tim.
- Cetak: lewat menu cetak/bagikan HP ke aplikasi printer thermal. Bluetooth langsung dari aplikasi: **tidak** di versi 1.

## INTI (aplikasi utama)
### 1. Kasir
- Layanan kiloan, satuan, paket, express (+biaya).
- **Tarif minimal** (contoh: di bawah 3 kg dihitung 3 kg).
- **Pembulatan timbangan baku** (contoh: naik ke 0,5 kg terdekat → 4,3 kg jadi 4,5 kg). Diset owner, tidak bisa diubah admin/karyawan.
- Diskon, ongkos antar-jemput, **DP / lunas / bayar nanti**, metode bayar (tunai, transfer, QRIS manual).
- **Nota WA + cetak.**

### 2. Anti tertukar
- Kode nota + **label** cucian (cetak/tulis di kantong).
- **Jumlah potong** per jenis saat terima.
- **Foto saat terima.**
- **Cek kondisi** saat terima (barang di saku, noda, luntur, robek). Tercatat dan ikut di nota.
- **Hitung ulang saat serah**: jumlah potong harus cocok sebelum status "Diambil".
- **Aturan ganti rugi tercetak di nota** (bisa diedit owner).

### 3. Status + kabar WA
- Diterima → Dicuci → Disetrika → Siap diambil → Diambil.
- Kabar WA **"siap diambil"** dengan satu ketukan.
- **Tanda terlambat** (lewat perkiraan selesai).

### 4. Anti kabur
- Daftar **belum lunas** dan **belum diambil**, terlama di atas.
- **Pengingat hari ke-3 / 7 / 30** dengan template WA yang makin tegas.
- **Aturan 30 hari** ("cucian tidak diambil lebih dari 30 hari bukan tanggung jawab laundry") tercetak di nota.

### 5. Karyawan
- **PIN** per orang; tiap transaksi tercatat siapa yang input.
- **Hak akses**: admin tidak bisa hapus nota, ubah harga/aturan, atau lihat laba.
- **Riwayat ubah/hapus** yang tidak bisa dihapus (siapa, kapan, sebelum–sesudah).
- **Setoran harian**: uang menurut aplikasi vs uang di laci, selisih tercatat.

### 6. Keuangan
- **Buku kas**: pemasukan otomatis dari nota, pengeluaran manual.
- **HPP per kg** (listrik, air, deterjen, pewangi, plastik, gas per bulan ÷ total kg).
- **Laba bersih** per bulan + **titik impas** ("perlu X kg lagi bulan ini untuk menutup biaya bulanan").
- **Laporan** harian/bulanan: omzet, kg masuk, layanan terlaris, pelanggan teratas.

### 7. Pelanggan + deposit
- Data pelanggan, riwayat, total belanja.
- **Deposit saldo**: isi saldo, dipotong saat bayar nota.

### 8. Pengaturan, cadangan, sinkron
- Profil laundry (nama, alamat, logo), daftar harga, aturan nota, template WA.
- Cadangan & pulihkan data.
- Sinkron 2 HP (mode tim); mode 1 HP tidak pernah menghubungi server setelah aktivasi.

## BONUS
### Fitur Pro (di dalam aplikasi, menu "Pro")
- **Langganan berkuota** (contoh: 30 kg/bulan Rp150rb; sisa kuota terlihat; kelebihan dihitung otomatis).
- **Komplain / cuci ulang**: dicatat per nota; biaya cuci ulang & ganti rugi masuk laporan sebagai kerugian.
- **Stok otomatis**: deterjen/pewangi/plastik berkurang dari kg masuk; peringatan hampir habis.
- **Absensi** masuk/pulang + rekap.
- **Daftar hitam** pelanggan (peringatan saat nama/WA diinput).
- **Pelanggan tidur** (>30 hari tidak datang) → WA promo satu ketukan.

### Alat (halaman terpisah, dimuat saat dibuka)
- Kalkulator harga & balik modal.
- Simulasi buka laundry.
- Poster daftar harga (dari daftar harga di aplikasi).
- S&K siap tempel.
- Kartu stamp (digital + cetak).

### PDF panduan 2 bagian
- **Bagian 1 – Buka laundry dari nol**: modal & mesin, lokasi, balik modal, izin dasar (NIB lewat OSS), harga awal.
- **Bagian 2 – Jalankan biar untung**: SOP terima–sortir–cuci–serah, harga per kg, tarif minimal, ganti rugi, komplain, langganan yang aman, promosi lokal, mengawasi karyawan.
- Tiap bab menunjuk fitur aplikasi yang menyelesaikannya.

### Di halaman jualan
Bonus ditampilkan **per tipe pembeli**:
- **"Mau buka laundry"**: simulasi buka laundry, kalkulator balik modal, PDF bagian 1, poster harga, S&K.
- **"Laundry sudah jalan"**: fitur Pro, kartu stamp, PDF bagian 2.

## Penjualan
- Produk baru di toko Scalev **miniapps**, ditaruh di bawah halaman "Usaha digital".
- Dua hook iklan: "Mau buka laundry?" dan "Laundry sudah jalan tapi untung gak kelihatan?".
- Setelah bayar: pembeli dapat link aktivasi + PDF.

## Cek nama "Laundry Beres" (17 Des 2026)
| Sumber | Hasil |
|---|---|
| Play Store (cari "laundry beres") | **Tidak ada** aplikasi bernama Laundry Beres. Yang muncul aplikasi kasir laundry lain (LaundryBos, Laundry Pintar, Indry, CuciKlik, dll). |
| Meta Ad Library (ID, "Laundry Beres") | **Tidak ada** halaman/iklan bernama Laundry Beres; hasil hanya pencocokan kata lepas (mis. "fifo laundry", iklan lain berkata "beres"). |
| Pencarian web | **Tidak ada** produk/aplikasi bernama Laundry Beres. Ada usaha laundry fisik "Vhera Laundry Express 3 jam Beres" (Yogyakarta), nama berbeda. |
| PDKI (merek) | **Dilewati atas keputusan pemilik.** Catatan teknis: Halaman pencarian PDKI tidak menampilkan hasil lewat alat baca otomatis; host diblokir dari sesi ini. **Pemilik perlu cek manual**: pdki-indonesia.dgip.go.id → Merek → kata kunci "laundry beres" dan "beres", kelas 9 (aplikasi) dan 37 (jasa laundry). |

**Nama cadangan** (kalau PDKI menunjukkan sudah terdaftar): *Nota Cuci Beres*, *CuciTertib*, *Laundry Tertib*. Ketiganya belum dicek; dicek hanya kalau dibutuhkan.

## Urutan kerja
Lihat [`rencana-laundry-beres.md`](rencana-laundry-beres.md): inti → bonus → PDF → halaman jualan → produk Scalev.
