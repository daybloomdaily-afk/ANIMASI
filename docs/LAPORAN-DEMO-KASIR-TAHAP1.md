# Demo Kasir Simpel untuk /promo — Tahap 1 (pratinjau)

Status: **dibangun dan dites, BELUM tayang.** Worker belum di-deploy dan `kirim.py` belum dijalankan. Menunggu persetujuan pemilik.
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
