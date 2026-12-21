# Riset Meta Ads Library — 5 Ide AI Mini App

- Tanggal riset: 2026-12-21 (umur iklan dihitung dari tanggal ini)
- Sumber: Meta Ads Library (Claude in Chrome), landing page dibuka read-only
- Tidak ada login, isi/submit form, klik beli/daftar, atau CAPTCHA
- Data mentah, bukan kesimpulan

## Cara baca

- `iklan aktif` = angka "~N hasil" di halaman page, filter negara ID. Bomi, Eternah, Zikrly pakai filter semua negara (ALL).
- `umur iklan tertua` dan `"[N] ads use" terbesar` = dari semua kartu iklan aktif di page. PNS PRO hanya terbaca 99 dari ~120 iklan.
- Angka dalam kurung setelah nama advertiser = umur iklan target (hari). Hampir semua iklan target mulai tayang 20 Des 2026 (umur 1 hari).
- `tidak ketemu` = data tidak tersedia; tidak ditebak.

---

### Ide 1 — AI rencana belajar SKD CPNS sampai hari tes

| advertiser | iklan aktif | umur iklan tertua (hari) | "[N] ads use" terbesar | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| PNS PRO (1) | ~120 | 26 | 2 | sales page + form order QRIS (bisnisdok.com/pnspro) | Rp39rb / 69rb / 99rb | STATIS (3 ebook PDF) + app tryout CAT | "Pendaftaran CPNS 2026 ditutup 21 Desember. Setelah berkas beres, yang nentuin lolos tinggal satu: persiapan SKD." |
| Digitallis Akademi (1) | ~3 | 1 | 1 | sales page (digitalisakademi.shopkonvert.com) | Rp33rb (harga coret 50rb) | STATIS: ebook 80 hlm, diagnosis subtes dari nilai tryout + jadwal 3/7 minggu + prompt "Mentor SKD AI" | hook iklan target tidak tampil (impresi rendah). Iklan lain di page: "Sudah belajar SKD berbulan-bulan, tapi nilai TWK/TIU/TKP masih segitu-segitu saja?" |
| CPNS Easy (1) | ~3 | 1 | 1 | sales page (ryandigital.orderhero.id/page/rapor-comeback-skd) | Rp79rb/6 bln, Rp99rb/12 bln | AI-APP: input skor SKD 2024 → AI hitung selisih per subtes + prioritas + jadwal mingguan (pakai 1 dari 10 jatah AI) | "Skor SKD kemarin kurang di mana?" |
| Tryout ASN Indonesia (1) | ~6 | 1 | 2 | sales page (tryoutasn.myscalev.com/premium-skd) | Rp59rb/12 bln (harga coret 99rb) | app tryout + AI Tutor + ebook. Rencana personal tidak ketemu di LP | "Premium Rp99.000? Dengan kode CPNS27 jadi Rp59.000 untuk 12 bulan." |
| Jadiasn (4) | ~20 | 16 | 2 | halaman checkout (jadiasnofficial.myscalev.com/beli-super-intensif) | Rp159rb/3 bln, Rp209rb/1 th | app bimbel: video, live Zoom, tryout, "Tanya AI" 3x/hari, fitur Dibimbing 14 tahap | "Pendaftaran Bimbel CPNS 2026 JadiASN dibuka 🔥 Kisi-kisi SKD 2026 sudah berubah" |

**Format gap ID:**
- "rencana belajar SKD" (~140 hasil): Easy Class / Mahir ASN — app, "Rencana Belajar 7 Hari sesuai hasil tryout", Rp77rb/1 th, ±37 iklan (contoh ID 1167868065907861, LP easylanguageofficial.com/app-mahir-asn-...). Kata "AI" tidak muncul di iklan.
- "jadwal belajar CPNS personal" (~4 hasil): Digicode ID — "AI CPNS Mentor… personalized learning roadmap" (ID 1618334099612637).

**Format gap EN:** tidak diminta.

**Catatan penting:**
- Menurut iklan warstek_com, jadwal SKD 2–21 Feb 2027.
- Rapor SKD (CPNS Easy) = input skor → jadwal belajar, basis skor SKD 2024, bukan tanggal tes.

---

### Ide 2 — AI rencana kegiatan anak 30 hari dari barang di rumah

