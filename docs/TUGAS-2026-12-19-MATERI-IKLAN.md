# Tugas 19 Des 2026: perbaikan halaman jualan + tracking + video iklan

Branch: `claude/nifty-newton-us4nsx`. Repo: `daybloomdaily-afk/ANIMASI`.

Baca dulu:
- `docs/produk-miniapps/RANGKUMAN-LAUNDRY-BERES.md` (status Laundry Beres, ID, runbook)
- `docs/produk-miniapps/RINGKASAN-DISKUSI-LAUNDRY-BERES.md`
- Bagian akhir `RANGKUMAN.md` dan `RANGKUMAN-PAKET-UMKM.md` (45 Mini Apps, /promo, Worker)

Status: **belum dikerjakan sama sekali.** File VO sudah disalin ke `paket-umkm/iklan/vo/` dengan durasi:

| File | Durasi |
|---|---|
| L1.mp3 | 21,5 dtk |
| L2.mp3 | 23,2 dtk |
| L3.mp3 | 20,9 dtk |
| M3.mp3 | 20,8 dtk |

## Perintah pemilik (verbatim)

> Kerjakan berurutan, laporkan tiap bagian. JANGAN pasang/unggah iklan ke Meta.
>
> A. LAUNDRY BERES (https://miniapps.myscalev.com/laundry-beres)
>  1. Kalimat pembuka: "Biar cucian gak ketuker, pelanggan gak kabur, untung kelihatan."
>  2. Bagian Garansi: "Garansi berfungsi 7 hari: kalau aplikasi tidak bisa jalan di HP kamu dan tidak bisa kami bantu, uang kembali."
>  3. WA admin 6285166662517 (wa.me, pesan awal "Halo, saya mau tanya Laundry Beres"): di bagian harga, tanya-jawab, dan halaman aktivasi.
>  4. Harga: "Harga perkenalan Rp99.000 untuk 100 pembeli pertama, setelah itu Rp149.000." Hapus "harga bisa berubah nanti".
>     Catat di docs cara menghitung 100 pembeli dari Scalev.
>  5. PDF panduan: riset harga pasar via web (tarif kiloan per kg 3–5 kota, paket mesin, sewa ruko kecil).
>     Ganti angka contoh jadi RENTANG + label "Angka simulasi, sesuaikan dengan kotamu". Catat sumber. Tetap A5.
>
> B. 45 MINI APPS (https://miniapps.myscalev.com/promo + produk Scalev)
>  1. Varian: "Pakai Sendiri" Rp99.000 dan "Pakai Sendiri + Hak Jual Ulang" Rp149.000. HAPUS varian Satuan Rp25.000.
>     Laporkan dulu efeknya ke gerbang aktivasi Worker (cek produk/varian di worker.js) sebelum mengubah, lalu sesuaikan.
>  2. Judul baru untuk 2 sasaran, contoh: "45 aplikasi untuk usahamu. Pakai sendiri atau jual lagi."
>  3. Hapus harga coret Rp199.000, hitung mundur, dan "naik lagi 1 Januari".
>  4. Garansi sama dengan Laundry Beres (7 hari, uang kembali). Tambah WA 6285166662517 + nama "Usaha Digital".
>  5. Hapus istilah teknis (ZIP, Netlify/Cloudflare Drop) dari teks jualan. Jelaskan hak jual ulang dalam 3 poin sederhana;
>     satukan istilah "hak jual ulang" dan "hak resell".
>  6. Daftar 45 aplikasi dikelompokkan per jenis usaha (judul kelompok + 1 baris fungsi tiap aplikasi).
>  7. Jelaskan "Asisten AI" dalam 1 kalimat (pakai apa, ada biaya atau tidak), atau hapus kalau tidak jelas.
>  8. Hapus OVO. Tambah 1 baris: "Punya laundry? Ada versi lengkapnya: Laundry Beres" + link.
>
> C. TRACKING & SCALEV
>  1. Event pixel Purchase tercatat 0 di semua iklan lama padahal ada 1 pembeli. Cari sebabnya dan perbaiki,
>     untuk halaman /promo dan /laundry-beres. Buktikan dengan Test Events / tangkapan layar.
>  2. Nyalakan pengingat bayar otomatis Scalev (template Follow Up 1–4) untuk pesanan baru.
>     Kalau tidak bisa lewat API, tulis langkah manual di dashboard.
>
> D. VIDEO IKLAN (vertikal 1080x1920, rekaman layar ASLI aplikasi di tampilan HP, teks besar di layar, tanpa musik berhak cipta)
>  VO ada di paket-umkm/iklan/vo/ (L1.mp3, L2.mp3, L3.mp3, M3.mp3). Durasi video ikut panjang VO. Kalau file VO belum ada,
>  buat versi tanpa suara ±25 detik dan beri tahu.
>  - L1 Laundry "untung gak kelihatan": nota masuk → buku kas → modal per kg → laporan laba bersih + titik impas.
>  - L2 Laundry "cucian tertukar": terima cucian → kode + jumlah potong + foto → hitung ulang saat serah → kabar WA.
>  - L3 Laundry "mau buka": simulasi buka laundry → hasil balik modal → PDF Bagian 1 → kasir.
>  - M3 45 apps "banyak jenis usaha": potongan cepat aplikasi warung, laundry, bengkel (sesuaikan dengan aplikasi yang benar-benar ada)
>    → penutup "Pakai sendiri atau jual lagi".
>  Teks di layar = inti kalimat VO. Kartu penutup: nama produk + "Sekali bayar" + "Cek di link".
>  Untuk 45 apps, iklan V3 Buku Tulis dan V5 Mei Jual di Sosmed dipakai lagi (tidak perlu dibuat).
>  Per produk tulis juga: 3 teks utama (inti di 125 karakter pertama), 3 judul (maks 40 karakter), 1 deskripsi.
>  Cek kebijakan Meta: tidak menyebut ciri pribadi penonton, tanpa janji penghasilan, tanpa "satu-satunya", tanpa testimoni karangan.
>  Simpan di paket-umkm/iklan/.
>
> Output: commit + push. Kalau tool Projects tersedia, simpan ringkasan + teks iklan ke project
> (claude/materi-iklan-2026-12-19.md). Sebutkan nama branch dan link video. Bahasa Indonesia, ringkas.

## Konteks teknis penting (dari sesi sebelumnya)

### Halaman Laundry Beres
- Sumber: `paket-umkm/landing-laundry/src.html`.
- Kirim ulang ke Scalev:
  ```bash
  cd paket-umkm/landing-laundry && LAUNDRY_VARIAN_UID=variant_zB7_WB_msOWzgvTli2Kegvcr python3 build.py && node tes.js && LAUNDRY_VARIAN_ID=696615 python3 kirim.py 426419
  ```
- `kirim.py <PAGE_ID>` juga memasang ulang pixel 64882.
- Pratinjau artifact: https://claude.ai/artifact/Xor8ZJfuPvzn8MtHQ9Ug6W (slug `f97ca69d-574a-4d88-9456-05891ac8af53`). Dibuat dari dist ditambah meta `claude:search` dan banner "Pratinjau".
- Saat ini halaman masih memuat "harga bisa berubah" (A4: hapus). `tes.js` mengecek teks terlarang, jadi tambah cek baru bila perlu.

### Halaman aktivasi
- `paket-umkm/mini/src/aktivasi.html`. Mode laundry bila `LB` (path `/laundry`).
- Mengubahnya butuh build + **deploy Worker**:
  - Video harus ada di dist: 50 mp4 di `paket-umkm/video-iklan/out/tutorial/`. Folder ini di-ignore, jadi sesi baru harus **menarik ulang dari KV** (lihat catatan 13 Des di RANGKUMAN.md). Pengaman `[build]` di `wrangler.toml` menolak deploy tanpa video.
  - Deploy:
    ```bash
    cd paket-umkm/mini && python3 build.py && cd cf && CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=bd7048aeab1ded4355d47b75596e3488 npx wrangler@4 deploy
    ```
  - Versi live sekarang: `787f40e3`. Rollback: `b48e1a99-9f48-4c17-8fdf-30eee5cb1507`.
  - Sesudah deploy, cek kunci KV: 50 mp4 + PDF masih utuh.

### Halaman /promo
- Page Scalev 418914. Sumber versi pemilik ada di `paket-umkm/landing/src-bos.html`; ini yang live.
- `landing/build.py` dan `landing/kirim.py` memakai `src.html` LAMA. Pemilik sekarang meminta perubahan /promo, jadi edit **src-bos.html**, lalu sesuaikan build/kirim supaya memakai src-bos.html. Jangan menimpa dengan src.html lama.
- Varian sekarang di src-bos:
  - resell `variant_wvTx2Ik_UVChw8snXxut1MY9` Rp99.000
  - satuan `variant_rzJ89tRWfQOQW1cBZdGll_Pv` Rp25.000
- Toko Scalev "Apps's Store" id 107725, business 102476. Halaman /promo punya popup `/statistik` dari Worker dan CSP connect_src.

### Gerbang aktivasi Worker (B1)
- `paket-umkm/mini/cf/worker.js`: `VARIAN` (id varian → paket resell/pakai/satuan), `paketDari`, `NILAI`, `boleh(tok, path)`, `halamanMember`.
- Paket `satuan` memilih 1 aplikasi saat aktivasi (`URUT`, `rec.app`).
- Varian baru = paket `pakai` / `resell`. Cek dulu apa yang sudah ada untuk "pakai".
- Pembeli Satuan lama harus tetap bisa aktivasi, jadi jangan hapus logika satuan, cukup hentikan penjualannya.
- Tes: `node paket-umkm/mini/tes-worker.js` (`.dev.vars` SCALEV_API port **8788**) dan `tes-laundry.js` (port **8789**).

### Scalev API
- Alamat: api.scalev.com/v3, token disuntik proxy (`Authorization: Bearer proxy-injected`).
- Produk tidak bisa ditempel ke toko lewat API; pemilik yang melakukannya di dashboard.
- Deskripsi produk maksimal 255 karakter.
- Pesanan QRIS tidak bisa ditandai lunas manual.

### Pixel dan Meta
- Pixel Scalev id 64882. `tracking_config` halaman:
  - `page_open`: PageView, ViewContent
  - `form_submit`: InitiateCheckout, AddPaymentInfo
  - **Purchase diatur di toko**: kemungkinan di halaman sukses/invoice Scalev atau di setelan toko. Penyelidikan C1 mulai dari sini.
- Akun iklan Meta 2602070450000698. Ada Facebook MCP (Test Events / dataset tools).
- Sesi ini tidak bisa membuka `connect.facebook.net` atau `*.workers.dev` (diblokir proxy).

### Laundry Beres
- Aplikasi: `paket-umkm/laundry/`. Alat bonus: `paket-umkm/laundry/alat/*.html`.
- PDF: `docs/produk-miniapps/panduan-laundry-beres-{1,2}.md`. Build:
  ```bash
  node paket-umkm/mini/panduan-pdf/laundry.js
  ```
  Lalu salin ke dist lewat `mini/build.py` (perlu deploy Worker supaya PDF baru live). Setiap mengubah file aplikasi, naikkan `VERSI` di `laundry/sw.js`.
- Rekaman layar untuk video bisa memakai Playwright terhadap Worker lokal (`wrangler dev`, lihat `paket-umkm/mini/uji-pesanan-asli.js` / `tes-laundry.js`) atau membuka file aplikasi langsung.

### Video lama
- Pipeline video sebelumnya ada di `paket-umkm/video-iklan/` (lihat RANGKUMAN untuk V3/V5).

### Aturan
- Tanpa harga coret, "satu-satunya", "pasti tidak bisa curang", "100% aman", janji penghasilan, atau testimoni karangan.
- Data pembeli tidak boleh masuk repo.
- Tiap langkah keluar (Scalev, Cloudflare deploy) sudah diizinkan oleh perintah di atas, **kecuali unggah ke Meta (dilarang)**.
