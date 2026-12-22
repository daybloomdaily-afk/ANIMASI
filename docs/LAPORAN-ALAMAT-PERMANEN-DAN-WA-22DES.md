# Alamat permanen + nomor WA baru — 45 Apps & Laundry Beres (22 Des 2026)

## URL final
**https://usaha-digital-app.pages.dev**: satu alamat untuk kedua produk.
- `usahadigital.pages.dev` **sudah dipakai orang lain** (situsnya aktif), jadi dipakai nama cadangan `usaha-digital-app`, sesuai instruksi.
- Proyek Pages `usaha-digital-app` meneruskan semua request ke Worker `mini-apps` lewat service binding (`paket-umkm/mini/cf-pages/_worker.js`). Tidak ada panggilan ke workers.dev.
- **Nama ini jangan diubah lagi**, karena data di HP pembeli terikat ke alamatnya.
- Link per produk di alamat baru:
  - 45 Apps Satuan: https://usaha-digital-app.pages.dev/m/s-qkt45srr7rmq/
  - Pakai Sendiri: https://usaha-digital-app.pages.dev/m/p-p2treze33838/
  - Resell: https://usaha-digital-app.pages.dev/m/r-avrpxdzxw52s/
  - Laundry Beres: https://usaha-digital-app.pages.dev/laundry/
- Alamat lama `mini-apps.untungbersih.workers.dev` tetap jalan, dan pembeli lama tidak dialihkan.
- Alamat uji `mini-apps-uji.pages.dev` masih ada. Boleh dihapus kapan saja, karena tidak dipakai pembeli.

## A. Nomor WA: 082292033555 → 085166662517 (wa.me/6285166662517) — SUDAH TAYANG
Semua format (08…, 62…, +62, wa.me, dengan spasi/strip/titik) dicari di `paket-umkm`. Nomor lama hanya ada di **satu sumber**: `mini/src/merek.js`.
Isinya disalin oleh build ke file-file berikut, **1 nomor per file**:

| File | Jumlah diganti |
|---|---|
| `mini/src/merek.js` (sumber) | 1 |
| 45 aplikasi `mini/dist/<app>.html` | 45 (1 per file) |
| `mini/dist/index.html` (beranda) | 1 |
| `mini/dist/demo-kasir.html` (demo) | 1 |
| `landing/dist/landing.html` (/promo, demo tertanam) | 1. **Belum dikirim ke Scalev** |
| **Total** | **49 di 49 file** |

Yang diperiksa dan **tidak** berisi nomor lama:
- halaman aktivasi (sudah 0851-6666-2517);
- Laundry Beres (tidak ada nomor);
- email dari Worker (tidak ada nomor);
- 7 PDF panduan/bonus (teks PDF dicek);
- halaman /promo dan /laundry-beres (sudah nomor baru).

Catatan: `KONSEP-MEMBER.md` (catatan lama) masih menyebut nomor lama. Bukan file aplikasi, jadi tidak diubah.

- **Versi cache naik otomatis**: `mini-e822052ffb` → `mini-fb2b52245c`. HP pembeli lama mengambil versi baru saat online. Data (penyimpanan browser) tidak disentuh.
- **Deploy:** 48 file diunggah ke KV situs dengan kunci baru, lalu manifest diperbarui. `worker.js` tidak berubah. **KV tetap 50 mp4 + 7 PDF.**
  - Sebelum deploy, `dist` repo dicocokkan dengan live: 177 file sama.
  - Sesudah deploy: 0 beda.
- **Tes:** `tes.js` 46/46, `tes-merek.js` lulus, `tes-demo.js` 80/80, `tes/demo-worker.mjs` lulus, `tes/pengingat.mjs` lulus, checkout /promo `landing/tes.js` 33/33.

### Temuan + perbaikan: Laundry Beres macet "Memuat…" saat offline (bug lama) — SUDAH TAYANG
Uji offline di alamat baru menemukan bug yang **sudah ada sejak 17 Des, di alamat lama juga**. Bug ini bukan akibat alamat Pages.
- **Penyebab:** di `laundry/sw.js`, aturan "selalu ke server" untuk `/laundry/sinkron` juga menangkap file aplikasi `/laundry/sinkron.js`.
  File itu tidak pernah diambil dari cache, jadi saat offline aplikasi berhenti di layar "Memuat…".
  Tes lokal tidak menangkapnya karena menyajikan aplikasi di `/`, bukan di `/laundry/`.
