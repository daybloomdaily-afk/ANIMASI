# Laporan: log pengingat + tes QRIS & VA (21 Des 2026)

Lanjutan dari `docs/LAPORAN-PENGINGAT-DAN-PESANAN-UJI-21DES.md`. Semua jam di sini **WITA**.
Status: bagian 1 dan 2 **selesai** (21 Des ±05.30 WITA). Bagian 3 (cek hasil) dijadwalkan otomatis 23.15 WITA, cek awal 19.15 WITA.

## 1. Log pengingat — SELESAI

**Yang jalan**
- Log Cloudflare untuk Worker `mini-apps` sudah **aktif**.
- Setiap kali email pengingat dikirim ke pembeli, Worker menulis 1 baris log, contohnya:
  `{"log":"pengingat","pesanan":"261220KWGWLPA","tahap":2,"hasil":"berhasil"}`
  Kalau gagal: `"hasil":"gagal","alasan":"..."`.
- Di log **tidak ada** email, nama, atau nomor WA pembeli. Kalau pesan error dari Gmail kebetulan memuat email atau nomor, bagian itu diganti `[email]` / `[nomor]`.
- Log otomatis per kunjungan halaman sengaja **dimatikan**, karena bisa ikut mencatat data pengunjung. Yang masuk ke log hanya baris yang ditulis Worker sendiri.
- Jadwal, isi email, dan cara kirim **tidak berubah**. Tes lokal `node paket-umkm/mini/tes/pengingat.mjs`: 13/13 lulus (9 tes lama + 4 tes log baru).
- Deploy versi `fc4e4fef` pada 21 Des 05.27 WITA. Yang diganti hanya kode Worker. Situs, video, PDF, kunci rahasia, dan database tidak disentuh.
  - Versi sebelumnya `06efe1da`, bisa dipakai untuk mengembalikan kalau perlu.
- Setelah deploy: halaman `/` dan `/aktivasi.html` tetap terbuka (200). Pemeriksaan otomatis 5 menitan sukses tanpa error sejak 05.30 WITA.
- Melihat log: dashboard Cloudflare → Workers → mini-apps → Observability. Bisa juga lewat `python3 paket-umkm/mini/tes/log-pengingat.py`.

**Terbukti jalan (cek 19.15 WITA):** 2 baris log pertama muncul tepat waktu, tanpa email/nama/WA. Isinya cocok dengan catatan KV `ig:` (tahap 2 + jam kirim). Pemeriksaan 5 menitan tetap tanpa error.

## 2. Tes QRIS dan VA — SELESAI, keduanya jalan

Dua pesanan dibuat lewat form di `miniapps.myscalev.com/promo` (paket Rp99.000):
- Nama berawalan "Tes".
- Email `@mailinator.com` yang baru (bukan email pemilik).
- Nomor WA baru.
- Sebelum dipakai, email dan nomor itu dicek tidak ada di data pelanggan Scalev.

| | QRIS | VA BCA |
|---|---|---|
| Nomor pesanan | 261221LYIFMCR | 261221YAITHRY |
| Halaman bayar | ✅ **QR muncul**, ada tombol "Download QR Code", batas bayar 48 jam | ✅ **Nomor VA muncul**, atas nama "SingaPay-Scalev", ada tombol salin, batas bayar 24 jam |
| Payment Reference ID di Scalev | ✅ `261221LYIFMCR` (QRIS lewat DOKU) | ✅ `va_bca-01MAANRBXRYM6GJ3WHHCAZEB0A` |
| Nama tersimpan di Scalev | "Tes Qris Claude" ✅ (berawalan Tes, jadi tidak dikirimi pengingat) | "Tes Va Claude" ✅ |
| Sekarang | **Dibatalkan** (canceled) | **Dibatalkan** (canceled) |

Screenshot: `docs/tes-bayar-qris-21des.png`, `docs/tes-bayar-va-21des.png`.

Efek samping kecil: kemungkinan ada email notif "Order baru" untuk dua pesanan ini di email notif pemilik (±05.30 WITA). Abaikan saja.

## Temuan baru: pesanan uji 261221EXMTOCV tidak akan dapat pengingat

Laporan sebelumnya memperkirakan pesanan ini mendapat pengingat 1 (±04.05 WITA) dan pengingat 2 (±23.05 WITA) ke email pemilik. **Perkiraan itu salah.**
- Pengingat 1 **tidak terkirim**: tidak ada catatan KV `ig:261221EXMTOCV`.
- Sebabnya: email di pesanan itu sudah punya pesanan **lunas** 261212LFQLUFU. Worker memang sengaja tidak mengingatkan email yang sudah pernah lunas.
- Karena itu pengingat 2 juga **tidak akan** terkirim. Pada pengecekan 23.15 WITA, yang diharapkan untuk pesanan ini adalah **tidak ada log**. Kondisi itu benar, bukan rusak.

## 3. Cek hasil — DIJADWALKAN

| Pesanan | Perkiraan pengingat 2 | Hasil |
|---|---|---|
| 261220KWGWLPA (QRIS) | ±18.38 WITA | ✅ terkirim 18.40 WITA, log `tahap 2, berhasil`, KV `2|…10:40 UTC` |
| 261220WICRSYD (VA BCA) | ±19.02 WITA | ✅ terkirim 19.05 WITA, log `tahap 2, berhasil`, KV `2|…11:05 UTC` |
| 261221EXMTOCV (uji pemilik) | tidak ada (lihat temuan di atas) | _cek akhir 23.15 WITA_ (19.15: belum ada catatan, sesuai perkiraan) |

Setelah dicek, 261221EXMTOCV dibatalkan lewat API Scalev (`POST /v3/orders/change-status`).

## 4. Yang perlu pemilik lakukan

Tidak ada.
