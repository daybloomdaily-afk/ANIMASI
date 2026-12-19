# Konsep 19 Des: foto untuk LP Laundry Beres + desain baru LP 45 Aplikasi

Status: **KONSEP, menunggu konfirmasi pemilik.** Belum ada perubahan di halaman live.

Acuan: `day-bloom.orderhero.id/page/paket-dapur-lengkap` (sudah dibaca langsung, 19 Des).
Polanya: 6 foto realistis bernuansa hangat, cahaya alami, meja kayu, ubin hijau, barang nyata di sekitar HP.
Di bawah foto HP ada keterangan kecil "Ilustrasi. Tampilan asli aplikasinya ada di bawah."

---

## A. Prompt foto untuk LP Laundry Beres (`/laundry-beres`), meniru pola halaman acuan

Pakai di Gemini / ChatGPT / Midjourney. Layar HP/tablet di foto dibuat **polos hijau** (green screen),
lalu saya tempel screenshot asli Laundry Beres. Jadi tampilan aplikasinya asli, bukan karangan AI.

Kalimat gaya yang ditempel di akhir SETIAP prompt (sama seperti foto acuan):
> photorealistic lifestyle photo, warm natural window light, wooden counter, soft green tiles, cozy and tidy small Indonesian home business, realistic everyday objects, shallow depth of field, no people's faces unless described, no text, no logo, no watermark

| # | Pola di acuan | Dipasang di bagian | Rasio | Prompt |
|---|---|---|---|---|
| 1 | Hero: tangan pegang HP di dapur | **Hero** | 4:5 | Close-up of a hand holding a smartphone with a plain green screen, tilted slightly toward the camera, inside a small neighborhood laundry shop. On the wooden counter: a stack of neatly folded clothes in clear plastic bags, a digital laundry weighing scale, a small thermal receipt printer. Background softly blurred: two front-load washing machines, shelves of packed laundry, green tiled wall, a potted plant. |
| 2 | Kasus: belanjaan + daftar harga dicoret | **Masalah** ("uangnya ke mana?") | 4:5 | On a wooden counter: a laundry basket filled with a big bottle of detergent, softener refills, a pack of clear plastic laundry bags, a gas canister for the dryer, and an electricity token receipt. Next to it, a handwritten note titled "Modal" listing Sabun, Pewangi, Plastik, Gas, Listrik with old prices crossed out and higher prices written next to them, a blue pen on top. |
| 3 | Masalah: meja malam berantakan | **Masalah / rasa sakit** | 4:3 | A laundry shop counter at night under a warm lamp: an open notebook full of crossed-out handwritten order notes, scattered small paper laundry tickets, a calculator, a glass of iced tea, a pile of unlabeled laundry bags in the background, a smartphone with a plain green screen lying among the papers. Slightly tired, messy mood. |
| 4 | Sebelum / sesudah (dibelah dua) | **Anti tertukar** | 9:10 | Split image, two halves side by side of the same small laundry shop counter. Left half: messy, piles of unlabeled plastic laundry bags mixed together, handwritten scraps of paper, clothes spilling out. Right half: tidy, each laundry bag neatly packed with a small printed code label, a smartphone with a plain green screen on a wooden stand, a receipt printer. Same camera angle both sides. Leave a clean empty band at the top of each half for a label. |
| 5 | Isi paket (flat lay) | **Bonus / isi paket** | 4:5 | Top-down flat lay on a light cream textured surface: a smartphone with a plain green screen in the center, a tablet with a plain green screen showing as a video player, a printed checklist clipped to a small board, a printed price-list poster, a roll of thermal receipt paper, a few laundry code tags, a folded white towel and two wooden clothespins. Neat, airy, lots of empty space. |
| 6 | Hasil: tempat rapi, pesanan siap | **Penutup / harga** | 4:5 | A bright, tidy small laundry shop in the afternoon: rows of neatly packed laundry bags with printed labels on wooden shelves, marked ready for pickup, a smartphone with a plain green screen on a wooden stand on the counter, a wall calendar 2027, green tiled wall, a potted plant, warm calm mood. |

Label "SEBELUM" / "SESUDAH" di foto 4 saya tambahkan sendiri saat memasang (jangan minta AI menulis teks, hasilnya sering salah eja).
Setelah fotonya jadi: unggah ke `paket-umkm/landing-laundry/foto/` (nama 1-hero, 2-modal, 3-malam, 4-sebelum-sesudah, 5-isi-paket, 6-rapi), nanti saya tempel layar aplikasi + pasang di halaman.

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
8. Seperti halaman acuan: foto suasana besar dengan sudut membulat, keterangan kecil di bawahnya, judul tebal rata kiri, paragraf lega.
9. Huruf tetap seperti sekarang (tanpa unduhan font baru) supaya halaman tetap ringan.

### Cara kerja kalau disetujui
1. Ubah `paket-umkm/landing/src-bos.html` (CSS-nya saja + sedikit kelas), cek di HP & laptop pakai screenshot.
2. Kirim preview (gambar + artifact) ke pemilik → setelah disetujui baru dikirim ke Scalev (`kirim.py`).
