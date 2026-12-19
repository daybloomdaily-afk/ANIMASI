# Laporan siap iklan (19 Des 2026)

Branch: `claude/zen-curie-kh0cwk`. Tidak ada yang diunggah ke Meta.

## Ringkas
| Bagian | Status |
|---|---|
| A1 /promo baru | ✅ Live. Rp99.000 & Rp149.000, tanpa harga coret, tanpa hitung mundur, tanpa Satuan. Form memilih varian 682374 (Rp99.000) / 682375 (Rp149.000). |
| A2 UTM ke pesanan | ✅ Sudah jalan otomatis, tidak perlu diperbaiki (diuji di /promo dan /laundry-beres). |
| A3 Skrip laporan per utm_content | ✅ `paket-umkm/landing/laporan-utm.py` |
| B VO M1/M2 | ✅ Pakai VO pemilik (`paket-umkm/iklan/vo/M1.mp3` 25,5 dtk, `M2.mp3` 23,5 dtk). Whisper: semua kata cocok dengan naskah. Gemini TTS tidak dipakai. |
| C Video M1/M2 | ✅ Final dengan VO pemilik: `paket-umkm/iklan-v3/M1/out/M1.mp4` (28,1 dtk) & `M2/out/M2.mp4` (25,7 dtk), 1080×1920. Still dicek. M1 sedikit di atas target 27 dtk karena VO 25,5 dtk (VO tidak dipercepat). |

## A. Halaman & pelacakan
1. `bash paket-umkm/landing/terbitkan-paket-baru.sh` → 27/27 tes lokal lulus, produk 526583 jadi "Pakai Sendiri + Hak Jual Ulang" Rp149.000, halaman /promo (page 418914) terbit.
   Cek live (browser, HP 390px): teks memuat Rp99.000 & Rp149.000; tidak ada elemen bergaris coret, tidak ada hitung mundur atau kata "berakhir", tidak ada paket Satuan
   (kata "satuan" hanya muncul di deskripsi aplikasi Nota Laundry "kiloan & satuan"). Data toko Scalev di halaman: 682374 = 99000.00, 682375 = 149000.00.
   Tombol paket → form memilih paket yang benar (total Rp99.000 / Rp149.000).
2. UTM: Scalev SDK membaca `utm_source/medium/campaign/content/term` dari URL halaman saat form dikirim, lalu menyimpannya di `metadata` pesanan.
   Bukti: pesanan /promo 13–14 Des dari iklan berisi utm_campaign/utm_content (id kampanye & id iklan Meta).
   Uji 19 Des: form /promo dan /laundry-beres diisi di browser dengan `?utm_...=CEK-...`, semua permintaan POST dicegat (tidak ada pesanan yang dibuat):
   payload `POST /api/v3/pages/<page>/orders` membawa kelima UTM. Jadi tidak ada yang perlu diperbaiki.
   Syarat: URL iklan di Meta harus memakai parameter URL (lihat `paket-umkm/iklan/MATERI-IKLAN-19DES.md`).
3. `python3 paket-umkm/landing/laporan-utm.py [--sejak 2026-12-20]` → tabel halaman × utm_campaign × utm_content: jumlah pesanan & lunas (settled/completed). Tanpa data pembeli.
   Contoh sejak 10 Des: 11 pesanan, 2 lunas (8 pesanan /promo ber-UTM dari 6 iklan, 1 di antaranya lunas).

## B. VO M1 & M2: terhambat kunci API
- `GEMINI_API_KEY` di sesi ini bukan kunci asli (19 karakter, cuma pengganti). Kunci asli ada sebagai network secret, tapi disuntik proxy sebagai `Authorization: Bearer`.
  API native Gemini (yang membuat TTS) menolaknya: 401 `API_KEY_SERVICE_BLOCKED`.
- Jalur cadangan, endpoint OpenAI-compatible (menerima Bearer), dicoba 4 kali tanpa hasil: model 2.5 membuat audio tapi audionya tidak ikut dikirim, model 3.1/3.8 menolak format audionya.
  Gua berhenti di situ supaya jatah tidak terbuang. Total terpakai: 4 panggilan, tanpa audio.
- **Yang perlu pemilik lakukan:** di pengaturan environment (menu environment di judul sesi → Edit → Network secrets), ubah secret untuk host
  `generativelanguage.googleapis.com` supaya memakai header **`x-goog-api-key`** tanpa prefix (nilainya kunci dari Google AI Studio). Lalu mulai sesi baru.
