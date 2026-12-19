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