- **Perbaikan** (1 baris): jalur dicocokkan persis. Versi cache dinaikkan ke `lb-2026-12-22a`.
- Tes Laundry: 30/30 lulus. Data (IndexedDB) tidak disentuh. Yang di-deploy hanya `laundry/sw.js`.

## B. Hasil uji alamat permanen — 32/32 lulus
`ALAMAT=https://usaha-digital-app.pages.dev node paket-umkm/mini/tes/uji-alamat-pages.js`
- Semua request ke `*.workers.dev` diblokir.
- Data uji: 2 pesanan palsu sementara (email `@contoh.invalid`) langsung di KV aktivasi, tanpa Scalev dan tanpa data pembeli. Sesudah uji dihapus (KV 404, D1 0 baris).
- Formulir pembeli hanya mengirim email + WA. Karena itu di uji, nomor pesanan palsu ditambahkan ke kiriman aktivasi (jalur yang sudah ada di Worker).

**45 Apps:**
- Tanpa login → 401 + halaman aktivasi. Aktivasi berhasil. Cookie tersimpan untuk usaha-digital-app.pages.dev.
- `/kasir`, `/nota.html`, `/stok.html`, `/` → 200. Tombol tanya admin memakai WA baru.
- Transaksi tersimpan dan tetap ada setelah dimuat ulang. Service worker aktif dengan cache `mini-fb2b52245c`.
- **Buka offline:** aplikasi dan transaksi tetap ada.

**Laundry Beres:**
- HP-1: aktivasi, aplikasi tampil, service worker `lb-2026-12-22a`, data tersimpan setelah dimuat ulang. **Buka offline:** aplikasi dan data tetap ada.
- **Sinkron 2 perangkat (mode tim)**, memakai modul sinkron aplikasi asli:
  - HP-1 mengirim, dengan huruf nota A.
  - HP-2 aktivasi (slot ke-2, huruf B), menerima data HP-1, lalu mengirim datanya.
  - HP-1 menerima data HP-2.
- **0 request ke workers.dev**, dan tidak ada error JS.

## C. Link pembeli baru + statistik — DISIAPKAN, BELUM DIKIRIM
- **Statistik /promo** → `https://usaha-digital-app.pages.dev/statistik` (`landing/src-bos.html`). `kirim.py` menambah alamat ini ke CSP `connect_src`.
  - Diuji dengan CSP halaman live: **tanpa tambahan, statistik diblokir CSP**; dengan tambahan, statistik lolos (200, tanpa pelanggaran CSP).
  - Jadi saat /promo dikirim nanti, harus memakai `kirim.py` versi ini.
  - Tes: /promo 33/33, demo 80/80 (statistik Pages digantung → dibatalkan 5 detik, 0 request ke workers.dev).
- **Link akses pembeli** diatur di produk Scalev, bukan di Worker. Worker tidak mengirim email berisi link akses.
  - Siap pakai: `paket-umkm/landing/link-pembeli-baru.py`. Bawaannya hanya mencetak rencana. Dengan `--kirim` (setelah izin), skrip mengganti link file 4 varian dan menambah kalimat bantuan ke deskripsi.
  - Harga tidak disentuh.
  - Endpoint untuk link varian belum pernah dicoba lewat API. Kalau ditolak, ganti manual (daftar di bawah).
- `landing-laundry/buat-produk.py`: link + kalimat bantuan sudah diperbarui, dipakai hanya kalau produk dibuat ulang.