| advertiser | iklan aktif | umur iklan tertua (hari) | "[N] ads use" terbesar | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| Parentia (1) | ~250 | 105 | 2 | sales page (parentia.id/kurikulum-internasional-dari-rumah) | Rp99rb lifetime (harga coret 199rb) | webapp perpustakaan konten: 6 kurikulum, 600+ worksheet, misi harian sesuai usia. Bukan AI | "Tiap aku masak, HP harus keluar duluan sebelum kompornya nyala." |
| Digital Rich Academy (1) | ~4 | 1 | 1 | sales page (rajabrich.orderhero.id/page/montessori-laci-dapur) | Rp99rb | APP form → personal: kalender main 30 hari dari usia (bulan), tema, barang dapur yang dicentang + 3 PDF. Kata "AI" tidak tertulis | "Ada satu hal yang bedain sore yang tenang sama sore yang penuh tangisan soal HP." |
| Detoks Gadget 21 Hari (11) | ~5 | 11 | 1 | sales page (premiumdigital.orderhero.id/page/detoks-gadget) | Rp97rb | AI-APP: 8 pertanyaan → AI susun rencana 21 hari + kegiatan pengganti dari barang di rumah + 3 PDF | "Makin cepat HP direbut, makin cepat HP balik lagi ke tangan anak!" |
| Digi.smart | tidak ketemu (iklan tidak ada di Galeri, page 0 iklan aktif) | – | – | – | – | – | – |
| Bomi (US) (1) | ~8 (ALL) | 6 | 1 | landing page → download app (bomi-app.pages.dev) | langganan tahunan (trial 7 hari) / bulanan / mingguan. Nominal tidak ketemu | app iOS/Android: 1 kegiatan/hari sesuai usia, minat, waktu, ruang. Kata "AI" tidak tertulis | "Less "what should we do?" More time doing it together." |

**Format gap ID:**
- "aplikasi kegiatan anak" (~140 hasil): tidak ketemu.
- "ide main anak AI" (~13 hasil): tidak ketemu (isinya kelas coding/AI anak).

**Format gap EN:**
- "AI toddler activity plan" (US): 0 hasil.
- "toddler activities app" (US, ~85 hasil): tidak ketemu planner AI. Ada cerita pengantar tidur personal (littlelambbedtimeofficial).

**Catatan penting:**
- Montessori Laci Dapur hampir identik dengan input Ide 2 (usia + barang rumah → 30 hari).
- Laci Dapur & Detoks Gadget sama-sama di orderhero, sama-sama angle "masak/kompor + HP".

---

### Ide 3 — AI deskripsi rapor & catatan wali kelas

| advertiser | iklan aktif | umur iklan tertua (hari) | "[N] ads use" terbesar | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| Serba digital (8) | ~330 | 8 | 1 | sales page + form order (bantuberes.com/leger-nilai-cetak-rapor-pro) | Rp98rb sekali bayar, upsell "Rapor AI Pro" +45rb | template Google Sheets + AI memakai API key milik user sendiri | "DESKRIPSI RAPOR MASIH DITULIS SATU-SATU? 😩" |
| Kreatifal digital | tidak ketemu (iklan tidak ada di Galeri, page 0 iklan aktif) | – | – | – | – | – | – |
| Upgradeskill.id (5) | ~5 | 5 | 1 | sales page (belajardisini.myscalev.com/appkita) | Rp50rb promo (naik ke 99rb setelah 31 Des) | STATIS: panduan + prompt AI bikin aplikasi sendiri. Bukan generator rapor | "Bapak, Ibu guru, masih ngerjain rapor dan absensi di Excel yang berantakan?" |
| KapurBiru.id (2) | ~13 | 69 | 2 | sales page (cek.kapurbiru.id) | Rp99rb (naik ke 149rb setelah 31 Des) | app perangkat ajar (ATP s/d rapor), "bahan deskripsi rapor, rekap siap salin ke e-Rapor". Kata "AI" tidak tertulis | "Guru pusing bukan karena ngajarnya. Tapi administrasinya." |

**Format gap ID:**
- "generator deskripsi rapor": 0 hasil.
- "deskripsi rapor" (~48 hasil): pemain AI hanya Serba digital "Rapor AI Pro" (input nilai + TP → AI susun draf, ID 1433530248770265). Sisanya Excel otomatis: Lariss digital11 (Rp100rb), Clever Sheets.id, Sahabat guru.

**Format gap EN:** tidak diminta.

**Catatan penting:**
- Produk Serba digital = AI beneran via Google Sheets + API key pembeli sendiri, Rp98rb.
- FAQ-nya menyebut produk terpisah "Deskripsi Rapor Pro" yang berbasis rumus tetap.

---

### Ide 4 — AI hitung HPP & harga jual per kanal untuk UMKM kuliner

