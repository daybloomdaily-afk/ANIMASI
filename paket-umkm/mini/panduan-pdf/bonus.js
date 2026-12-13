// 3 PDF bonus testimoni (dibuka lewat /cerita & /closing di Worker, disajikan dari dist/bonus/).
// Pakai: cd paket-umkm/mini && node panduan-pdf/bonus.js && python3 build.py
// Hasil: panduan-pdf/bonus-caption.pdf, bonus-skrip-wa.pdf, bonus-checklist.pdf
const { chromium } = require('playwright'), path = require('path');

const CSS = `@page{size:A4;margin:16mm 15mm}
*{box-sizing:border-box}body{font-family:system-ui,'Segoe UI',Roboto,sans-serif;color:#1f2937;font-size:11.5pt;line-height:1.5;margin:0}
.sampul{height:257mm;display:flex;flex-direction:column;justify-content:center;padding:0 10mm;background:linear-gradient(160deg,#0f766e,#134e4a);color:#fff;border-radius:6mm;page-break-after:always}
.sampul small{letter-spacing:.15em;text-transform:uppercase;opacity:.8;font-weight:700}
.sampul h1{font-size:34pt;line-height:1.1;margin:6mm 0}.sampul p{font-size:13pt;opacity:.9;max-width:140mm}
.sampul .kaki{margin-top:auto;padding-bottom:10mm;font-size:10pt;opacity:.75}
h2{color:#0f766e;font-size:17pt;margin:0 0 3mm;page-break-after:avoid}h2:not(:first-child){margin-top:8mm}
h3{font-size:12.5pt;margin:5mm 0 2mm;page-break-after:avoid}
.box{border:1px solid #d1d5db;border-radius:3mm;padding:3mm 4mm;margin:0 0 3mm;background:#f9fafb;page-break-inside:avoid;white-space:pre-line}
.box b.no{color:#0f766e;margin-right:2mm}
.tip{border-left:3px solid #f59e0b;background:#fffbeb;padding:3mm 4mm;margin:3mm 0;border-radius:0 3mm 3mm 0;page-break-inside:avoid}
.hari{border:2px solid #0f766e;border-radius:4mm;padding:4mm 5mm;margin:0 0 4mm;page-break-inside:avoid}
.hari h3{margin:0 0 2mm;color:#0f766e}.hari ul{margin:0;padding:0;list-style:none}.hari li{margin:1.5mm 0;padding-left:7mm;position:relative}
.hari li::before{content:'';position:absolute;left:0;top:1mm;width:4mm;height:4mm;border:1.5px solid #0f766e;border-radius:1mm}
.kecil{font-size:9.5pt;color:#6b7280}`;

const sampul = (label, judul, ket, kaki) => `<section class="sampul"><small>${label}</small><h1>${judul}</h1><p>${ket}</p><div class="kaki">${kaki}</div></section>`;
const kotak = (arr, mulai = 1) => arr.map((t, i) => `<div class="box"><b class="no">${mulai + i}.</b>${t}</div>`).join('');
const KAKI = 'Bonus Mini Apps UMKM · @usahadigitalid517 · Ganti semua [kurung siku] dengan datamu sendiri.';

