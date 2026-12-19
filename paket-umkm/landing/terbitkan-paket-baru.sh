#!/bin/bash
# B1 (19 Des): jalankan SESUDAH pemilik menambah produk "Mini Apps UMKM - Pakai Sendiri" (526582) ke toko "Apps's Store".
# 1) Produk Resell (526583) jadi "Pakai Sendiri + Hak Jual Ulang" Rp149.000  2) kirim halaman /promo baru (page 418914).
# (Harga Pakai Sendiri 682374 sudah Rp99.000 sejak 19 Des.) Varian & gerbang Worker tidak berubah: 682374=pakai, 682375=resell.
set -e; cd "$(dirname "$0")"
A='Authorization: Bearer proxy-injected'; J='Content-Type: application/json'; S=https://api.scalev.com/v3
python3 build.py && node tes.js
curl -sf -X PATCH $S/products/526583 -H "$A" -H "$J" -d '{"public_name":"45 Mini Apps UMKM (Pakai Sendiri + Hak Jual Ulang)","description":"45 aplikasi UMKM + hak jual ulang, alat Ganti Merek (nama, logo, nomor WA kamu), materi promosi, video tutorial + panduan PDF, Asisten AI, garansi berfungsi 7 hari. Cara akses: buka link produk, isi email + nomor WA saat beli."}' > /dev/null
curl -sf -X PATCH $S/products/526583/variants/bulk -H "$A" -H "$J" -d '{"field":"price","value":149000}' > /dev/null
python3 kirim.py 418914
curl -s https://miniapps.myscalev.com/promo | grep -c "Pakai sendiri atau jual lagi" && echo "OK: /promo baru live"