| advertiser | iklan aktif | umur iklan tertua (hari) | "[N] ads use" terbesar | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| Kelas UMKM Online (iklan target tidak ada di Galeri) | ~79 | 8 | 2 | sales page (zaftech.id/spkalkulaku) | Rp99rb sekali bayar | web app kalkulator HPP (KalkuLaku), bonus FotoLaku AI. Hitung HPP tanpa AI | "Barista disuruh update Excel HPP? Rumusnya malah kehapus." |
| Template Pintar (1) | ~93 | 36 | 1 | lynk.id (lynk.id/naway/6legg04xm5my) | Rp79rb (harga coret 149rb) | kalkulator web + PDF panduan 7 hlm | "Kalkulator HPP & Harga Jual Makanan untuk warung, katering, kue, minuman & frozen food" |
| Paket Lengkap Usaha | tidak ketemu (iklan tidak ada di Galeri, page 0 iklan aktif) | – | – | – | – | – | – |
| Rinciin (4) | ~1 | 4 | 1 | web, "coba gratis, daftar pakai nomor WA" (rinciin.com) | harga berbayar tidak ketemu | web + app HP (SaaS) | "Website Hitung Cepat Harga Jual Online Food" |
| Cookinian (iklan target tidak ada di Galeri) | ~1 | 1 | 1 | sales page (fierlab.com/cookinian) | Rp99rb lifetime | AI-APP: "6 AI" (analis pasar, chef R&D, akuntan) + HPP + proyeksi + foto + kasir | "Dicari 6 karyawan buat dapur brownies PO rumahan — gaji Rp0/bulan." |

**Format gap ID / EN:** tidak dijalankan (tidak ada kata kunci yang diminta).

**Catatan penting:**
- Harga per kanal + potongan komisi sudah dihitung: KalkuLaku (GoFood/Grab/ShopeeFood), Template Pintar (GoFood/Grab/ShopeeFood), Rinciin (ShopeeFood/GrabFood/GoFood/Maxim + voucher/campaign). Cookinian: hitungan komisi ojol tidak ketemu di LP.
- Segmen yang disebut LP: kopi/minuman (KalkuLaku), warung/katering/kue/frozen food (Template Pintar), brownies PO (Cookinian).

---

### Ide 5 — AI target Ramadhan personal (jadwal khatam & hafalan 30 hari)

| advertiser | iklan aktif | umur iklan tertua (hari) | "[N] ads use" terbesar | funnel | harga | format | hook |
|---|---|---|---|---|---|---|---|
| Nusalamify (3) | ~5 | 4 | 2 | sales page (nusalamify.myscalev.com) | Rp79rb (harga coret 150rb) | STATIS: template Google Sheets 6 halaman (habit, target khatam, hutang puasa) | "Ramadhan sebentar lagi. Persiapan ibadahmu udah sampai mana?" |
| Lifetime Digital Art | tidak ketemu (page 0 iklan, termasuk filter semua status & semua negara) | – | – | – | – | – | – |
| Ngerti Kerja | tidak ketemu (iklan tidak ada di Galeri, page 0 iklan aktif) | – | – | – | – | – | – |
| Eternah (US) (1) | ~25 (ALL) | 2 | 2 | kuis gratis → toko (ramadanplanner.com/plan) | harga tidak ketemu | kuis personal gratis (30 hari / 10 malam terakhir). Produk utama planner cetak fisik (kirim 1–5 hari, "13,000+ sold") + versi PDF. Kata "AI" tidak tertulis | "Answer a few questions about your days, your prayers and your goals, and get a Ramadan plan made just for you." |
| Zikrly (US) (1) | ~11 (ALL) | 1 | 1 | sales page (zikrly.com/complete-ramadan-kit) | $47 (harga coret $147, kode NEWYEAR) | STATIS: 5 PDF fillable/printable, total 200 hlm | "What if Ramadan lasts 29 days?" |

**Format gap ID:**
- "jadwal khatam Quran" (~7 hasil): tidak ketemu (pesantren, umroh, les).
- "Ramadhan planner" (~55 hasil): tidak ketemu AI-APP. Pemain: Nusalamify, Muslim Produktive Lab, syariahfair.id.

**Format gap EN:**
- "personalized Ramadan plan" (US): 0 hasil.
- Yang personal hanya kuis gratis Eternah.

**Catatan penting:**
- Klaim Lifetime Digital Art "tayang sejak Feb 2026" tidak bisa diverifikasi (iklan & page kosong di Galeri).
- LP Eternah per 21 Des 2026: "Ramadan is about 48 days away".