### Daftar link yang harus diganti di Scalev (saat pemilik siap)
| Produk (id) | Varian | Link sekarang | Link baru |
|---|---|---|---|
| Mini Apps UMKM - Satuan (526581) | 682373 | …workers.dev/m/s-qkt45srr7rmq/ | https://usaha-digital-app.pages.dev/m/s-qkt45srr7rmq/ |
| Mini Apps UMKM - Pakai Sendiri (526582) | 682374 | …workers.dev/m/p-p2treze33838/ | https://usaha-digital-app.pages.dev/m/p-p2treze33838/ |
| Mini Apps UMKM - Resell (526583) | 682375 | …workers.dev/m/r-avrpxdzxw52s/ | https://usaha-digital-app.pages.dev/m/r-avrpxdzxw52s/ |
| Laundry Beres (533755) | 696615 | …workers.dev/laundry/ | https://usaha-digital-app.pages.dev/laundry/ |

- Kalimat di bawah link: "Halaman tidak terbuka? Ganti WiFi ke data seluler atau sebaliknya. Masih gagal? WA 085166662517."
  - Skrip menaruhnya di deskripsi produk.
  - Kalau template email/halaman terima kasih Scalev punya teks sendiri, kalimat itu ditambahkan manual di dashboard Scalev (tidak ada API-nya).
- Periksa juga di dashboard Scalev: **pesan follow-up/WA otomatis** dan **halaman terima kasih** yang mungkin menulis link workers.dev. Tidak terlihat lewat API produk.
- Halaman /promo (418914): kirim dengan `python3 kirim.py 418914` saat pemilik siap. Berisi statistik baru + CSP + nomor WA baru di demo.

## Risiko
1. **Data HP terikat ke alamat.** Pembeli lama yang membuka alamat baru akan melihat aplikasi kosong. Karena itu pembeli lama jangan diberi link baru, kecuali mereka siap mulai dari kosong.
   Laundry mode tim bisa menarik data dari server, tapi data 45 Apps hanya ada di HP.
2. **Slot perangkat:** satu HP yang aktivasi di dua alamat memakai 2 dari 2 slot.
3. **Perangkat ke-2 bisa ditolak sebentar** (perilaku Worker lama, kedua alamat). Data pesanan disimpan di memori Worker 3 menit per isolate.
   Sekali di uji ini HP-2 mendapat 401 tepat setelah aktivasinya berhasil. Kali lain langsung terbuka.
   Pembeli yang terkena akan melihat halaman aktivasi lagi, dan cukup aktivasi ulang atau menunggu sampai 3 menit. Kode Worker tidak diubah.
4. **Kuota gratis:** request lewat Pages dihitung dua kali (Pages Functions + Worker), dari batas 100.000/hari bersama. Kalau habis, alamat lama ikut kena.
5. **pages.dev juga domain bersama**, jadi bisa ikut diblokir WiFi tertentu nanti.
6. Link akses yang sudah terkirim ke pembeli lama tetap ke workers.dev, sesuai instruksi.

## Commit (branch claude/zen-curie-kh0cwk)
- `6822847`: WA admin 45 Apps → 085166662517 (tayang)
- `07070c1`: Laundry: perbaikan offline sw.js (tayang)
- `cfe0fe0`: persiapan link pembeli baru + statistik /promo (belum dikirim)
- commit terakhir: alamat permanen + uji + laporan ini

## DIKIRIM (22 Des 2026, setelah pemilik setuju)
**/promo (halaman 418914, tampilan `4533851`)**
- Sebelum dikirim, halaman live sama persis dengan versi repo terakhir. Bedanya hanya 2 baris yang direncanakan: alamat statistik dan nomor WA di demo tertanam.
- Sesudah dikirim, dokumen live = `landing/dist/landing.html`, persis. CSP live `connect-src` memuat `https://usaha-digital-app.pages.dev`.
- Uji di halaman asli (workers.dev diblokir; penanda kunjungan dipasang dulu supaya hitungan tidak bertambah):
  - statistik 200 dari alamat Pages, tanpa blokir CSP;
  - demo terbuka (srcdoc), tanpa nomor lama;
  - 0 request ke workers.dev, dan tidak ada error JS.

**Produk Scalev: link file 4 varian diganti ke alamat baru**
- Satuan 682373, Pakai Sendiri 682374, Resell 682375, Laundry Beres 696615. Link baru sesuai tabel di atas.
- Endpoint resmi (dev.scalev.com): `PATCH /v3/variants/{id}`, hanya kolom `self_file_urls`.
  - Endpoint bulk menolak (hanya untuk harga/berat). Endpoint `/products/{id}/variants/{id}` tidak ada (404). Keduanya tidak mengubah apa pun.
