# Laporan tugas 19 Des 2026 (materi iklan)
Brief: `docs/TUGAS-2026-12-19-MATERI-IKLAN.md`. Branch `claude/nifty-newton-us4nsx`. Tidak ada yang diunggah ke Meta.

## A. Laundry Beres — SELESAI, live
- Halaman https://miniapps.myscalev.com/laundry-beres (page 426419, pixel 64882 dipasang ulang oleh `kirim.py`):
  1. Judul pembuka: "Biar cucian gak ketuker, pelanggan gak kabur, untung kelihatan."
  2. Kotak garansi di bagian harga + tanya-jawab "Ada garansi?": "Garansi berfungsi 7 hari: kalau aplikasi tidak bisa jalan di HP kamu dan tidak bisa kami bantu, uang kembali."
  3. Tombol WA admin `wa.me/6285166662517?text=Halo, saya mau tanya Laundry Beres` di bagian harga, di bawah tanya-jawab, footer, dan halaman aktivasi mode laundry (`/laundry/aktivasi`).
  4. "Harga perkenalan Rp99.000 untuk 100 pembeli pertama, setelah itu Rp149.000." "harga bisa berubah nanti" dihapus. `tes.js` sekarang mengecek ini (27/27).
  5. PDF panduan: angka contoh jadi rentang + kotak "Angka simulasi, sesuaikan dengan kotamu", tabel kisaran harga mesin/paket/sewa ruko, halaman "Sumber angka". Tetap A5 (Bagian 1: 13 hlm, Bagian 2: 12 hlm).
- Worker dideploy versi `30006251-2361-4f87-a09a-344f2a4b64fb` (aktivasi + 2 PDF). Rollback ke sebelumnya: `npx wrangler@4 rollback 787f40e3`. KV dicek: 50 mp4 + 7 PDF utuh. tes-laundry 22/22.

### Cara menghitung 100 pembeli (A4)
- Jalankan `python3 paket-umkm/landing-laundry/hitung-pembeli.py`. Hasil 19 Des: **0 lunas, 1 belum bayar (pesanan uji pemilik) → sisa kuota 100**.
- Aturan: semua pesanan Scalev yang memuat varian 696615 (atau nama produk "Laundry Beres"), dihitung lunas kalau `payment_status` paid/settled atau `status` completed (sama dengan Worker). Nama diawali "Tes" dilewati. Skrip hanya mencetak angka.
- Manual di dashboard: Scalev → Pesanan → filter Produk "Laundry Beres" + Status "Selesai/Lunas" → lihat jumlah.
- Saat mencapai 100: ubah harga varian 696615 jadi Rp149.000 di Scalev, lalu ganti teks harga di `landing-laundry/src.html` dan kirim ulang (perintah di brief).

