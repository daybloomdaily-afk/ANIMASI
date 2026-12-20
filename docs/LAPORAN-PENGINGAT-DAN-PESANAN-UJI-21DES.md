# Laporan: pesanan uji "tes malam" + bukti pengingat email (21 Des 2026, ±02.15 WIB)

Ditulis untuk pemilik dan untuk sesi chat lain. Tidak ada email yang dikirim dan tidak ada yang diubah saat menyusun laporan ini.
Data diambil dari API Scalev, KV Worker `mini-apps` (Cloudflare), dan kode `paket-umkm/mini/cf/worker.js`.

## 1. Pesanan uji "tes malam" = 261221EXMTOCV (hanya 1 pesanan)

- Malam itu (sejak 21 Des 01.00 WIB) hanya ada **1 pesanan baru**: **261221EXMTOCV** (DANA, `/promo`, dibuat 02.03 WIB, status menunggu bayar).
  Tidak ada pesanan kedua.
- Di form diketik nama **"tes malam"**, tapi di Scalev tersimpan **"Syarief Muhammad"**. Penyebabnya:
  Scalev mencocokkan email/WA dengan data pelanggan yang sudah ada (customer id 28293627, dibuat 12 Des 01.51 WIB lewat pesanan 261212LFQLUFU),
  lalu memakai **nama lama** dari data itu. Nama yang baru diketik tidak dipakai.
  Pelanggan yang sama juga punya pesanan 261219FDROWZE (Laundry Beres, DANA, sudah dibatalkan otomatis).
- Akibatnya:
  - **Penanda "Tes" tidak berlaku kalau pemilik menguji dengan email/WA sendiri.** Pesanan uji tetap dianggap pembeli asli:
    Worker akan mengirim pengingat (ke email pemilik sendiri), dan pesanan ikut terhitung di popup "orang checkout".
  - Pembeli asli yang membeli lagi dengan email/WA yang sama juga akan tetap memakai nama lamanya.
- Usulan: untuk uji, pakai **email lain** (misalnya email kedua) dan nama diawali "Tes".
  Pesanan 261221EXMTOCV bisa dibatalkan di Scalev, atau oleh Claude lewat API kalau pemilik minta.

Hasil uji pemilik: DANA langsung membuka aplikasi DANA. Belum diketahui apakah uji itu dibuka dari aplikasi IG/FB atau dari browser biasa,
karena event piksel `PesananDibuat_*` belum muncul di statistik Meta (biasanya telat beberapa jam). QRIS dan VA belum diuji.

## 2. Pengingat belum bayar: apa yang sebenarnya jalan

Pengingat WhatsApp di Scalev memang mati semua. Pengingat yang jalan hanya pengingat **email** dari Worker kita, bukan dari Scalev.

| Hal | Isi |
|---|---|
| Sistem pengirim | Worker Cloudflare `mini-apps`, fungsi `ingatkanPembeli` (`paket-umkm/mini/cf/worker.js`). Email dikirim lewat **Google Apps Script di Gmail toko** (secret `EMAIL_URL` + `EMAIL_KUNCI`, nama pengirim "Usaha Digital Id"). Resend tidak dipakai. |
| Jadwal pemeriksaan | Cron Worker tiap 5 menit (`*/5 * * * *`); yang dibaca 25 pesanan terbaru di Scalev. |
| Pengingat 1 | 1 jam setelah pesanan dibuat, untuk semua cara bayar. |
| Pengingat 2 (sejak deploy 20 Des malam, versi `06efe1da`) | QRIS: jam ke-24 (berhenti di jam ke-46). VA dan e-wallet: jam ke-20 (berhenti di jam ke-23,5), karena kodenya hangus di jam ke-24. |
| Yang dilewati | Pesanan lunas, nama diawali "Tes", pesanan tanpa link bayar, dan email yang sudah punya pesanan lunas. |
| Catatan "sudah terkirim" | KV `ig:<nomor pesanan>`. Isinya ditulis **hanya setelah** Apps Script membalas `ok` (artinya Gmail menerima perintah kirim). Sejak 20 Des malam isinya `tahap|waktu kirim`. |
| Salinan ke pemilik | Sejak 20 Des malam, setiap pengingat juga dikirim sebagai salinan ke email notif pemilik (judul "📨 Salinan pengingat …"). |
| Log Worker | **Tidak ada.** Log Cloudflare (observability) mati, dan Worker hanya mencatat kalau terjadi error. |

