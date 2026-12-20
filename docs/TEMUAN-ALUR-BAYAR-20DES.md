# Temuan alur bayar /promo & /laundry-beres (20 Des 2026)

**Status 20 Des (malam): usulan 4 dan 1 sudah dikerjakan (disetujui pemilik). Usulan 2 dan 3 belum.**
- Usulan 4: `phone:waN` di `landing/src-bos.html`, `landing/src.html`, `landing-laundry/src.html`, ditambah tes nomor WA.
  Tes 28/28 lulus di kedua halaman, keduanya sudah dikirim ke Scalev, dan di halaman live dicek berisi `phone:waN`.
  Nomor di pesanan 261220WICRSYD dirapikan lewat API (`PATCH /v3/orders/{id}` `customer_phone`): `888…` menjadi `62888…`, status dan link bayar tidak berubah.
- Usulan 1: Worker `ingatkanPembeli`. Pengingat kedua untuk QRIS dikirim di jam ke-24 (berhenti di jam ke-46);
  untuk VA dan e-wallet di jam ke-20 (berhenti di jam ke-23,5). KV `ig:<pesanan>` sekarang berisi `tahap|waktu kirim`
  (tanda lama yang hanya berisi angka tetap terbaca). Setiap pengingat juga dikirimi **salinan ke email notif pemilik**
  (sebagai email terpisah, karena Apps Script belum mendukung BCC).
  Tes baru `paket-umkm/mini/tes/pengingat.mjs`: 9/9 lulus.
  Tes lama `tes-worker.js` hasilnya 14 lulus / 33 gagal, **sama persis dengan kode sebelum diubah**: Worker lokal tidak bisa
  menghubungi Scalev tiruan di sandbox ini ("Network connection lost"). Jadi itu masalah lingkungan tes, bukan akibat perubahan ini.
  Deploy Worker versi `06efe1da-cad5-43a7-9730-131c30208e7b`. Kalau perlu dikembalikan:
  `npx wrangler@4 rollback 30006251-2361-4f87-a09a-344f2a4b64fb`.
  Setelah deploy, KV situs masih berisi 50 mp4 + 7 PDF; `/aktivasi` dan `/statistik` merespons 200, `/laundry/` 401 tanpa cookie (benar).

- Usulan 3 (dikerjakan 20 Des malam, kedua halaman sudah tayang):
  - **a.** Jenis browser `BR` = `fb` / `ig` / `biasa` dibaca dari user agent (FBAN/FBAV/FB_IAB, atau Instagram).
    Dicatat sebagai **event terpisah per browser** supaya angkanya bisa langsung dibaca di statistik piksel:
    `PesananDibuat_fb|ig|biasa`, `LanjutBayar_*`, `CadanganBayarMuncul_*`, `KlikCadanganBayar_*`.
    Event `PesananDibuat` dan `LanjutBayar` yang lama tetap ada, kini dengan parameter `browser`.
    Jenis browser **tidak bisa** ditulis ke catatan pesanan Scalev dari halaman, karena `createOrder` tidak punya kolom catatan.
    Kalau tetap diperlukan, harus lewat Worker (halaman mengirim nomor pesanan + jenis browser, lalu Worker menulis tag pesanan lewat API).
  - **b.** Tombol cadangan **"Buka halaman pembayaran"** (`target=_top`) muncul 3 detik setelah pesanan dibuat,
    kalau halaman belum pindah.
  - **c.** Di browser FB/IG, kalau cara bayar yang dipilih e-wallet, teks di bawah pilihan bayar diganti petunjuk:
    pilih QRIS/VA, atau buka lewat menu ⋯ → "Buka di browser". DANA tetap jadi pilihan pertama (tidak diubah).
  - Tes: `/promo` 33/33, `/laundry-beres` 32/32 (tombol cadangan, petunjuk Instagram, event `_ig`).
    Pratinjau: `paket-umkm/landing/preview-usulan3-20des.jpg`.
  - Belum diubah: `landing/src.html` (versi lama, tidak tayang).
  - **d. Uji di HP (pemilik):**
    1. Kirim link `https://miniapps.myscalev.com/promo` ke diri sendiri lewat DM Instagram, lalu buka dari aplikasi Instagram.
       Ulangi lewat Messenger/Facebook.
    2. Pastikan muncul teks "Kamu membuka halaman ini dari aplikasi Instagram/Facebook…" di bawah pilihan cara bayar.
    3. Pesan dengan nama diawali **"Tes"** (agar tidak diingatkan Worker dan tidak dihitung), pilih **DANA**.
       Catat: apakah aplikasi DANA terbuka, atau tertahan di halaman DOKU?
    4. Ulangi dengan **QRIS** dan **VA**: apakah halaman QR/nomor VA tampil?
    5. Kirim hasilnya (screenshot) ke Claude. Pesanan "Tes" bisa dibatalkan di Scalev sesudahnya.
  - **e.** Masih perlu ditanyakan ke support Scalev: kenapa event `PaymentPageView` di halaman bayar tidak masuk ke piksel.