### Sumber riset harga (A5)
- Tarif kiloan: [Laundreein, indeks 586 outlet Nov 2026](https://laundreein.com/riset/tarif-laundry-kiloan) (median nasional ±Rp7.500/kg, Jakarta ±Rp8.000/kg); [HaloNiaga](https://www.haloniaga.com/daftar-harga-laundry-kiloan/) (Surabaya Rp9–13 rb, Bandung Rp9,5–14 rb); [Kireiwash Makassar](https://kireiwash.com/laundry-makassar-solusi-modern-cepat-terjangkau) (mulai Rp11–12 rb); [Basantara](https://basantara.net/everything-about-laundry-in-indonesia/) (Yogya/Bandung Rp7–12 rb, kota kecil Rp5–10 rb).
- Mesin/modal: [Kontan MomsMoney](https://momsmoney.kontan.co.id/news/rincian-modal-usaha-laundry-tahun-2025-yang-wajib-diketahui-pemula); [Fortune IDN franchise laundry](https://www.fortuneidn.com/business/faesal/franchise-laundry-terbaik); [UKM Indonesia](https://ukmindonesia.id/baca-deskripsi-posts/5-rekomendasi-franchise-laundry-untuk-memulai-bisnis-cuci-pakaian).
- Sewa ruko: [Brighton Yogyakarta](https://www.brighton.co.id/disewa/ruko/yogyakarta), [Pinhome < Rp100 jt](https://www.pinhome.id/sewa/ruko/dibawah/100-juta), [Rumah123 Medan](https://www.rumah123.com/sewa/medan/medan-kota/tahunan/ruko/), [Rumah123 Palembang](https://www.rumah123.com/properti/palembang-sukarame/ruko-tengah-kota-shr3189087/).
- Catatan: data per kota tidak seragam (sebagian iklan/blog lama). Karena itu ditulis sebagai rentang + label simulasi.

## B. 45 Mini Apps (/promo) — SIAP, MENUNGGU 1 LANGKAH PEMILIK
### B1 efek ke gerbang aktivasi Worker (dicek di `mini/cf/worker.js` sebelum mengubah)
- `VARIAN = {682373: satuan, 682374: pakai, 682375: resell}`. Paket **pakai** sudah ada lengkap: halaman member `/m/p-p2treze33838/` (45 aplikasi, video, PDF, Asisten AI, tanpa Ganti Merek/materi penjual). Jadi:
  - "Pakai Sendiri" Rp99.000 = varian lama **682374** (produk 526582). Harga diubah 79.000 → **99.000** (sudah, lewat API) + deskripsi "garansi berfungsi 7 hari".
  - "Pakai Sendiri + Hak Jual Ulang" Rp149.000 = varian lama **682375** (produk Resell 526583). Ganti nama tampil + harga 149.000 **belum dijalankan** (lihat di bawah).
  - Satuan 682373: dihapus dari halaman jualan saja. Logika satuan di Worker **tidak diubah**, pembeli Satuan lama tetap bisa aktivasi.
- Kesimpulan: **kode Worker tidak perlu diubah dan tidak dideploy** untuk B1 (dicek dengan membaca kode; varian id dicek lebih dulu daripada nama produk, jadi ganti nama tidak berpengaruh).
- ⛔ Pengiriman halaman ditolak Scalev: `Products contain items not available in Store Context`. Produk **Pakai Sendiri (526582) belum ada di toko "Apps's Store"** (toko hanya berisi Laundry Beres, Resell, Satuan). Tidak bisa lewat API.
  - **Pemilik:** dashboard Scalev → Toko "Apps's Store" → Produk → tambah "Mini Apps UMKM - Pakai Sendiri".
  - **Lalu Claude:** `bash paket-umkm/landing/terbitkan-paket-baru.sh` (tes → ganti nama + harga Resell 149.000 → kirim /promo → cek live). Harga Resell sengaja belum diubah supaya halaman live lama tidak menampilkan Rp149.000 dengan teks lama.

### B2–B8 isi halaman (sudah di `landing/src-bos.html`, tes `node landing/tes.js` 27/27)
- B2 Judul: "45 aplikasi untuk usahamu. Pakai sendiri atau jual lagi." + 2 kartu harga (Rp99.000 / Rp149.000), tombol tiap kartu memilih paketnya di form.
- B3 Dihapus: harga coret Rp199.000, "HEMAT 50%", hitung mundur, badge promo, "naik lagi 1 Januari", diskon di rincian pesanan, "promo s/d 31 Des" di popup.
- B4 Garansi 7 hari (kalimat sama dengan Laundry Beres) + tombol WA 6285166662517 "Chat admin **Usaha Digital**" (harga, FAQ, footer).
- B5 Tanpa ZIP / Netlify / Cloudflare Drop / hosting di teks jualan. Hak jual ulang dijelaskan dalam 3 poin. "hak resell" → "hak jual ulang".
- B6 Daftar 45 aplikasi dalam 6 kelompok jenis usaha (Warung & toko 8 · Kuliner 6 · Olshop & promosi 7 · Jasa laundry/bengkel/salon/jahit/percetakan 6 · Konter/sewa/kos/kredit/ternak 5 · Semua jenis usaha 13), 1 baris fungsi per aplikasi.
- B7 "Asisten AI: tanya-jawab cara pakai di halaman member, memakai AI dari Cloudflare, tanpa biaya tambahan (maks. 20 pertanyaan per hari)." (Workers AI kuota gratis akun Cloudflare.)
- B8 OVO dihapus (teks + tombol bayar). Baris "Punya laundry? Ada versi lengkapnya: Laundry Beres" + link.
- `build.py` sekarang menyalin `src-bos.html` (versi lama hanya dengan `--lama`); `kirim.py` varian [682374, 682375], judul meta baru.
- Pratinjau tangkapan layar: `paket-umkm/landing/preview-promo-19des.jpg`.
- Catatan: halaman member/FAQ di dalam produk masih memakai istilah "Paket Resell" dan ZIP (itu panduan teknis untuk pembeli, bukan teks jualan) — tidak diubah.
