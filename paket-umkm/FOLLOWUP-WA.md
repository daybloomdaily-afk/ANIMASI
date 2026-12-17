# Follow-up WA pembeli belum bayar (draf, tunggu ACC bos)

Nomor WA toko: +62 851-6666-2517 (WA Business di HP bos). Nomor ini sudah jadi `contact_phone` toko Scalev "Apps's Store".

## Cara pakai (gratis, tanpa API)
Scalev sudah punya template chat follow-up manual di toko (Welcome, Follow Up 1–4, Order Detail, Processing, Completed, Up Selling).
Semua belum pakai WABA (`is_using_waba: false`), jadi tombolnya membuka WA di HP dengan teks terisi, lalu bos tinggal tekan kirim.
Isi teks template tidak bisa dibaca/diubah lewat API → bos tempel teks di bawah ini ke dashboard Scalev (pengaturan Follow Up Chat toko).
Ganti `{…}` dengan variabel yang disediakan editor Scalev (nama, nomor pesanan, total, link pembayaran, email).

## Template
**Follow Up 1 — ±1 jam setelah order**
> Halo Kak {nama} 👋 Ini dari Usaha Digital Id. Pesanan *Mini Apps UMKM – {produk}* ({total}) sudah kami terima, tinggal pembayarannya aja.
> Link bayar: {link_pembayaran}
> Kalau ada kendala bayar atau mau tanya dulu, balas chat ini ya 🙏

**Follow Up 2 — besok pagi**
> Pagi Kak {nama} ☀️ Mau ngingetin, pesanan #{nomor_pesanan} masih nunggu pembayaran.
> Begitu lunas, link akses 45 Mini Apps langsung dikirim ke email *{email}*. Kalau emailnya salah ketik, kabari di sini ya biar kami betulkan.
> Link bayar: {link_pembayaran}

**Follow Up 3 — sebelum batas bayar habis**
> Kak {nama}, link pembayaran pesanan #{nomor_pesanan} sebentar lagi berakhir. Kalau masih minat, bisa diselesaikan di sini: {link_pembayaran}
> Kalau nggak jadi juga nggak apa-apa, makasih udah mampir 🙏

Catatan: tanpa janji penghasilan, tanpa diskon/tekanan palsu. Follow Up 2 sengaja menyebut email karena pembeli yang gagal bayar (Thomas, Ard) emailnya salah.