Bagian di bawah ini adalah laporan awal sebelum perubahan.
Sumber data: API Scalev (14 pesanan terakhir), KV Worker `mini-apps`, statistik piksel Meta 1486442350310288, dan kode di repo.

---

## 1. Pengingat email 1 jam & 24 jam

**Dikirim dari mana:** bukan dari Scalev. Pengirimnya Worker Cloudflare `mini-apps` (`paket-umkm/mini/cf/worker.js`, fungsi `ingatkanPembeli`).
Worker berjalan otomatis tiap 5 menit, membaca 25 pesanan terbaru di Scalev, lalu mengirim email lewat **Google Apps Script di Gmail toko**
(secret `EMAIL_URL`, pengirim bernama "Usaha Digital Id"; lihat `apps-script-email.gs`).
Itu sebabnya di Scalev hanya tampak 1 email per pesanan, yaitu email "menunggu dibayar" yang dikirim Scalev sendiri.

**Bukti terkirim:** Worker menyimpan tanda `ig:<nomor pesanan>` di KV **hanya setelah** Apps Script membalas `ok`
(artinya Gmail sudah menerima perintah kirim). Isi tanda saat ini:

| Pesanan | Tanda | Arti |
|---|---|---|
| 261220KWGWLPA | 1 | pengingat 1 jam terkirim; pengingat 24 jam belum waktunya (pesanan dibuat 20 Des 10:38 UTC) |
| 261214HOKIFRC | 2 | pengingat 1 jam dan 24 jam terkirim |
| 261214XZSJWLL, 261215TUMXZJM, 261215DTOHYEZ, 261214USELXJH, 261213KZOZQVY | 2 | keduanya terkirim |
| 261220WICRSYD | ada | pengingat 1 jam terkirim |
| 261213IKPBFCT | tidak ada | pesanan dibuat sebelum fitur pengingat aktif (15 Des 06:15 UTC) |

Bukti akhir ada di folder **Terkirim** Gmail toko: cari nomor pesanannya.
Worker tidak menyimpan log keberhasilan, dan tidak ada bukti apakah email itu masuk ke Kotak Masuk atau ke Spam pembeli.

**Masalah yang ditemukan: pengingat 24 jam terlambat untuk VA dan e-wallet.** Batas waktu bayar tiap cara bayar berbeda:

| Cara bayar | Hangus setelah | Contoh |
|---|---|---|
| QRIS | 48 jam | 261220KWGWLPA |
| VA BRI/Mandiri (DOKU) | 24 jam | 261214USELXJH |
| VA BCA (Singapay) | 24 jam | 261220WICRSYD |
| DANA | 24 jam, lalu pesanan otomatis dibatalkan | 261219FDROWZE dibatalkan tepat 24 jam setelah dibuat |

