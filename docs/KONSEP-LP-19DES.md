# Konsep 19 Des: foto untuk LP Laundry Beres + desain baru LP 45 Aplikasi

Status: **KONSEP, menunggu konfirmasi pemilik.** Belum ada perubahan di halaman live.

Catatan: halaman contoh `day-bloom.orderhero.id/page/paket-dapur-lengkap` tidak bisa dibuka dari sesi cloud
(alamatnya diblokir jaringan sesi). Prompt di bawah memakai gaya umum halaman jualan produk digital:
mockup HP/laptop yang rapi, foto suasana usaha yang nyata, dan latar terang.
Kalau gaya contoh berbeda, kirim screenshot halamannya dan prompt-nya saya sesuaikan.

---

## A. Prompt foto untuk LP Laundry Beres (`/laundry-beres`)

Pakai di Gemini / ChatGPT / Midjourney. Semua rasio **4:5 (1080×1350)** kecuali yang ditulis lain.
Layar HP di foto dibuat **polos hijau** (green screen). Nanti screenshot aplikasi asli saya tempel di layarnya,
supaya tampilan aplikasinya tidak dikarang AI.

Kalimat gaya yang ditempel di akhir setiap prompt:
> photorealistic, natural soft daylight, clean bright tones, shallow depth of field, Indonesian small business, no text, no logo, no watermark

| # | Dipasang di bagian | Prompt |
|---|---|---|
| 1 | **Hero** (paling atas) | A smiling Indonesian woman in her 30s, wearing a simple hijab and apron, standing behind the counter of a small, tidy neighborhood laundry shop, holding a smartphone toward the camera with a plain green screen. Behind her: neatly folded clothes in clear plastic bags on shelves, a digital weighing scale, two front-load washing machines. Warm, trustworthy mood. |
| 2 | **Masalah** ("Laundry rame, tapi uangnya ke mana?") | A tired Indonesian laundry owner sitting at a cluttered counter at night, looking confused at a messy handwritten notebook and scattered paper receipts, a calculator, piles of unlabeled laundry bags behind him. Dim warm lamp light, slightly stressed mood, still realistic and respectful. |
| 3 | **Anti tertukar** | Close-up of hands attaching a small printed label with a code number to a clear plastic laundry bag of folded clothes, a thermal receipt printer and a smartphone with a plain green screen on the counter next to it. Clean bright counter, top-down 45-degree angle. |
| 4 | **Kabar WA & tagih** | An Indonesian young man picking up his laundry at a small laundry shop counter, looking at his phone and smiling, the shop owner handing him a neatly packed laundry bag. Bright friendly mood, focus on the handover moment. |
| 5 | **Laporan laba** | A laundry shop owner sitting relaxed at a clean desk in the corner of the shop, holding a tablet with a plain green screen, a cup of tea beside it, washing machines softly blurred in the background. Calm, in-control mood, evening light. |
| 6 | **Bonus / harga** (rasio 1:1) | Flat lay on a light grey surface: a smartphone and a small tablet both with plain green screens, a thermal receipt roll, a small laundry tag, a folded white towel, a few clothespins. Minimal, neat, lots of empty space. |

Setelah fotonya jadi: kirim/unggah ke repo (mis. `paket-umkm/landing-laundry/foto/`), nanti saya tempel layar aplikasi + pasang di halaman.

---

## B. Desain baru LP 45 Aplikasi (`/promo`) — terang, aksen warna logo UD

Isi, urutan bagian, harga, form Scalev, piksel & UTM **tidak diubah**. Yang berubah hanya tampilan.
(Catatan: ini mengganti keputusan lama di `paket-umkm/landing/offer.md` "Tampilan tetap gelap-lime".)

### Warna (diambil dari logo: navy + hijau neon + putih)
| Peran | Warna | Dipakai untuk |
|---|---|---|
| Latar utama | `#FFFFFF` | sebagian besar halaman |
| Latar selang-seling | `#F3F7FB` (abu kebiruan sangat muda) | bagian "alt" supaya ada ritme |
| Teks & judul | `#0B1630` (navy logo) | semua teks utama |
| Aksen utama | `#12D85A` (hijau logo, sedikit diredam) | tombol beli, centang, garis sorotan |
| Teks hijau di latar putih | `#0A9447` (hijau tua) | kata sorotan di judul, supaya terbaca |
| Aksen kedua | `#FFC83D` (kuning) | lencana harga promo, "Hemat", label bonus |
| Bagian kontras | navy `#0B1630` + teks putih | 1–2 pita saja: hero bawah & kotak harga, biar mirip logo |

### Perubahan tampilan
1. **Header**: putih, logo UD di kiri, tombol "Beli Sekarang" hijau di kanan, menempel saat digulir.
2. **Hero**: latar putih dengan pola garis diagonal hijau tipis di pojok (seperti latar logo), judul navy besar, kata "jual lagi" hijau tua,
   mockup HP sebelum/sesudah ganti merek di kartu bayangan lembut, tombol hijau besar + teks kecil "sekali bayar".
3. **Kartu**: sudut membulat 16px, bayangan lembut, garis tepi tipis abu. Ikon dalam lingkaran hijau muda.
4. **Bagian masalah**: kartu putih dengan ikon merah lembut (masalah) → kartu dengan centang hijau (solusi).
5. **Galeri tampilan aplikasi**: tetap berjalan, bingkai HP putih dengan bayangan.
6. **Kotak harga**: pita navy, paket "+ Hak Jual Ulang" diberi lencana kuning "Paling Laris" dan garis hijau.
7. **Form beli & FAQ**: putih bersih, kolom isian abu muda, tombol bayar hijau penuh lebar.
8. Huruf tetap seperti sekarang (tanpa unduhan font baru) supaya halaman tetap ringan.

### Cara kerja kalau disetujui
1. Ubah `paket-umkm/landing/src-bos.html` (CSS-nya saja + sedikit kelas), cek di HP & laptop pakai screenshot.
2. Kirim preview (gambar + artifact) ke pemilik → setelah disetujui baru dikirim ke Scalev (`kirim.py`).