- Dicek sesudahnya: harga, `unique_id` (dipakai checkout), nama, deskripsi produk, dan semua kolom lain **tidak berubah**. Yang berubah hanya `self_file_urls`.

**Catatan jujur tentang deskripsi:**
- Skrip sempat mengirim kalimat bantuan ke kolom deskripsi varian. Sebabnya, saya salah membaca keluaran `GET /products/{id}`, yang menampilkan deskripsi produk di kolom varian.
- Ternyata deskripsi varian kosong sejak awal (`None`), dan Scalev tidak menyimpan kolom itu, jadi **tidak ada teks yang berubah atau hilang** (dicek per varian, sebelum dan sesudah).
- Akibatnya **kalimat bantuan belum terpasang di Scalev**. Deskripsi produk dibatasi 255 karakter dan sudah terisi 226–253.

## Yang masih perlu pemilik lakukan di dashboard Scalev
1. Tambahkan kalimat ini di **template email produk digital / halaman terima kasih**, di bawah link akses:
   "Halaman tidak terbuka? Ganti WiFi ke data seluler atau sebaliknya. Masih gagal? WA 085166662517."
   Bagian ini tidak bisa diatur lewat API. Atau pemilik boleh menyuruh saya memendekkan deskripsi produk supaya kalimat itu muat.
2. Periksa **pesan follow-up / WA otomatis**: apakah ada yang masih menulis link workers.dev.

## Deskripsi produk dipendekkan + kalimat bantuan terpasang (22 Des 2026, atas permintaan pemilik)
Skripnya `paket-umkm/landing/deskripsi-pendek.py`. Teks asli tersimpan di dalamnya, dan bisa dikembalikan dengan `--kembalikan`.
Yang berubah hanya kolom `description` produk. Harga, varian, link, dan nama tetap; sudah dicek sesudahnya.

| Produk | Panjang | Deskripsi baru |
|---|---|---|
| Satuan (526581) | 240 → 255 | 1 aplikasi pilihan dari 45 aplikasi UMKM. Jalan di HP & laptop, bisa offline. Akses: buka link produk, isi email + nomor WA saat beli, lalu pilih aplikasinya. + kalimat bantuan |
| Pakai Sendiri (526582) | 253 → 255 | 45 aplikasi usaha (kasir, nota, stok, HPP, dll), bisa offline, video & PDF, garansi berfungsi 7 hari. Akses: buka link produk, isi email + nomor WA saat beli. + kalimat bantuan |
| Resell (526583) | 226 → 255 | 45 aplikasi UMKM + hak jual ulang, Ganti Merek, bahan promosi, video & PDF, garansi berfungsi 7 hari. Akses: buka link produk, isi email + nomor WA saat beli. + kalimat bantuan |
| Laundry Beres (533755) | 237 → 253 | Aplikasi kasir laundry di HP: anti tertukar, nota WA, tagih, laporan laba. Mode 1 HP atau tim 2 HP. Akses: buka link produk, isi email + nomor WA saat beli. + kalimat bantuan |

Kalimat bantuan: "Halaman tidak terbuka? Ganti WiFi ke data seluler atau sebaliknya. Masih gagal? WA 085166662517."

Yang dibuang supaya muat (tidak ada klaim baru):
- "tanpa biaya bulanan", "Asisten AI", "Garansi Berfungsi" (Satuan);
- "karyawan", "Fitur Pro, 5 alat, 2 PDF" (Laundry);
- rincian "(nama, logo, nomor WA kamu)" (Resell).

"Garansi berfungsi 7 hari" sengaja dipertahankan utuh, supaya janjinya tidak terdengar lebih luas.

**Catatan:** belum pasti Scalev menampilkan deskripsi produk di email akses. Periksa email lunas berikutnya. Kalau tidak tampil, kalimat bantuan perlu ditambahkan di template email Scalev (dashboard).
