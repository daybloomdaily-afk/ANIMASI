# Demo Kasir Simpel untuk /promo

Status: **TAYANG 22 Des 2026 ±16.25 WITA** (tahap 2 disetujui pemilik). Rincian tahap 2 ada di bagian paling bawah.
Gambar pratinjau (layar HP 390 px): folder `docs/demo-kasir/`.

## Yang dibuat

**Halaman demo** (`dist/demo-kasir.html`, disusun `build.py`)
- Memakai kode Kasir Simpel asli, termasuk gambar struknya (`kasir.js`, `APP.kanvasStruk`). Desain struk dan aplikasi asli tidak berubah.
- Begitu dibuka, data contoh sudah terisi dan tab Kasir langsung terbuka.
- Di bagian atas ada kartu "Pasang nama & logo usahamu": nama, alamat (opsional), dan logo.
  - Logo dikecilkan di HP (maksimal 256 px) dan tidak diunggah ke server. Ini juga tertulis di layar.
  - Kalau gambar rusak, muncul pesan "Gambar tidak bisa dibaca…".
  - Tanpa logo, dipakai logo contoh milik merek fiktif "Kedai Sari Rasa".
- Setelah "Bayar & simpan", struk tampil besar dengan nama dan logo pengunjung, ditambah watermark diagonal tipis "CONTOH".
- Batasnya 3 transaksi. Transaksi ke-4 ditolak dan diganti ajakan beli.
- Fitur yang dikunci: cetak, kirim gambar/WA, PDF, PDF rekap, dan tambah/ubah produk. Tombolnya membuka "Ada di versi lengkap" + tombol beli.
  - Kode fitur-fitur itu **dihapus** dari file demo, tidak sekadar disembunyikan. `build.py` menolak membangun demo kalau kodenya masih tersisa.
- Data hanya disimpan di memori. Demo tidak membaca atau menulis penyimpanan browser, dan tidak memasang service worker.

**Halaman /promo** (`landing/src-bos.html`)
- Tombol "🧾 Coba Demo Kasir, Gratis" ada di 3 tempat:
  - di bawah tombol utama,
  - di dekat harga,
  - di bagian baru "Struk dengan Logo Usahamu".
- Tombol beli tetap yang paling menonjol (hijau penuh). Tombol demo bergaris putus-putus.
- Demo terbuka sebagai lapisan layar penuh di halaman yang sama, dengan tombol "✕ Tutup demo".
- Tombol beli di dalam demo menutup lapisan lalu menggulir ke form. Pesan antar-halaman dicek asalnya di kedua sisi.
- Bagian baru "Struk dengan Logo Usahamu" berisi gambar struk contoh (merek fiktif), tanpa klaim penghasilan dan tanpa testimoni.
- Event piksel baru: DemoBuka, DemoLogo, DemoStruk, DemoKlikBeli. Event lama tidak diubah.
- `kirim.py`: domain Worker ditambahkan ke `frame_src`. File ini belum dijalankan.

**Worker** (`cf/worker.js`)
- Hanya `demo-kasir.html` yang ditambahkan ke daftar publik. `kasir.html` asli tetap terkunci.
- Demo tidak masuk `sw.js` dan tidak masuk ZIP reseller.

## Hasil tes

| Tes | Hasil |
|---|---|
| `node tes-demo.js`: demo + /promo di layar 360 & 390 px, logo PNG transparan / JPG 4000×3000 / file rusak, batas 3 transaksi, localStorage, fitur terkunci, postMessage, event piksel | **63/63 lulus** |
| `node tes/demo-worker.mjs`: demo terbuka tanpa login, kasir.html tanpa login tetap 401, tidak masuk sw.js / ZIP | **8/8 lulus** |
| `landing/tes.js`: checkout /promo lama | **33/33 lulus** |
| `tes.js` (aplikasi) 46/46, `tes-alur.js` 0 gagal, `tes-merek.js`, `tes/pengingat.mjs` | lulus |

Catatan: tes Worker memakai Worker tiruan (KV dan manifest dari `dist/`). `tes-worker.js` yang asli butuh wrangler dan file rahasia yang tidak ada di sesi ini.

## Catatan untuk tahap 2 (sesudah pemilik setuju)
- **Deploy Worker:** mp4 dan PDF tidak ada di repo. `wrangler deploy` dengan `[site]` mengunggah ulang folder `dist`, jadi file yang tidak ada di `dist` akan terhapus dari situs.
  Cara aman: deploy **hanya skrip Worker** lewat API, dengan manifest situs yang lama, seperti deploy log pengingat 21 Des (versi `fc4e4fef`).
  Masalahnya, `demo-kasir.html` adalah file situs baru, jadi harus diunggah ke KV situs dan ditambahkan ke manifest secara manual.
  Sebelum deploy: hitung jumlah mp4 dan PDF di KV, lalu hitung ulang sesudahnya.
- **`build.py` tanpa mp4** membuat durasi video di 3 halaman member `dist/m/*/index.html` menjadi 0. File itu sudah dikembalikan dan tidak ikut di-commit.
- Folder `paket-umkm/mini/tes/logo/` berisi 3 file uji sisa (±3 MB, tidak di-commit). Penghapusannya ditolak pengaman sesi, jadi silakan hapus manual.

## Tahap 2 — TAYANG (22 Des 2026)

