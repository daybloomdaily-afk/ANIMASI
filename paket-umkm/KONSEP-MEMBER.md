# Konsep Halaman Member + Lisensi (DRAF, menunggu bos)

## Cara akses (keputusan bos: link rahasia dulu, login nanti)
- Setelah bayar di Scalev, pembeli otomatis dapat **link halaman member** lewat email/WA (fitur kirim produk digital Scalev).
- Link berisi kode acak panjang, tidak bisa ditebak (mis. `/m/r-8f3k2q9x/`), noindex, tidak tercantum di mana pun.
- Alat Ganti Merek dipindah ke dalam folder member Resell (sekarang masih bisa dibuka di `/ganti-merek.html`, ini akan ditutup).
- Kalau link bocor: kita ganti kodenya, lalu kirim link baru ke pembeli asli (lewat data Scalev).

## 3 halaman member (satu per paket)
| Isi | Satuan Rp25rb | Pakai Sendiri Rp79rb | Resell Rp199rb |
|---|---|---|---|
| Link app yang dibeli + cara pasang di HP | 1 app | 45 app | 45 app |
| Video tutorial | video app itu | 45 video | 45 + 3 video reseller |
| Panduan PDF cara pakai | ✓ | ✓ | ✓ (bisa ganti merek) |
| Alat Ganti Merek → ZIP | – | – | ✓ |
| Panduan online-kan (Cloudflare/Netlify) | – | – | ✓ |
| Materi promosi (caption, gambar, halaman jualan siap pakai) | – | – | ✓ (langkah 3) |
| Lisensi tertulis | pakai sendiri | pakai sendiri | hak jual ulang |
| Garansi Berfungsi + WA admin 085166662517 | ✓ | ✓ | ✓ |

Paket Satuan: pembeli pilih app di Scalev (1 produk per app, 45 produk), atau 1 produk "Satuan" lalu pilih app lewat WA ❓

## Draf lisensi singkat
**Pakai Sendiri / Satuan:** boleh dipakai untuk usaha sendiri tanpa batas waktu & perangkat. Tidak boleh dijual, dibagikan, atau diunggah ulang.
**Resell:** boleh ganti nama/logo/WA dan menjual ulang aplikasinya (dalam bentuk link/ZIP hasil Ganti Merek) dengan harga bebas, ke pembeli tanpa batas. Tidak boleh: menjual ulang **hak resell**/alat Ganti Merek/video & panduan reseller/materi promosi ini, mengaku sebagai pembuat asli kode, atau menjanjikan penghasilan ke pembeli. Video tutorial 45 app boleh diberikan ke pembelinya.
Garansi Berfungsi: kalau app tidak jalan sesuai panduan, kami perbaiki / kirim ulang. Tidak ada uang kembali.

## ⚠️ Perlu diputuskan sebelum jualan
- **Hosting app milik kita:** sekarang di Vercel Hobby, yang aturannya **non-komersial**. Untuk jualan perlu pindah ke **Cloudflare Pages (gratis, boleh komersial)**, atau Vercel Pro (±US$20/bln). Saran: Cloudflare Pages.
- Video tutorial untuk pembeli: tampil di halaman member (diputar dari hosting) atau diunggah ke YouTube (unlisted) milik bos?