Pengingat kedua dikirim saat umur pesanan 24 jam lebih. Untuk VA dan e-wallet, kodenya **sudah hangus** saat email itu sampai,
padahal judul emailnya "kode bayar segera hangus". Contoh: 261214USELXJH (VA BRI) mendapat pengingat kedua setelah VA-nya hangus.

**Usulan 1:**
- a. Jadwal pengingat kedua mengikuti cara bayar: **QRIS** tetap di jam ke-24; **VA dan e-wallet** di jam ke-**20** (4 jam sebelum hangus).
  Pesanan yang sudah lewat batas hangus tidak dikirimi pengingat lagi.
- b. Bukti tercatat: Worker menyimpan waktu kirim di KV (bukan hanya angka 1/2), dan menambah BCC ke email notif pemilik,
  supaya setiap pengingat bisa dicek tanpa membuka Gmail toko.

## 2. Empat pesanan QRIS tanpa Payment Reference ID

Pesanannya: 261214XZSJWLL, 261214HOKIFRC, 261215TUMXZJM, 261215DTOHYEZ.

**Temuan:**
- Keempatnya **tetap punya kode QR** (`qr_content`, nominal Rp99.000, referensi = nomor pesanan, berlaku 48 jam).
  Jadi pembeli sebenarnya bisa memindai QR-nya.
- Yang tidak ada: `pg_reference_id`, `expired_at`, `fee`, `scalev_fee`, `doku_split_rule_id`, dan `doku_subaccount_id`.
  Pesanan QRIS sebelumnya (13 Des) dan sesudahnya (20 Des) punya semua kolom itu.
- Keempatnya dibuat pada rentang waktu yang sama: **14 Des 15:57 sampai 14 Des 23:58 UTC**. Di luar rentang itu tidak ada kasus serupa.
- Pemanggilan `createOrder` di halaman kita tidak berubah di sekitar waktu itu (dicek di commit 3ec8aaf, b778d6f, 3ab18e8, cb344b2).
  Jadi penyebabnya kemungkinan besar di sisi Scalev/DOKU: pembuatan QR lewat jalur lain, tanpa *split rule*.
  Ini dugaan; saya tidak bisa melihat sistem Scalev.
- Risikonya: kalau ada yang membayar QR seperti itu, belum pasti Scalev bisa mencocokkan pembayarannya ke pesanan.
  Kebetulan keempatnya tidak dibayar, dan QR-nya sudah hangus sejak 16–17 Des.

**Usulan 2:**
- a. Lapor ke support Scalev dengan keempat nomor pesanan itu.
  Tanyakan kenapa `pg_reference_id` dan *split rule* kosong, dan apakah pembayaran ke QR seperti itu tetap tercatat otomatis.
- b. Tambahkan pemeriksaan otomatis di Worker: kalau ada pesanan QRIS baru tanpa `pg_reference_id`, pemilik langsung dikirimi email.

## 3. Apakah pembeli selalu sampai ke halaman QR/VA (termasuk browser dalam aplikasi FB/IG)

**Yang terbukti:**
- Di piksel, **PesananDibuat = LanjutBayar** (19 Des: 2 = 2, 20 Des: 2 = 2).
  Artinya setelah pesanan dibuat, perintah pindah ke halaman bayar selalu dijalankan.
- 1 pembeli dari iklan FB (ada `fbc`) berhasil membayar lewat DANA (261220JFWWYBJ).

**Yang belum bisa dibuktikan:**
- Apakah halaman bayar benar-benar terbuka. Event `PaymentPageView` sudah diatur di toko Scalev, tapi **jumlahnya 0** di piksel,
  termasuk untuk pesanan QRIS/VA yang pasti melewati halaman bayar Scalev.
  Jadi event ini tidak terkirim, dan tidak bisa dipakai sebagai bukti.
- Jenis browser pembeli tidak tercatat di mana pun: halaman tidak mendeteksi browser dalam aplikasi FB/IG, dan Scalev tidak menyimpan user agent.
- Ada 1 `ErrorCheckout` pada 19 Des. Alasannya tersimpan sebagai parameter event, dan tidak terlihat di statistik.

