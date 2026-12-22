// Tes halaman jualan Laundry Beres: node tes.js (sesudah python3 build.py). HP 360x740 + Scalev tiruan.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const HTML = fs.readFileSync(path.join(__dirname, 'dist/landing.html'), 'utf8');
const SRC = fs.readFileSync(path.join(__dirname, 'src.html'), 'utf8');
let lulus = 0, gagal = 0;
const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? '✓' : '✗'} ${nama}${ok ? '' : ' ' + info}`); };
const URL = 'http://tes.lokal/laundry-beres';
const buka = async pg => { await pg.route('http://tes.lokal/**', r => r.fulfill({ contentType: 'text/html', body: HTML })); await pg.goto(URL, { waitUntil: 'load' }); await pg.waitForTimeout(600); };
const TIRUAN = `window.__pesanan=[];window.Scalev={data:{get:()=>({store:{products:[{variants:[{uniqueId:'variant_BELUM_ADA',price:'99000'}]}],
 paymentMethodOptions:[{value:'qris',display:'QRIS'},{value:'va_bri',display:'VA BRI'},{value:'dana',display:'DANA'}]}})},
 checkout:{createOrder:async o=>{window.__pesanan.push(o);return{redirectUrl:location.href.split('#')[0]+'#bayar'}}}};`;

(async () => {
  // teks: tanpa harga coret & klaim terlarang
  const teks = SRC.toLowerCase();
  for (const k of ['line-through', '<s>', '<del', 'satu-satunya', 'pasti tidak bisa curang', '100% aman', 'harga normal'])
    cek(`tidak memuat "${k}"`, !teks.includes(k));
  cek('memuat "harga perkenalan"', teks.includes('harga perkenalan'));
  cek('tanpa "harga bisa berubah"', !teks.includes('harga bisa berubah'));
  cek('memuat 100 pembeli pertama + Rp149.000', teks.includes('100 pembeli pertama') && teks.includes('rp149.000'));
  cek('memuat garansi 7 hari', teks.includes('garansi berfungsi 7 hari'));
  cek('link WA admin >=2 (harga & tanya-jawab)', (SRC.match(/wa\.me\/6285166662517\?text=Halo%20Usaha%20Digital%2C%20saya%20mau%20tanya%20sebelum%20beli%20Laundry%20Beres/g)||[]).length >= 2);
  cek('semua gambar tersisip', !/\/\*(IMG|V):/.test(HTML));

  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1 });
  const err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(TIRUAN);
  await buka(p);
  cek('tanpa scroll horizontal', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), String(await p.evaluate(() => document.documentElement.scrollWidth)));
  cek('harga & tombol di layar pertama', await p.evaluate(() => { const r = document.querySelector('.hero .btn').getBoundingClientRect(); return r.bottom <= innerHeight * 1.6; }));
  const ke = await p.$$eval('a.btn', a => a.map(x => x.getAttribute('href')));
  cek('semua tombol beli menuju form #beli', ke.length >= 3 && ke.every(h => h === '#beli'), ke.join(','));
  await p.click('.hero .btn'); await p.waitForTimeout(1500);
  cek('tombol hero menggulir ke form', await p.evaluate(() => { const r = document.querySelector('#form').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }));
  cek('e-wallet DANA jadi pilihan pertama', await p.$eval('#bayar', s => s.value) === 'dana' && await p.$eval('#byr input:checked', i => i.value) === 'dana');
  cek('cara bayar berupa 3 tombol', (await p.$$('#byr input[type=radio]')).length === 3);
  // validasi
  await p.fill('[name=nama]', 'Bu Rina'); await p.fill('[name=wa]', '0812'); await p.click('#kirim');
  cek('WA salah ditolak', (await p.textContent('#galat')).includes('WhatsApp'));
  cek('pesan salah muncul di bawah kolom WA', (await p.textContent('input[name=wa] ~ .pesan')).includes('WhatsApp'));
  cek('tidak ada kolom ketik ulang email', !(await p.$('[name=email2]')));
  await p.fill('[name=wa]', '0812-3456-7890'); await p.fill('[name=email]', 'rina@gmial.com');
  await p.click('#kirim');
  cek('salah ketik email disarankan', (await p.textContent('#galat')).includes('gmail.com'));
  await p.click('#emsaran button');
  await p.click('#byr label:has(input[value=qris])'); cek('pilih QRIS mengganti cara bayar', await p.$eval('#bayar', s => s.value) === 'qris' && (await p.textContent('#tipbayar')).includes('QRIS'));
  await p.click('#byr label:has(input[value=dana])');
  await p.click('#kirim'); await p.waitForTimeout(400);
  const ps = await p.evaluate(() => window.__pesanan); if (!ps.length) console.log('galat:', await p.textContent('#galat'), await p.$eval('#bayar', s => s.value));
  cek('pesanan dibuat ke varian Laundry Beres', ps.length === 1 && ps[0].items[0].variantUniqueId === (process.env.LAUNDRY_VARIAN_UID || 'variant_BELUM_ADA') && ps[0].customer.email === 'rina@gmail.com' && ps[0].paymentMethod === 'dana', JSON.stringify(ps));
  cek('WA 0812-3456-7890 dikirim ke Scalev jadi 6281234567890', ps.length === 1 && ps[0].customer.phone === '6281234567890', JSON.stringify(ps.map(x => x.customer.phone)));
  cek('diarahkan ke halaman bayar', (await p.evaluate(() => location.hash)) === '#bayar');
  cek('tombol cadangan belum tampil sebelum 3 detik', await p.$eval('#cadangan', e => e.hidden));
  await p.waitForTimeout(3000);
  cek('tombol cadangan "Buka halaman pembayaran" tampil sesudah 3 detik, link = halaman bayar', !(await p.$eval('#cadangan', e => e.hidden)) && (await p.$eval('#cadangan a', a => a.href)).endsWith('#bayar'));
  // browser dalam aplikasi Instagram: petunjuk e-wallet + event per browser
  const ig = await (await b.newContext({ userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-A145F) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0 Mobile Safari/537.36 Instagram 310.0.0.0 Android', viewport: { width: 360, height: 740 } })).newPage();
  await ig.addInitScript(TIRUAN); await ig.addInitScript('window.__ev=[];window.fbq=(...a)=>window.__ev.push(a[1]);'); await buka(ig);
  cek('Instagram + DANA: muncul petunjuk pilih QRIS/VA / buka di browser', (await ig.textContent('#tipbayar')).includes('Instagram') && (await ig.textContent('#tipbayar')).includes('Buka di browser'), await ig.textContent('#tipbayar'));
  const nb = await b.newPage({ viewport: { width: 360, height: 740 } }); await nb.addInitScript(TIRUAN); await buka(nb);
  cek('browser biasa: tanpa petunjuk FB/IG', !(await nb.textContent('#tipbayar')).includes('Instagram'));
  cek('tanpa error JS', !err.length, err.join(' | '));
  // tangkapan layar untuk pemilik
  const q = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await q.addInitScript(TIRUAN); await buka(q);
  const OUT = path.join(__dirname, '../../docs/produk-miniapps');
  await q.screenshot({ path: path.join(OUT, 'jualan-laundry-beres-1-atas.png') });
  await q.evaluate(async () => { document.querySelectorAll('img').forEach(i => i.loading = 'eager'); document.getElementById('sb').style.display = 'none'; await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
  await q.screenshot({ path: path.join(OUT, 'jualan-laundry-beres-penuh.jpg'), fullPage: true, type: 'jpeg', quality: 70 });
  await b.close();
  console.log(`\n${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
})();
