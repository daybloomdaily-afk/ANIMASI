# Cek Paket Hak Jual Ulang (Resell) 45 Mini Apps, 22 Des 2026

Hanya dibaca; tidak ada yang diubah. Sumber: branch `claude/zen-curie-kh0cwk`. Path di bawah relatif ke `paket-umkm/mini/`.

**1. Yang diterima pembeli Resell.** Pembeli menerima satu link member `/m/r-avrpxdzxw52s/` dari Scalev (`src/member.json`, `build.py` baris 151–209). Isi halaman itu:
- 45 aplikasi + video cara pakai tiap aplikasi.
- Panduan PDF lengkap 18 halaman (`panduan-lengkap.pdf`).
- Alat **Ganti Merek** (`ganti-merek.html`) yang menghasilkan ZIP (92 file: 45 aplikasi, beranda, `sw.js`, 45 gambar).
- Panduan online-kan (`panduan-online.html`), materi promosi (`promosi.html`), dan 3 video khusus reseller.
- Bonus PDF.
- Lisensi tertulis (`src/member.html` baris 198–201): boleh ganti merek dan jual ulang dengan harga bebas tanpa batas jumlah; boleh memberi video ke pembeli. Tidak boleh menjual hak resell, alat Ganti Merek, halaman member, atau materi reseller; tidak boleh mengaku pembuat kode; tidak boleh menjanjikan penghasilan.

**2. Cara pembeli milik penjual ulang membuka aplikasi.** Penjual ulang mengunggah ZIP ke hosting gratis (Cloudflare Drop atau Netlify Drop), lalu membagikan linknya. Pembelinya cukup membuka link itu.
- Tanpa aktivasi email dan tanpa server kita. `aktivasi.html` tidak ada di daftar ZIP (`build.py` baris 199).
- Di file ZIP tidak ada `fetch` ke server kita, dan tidak ada workers.dev, pages.dev, atau scalev (dicek di 46 HTML).
- Yang butuh aktivasi di server kita hanya **penjual ulangnya**: untuk membuka halaman member dan alat Ganti Merek.

**3. Ganti nama dan logo.**
- Alat Ganti Merek mengisi nama, nomor WA, logo, dan kalimat kaki, lalu mengganti blok `/*MEREK*/` di **semua 46 HTML**: 45 aplikasi + beranda (`ganti-merek.html`, fungsi `ganti`, `unduh`).
- Kalau penanda merek hilang, prosesnya berhenti. Warna tiap aplikasi tidak ikut berubah.
- Bisa dari HP: logo dikecilkan di HP, ZIP dibuat di browser, dan panduannya punya screenshot versi HP.
- Ganti lagi = unduh ZIP baru, lalu unggah ulang.

**4. Jejak kita setelah diganti.**
- Di aplikasi yang tampil ke pengguna: **tidak ada** merek, nomor WA, atau alamat kita.
- Frasa "untung bersih" yang muncul di 7 aplikasi artinya laba bersih, bukan merek. "Mini Apps UMKM" hanya ada di komentar kode, jadi tidak tampil.
- Yang masih memuat jejak kita, tapi hanya untuk penjual ulang (tidak ikut ZIP):
  - `panduan.pdf` menyebut "Mini Apps UMKM" 13 kali, jadi tidak bisa diberikan ke pembeli sebagai milik penjual ulang.
  - Video diambil di aplikasi bermerek "Toko Contoh" (`rekam-tutorial.js` baris 19). Isi gambar videonya belum saya periksa.
  - Video hanya bisa diunduh lewat link member kita yang terkunci.

**5. Offline.**
- Semua 45 aplikasi + beranda jalan offline lewat `sw.js` (`src/sw.js`: simpan semua file, jaringan dulu, kalau gagal pakai simpanan).
- Syaratnya: link dibuka dengan https sekali saat online, lalu tunggu sebentar sampai tersimpan (`inti.js` baris 320).
- Data tersimpan di HP dan terikat ke alamat link.
- Asisten AI hanya menyalin prompt lalu membuka ChatGPT/Gemini, jadi bagian itu butuh internet.

**6. Yang kurang untuk orang awam, dan perbaikan terkecilnya.**
1. **Cloudflare Drop menghasilkan link `*.workers.dev`** (`panduan-online.html` 3a, PDF hal. 7). Domain ini diblokir di sebagian WiFi; masalah yang sama dengan alamat lama kita.
   → Jadikan Netlify Drop pilihan pertama, dan tambah 1 kalimat peringatan di bagian 3a.
2. **Update di Cloudflare menghasilkan link baru** (bagian 5). Pembeli yang pindah ke link baru akan melihat aplikasi kosong, dan peringatan soal ini belum ada.
   → Tambah 1 kalimat: "Data pembeli terikat ke link. Pakai Netlify supaya link tetap sama saat update."
3. **Pembeli si penjual ulang tidak punya panduan bermerek.** Video dan PDF ada di balik login kita, dan PDF memuat nama kita.
   → Paling kecil: arahkan penjual ulang ke tab **Cara pakai / ?** yang sudah ada di tiap aplikasi, dan ke tombol unduh video. Ini cukup 1 kalimat di langkah 3 bagian "Mulai" halaman member. Tidak perlu fitur baru.
4. Klaim situs dalam 60 menit wajib daftar akun dan verifikasi email. Langkahnya sudah ada di panduan, tapi ini titik paling rawan gagal.
   → Tambah kotak "Jangan tutup halaman sebelum klik Claim" di bagian 3a/3b.

Usul terkecil: 3–4 kalimat teks di `panduan-online.html` dan `member.html`, lalu PDF dibuat ulang. Tidak perlu mengubah kode aplikasi, harga, atau alur bayar.