- Begitu kunci benar, jalankan:
  ```
  python3 paket-umkm/iklan/vo/buat_vo.py M1    # 1 panggilan, Charon (pria)
  python3 paket-umkm/iklan/vo/buat_vo.py M2    # 1 panggilan, Aoede (wanita)
  ```
  Skrip memakai API native (`gemini-2.5-flash-preview-tts`) dan menyimpan jawaban mentah sebelum diolah.

## C. Video M1 & M2 (HyperFrames)
Folder: `paket-umkm/iklan-v3/M1`, `M2`. Pola sama dengan M3 (`v3_umum.py`), ditambah `m12_umum.py` (HP lebih kecil, grid 45, ganti merek, font tulisan tangan Caveat),
`ambil-layar.js` (layar asli Kasir / Stok / Utang Piutang / Nota dari `mini/dist`, plus posisi kotak), `vo_waktu.py` (Whisper → waktu kata + cek salah ucap), `titik.py` (waktu still untuk dicek).

- **M1** (biru → kuning → ungu → toska → biru muda → biru/pink → ungu): judul "Coba perhatikan" + kartu Warung/Laundry/Kos + "dekat rumahmu" → buku tulis
  ditulis lalu dicoret per kata (utang, stok, kas, "???", label Angka contoh) → buku berbalik jadi HP berisi ikon → "1 paket, 45 aplikasi usaha" dengan grid dan angka naik →
  layar asli Kasir (ketuk Nasi Goreng, Pesanan disorot) → Catatan Utang (kartu Bu Ani disorot, menyambung ke catatan buku) → "Tanpa bayar bulanan" → ganti merek "Rina Apps" →
  penutup "Mulai Rp99.000 · Sekali bayar · tanpa langganan".
- **M2** (pink → hijau → biru muda → ungu → pink → kuning → ungu): "Masih jualan ebook?" ebook dibuka sekali ("Dibaca 1×") lalu abu-abu berdebu + sarang laba-laba →
  kalender Sen–Min dicentang tiap hari + ikon aplikasi diketuk → ikon Kasir/Stok/Utang/Nota disorot bergantian sesuai kata, layar asli berganti dengan sorotan →
  grid 45 dicentang + "Semuanya sudah jadi" → ketik nama "Rina Apps", logo "RA" muncul, header berganti → kartu posting sosmed generik (tanpa logo merek), video diputar,
  hati melayang (tanpa angka) → profil dengan "Link di bio" disorot → penutup "Rp149.000 + Hak Jual Ulang · Sekali bayar".
- Zona aman Reels: takarir di y 1400–1520 (di atas 20% bawah = 1536), teks penting x < 950 (12% kanan). HP diperkecil (480 px, atas 270) supaya takarir tidak menimpa HP.
- Sudah dicek dari still per adegan: 3 bug dibetulkan (judul adegan dihitung dari awal video, kotak sorotan Pesanan terbawa ke layar Utang, kotak kalender salah sasaran)
  dan 2 judul yang terlalu lebar diperkecil.
- Draf visual (tanpa suara VO, hanya musik 8% + SFX, waktu kata perkiraan): `M1/out/M1-draf-tanpa-VO.mp4`, `M2/out/M2-draf-tanpa-VO.mp4`.
  **Ini bukan video final**: takarir dan aksi akan bergeser mengikuti VO asli.
- Membuat versi final setelah VO ada:
  ```
  cd paket-umkm/iklan-v3
  python3 vo_waktu.py M1 && (cd M1 && python3 gen.py && npx --yes hyperframes@0.10.39 snapshot --at=$(python3 ../titik.py M1) --no-end && npx --yes hyperframes@0.10.39 render -o out/M1.mp4)
  python3 vo_waktu.py M2 && (cd M2 && python3 gen.py && npx --yes hyperframes@0.10.39 snapshot --at=$(python3 ../titik.py M2) --no-end && npx --yes hyperframes@0.10.39 render -o out/M2.mp4)
  ```
  `vo_waktu.py` mencetak kata yang beda antara naskah dan Whisper. Whisper small sering salah dengar (mis. "hape" untuk HP), jadi daftar itu perlu dinilai dulu; ulang TTS hanya kalau memang salah ucap.
  Ada `assert` di M1 yang menghentikan gen.py kalau ketikan "Rina Apps" tidak selesai sebelum kata "namamu".

## Teks iklan
Sudah ditambahkan di `paket-umkm/iklan/MATERI-IKLAN-19DES.md` (bagian "M1 & M2"), lengkap dengan parameter URL UTM.

## Langkah berikutnya
1. Pemilik: ubah header network secret Gemini ke `x-goog-api-key`, lalu mulai sesi baru.
2. Sesi berikutnya: buat VO M1 & M2 → Whisper → gen.py → cek still → render final → kirim ke pemilik.
3. Unggah ke Meta hanya kalau pemilik minta.