**Titik rawan menurut kode:**
- Pembayaran DANA/ShopeePay membuka halaman DOKU, lalu DOKU mencoba membuka aplikasi e-wallet.
  Browser dalam aplikasi FB/IG sering memblokir pembukaan aplikasi lain. Kalau itu terjadi, pembeli bisa tertahan di halaman DOKU.
- QRIS dan VA lebih aman, karena hanya membuka halaman Scalev biasa.
- Kalau pindah halaman gagal, tidak ada tombol cadangan. Pembeli hanya melihat teks "Membuka halaman pembayaran…".

**Usulan 3:**
- a. Catat jenis browser (`fb` / `ig` / `biasa`) sebagai parameter di event PesananDibuat dan LanjutBayar, juga di catatan pesanan Scalev,
  supaya ada data tingkat lunas per jenis browser.
- b. Tambahkan tombol cadangan **"Buka halaman pembayaran"** yang muncul 3 detik setelah pesanan dibuat, kalau halaman belum pindah.
- c. Kalau pembeli memakai browser dalam aplikasi FB/IG, tampilkan petunjuk singkat:
  pilih QRIS/VA, atau buka halaman lewat menu ⋯ → "Buka di browser".
- d. Uji langsung di HP oleh pemilik: buka link LP dari aplikasi FB dan IG, lalu buat pesanan bernama "Tes …" untuk DANA, QRIS, dan VA.
  Saya tidak bisa meniru browser dalam aplikasi FB/IG dari sini.
- e. Cari tahu ke Scalev kenapa `PaymentPageView` tidak masuk ke piksel.

## 4. Nomor WA "888…" tersimpan tanpa 62

**Penyebab (pasti):** form memeriksa nomor yang sudah dirapikan (`normWa`, yang mengubah `8…` dan `08…` menjadi `628…`),
tetapi yang **dikirim ke Scalev adalah nomor mentah**: `createOrder({customer:{name:nama, phone:wa, email}})`, padahal seharusnya `waN`.
- Kalau pembeli mengetik `08…`, Scalev merapikannya sendiri menjadi `628…`, jadi selama ini tampak normal.
- Kalau pembeli mengetik `8…` tanpa 0, form meloloskannya (karena dicek setelah dirapikan), tapi Scalev menyimpan `8…` apa adanya.
  Contoh: **261220WICRSYD** (dibuat 20 Des).
- Kode yang sama ada di tiga tempat: `paket-umkm/landing/src-bos.html`, `paket-umkm/landing/src.html`,
  dan `paket-umkm/landing-laundry/src.html`, termasuk halaman yang sedang tayang (`dist/landing.html`).
- Aktivasi member tidak terganggu, karena `normHp` di Worker juga menerima `8…`.
  Tapi WA follow-up Scalev dan tautan wa.me di email notif pemilik akan memakai nomor tanpa 62.

**Usulan 4:**
- a. Ganti `phone:wa` menjadi `phone:waN` di ketiga file, lalu build, tes, dan kirim ulang kedua halaman
  (perintahnya ada di `docs/KONSEP-LP-19DES.md`).
- b. Rapikan nomor di pesanan 261220WICRSYD menjadi `62…`. Bisa dilakukan manual di Scalev, atau oleh saya lewat API kalau diizinkan.

---

### Ringkasan prioritas

| # | Dampak | Usulan | Siapa |
|---|---|---|---|
| 4 | WA pembeli tidak bisa dihubungi | ganti ke `phone:waN` lalu kirim ulang halaman | saya |
| 1 | pengingat VA/e-wallet datang setelah hangus | jadwal per cara bayar + bukti kirim | saya (Worker) |
| 3 | belum tahu berapa pembeli tertahan di browser FB/IG | catat jenis browser + tombol cadangan + uji di HP | saya + pemilik (uji) |
| 2 | QR tanpa referensi (sisi Scalev) | lapor Scalev + pemeriksaan otomatis | pemilik (lapor) + saya |
