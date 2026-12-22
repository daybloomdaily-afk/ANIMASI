// Panduan PDF lengkap Mini Apps UMKM: screenshot asli dari dist/ → HTML → PDF A4 (Playwright).
// Pakai: cd paket-umkm/mini && python3 build.py && node panduan-pdf/buat.js && python3 build.py
// Hasil: panduan-pdf/panduan-lengkap.pdf (Paket Resell) + panduan-pdf/panduan.pdf (Satuan & Pakai Sendiri, tanpa bagian reseller).
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const MINI = path.join(__dirname, '..'), DIST = path.join(MINI, 'dist'), GBR = path.join(__dirname, 'gbr');
const KODE = require('../src/member.json'), BANTU = require('../src/bantuan.json');
const TUT = path.join(MINI, '../video-iklan/public/tutorial');
fs.mkdirSync(GBR, { recursive: true });

// server statis + jawaban tiruan untuk tombol yang memanggil Worker
const srv = http.createServer((q, s) => {
  if (q.method === 'POST') {
    let b = ''; q.on('data', d => b += d); q.on('end', () => {
      s.setHeader('content-type', 'application/json');
      if (q.url === '/tanya') return s.end(JSON.stringify({ jawab: 'Buka link aktivasi di HP baru, isi email dan nomor WhatsApp. Kalau 2 slot sudah penuh, ketuk "Ya, lepas perangkat terlama". Reset mandiri bisa 1x tiap 30 hari.' }));
      if (q.url === '/aktivasi') return s.end(JSON.stringify({ konfirmasiReset: true, pesan: 'Pesanan ini sudah aktif di 2 perangkat. Ganti HP? Kamu bisa melepas perangkat yang PALING LAMA diaktifkan, lalu memakai perangkat ini. Perangkat lama langsung tidak bisa membuka halaman member. Reset mandiri hanya bisa 1x tiap 30 hari.' }));
      s.end('{}');
    }); return;
  }
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.jpg') ? 'image/jpeg' : f.endsWith('.png') ? 'image/png' : 'application/octet-stream' }); s.end(d); });
}).listen(0);
const URL0 = () => `http://localhost:${srv.address().port}`;

