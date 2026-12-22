# Alamat uji Cloudflare Pages untuk Mini Apps (22 Des 2026)

**Masalah:** `mini-apps.untungbersih.workers.dev` tidak bisa dibuka dari sebagian WiFi, padahal `*.pages.dev` bisa.

**Alamat uji:** https://mini-apps-uji.pages.dev (gratis, belum dibagikan ke siapa pun)

## Cara kerjanya
- Proyek Pages baru `mini-apps-uji` hanya berisi satu file kecil, `paket-umkm/mini/cf-pages/_worker.js`.
  File itu meneruskan **semua** request ke Worker `mini-apps` lewat service binding `MINI`. Tidak ada fetch ke workers.dev.
- Alamat asli (pages.dev) ikut diteruskan ke Worker. Akibatnya:
  - cookie aktivasi tersimpan untuk pages.dev;
  - pengalihan halaman memakai alamat pages.dev;
  - aplikasi memanggil `/aktivasi`, `/laundry/saya`, dan `/laundry/sinkron` di alamat pages.dev sendiri.
- Worker, KV, D1, dan alamat lama tidak diubah. Worker tetap versi `9f7cfe3e`.
- Proyek Pages lama `mini-apps-umkm` (dibuat 11 Des, kosong, belum pernah ada deployment) tidak disentuh.
- Cara deploy ulang: unggah langsung lewat API dengan `manifest={}` + `_worker.js`, tanpa file statis, jadi tidak perlu token unggah:
  ```bash
  cd paket-umkm/mini/cf-pages && curl -s -X POST "https://api.cloudflare.com/client/v4/accounts/bd7048aeab1ded4355d47b75596e3488/pages/projects/mini-apps-uji/deployments" --form-string 'manifest={}' --form-string 'branch=main' -F '_worker.js=@_worker.js;type=application/javascript'
  ```

## 1. Alamat workers.dev yang tertulis langsung di kode

| Tempat | Isi | Dipakai pembeli? |
|---|---|---|
| `landing/src-bos.html` + `dist/landing.html` (/promo) | fetch `/statistik` (popup angka kunjungan, batas 5 detik) | ya, tapi kalau gagal diam saja |
| `landing/src.html` (versi lama, tidak tayang) | fetch `/statistik` | tidak |
| `landing/kirim.py` | CSP `connect_src` dan `frame_src` halaman /promo | tidak langsung |
| `landing-laundry/buat-produk.py` | `LINK = …workers.dev/laundry/` (link produk digital Laundry Beres di Scalev) | **ya, lewat email Scalev** |
| Worker `cf/worker.js` | **tidak ada.** Semua jalur relatif. Pengalihan memakai `url.origin`. Cookie tanpa `Domain` (hanya berlaku di host yang membukanya). | – |
| Aplikasi 45 Apps, halaman member, `aktivasi.html`, `sw.js` (`mini/dist`) | **tidak ada.** Memakai `/aktivasi`, `/lapor`, dan jalur relatif. | – |
| Laundry Beres (`laundry/sinkron.js`) | **tidak ada.** `URL_SINKRON='/laundry/sinkron'`, `URL_SAYA='/laundry/saya'` | – |
| Email dari Worker (pengingat, notif order) | **tidak ada link Worker.** Isinya hanya link bayar Scalev, wa.me, dan app.scalev.id. | – |
| Webhook | **tidak ada.** Worker mengecek Scalev sendiri tiap 5 menit (cron). | – |
| CORS | hanya `/statistik` (`access-control-allow-origin: *`) | – |
| Panduan reseller (`panduan-online.html`, `promosi.html`, `panduan-pdf`, `rekam-*.js`) | contoh situs milik reseller sendiri (`toko-kamu.workers.dev`), bukan alamat kita | – |
| Tes (`tes-demo.js`, `tes/demo-worker.mjs`) | alamat untuk ditiru di tes | – |

Catatan: link akses 45 Apps dan Laundry yang dikirim ke pembeli setelah lunas diatur di **pengaturan produk Scalev**, bukan di repo, dan tidak saya cek. Sesuai instruksi, link di email, Scalev, dan halaman jualan tidak diubah.

## 2. Hasil uji (`node paket-umkm/mini/tes/uji-pages-live.js`): 16/16 lulus
Uji dilakukan di alamat Pages sungguhan dengan **semua request ke `*.workers.dev` diblokir**.

**Data uji:** tidak memakai data pembeli.
- Pesanan palsu sementara `o:uji-pages-xxxx` (email `@contoh.invalid`, paket Pakai Sendiri + Laundry) ditulis langsung ke KV aktivasi, jadi Worker tidak memanggil Scalev.
- Formulir pembeli hanya mengirim email + WA, lalu Worker mencarinya di Scalev. Karena itu di uji ini body POST `/aktivasi` ditambah `nomor` palsu. Jalur nomor pesanan ini sudah ada di Worker.

**Yang lulus:**
- Tanpa login, `/kasir` → 401 dan halaman aktivasi muncul.
- Aktivasi berhasil.
- Cookie `akses` tersimpan untuk `mini-apps-uji.pages.dev`, tidak ada cookie workers.dev, dan halaman tetap di alamat Pages.
- `/kasir`, `/kasir.html`, `/nota.html` → 200, dan aplikasi Kasir tampil.
- `/laundry/` → 200. `/laundry/saya` dan `/laundry/sinkron` (kirim 1 baris, terima kembali) berjalan lewat alamat Pages.
- **0 request ke workers.dev**, dan tidak ada error JS.
- Bersih-bersih: kunci KV palsu dihapus (cek → 404), dan baris D1 toko palsu dihapus (sisa 0).

Alamat lama tetap jalan: `/` 200, `/aktivasi.html` 200, `/kasir` 401, `/laundry/` 401, `/demo-kasir.html` 200.

## 3. Risiko
1. **Data HP terikat ke alamat.** Data aplikasi tersimpan di browser per alamat. Pembeli yang membuka alamat Pages akan melihat aplikasi **kosong**: data di alamat lama tidak ikut, begitu juga sebaliknya.
   Laundry mode tim bisa menarik ulang data dari server. 45 Apps tidak bisa, karena datanya hanya di HP.
2. **Slot perangkat.** Alamat baru membuat ID perangkat baru. Satu HP yang aktivasi di dua alamat memakai **2 dari 2 slot**. Kalau pindah lagi, kena aturan reset 1x per 30 hari.
3. **Kuota gratis.** Setiap request lewat Pages dihitung dua kali: sekali di Pages Functions, sekali di Worker. Keduanya berbagi batas gratis 100.000 request/hari akun Cloudflare.
   Kalau batas habis, alamat lama ikut kena.
4. **Link pembeli masih ke workers.dev**: email Scalev, produk Laundry, dan halaman jualan. Pembeli di WiFi yang memblokir tetap tidak bisa membuka link dari email, kecuali diberi alamat Pages secara manual.
5. **pages.dev juga domain bersama.** WiFi yang sama bisa saja memblokirnya nanti. Domain sendiri lebih tahan, tapi berbayar dan tidak dikerjakan.
6. **Admin & log:** reset perangkat admin (`/aktivasi.html?admin`) juga jalan di alamat Pages, karena kodenya sama. Log pengingat tetap tercatat di Worker.
