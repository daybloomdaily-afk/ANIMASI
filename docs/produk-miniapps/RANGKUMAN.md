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

## Langkah berikutnya
1. Pemilik setujui/koreksi desain di atas (harga, isi aplikasi, isi PDF, aplikasi bonus).
2. Tulis design doc → rencana kerja (skill writing-plans) → bangun aplikasi, PDF, halaman.
3. Paralel (quick win): follow up WA 8 order pending di toko miniapps.
4. Opsional: cek nama "Dapur Cuan" di pdki-indonesia.dgip.go.id (ada kompetitor pakai nama sama).

## Catatan teknis
- Scalev API & Meta Ads tersambung lewat proxy. Ad account: 2602070450000698.
- Apify web-fetch bisa baca Play Store (tiap panggilan kadang perlu izin pemilik).
- Claude in Chrome tidak tersedia di sesi cloud.