**Worker** (versi `9f7cfe3e`, sebelumnya `fc4e4fef`)
- Deploy hanya mengganti skrip Worker lewat API: 1 baris daftar PUBLIK ditambah `demo-kasir.html`.
- `demo-kasir.html` diunggah ke KV situs sebagai kunci baru `demo-kasir.de66c8bcdd.html`, lalu ditambahkan ke manifest (234 → 235 entri). File situs lain tidak disentuh.
- **Isi KV situs sebelum dan sesudah sama: 50 mp4 + 7 PDF.** Satu-satunya tambahan adalah file demo.
- Binding, jadwal cron 5 menitan, dan log pengingat tetap. Versi baru melayani tanpa error.
- Cek live:
  - `/demo-kasir.html` → 200, isinya sama persis dengan `dist`.
  - `/kasir.html`, `/kasir`, `/nota.html` tanpa login → 401.
- `worker.js` di branch ini sekarang sama dengan live: perubahan log pengingat (commit 5a2b9e0) diambil ke branch ini.

**/promo** (halaman 418914, tampilan `4533257`)
- Sebelum dikirim, halaman live dibandingkan dengan repo. Isinya sama, kecuali 6 foto yang di live sudah dipindah editor Scalev ke CDN.
  - `src-bos.html` disamakan: memakai tag foto CDN yang sama.
  - Kalau tidak, halaman akan membengkak dari 85 KB ke 454 KB.
- Dibanding live lama, versi baru hanya **menambah** baris. Tidak ada isi lama yang hilang atau berubah.
- Scalev otomatis memindahkan gambar struk contoh ke CDN-nya. Repo ikut disamakan, jadi sekarang **`dist/landing.html` = dokumen live, persis**.
- CSP live: `frame-src` memuat `https://mini-apps.untungbersih.workers.dev`. Pixel Meta tetap 64882.
- Uji di halaman asli (piksel Meta dan penghitung kunjungan diblokir supaya angka tidak tercemar):
  - tombol demo → demo dimuat dari Worker → transaksi → struk tampil → tombol beli menutup lapisan dan menggulir ke form;
  - event DemoBuka, DemoStruk, dan DemoKlikBeli sampai ke halaman induk. DemoLogo dites lokal, tidak di halaman asli;
  - tanpa error JS atau CSP.
- Tes ulang dengan dokumen final: `landing/tes.js` 33/33, `tes-demo.js` 63/63, `tes/demo-worker.mjs` 8/8, `tes/pengingat.mjs` lulus.

**Cara deploy Worker ke depan:** pakai cara yang sama (skrip + manifest lewat API, file baru diunggah ke KV dengan kunci baru). Jangan `wrangler deploy` dari checkout tanpa mp4.

## Perbaikan 22 Des malam: demo tidak lagi bergantung pada Worker

**Masalah:** dari jaringan pemilik, `mini-apps.untungbersih.workers.dev` timeout ±21 detik. Akibatnya demo di /promo tampil putih lalu error.

**Perbaikan** (halaman 418914, tampilan `4533490`; Worker tidak di-deploy ulang)
- Isi `mini/dist/demo-kasir.html` kini ditanam langsung di /promo oleh `landing/build.py`, jadi sumber demo tetap satu.
  - Disimpan sebagai teks JSON, dan semua `<` diubah jadi `\u003c`. Dengan begitu tidak ada `</script` atau `<!--` mentah di dalam skrip.
  - Demo dibuka lewat iframe `srcdoc`, dan isinya baru dibuat saat tombol demo diklik.
  - Halaman naik dari 85 KB ke 150 KB.
- Pesan antar-halaman: halaman induk hanya menerima pesan dengan `e.origin === location.origin` yang benar-benar datang dari iframe demo (`e.source`).
  Demo hanya menerima sapaan dari halaman induknya sendiri yang asalnya sama.
- Merek di demo diganti "Untung Bersih" → "Usaha Digital", di judul dan di tulisan bawah.
- Popup angka kunjungan (`/statistik`) dibatalkan sendiri setelah 5 detik, tanpa pesan error.

**Tes** (semua request ke workers.dev dibuat menggantung, meniru timeout):
- `tes-demo.js` **80/80**. Yang dicek di /promo:
  - demo terbuka lewat srcdoc;
  - logo terpasang;
  - struk tampil dengan nama + logo pengunjung;
  - transaksi 1, 2, 3 dari 3, dan transaksi ke-4 ditolak;
  - tombol beli menuju form;
  - 4 event Demo* tercatat;
  - merek Usaha Digital;
  - tidak ada request ke workers.dev selain `/statistik`, yang dibatalkan sekitar 5 detik.
- Tes lain: checkout lama `landing/tes.js` 33/33, `tes.js` 46/46, `tes-merek.js` lulus, `tes/demo-worker.mjs` lulus.
- **Uji di halaman asli** (workers.dev diblokir total):
  - demo terbuka dalam 0,15 detik dan transaksi menghasilkan struk;
  - tombol beli menutup demo dan menggulir ke form;
  - event DemoBuka, DemoLogo, DemoStruk, DemoKlikBeli tercatat;
  - tidak ada error JS.
- CSP live mengizinkan skrip inline serta gambar `data:`/`blob:`. Ini yang dibutuhkan demo di dalam srcdoc.
- Sesudah dikirim, dokumen live = `dist/landing.html`, persis.