async function foto(b) {
  const p = await b.newPage({ viewport: { width: 360, height: 720 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'id-ID' });
  await p.addInitScript(() => localStorage.setItem('mini:pamer', '1')); // dialog Kartu pamer jangan menutupi tangkapan layar
  const jepret = async (nama, sel) => {
    const o = { path: path.join(GBR, nama + '.jpg'), type: 'jpeg', quality: 72 };
    if (sel) await (await p.$(sel)).screenshot(o); else await p.screenshot(o);
  };
  const buka = async (u, t = 500) => { await p.goto(URL0() + u); await p.waitForTimeout(t); };
  // aktivasi
  await buka('/aktivasi.html'); await jepret('aktivasi');
  await p.fill('#email', 'kamu@email.com'); await p.fill('#wa', '081234567890'); await p.click('#kirim'); await p.waitForTimeout(300); await jepret('aktivasi-reset');
  await p.click('#kartuLapor summary'); await jepret('aktivasi-lapor', '#kartuLapor');
  // member resell
  const M = `/m/${KODE.resell}/`;
  await buka(M); await jepret('member-atas');
  await jepret('member-isi', '.isi');
  await jepret('member-reseller', '#reseller');
  await p.click('#apps details:first-child summary'); await p.waitForTimeout(200); await jepret('member-app', '#apps details:first-child');
  await p.fill('#cariFaq', 'data'); await p.click('#faqIsi details:first-child summary'); await jepret('member-faq', '#faq');
  await p.fill('#q', 'Saya ganti HP, gimana?'); await p.click('#qKirim'); await p.waitForTimeout(400); await jepret('member-ai', '#asisten');
  await jepret('member-lapor', '#lapor');
  // aplikasi Kasir (data contoh)
  await buka('/kasir.html', 700); await jepret('kasir');
  await p.click('header [data-t="_bantu"]'); await p.waitForTimeout(300); await jepret('kasir-bantu');
  await p.click('header [data-t="_atur"]'); await p.waitForTimeout(300); await jepret('kasir-atur');
  await buka('/index.html', 700); await jepret('katalog');
  // alat reseller
  await buka(M + 'ganti-merek.html', 1200); await jepret('ganti-merek');
  await p.setViewportSize({ width: 360, height: 1100 }); await p.evaluate(() => document.querySelector('iframe') && document.querySelector('iframe').scrollIntoView()); await p.waitForTimeout(500); await jepret('ganti-merek-pratinjau');
  await p.setViewportSize({ width: 360, height: 720 });
  await buka(M + 'promosi.html', 1200); await jepret('promosi');
  await p.close();
}

const img = (src, ket, kelas = '') => `<figure class="${kelas}"><img src="${src}"><figcaption>${ket}</figcaption></figure>`;
const g = n => 'file://' + path.join(GBR, n + '.jpg');
const t = (s, n) => 'file://' + path.join(TUT, s, n + '.png');
const pnd = n => 'file://' + path.join(MINI, 'src/panduan', n + '.jpg');
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function html(lengkap) {
  const R = lengkap ? '' : ' hidden';  // bagian khusus reseller
  const faq = BANTU.faq.filter(([k]) => lengkap || !['Ganti Merek', 'Online-kan', 'Jualan'].includes(k));
  const kat = [...new Set(faq.map(f => f[0]))];
  const batas = BANTU.batasan.filter(x => lengkap || !x.startsWith('Untuk Paket Resell'));
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><style>
@page{size:A4;margin:16mm 15mm 18mm}
*{box-sizing:border-box}body{font:11.2pt/1.5 Inter,'Segoe UI',system-ui,sans-serif;color:#0f172a;margin:0;counter-reset:bab}
h1{font-size:30pt;line-height:1.1;margin:0 0 8px;color:#0f766e}h2{font-size:17pt;margin:0 0 8px;color:#0f766e;break-after:avoid}
h2::before{counter-increment:bab;content:counter(bab) ". "}h2.nol::before{content:"0. ";counter-increment:none}
h3{font-size:12.5pt;margin:14px 0 4px;break-after:avoid}
section{break-before:page}section.awal{break-before:auto}
p{margin:4px 0 8px}ol,ul{margin:4px 0 10px;padding-left:22px}li{margin:3px 0}
.kotak{border:1.5px solid #99f6e4;background:#f0fdfa;border-radius:10px;padding:8px 12px;margin:8px 0;break-inside:avoid}
.awas{border-color:#fdba74;background:#fff7ed}
.gbr{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0;break-inside:avoid}
figure{margin:0;width:150px;break-inside:avoid}figure.l{width:205px}figure.xl{width:300px}
figure img{width:100%;border:1px solid #cbd5e1;border-radius:10px;display:block}figcaption{font-size:8.5pt;color:#475569;margin-top:3px;text-align:center}
.sampul{height:250mm;display:flex;flex-direction:column;justify-content:center}
.sampul .sub{font-size:14pt;color:#334155}.toc li{margin:5px 0;font-size:12pt}
table{border-collapse:collapse;width:100%;font-size:10pt;margin:6px 0}td,th{border:1px solid #cbd5e1;padding:5px 7px;text-align:left;vertical-align:top}th{background:#f1f5f9}
.faq b{display:block;margin-top:6px}.faq p{margin:0 0 4px}
.hidden,[hidden]{display:none!important}small{color:#64748b}
</style></head><body>

<div class="sampul">
 <p style="color:#64748b;font-weight:700;letter-spacing:.08em">PANDUAN ${lengkap ? 'LENGKAP · PAKET RESELL' : 'PEMAKAIAN'}</p>
 <h1>Mini Apps UMKM<br>dari awal sampai akhir</h1>
 <p class="sub">${lengkap ? 'Aktivasi → coba aplikasi → Ganti Merek → online-kan → nawarin ke UMKM → bantu pembelimu.' : 'Aktivasi → kenali halaman member → pakai aplikasi → pasang di HP → simpan data dengan aman.'}</p>
 <div class="kotak"><b>Cara pakai panduan ini:</b> ikuti bab berurutan. Tiap bab ada videonya di halaman member. Pertanyaan yang tidak ada di sini: cek bab FAQ, lalu tanya <b>Asisten AI</b> di halaman member (24 jam). Aplikasi error: <b>Lapor Gangguan</b> (bab terakhir). Tidak ada layanan chat/WA admin.</div>
 <h3>Isi</h3>
 <ol class="toc" start="0">
  <li>Isi paket & yang perlu disiapkan</li><li>Aktivasi (2 perangkat, ganti HP mandiri)</li><li>Kenali halaman member</li><li>Coba aplikasi (data contoh, tombol ?, cadangan)</li>
  ${lengkap ? '<li>Ganti Merek</li><li>Online-kan aplikasimu (gratis)</li>' : ''}<li>Pasang di layar HP</li>
  ${lengkap ? '<li>Cara nawarin ke UMKM</li><li>Bantu pembelimu</li>' : ''}<li>FAQ & masalah umum</li><li>Batasan, Garansi Berfungsi & cara lapor</li>
 </ol>
</div>

<section><h2 class="nol">Isi paket & yang perlu disiapkan</h2>
 <h3>Yang kamu dapat</h3>
 <ul>
  <li><b>${lengkap ? '45 aplikasi' : 'Aplikasi sesuai paketmu'}</b> untuk UMKM: kasir, nota, buku kas, stok, utang, pelanggan, laundry, kos, servis, dan lainnya. Jalan di browser HP/laptop, bisa dipasang di layar HP, jalan tanpa internet, tanpa biaya bulanan.</li>
  <li><b>Video tutorial</b> tiap aplikasi + video pasang di HP.</li>
  <li><b>Halaman member</b>: tempat membuka semua aplikasi, video, panduan ini, FAQ, Asisten AI, dan form Lapor Gangguan.</li>
  <li class="${R}"><b>Alat Ganti Merek</b>: ganti nama, logo, nomor WA, warna di semua aplikasi sekaligus, lalu unduh ZIP.</li>
  <li class="${R}"><b>Panduan online-kan</b> (hosting gratis) + <b>Materi Promosi</b> (caption & gambar 45 aplikasi) + <b>hak jual ulang</b>.</li>
 </ul>
 <h3>Yang perlu disiapkan</h3>
 <ul>
  <li>HP Android (Chrome) atau iPhone (Safari), atau laptop. Internet untuk membuka pertama kali.</li>
  <li><b>Email</b> + <b>nomor WhatsApp</b> yang dipakai saat mengisi formulir pembelian. Tidak perlu nomor pesanan.</li>
  <li class="${R}">Logo usahamu (gambar persegi PNG/JPG, opsional) + nomor WA yang akan dipakai pembelimu untuk menghubungimu.</li>
  <li class="${R}">Email aktif untuk daftar akun hosting gratis (Netlify atau Cloudflare).</li>
 </ul>
 <div class="gbr">${img(g('katalog'), 'Halaman daftar aplikasi')}${img(g('kasir'), 'Contoh: Kasir Simpel')}${img(g('member-atas'), 'Halaman member')}</div>
</section>

<section><h2>Aktivasi</h2>
 <ol>
  <li>Buka link akses dari email pembelian (atau link aplikasi mana pun). Muncul halaman <b>Aktifkan aplikasi kamu</b>.</li>
  <li>Isi <b>email</b> dan <b>nomor WhatsApp</b> saat membeli (08… atau 628… sama saja), lalu ketuk <b>Aktifkan</b>.</li>
  <li>Berhasil → kamu langsung dibawa ke halaman member. <b>Simpan link halaman member</b> (bookmark atau kirim ke WA sendiri).</li>
 </ol>
 <div class="kotak"><b>2 perangkat.</b> Satu pesanan bisa aktif di 2 HP/laptop sekaligus. Membuka ulang di perangkat yang sama tidak menambah slot.</div>
 <h3>Ganti HP (reset mandiri)</h3>
 <ol>
  <li>Di HP baru, buka link aktivasi dan isi email + nomor WhatsApp seperti biasa.</li>
  <li>Kalau 2 slot sudah penuh, muncul pertanyaan <b>Ganti HP?</b>. Ketuk <b>Ya, lepas perangkat terlama & aktifkan di sini</b>.</li>
  <li>Perangkat yang paling lama diaktifkan langsung tidak bisa membuka halaman member lagi. Perangkat lainnya tetap aktif.</li>
 </ol>
 <div class="kotak awas">Reset mandiri hanya bisa <b>1 kali tiap 30 hari</b>. Kalau sudah dipakai, pesan di layar menyebut tanggal kapan boleh reset lagi. Data aplikasi tidak ikut pindah: pindahkan lewat file cadangan (bab 3).</div>
 <h3>Kalau gagal</h3>
 <table><tr><th>Pesan</th><th>Yang dilakukan</th></tr>
  <tr><td>Email tidak ditemukan / nomor WA tidak cocok</td><td>Pakai email dan nomor WA yang sama persis dengan di formulir pembelian. Cek ejaan email.</td></tr>
  <tr><td>Email tidak cocok</td><td>Pakai email yang sama persis dengan saat membeli.</td></tr>
  <tr><td>Pesanan belum lunas</td><td>Tunggu 5–10 menit setelah bayar lalu coba lagi.</td></tr>
  <tr><td>Masih gagal lebih dari 1 jam setelah bayar</td><td>Buka <b>Lapor masalah aktivasi</b> di bawah form, isi email + nomor WA + ceritakan masalahnya.</td></tr>
 </table>
 <div class="gbr">${img(g('aktivasi'), 'Form aktivasi')}${img(g('aktivasi-reset'), 'Konfirmasi ganti HP')}${img(g('aktivasi-lapor'), 'Lapor masalah aktivasi', 'l')}</div>
</section>

<section><h2>Kenali halaman member</h2>
 <p>Urutan dari atas ke bawah:</p>
 <ol>
  <li><b>Mulai di sini</b>: Video 0, langkah awal, tombol <b>Panduan PDF</b> (dokumen ini).</li>
  <li><b>Isi paket kamu</b>: pintasan ke tiap bagian.</li>
  <li class="${R}"><b>Alat & panduan reseller</b>: Ganti Merek, Panduan online-kan, Materi promosi, video reseller.</li>
  <li><b>Pasang di layar HP</b> + video.</li>
  <li><b>Aplikasi & cara pakai</b>: cari aplikasi, ketuk namanya untuk melihat langkah, <b>Buka aplikasi</b>, dan <b>Tonton video</b>.</li>
  <li><b>FAQ</b> (bisa dicari), <b>Tanya Asisten AI</b>, <b>Lapor Gangguan</b>, <b>Batasan</b>, <b>Lisensi</b>, <b>Garansi Berfungsi</b>.</li>
 </ol>
 <div class="gbr">${img(g('member-atas'), 'Mulai di sini')}${img(g('member-isi'), 'Isi paket')}<span class="${R}" style="display:contents">${img(g('member-reseller'), 'Alat reseller')}</span>${img(g('member-app'), 'Langkah + tombol aplikasi')}</div>
 <div class="kotak awas">Link halaman member adalah aksesmu. Jangan dibagikan: perangkat orang lain akan memakan slot 2 perangkatmu.</div>
</section>

<section><h2>Coba aplikasi</h2>
 <ol>
  <li>Dari halaman member, ketuk nama aplikasi → <b>Buka aplikasi</b>.</li>
  <li>Aplikasi berisi <b>data contoh</b> supaya kamu bisa langsung mencoba semua tombol${lengkap ? ' dan menunjukkannya ke calon pembeli' : ''}.</li>
  <li>Lupa caranya? Ketuk ikon <b>?</b> di pojok kanan atas: ada langkah singkat. Video lengkap ada di halaman member.</li>
  <li>Mau pakai sungguhan: ketuk <b>⚙</b> → <b>Hapus contoh, mulai pakai</b>. Isi nama usaha, logo, dan nomor WA usahamu di ⚙ juga.</li>
 </ol>
 <div class="gbr">${img(g('kasir'), 'Aplikasi dengan data contoh')}${img(g('kasir-bantu'), 'Tombol ? = cara pakai')}${img(g('kasir-atur'), '⚙ Pengaturan & cadangan')}</div>
 <h3>Data & cadangan (penting)</h3>
 <ul>
  <li>Data tersimpan <b>di HP/laptop itu saja</b>, tidak dikirim ke server dan tidak sinkron antar perangkat.</li>
  <li>Data hilang kalau data browser dihapus, HP direset, atau ganti HP. Karena itu biasakan <b>⚙ → Unduh cadangan</b> seminggu sekali.</li>
  <li>Pindah HP: unduh cadangan di HP lama → kirim filenya ke HP baru → buka aplikasi yang sama → <b>⚙ → Pulihkan dari file</b>.</li>
  <li>Tombol AI di aplikasi menyalin pertanyaan + data ke ChatGPT/Gemini milikmu (gratis), tanpa biaya dari kami.</li>
 </ul>
</section>

<section class="${R}"><h2>Ganti Merek</h2>
 <ol>
  <li>Halaman member → <b>Buka Ganti Merek</b>.</li>
  <li>Isi <b>nama merek</b> (misalnya "Kasir Juragan"), <b>nomor WA</b>-mu (tombol tanya di aplikasi akan menuju nomor ini), pilih <b>logo</b> dan warna.</li>
  <li>Cek <b>Pratinjau</b>: halaman depan dan contoh aplikasi langsung memakai merekmu. Ketuk nama aplikasi untuk melihat aplikasi lain.</li>
  <li>Ketuk <b>Unduh ZIP</b>. Tunggu sampai selesai (10–30 detik di HP). File masuk folder Download, namanya sesuai merek. <b>Jangan diekstrak.</b></li>
 </ol>
 <div class="kotak">Isian merek tersimpan di perangkat ini. Kalau ada update aplikasi, cukup buka Ganti Merek lagi lalu unduh ZIP baru.</div>
 <div class="gbr">${img(g('ganti-merek'), 'Isi merek', 'l')}${img(g('ganti-merek-pratinjau'), 'Pratinjau', 'l')}</div>
</section>

<section class="${R}"><h2>Online-kan aplikasimu (gratis)</h2>
 <p>Tujuannya: aplikasimu punya link sendiri (misalnya <i>toko-kamu.netlify.app</i>) untuk dibagikan ke pembeli. Tidak perlu beli domain atau sewa server.</p>
 <h3>Netlify Drop (disarankan)</h3>
 <ol>
  <li>Buka <b>app.netlify.com/drop</b>, ketuk tulisan <b>file</b>, pilih ZIP dari Download.</li>
  <li>Muncul <b>Voilà, your project is live</b> → <b>langsung ketuk Claim this site</b> dalam 60 menit dan daftar akun gratis. Sebelum diklaim, situs dikunci kata sandi.</li>
  <li>Salin link <b>nama-acak.netlify.app</b> dari halaman proyek. Link ini terbuka juga di WiFi yang memblokir <i>workers.dev</i>.</li>
  <li>Kuota gratis terbatas (±3.000 kunjungan/bulan).</li>
 </ol>
 <div class="gbr">${img(pnd('nf-hp-1'), 'Pilih file ZIP')}${img(pnd('nf-hp-2'), 'Claim this site')}</div>
 <div class="kotak awas"><b>Jangan tutup halaman sebelum klik Claim.</b> Lupa klaim dalam 60 menit = situs dihapus; tinggal ulangi upload lalu langsung klaim. Jangan bagikan <i>claim link</i> ke siapa pun.</div>
 <h3>Cloudflare Drop (cadangan)</h3>
 <ol>
  <li>Buka <b>cloudflare.com/drop</b>. Di HP ketuk <b>Browse files</b> (bukan Browse folders), pilih file ZIP dari Download.</li>
  <li>Ketuk <b>Accept</b> di kotak Terms of Service. Tunggu upload (±92 file).</li>
  <li>Muncul <b>Your site is ready</b> + link situsmu. Salin link-nya, lalu <b>langsung ketuk Claim</b> (60 menit), daftar akun Cloudflare gratis, dan verifikasi email.</li>
 </ol>
 <div class="kotak awas">Link Cloudflare Drop berakhiran <i>workers.dev</i>. Domain ini <b>bisa diblokir sebagian WiFi</b>, jadi sebagian pembeli tidak bisa membukanya. Vercel dan Tiiny Host tidak disarankan (aturan gratisnya tidak cocok).</div>
 <div class="gbr">${img(pnd('cf-hp-1'), 'Pilih file ZIP')}${img(pnd('cf-hp-2'), 'Accept')}${img(pnd('cf-hp-3'), 'Site ready')}${img(pnd('cf-hp-4'), 'Claim')}</div>
 <h3>Setelah online & kalau ada update</h3>
 <ul><li>Buka link situsmu di HP, coba 1–2 aplikasi, lalu pasang di layar HP (bab berikut).</li>
 <li>Bagikan link itu ke pembelimu. Kalau mereka bingung, arahkan ke tab <b>Cara pakai</b> (ikon <b>?</b>) di tiap aplikasi.</li>
 <li>Update/ganti merek: unduh ZIP baru → Netlify: seret ZIP baru di halaman proyek (link tetap). Cloudflare Drop: upload ulang = link baru.</li></ul>
 <div class="kotak"><b>Data pembeli terikat ke link. Saat update, pakai situs yang sama supaya link tetap.</b> Kalau pembeli pindah ke link baru, aplikasinya terlihat kosong.</div>
</section>

<section><h2>Pasang di layar HP</h2>
 <ol>
  <li><b>Android:</b> buka link aplikasi di <b>Chrome</b> → ketuk <b>⋮</b> di kanan atas → <b>Tambahkan ke layar utama</b> / <b>Instal aplikasi</b> → <b>Tambahkan</b>.</li>
  <li><b>iPhone:</b> buka di <b>Safari</b> → tombol <b>Bagikan</b> → <b>Tambah ke Layar Utama</b>.</li>
  <li>Ikon muncul di layar HP. Setelah dibuka sekali dengan internet, aplikasi bisa dipakai <b>tanpa internet</b>.</li>
 </ol>
 <div class="gbr">${img(t('pasang-hp', '02'), 'Ketuk ⋮')}${img(t('pasang-hp', '03'), 'Tambahkan ke layar utama')}${img(t('pasang-hp', '05'), 'Ikon di layar HP')}${img(t('pasang-hp', '06'), 'iPhone: Bagikan')}</div>
</section>

<section class="${R}"><h2>Cara nawarin ke UMKM</h2>
 <div class="kotak awas">Tidak ada jaminan penghasilan. Hasil tiap orang berbeda, tergantung usaha dan caramu menawarkan. Jangan menjanjikan keuntungan ke pembelimu.</div>
 <h3>1. Pilih target</h3>
 <p>Mulai dari yang dekat dan kamu kenal: warung, laundry, kos-kosan, bengkel, penjahit, konter pulsa, katering rumahan, olshop teman. Cocokkan dengan aplikasinya:</p>
 <table><tr><th>Usaha</th><th>Aplikasi yang ditunjukkan</th></tr>
  <tr><td>Warung / toko</td><td>Kasir Simpel, Stok Barang, Utang Piutang, Buku Kas</td></tr>
  <tr><td>Laundry</td><td>Nota Laundry, Hitung Tarif Laundry, Buku Kas</td></tr>
  <tr><td>Kos / kontrakan</td><td>Tagihan Kos & Kontrakan, Buku Kas</td></tr>
  <tr><td>Bengkel / servis HP</td><td>Nota Servis & Pengingat, Stok Barang</td></tr>
  <tr><td>Olshop / reseller</td><td>Rekap Pesanan Olshop, Hitung Untung Reseller, Katalog WA</td></tr>
 </table>
 <h3>2. Demo 2 menit pakai data contoh</h3>
 <ol><li>Buka 1 aplikasi yang paling cocok di HP-mu (data contoh sudah terisi).</li>
 <li>Tunjukkan 1 kegiatan harian mereka: catat jualan, catat utang pelanggan, lihat stok menipis, kirim nota ke WA.</li>
 <li>Tekankan: jalan tanpa internet, tanpa biaya bulanan, data di HP mereka sendiri.</li>
 <li>Kirim link aplikasimu supaya mereka mencoba sendiri.</li></ol>
 <h3>3. Contoh pesan</h3>
 <div class="kotak">"Bu, saya punya aplikasi kasir + catatan utang di HP, namanya [merekmu]. Nggak perlu internet dan nggak bayar bulanan. Boleh saya tunjukkan 2 menit? Kalau cocok bisa langsung dipasang di HP Ibu."</div>
 <div class="kotak">"Kak, buat laundry ada aplikasi nota + hitung tarif, bisa kirim nota ke WA pelanggan. Ini link-nya, coba dulu: [link]. Kalau mau dipakai, saya bantu pasang."</div>
 <h3>4. Menentukan harga sendiri</h3>
 <p>Harga bebas, kamu yang menentukan. Pertimbangkan: daya beli pembeli, apakah kamu ikut membantu memasang dan mengajari, berapa aplikasi yang dipakai, dan harga produk serupa di sekitarmu. Kami tidak memberi patokan harga.</p>
 <h3>5. Materi promosi</h3>
 <p>Halaman member → <b>Materi promosi</b>: caption jualan paket, poster, caption + gambar tiap aplikasi, otomatis memakai nama/WA/logo dari Ganti Merek. Isi link tokomu & harga, lalu unduh gambarnya.</p>
 <div class="gbr">${img(g('promosi'), 'Materi promosi', 'l')}</div>
</section>

<section class="${R}"><h2>Bantu pembelimu</h2>
 <ul>
  <li><b>Kirim video tutorial</b> aplikasi yang mereka pakai (boleh dibagikan ke pembelimu: tombol Unduh di pemutar video halaman member).</li>
  <li>Ajari 3 hal: tombol <b>?</b> untuk cara pakai, <b>⚙ → Hapus contoh, mulai pakai</b>, dan <b>⚙ → Unduh cadangan</b> rutin.</li>
  <li>Jelaskan data tersimpan <b>di HP mereka sendiri</b>: tidak bisa kamu lihat, tidak sinkron ke HP lain, hilang kalau data browser dihapus tanpa cadangan.</li>
  <li>Pertanyaan dan dukungan pembelimu adalah tanggung jawabmu sebagai penjual. Kalau aplikasinya benar-benar error, laporkan lewat <b>Lapor Gangguan</b>; perbaikannya kamu terima lewat update (unduh ZIP baru lalu unggah ulang).</li>
  <li>Yang tidak boleh dibagikan: hak resell, alat Ganti Merek, halaman member, panduan ini, dan materi promosi.</li>
 </ul>
</section>

<section><h2>FAQ & masalah umum</h2>
 <div class="faq">${kat.map(k => `<h3>${esc(k)}</h3>` + faq.filter(f => f[0] === k).map(([, q, a]) => `<b>${esc(q)}</b><p>${esc(a)}</p>`).join('')).join('')}</div>
 <h3>Masih belum terjawab?</h3>
 <p>Tanya <b>Asisten AI</b> di halaman member (24 jam, maksimal 20 pertanyaan per hari). Asisten menjawab dari isi panduan ini.</p>
 <div class="gbr">${img(g('member-faq'), 'FAQ bisa dicari', 'l')}${img(g('member-ai'), 'Asisten AI', 'l')}</div>
</section>

<section><h2>Batasan, Garansi Berfungsi & cara lapor</h2>
 <h3>Batasan</h3><ul>${batas.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
 <h3>Garansi Berfungsi</h3>
 <p>Kalau aplikasi tidak berjalan seperti di video/panduan, kami perbaiki dan kirim versi perbaikan lewat update (dikabari lewat email). Garansi ini berupa perbaikan, bukan uang kembali, dan tidak termasuk permintaan fitur baru.</p>
 <h3>Cara lapor gangguan</h3>
 <ol>
  <li>Halaman member → <b>Lapor Gangguan</b>.</li>
  <li>Pilih aplikasi/halaman yang bermasalah, tulis apa yang terjadi dan langkah sebelum error, cek isian HP & browser.</li>
  <li>Lampirkan screenshot kalau ada (opsional), lalu <b>Kirim laporan</b>. Maksimal 5 laporan per hari.</li>
  <li>Belum bisa masuk halaman member (gagal aktivasi)? Pakai <b>Lapor masalah aktivasi</b> di halaman aktivasi.</li>
 </ol>
 <div class="gbr">${img(g('member-lapor'), 'Form Lapor Gangguan', 'l')}</div>
 <p><small>Panduan ini bisa diperbarui. Versi terbaru selalu ada di halaman member.</small></p>
</section>
</body></html>`;
}

(async () => {
  const b = await chromium.launch();
  await foto(b);
  for (const [lengkap, nama] of [[true, 'panduan-lengkap'], [false, 'panduan']]) {
    const f = path.join(__dirname, nama + '.html');
    fs.writeFileSync(f, html(lengkap));
    const p = await b.newPage(); await p.goto('file://' + f); await p.waitForTimeout(500);
    await p.pdf({ path: path.join(__dirname, nama + '.pdf'), format: 'A4', printBackground: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="font-size:8px;color:#94a3b8;width:100%;text-align:center">Mini Apps UMKM · ${lengkap ? 'Panduan Lengkap Paket Resell' : 'Panduan Pemakaian'} · hal <span class="pageNumber"></span>/<span class="totalPages"></span></div>` });
    fs.unlinkSync(f); await p.close();
    console.log('✅', nama + '.pdf', Math.round(fs.statSync(path.join(__dirname, nama + '.pdf')).size / 1024) + ' KB');
  }
  await b.close(); srv.close();
})();