// ---------------- 1. Caption (Resell, dibuka setelah kirim cerita) ----------------
const caption = sampul('Bonus Paket Resell', '30 Caption & Ide Konten Jualan Aplikasi', 'Tinggal salin, ganti [kurung siku], lalu posting di Status WA, IG, FB, atau TikTok. Disusun dari masalah yang paling sering dialami UMKM.', KAKI) + `
<h2>Cara pakai</h2>
<div class="tip">Posting 1 caption per hari, selalu dengan <b>gambar atau video layar aplikasi</b> (ambil dari Materi Promosi di halaman member, atau rekam layar HP saat demo). Taruh link aplikasimu di bio / akhir caption. Jangan menjanjikan penghasilan ke calon pembeli; jual manfaatnya: lebih rapi, lebih cepat, nggak lupa.</div>

<h2>A. Kenalkan masalah (1–8)</h2>
${kotak([
'Masih nyatet jualan di buku tulis? 📒\nBukunya basah, halamannya sobek, terus lupa siapa yang belum bayar.\nSekarang cukup dari HP: [nama aplikasi], langsung jadi laporan.\nMau lihat contohnya? Ketik "MAU" di komentar.',
'Tiap malam ngitung uang laci tapi selisih terus? 🤯\n[Kasir Simpel] ngitung total & kembalian otomatis, rekap omzet harian langsung jadi.\nCoba gratis dulu, link di bio.',
'"Bu, yang kemarin bon berapa ya?" 😅\nKalau catatan bon masih di ingatan, pasti ada yang kelewat.\n[Utang Piutang]: catat sekali, tagih sopan lewat WA sekali ketuk.',
'Stok habis pas lagi rame pembeli = rezeki lewat. 😢\n[Stok Barang] kasih peringatan kalau stok menipis + daftar belanja otomatis.',
'Pesanan kue buat Sabtu, DP-nya sudah masuk… tapi lupa dicatat? 😱\n[Catatan Pesanan & DP] nyimpen tanggal, isi, DP, dan sisa bayar. Nggak ada lagi pesanan terlupa.',
'Jualan di GoFood/ShopeeFood tapi kok untungnya tipis? 🤔\nBisa jadi harga belum dihitung sama potongan aplikasinya.\n[Harga Marketplace & Ojol] bantu hitung harga yang tetap untung.',
'Kasih diskon biar rame, ujung-ujungnya rugi? 📉\nCek dulu pakai [Cek Promo & Diskon Aman] sebelum pasang promo.',
'Usaha laundry masih nulis nota pakai kertas karbon? 🧺\n[Nota Laundry]: nota rapi, estimasi selesai otomatis, kabari "cucian siap" lewat WA.'
])}

<h2>B. Tunjukkan cara kerjanya (9–16)</h2>
${kotak([
'Ini cara bikin struk di [Kasir Simpel] dalam 10 detik ⏱️\n1. Tap produk\n2. Masukkan uang bayar\n3. Kirim struk ke WA pembeli\nSelesai. Nggak perlu printer.',
'Before: catatan kas di 3 buku berbeda.\nAfter: [Buku Kas Harian], uang usaha & uang pribadi terpisah, saldo langsung kelihatan.\n(lampirkan video layar)',
'Aplikasinya nggak perlu download dari Play Store. Buka link, ketuk "Tambahkan ke layar utama", jadi ikon kayak aplikasi biasa. Bisa jalan tanpa internet juga 📶❌',
'Logo & nama usaha kamu muncul di nota dan struk. Kelihatan lebih profesional di mata pelanggan ✨\n(lampirkan gambar struk dengan logo)',
'Hitung HPP itu ribet? Nggak juga.\nMasukkan bahan & takaran, [Hitung HPP] kasih modal per porsi + saran harga jual.\n(lampirkan video layar)',
'Daftar harga buat status WA, sekali ketuk jadi 📲\n[Katalog & Daftar Harga WA] ubah daftar produkmu jadi gambar/teks siap kirim.',
'Pelanggan lama yang udah lama nggak order? Sapa lagi.\n[Data Pelanggan & Repeat Order] kasih tahu siapa yang lama nggak beli, tinggal kirim WA.',
'1 menit demo: catat utang pelanggan → ketuk "Tagih" → WA sopan langsung terkirim.\n(video layar 30–60 detik)'
], 9)}

<h2>C. Ajakan & penawaran (17–24)</h2>
${kotak([
'Buat [jenis usaha] di [kota], aku punya aplikasi [nama] yang bisa langsung dipakai hari ini.\nHarga [harga], sekali bayar, bukan langganan.\nMinat? Chat aku ya.',
'Promo minggu ini: beli [aplikasi A], gratis [aplikasi B] 🎁\nBerlaku sampai [tanggal].',
'Nggak perlu laptop, nggak perlu jago teknologi. Kalau bisa pakai WA, bisa pakai aplikasi ini.\nAku bantu sampai bisa pakai. Chat aja.',
'Lagi cari aplikasi kasir yang nggak bayar bulanan? 🙋\nPunyaku sekali bayar [harga], pakai selamanya di HP kamu.',
'Siapa yang butuh aplikasi buat [masalah]? Komen "MAU", aku kirim link demonya gratis.',
'Tanggal gajian = waktunya rapihin catatan usaha 💼\nMulai dari [aplikasi], [harga] aja.',
'Hari ini aku bantu [jumlah] UMKM di sekitar [kota] pindah dari buku ke HP. Kamu mau jadi berikutnya?',
'Ada 45 aplikasi buat macam-macam usaha: warung, laundry, bengkel, catering, kos, olshop… Sebut usahamu di komentar, aku pilihkan yang cocok 👇'
], 17)}

<h2>D. Jawab keberatan & bangun kepercayaan (25–30)</h2>
${kotak([
'"Datanya aman nggak?" Data tersimpan di HP kamu sendiri, bukan di server orang lain. Bisa unduh cadangan kapan saja dari menu ⚙.',
'"Ribet nggak?" Tiap aplikasi ada video cara pakainya. Aku kirim videonya juga setelah kamu beli.',
'"Kalau ganti HP gimana?" Unduh cadangan di HP lama, pulihkan di HP baru. Aku pandu langkahnya.',
'"Kenapa murah?" Karena sekali bayar dan langsung jadi, bukan aplikasi yang dibuat khusus dari nol. Yang kamu bayar itu manfaatnya, bukan biaya programmer.',
'Kata pembeliku: "[kutip cerita asli pembelimu]" — [nama panggilan], [jenis usaha].\n(Pakai hanya cerita asli, dengan izin pembelinya.)',
'Behind the scene: begini aku bantu [nama usaha pembeli] pasang aplikasi kasir di HP-nya. 10 menit beres ✅\n(foto/video, minta izin dulu)'
], 25)}

<h2>10 ide konten video (rekam layar HP)</h2>
<div class="box">1. "1 hari pakai Kasir Simpel" (tiap transaksi direkam singkat)
2. Before/after: buku tulis vs aplikasi
3. "Aplikasi apa yang cocok buat usaha kamu?" (sebut 3 usaha + 3 aplikasi)
4. Demo 15 detik: tagih utang lewat WA
5. Bikin struk dengan logo sendiri
6. "Hitung HPP seblak / kopi / kue" pakai Hitung HPP
7. Pasang aplikasi di layar HP tanpa Play Store
8. Jawab 1 pertanyaan dari komentar
9. Kalender promo bulan ini (dari Kalender Promo & Ide Konten)
10. Cerita pembeli (dengan izin): masalahnya apa, sekarang gimana</div>
<p class="kecil">Boleh dipakai untuk promosi aplikasimu sendiri. PDF ini tidak untuk dijual ulang.</p>`;