### Bukti untuk 261220KWGWLPA (QRIS, dibuat 20 Des 17.38 WIB)

- KV `ig:261220KWGWLPA = 1`, artinya **pengingat 1 sudah terkirim** (Apps Script membalas `ok`).
- Waktu tulisnya dihitung dari masa simpan KV (7 hari): ditulis **20 Des ±18.40 WIB**, yaitu 1 jam 2 menit setelah pesanan dibuat.
  Ini cocok dengan pemeriksaan cron pertama setelah lewat 1 jam.
- Pengingat 1 itu dikirim oleh kode lama (sebelum deploy 20 Des malam). Karena itu isinya hanya angka `1` tanpa jam, dan belum ada salinan ke pemilik.
- **Pengingat 2 belum waktunya.** Jadwalnya 21 Des ±17.38–17.43 WIB (jam ke-24).
- Bukti dari luar sistem kita: folder **Terkirim** di Gmail toko, cari `261220KWGWLPA`.
  Judul yang dicari: "Pesananmu belum dibayar · Mini Apps UMKM #261220KWGWLPA". Claude tidak punya akses ke Gmail itu.
- Yang tidak bisa dibuktikan: apakah email masuk ke **Kotak Masuk** atau ke **Spam** pembeli. Apps Script tidak memberi laporan pengiriman.

Kesimpulan terus terang: pengingat 1 jam **sudah jalan** (buktinya catatan KV yang hanya ditulis setelah Gmail menerima perintah kirim).
Pengingat kedua dengan jadwal baru **belum pernah terjadi sungguhan**. Log rinci belum ada.

### Pengingat yang akan terkirim otomatis kalau tidak dihentikan

| Pesanan | Kirim ke | Kapan (WIB) |
|---|---|---|
| 261221EXMTOCV (uji pemilik) | email pemilik sendiri | pengingat 1 ±03.05, 21 Des; pengingat 2 ±22.05, 21 Des |
| 261220KWGWLPA (QRIS) | pembeli | pengingat 2 ±17.40, 21 Des |
| 261220WICRSYD (VA BCA) | pembeli | pengingat 2 ±18.05, 21 Des |

Pemilik meminta "jangan kirim email ke pembeli sebelum saya setuju". Sistem ini berjalan otomatis dan sudah jalan sejak 15 Des.
**Keputusan pemilik (21 Des): pengingat dibiarkan jalan.** Catatan awal: biarkan jalan, atau dihentikan sementara? Cara menghentikan: menambah variabel `PENGINGAT_MATI=1` di Worker
plus satu baris pengecekan di kode, lalu deploy. Notifikasi ke pemilik tetap jalan.

### Usulan paling sederhana untuk bukti ke depan (belum dikerjakan)

1. **Nyalakan log Cloudflare**: tambah `[observability] enabled = true` di `wrangler.toml`, dan tulis 1 baris log tiap pengingat
   (nomor pesanan, tahap, berhasil/gagal, tanpa email pembeli). Log bisa dibaca di dashboard Cloudflare → Workers → mini-apps → Logs.
2. **Salinan ke pemilik** (sudah aktif sejak 20 Des malam): setiap pengingat menghasilkan email "📨 Salinan pengingat …" di kotak masuk notif pemilik.
3. Cek folder **Terkirim** Gmail toko untuk pengingat yang dikirim sebelum 20 Des malam.
