# Rangkuman Proyek: Paket Mini Apps UMKM

---
## ⭐ UPDATE TERBARU (11 Des 2026): BACA INI DULU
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
1. **Pilih niche** (rekomendasi: penjual online).
2. Setelah niche dipilih, Claude menyusun ulang:
   - Daftar aplikasi
   - Harga satuan / bundle / resell
   - Desain fitur AI prompt

   Hasilnya ditulis di file ini untuk dicek **sebelum eksekusi**.
3. Repo: sesi Claude Code berikutnya bekerja di repo ANIMASI, branch sesinya sendiri. File UMKM lama ada di branch `claude/magical-meitner-n7wcug`.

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