// ---------------- 2. Skrip WA (Resell, dibuka setelah bukti closing) ----------------
const skrip = sampul('Bonus Tantangan Closing', 'Skrip Chat WA: dari Tanya sampai Repeat Order', 'Balasan siap pakai buat tiap tahap: sapa calon pembeli, jawab pertanyaan, closing, bantu setelah beli, sampai pembeli balik lagi beli aplikasi kedua.', KAKI) + `
<h2>Aturan main</h2>
<div class="tip">Balas cepat, singkat, sopan. Selalu kirim <b>demo</b> (link atau video layar) sebelum bicara harga. Jangan janjikan untung/penghasilan ke pembeli. Satu chat = satu pertanyaan.</div>

<h2>1. Menyapa calon pembeli</h2>
<h3>Ke kenalan / pelanggan sendiri</h3>
${kotak(['Halo [nama], aku sekarang bantu UMKM pakai aplikasi catatan usaha di HP. Usaha [jenis usaha] kamu masih nyatet manual nggak? Kalau iya, aku punya yang cocok, boleh aku kirim contohnya?'])}
<h3>Ke usaha yang belum kenal (datang langsung / DM)</h3>
${kotak(['Permisi [kak/bu/pak], aku [nama] dari [kota]. Aku lihat [nama usaha] rame banget. Aku punya aplikasi [kasir/nota/stok] yang jalan di HP, tanpa bulanan. Boleh aku tunjukkan 1 menit?'], 2)}
<h3>Balasan buat yang komen "MAU"</h3>
${kotak(['Makasih udah komen 🙏 Ini link demonya: [link]. Coba aja dulu, datanya contoh kok. Usahamu bidang apa? Biar aku pilihkan aplikasi yang paling pas.'], 3)}

<h2>2. Jawab pertanyaan yang paling sering</h2>
${kotak([
'<b>"Harganya berapa?"</b>\nUntuk [aplikasi] [harga], sekali bayar, dipakai selamanya. Udah sempat coba demonya? Kalau cocok, aku bantu pasang di HP kamu.',
'<b>"Harus download di Play Store?"</b>\nNggak perlu. Cukup buka link di Chrome, lalu "Tambahkan ke layar utama". Jadi ikon kayak aplikasi biasa dan bisa jalan tanpa internet.',
'<b>"Datanya aman?"</b>\nData tersimpan di HP kamu sendiri. Saran aku: tiap minggu unduh cadangan dari menu ⚙, simpan di WA atau Google Drive.',
'<b>"Bisa dipakai 2 HP?"</b>\nBisa dibuka di HP mana saja lewat link-nya. Tapi datanya tersimpan per HP, jadi sebaiknya 1 HP buat mencatat.',
'<b>"Kok murah? Ada biaya lagi nggak?"</b>\nNggak ada biaya bulanan. Sekali bayar, link-nya punya kamu.',
'<b>"Nanti kalau bingung gimana?"</b>\nTiap aplikasi ada video cara pakainya, aku kirim setelah bayar. Kalau masih bingung, chat aku aja.',
'<b>"Nanti dulu ya"</b>\nSiap, santai aja 🙏 Aku kirim videonya dulu ya biar bisa ditonton pas senggang: [video]. Nanti aku tanya lagi minggu depan, boleh?'
], 4)}

<h2>3. Closing</h2>
${kotak([
'Oke, aku siapkan [aplikasi] pakai nama & logo [nama usaha] ya. Pembayaran bisa transfer ke [rekening/e-wallet] [harga]. Begitu masuk, aku kirim link-nya + videonya.',
'Mau sekalian [aplikasi kedua]? Biasanya usaha [jenis] pakai [aplikasi A] buat jualan + [aplikasi B] buat catatan [utang/stok]. Kalau ambil 2, jadi [harga paket].',
'Siap, sudah aku terima 🙏 Ini link aplikasimu: [link]. Video cara pakainya: [video]. Langkah pertama: buka link → ⚙ → isi nama usaha & logo.'
], 11)}

<h2>4. Setelah pembeli bayar</h2>
${kotak([
'<b>Hari ke-1:</b> Udah berhasil dibuka? Kalau sudah tambah ke layar utama, coba catat 1 transaksi dulu ya. Kalau ada yang bingung, kirim screenshot aja.',
'<b>Hari ke-3:</b> Gimana [aplikasi]-nya, udah kepake? Ada yang mau ditanyain?',
'<b>Hari ke-7:</b> Udah seminggu nih 🙌 Jangan lupa unduh cadangan dari menu ⚙ ya, biar data aman kalau ganti HP.'
], 14)}

<h2>5. Minta cerita & rekomendasi (tanpa maksa)</h2>
${kotak([
'Seneng banget aplikasinya kepake 🙏 Kalau boleh, aku pengen kutip 1 kalimat ceritamu buat promosi (nama disingkat). Boleh? Kalau nggak juga nggak apa-apa kok.',
'Kalau ada teman sesama pedagang yang masih nyatet manual, boleh kenalkan ke aku ya. Nanti aku kasih [bonus/potongan] buat kamu dan temanmu.'
], 17)}

<h2>6. Repeat order: tawarkan aplikasi kedua</h2>
${kotak([
'Halo [nama], [aplikasi] masih lancar? Aku kepikiran, usahamu kan ada [karyawan/stok/pesanan DP], ada aplikasi [nama] yang pas buat itu. Mau aku kirim demonya?',
'Menjelang [Lebaran/akhir bulan/tahun baru] biasanya pesanan naik. Mau pakai [Catatan Pesanan & DP] biar nggak ada yang terlewat? Khusus pelanggan lama [harga spesial].',
'Ada aplikasi baru yang cocok buat [jenis usaha]: [nama aplikasi]. Karena kamu pelanggan lama, aku kasih harga [harga] sampai [tanggal].'
], 19)}

<h2>Pasangan aplikasi yang cocok ditawarkan bersama</h2>
<div class="box">Warung/toko: Kasir Simpel + Stok Barang + Utang Piutang
Kuliner/catering: Hitung HPP + Catatan Pesanan & DP + Hitung Paket Catering
Olshop: Rekap Pesanan Olshop + Katalog & Daftar Harga WA + Hitung Untung Reseller
Laundry: Nota Laundry + Hitung Tarif Laundry + Data Pelanggan
Bengkel/servis: Nota Servis & Pengingat + Stok Barang + Buku Kas Harian
Kos/kontrakan: Tagihan Kos & Kontrakan + Pengingat Tagihan Usaha
Salon/barbershop: Antrean & Booking + Gaji & Absen Karyawan + Kartu Stempel</div>
<p class="kecil">Boleh dipakai untuk jualan aplikasimu sendiri. PDF ini tidak untuk dijual ulang.</p>`;

// ---------------- 3. Checklist 7 hari (semua paket; Resell boleh membagikan ke pembelinya) ----------------
const hari = (n, judul, isi) => `<div class="hari"><h3>Hari ${n} · ${judul}</h3><ul>${isi.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
const checklist = sampul('Bonus Mini Apps UMKM', 'Checklist 7 Hari Usaha Lebih Rapi', 'Satu langkah kecil per hari, 10–15 menit saja. Setelah 7 hari, catatan usaha kamu sudah pindah dari buku ke HP dan jadi kebiasaan.', 'Bonus Mini Apps UMKM · @usahadigitalid517 · Boleh dicetak dan ditempel di dekat kasir.') + `
<h2>Sebelum mulai</h2>
<div class="tip">Pilih <b>1 HP</b> yang paling sering dipegang saat jualan. Semua catatan disimpan di HP itu. Centang kotak tiap selesai satu langkah.</div>
${hari(1, 'Pasang & kenalan', ['Buka aplikasi utama (misalnya Kasir Simpel / Buku Kas) dan <b>tambahkan ke layar utama</b>', 'Buka ⚙, isi nama usaha, nomor WA, dan logo', 'Tonton video cara pakainya sampai habis', 'Coba-coba pakai data contoh, lalu hapus data contoh kalau sudah paham'])}
${hari(2, 'Masukkan daftar produk', ['Masukkan 10 produk/jasa paling laku beserta harganya', 'Kalau jual barang: isi stok awal di Stok Barang', 'Kalau belum tahu modal per produk: hitung dulu di Hitung HPP & Harga Jual'])}
${hari(3, 'Semua transaksi lewat HP', ['Catat <b>setiap</b> penjualan hari ini di Kasir Simpel (bukan di buku)', 'Kirim 1 struk ke WA pelanggan, lihat reaksinya', 'Malamnya: cek rekap omzet hari ini, cocokkan dengan uang di laci'])}
${hari(4, 'Pisahkan uang usaha & pribadi', ['Catat semua pengeluaran usaha hari ini di Buku Kas Harian (belanja bahan, bensin, plastik…)', 'Kalau ambil uang usaha untuk keperluan pribadi, catat juga sebagai "ambil pribadi"', 'Tentukan 1 jam tetap tiap hari untuk mencatat'])}
${hari(5, 'Bereskan utang & pesanan', ['Pindahkan semua bon/kasbon pelanggan dari buku ke Utang Piutang', 'Catat utangmu ke supplier juga', 'Pesanan yang belum diambil/DP: masukkan ke Catatan Pesanan & DP', 'Kirim 1 pengingat tagihan sopan lewat tombol WA'])}
${hari(6, 'Amankan data', ['Buka ⚙ → <b>Unduh cadangan</b> di tiap aplikasi yang dipakai', 'Kirim file cadangan ke WA sendiri atau simpan di Google Drive', 'Pasang pengingat di HP: "Unduh cadangan" tiap hari Minggu'])}
${hari(7, 'Lihat hasilnya & jadikan kebiasaan', ['Buka laporan / rekap minggu ini: omzet, pengeluaran, yang belum bayar', 'Tulis 1 hal yang berubah dibanding saat masih pakai buku', 'Pilih 1 aplikasi tambahan yang cocok untuk minggu depan (misalnya Data Pelanggan atau Target Penjualan)'])}
<h2>Rutin setelah 7 hari</h2>
<div class="box">Tiap hari: catat semua penjualan & pengeluaran, cek rekap malam hari
Tiap minggu: unduh cadangan, tagih utang yang lewat jatuh tempo, cek stok menipis
Tiap bulan: lihat laporan bulanan, bandingkan dengan bulan lalu, atur target bulan depan</div>
<p class="kecil">Boleh dicetak, disimpan, dan (untuk pemegang Paket Resell) dibagikan gratis ke pembeli aplikasimu.</p>`;

(async () => {
  const b = await chromium.launch();
  for (const [nama, isi] of [['caption', caption], ['skrip-wa', skrip], ['checklist', checklist]]) {
    const p = await b.newPage();
    await p.setContent(`<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${isi}</body></html>`);
    await p.pdf({ path: path.join(__dirname, `bonus-${nama}.pdf`), format: 'A4', printBackground: true });
    await p.close(); console.log('bonus-' + nama + '.pdf');
  }
  await b.close();
})();
