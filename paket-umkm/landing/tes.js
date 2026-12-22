// Tes halaman /promo (src-bos.html): node tes.js (sesudah python3 build.py). HP 360x740 + Scalev tiruan.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const HTML = fs.readFileSync(path.join(__dirname, 'dist/landing.html'), 'utf8');
let lulus = 0, gagal = 0;
const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? '✓' : '✗'} ${nama}${ok ? '' : ' ' + info}`); };
const TIRUAN = `window.__pesanan=[];window.Scalev={data:{get:()=>({store:{products:[{variants:[{uniqueId:'variant_j9p4HIkG-YwicWZCHWywA5r4',price:'99000'},{uniqueId:'variant_wvTx2Ik_UVChw8snXxut1MY9',price:'99000'}]}],
 paymentMethodOptions:[{value:'qris',display:'QRIS'},{value:'ovo',display:'OVO'},{value:'va_bri',display:'VA BRI'},{value:'dana',display:'DANA'}]}})},
 checkout:{createOrder:async o=>{window.__pesanan.push(o);return{redirectUrl:location.href.split('#')[0]+'#bayar'}}}};`;
const buka = async pg => { await pg.route('http://tes.lokal/**', r => r.fulfill({ contentType: 'text/html', body: HTML })); await pg.route(/workers\.dev|scalev/, r => r.abort()); await pg.goto('http://tes.lokal/promo', { waitUntil: 'load' }); await pg.waitForTimeout(800); };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1 });
  const err = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(TIRUAN); await buka(p);
  const teks = (await p.evaluate(() => document.body.innerText)).toLowerCase(), src = HTML.toLowerCase();
  for (const k of ['ovo', '199.000', 'januari', 'zip', 'netlify', 'cloudflare drop', 'hak resell', 'satuan', 'rp25.000 di formulir', 'promo berakhir', 'satu-satunya'])
    cek(`teks tampil tidak memuat "${k}"`, !teks.includes(k));
  cek('tanpa harga coret (<s>/line-through di isi)', !/<s>|<del/.test(src.split('</style>')[1]));
  cek('judul baru', teks.includes('jual 45 aplikasi ini') && teks.includes('pakai merekmu.') && teks.includes('ambil 45 aplikasinya — rp99.000'));
  cek('satu harga Rp99.000, tanpa 149 & tanpa Pakai Sendiri', teks.includes('rp99.000') && !teks.includes('149') && !teks.includes('pakai sendiri') && !teks.includes('2 paket') && !teks.includes('mulai rp'));
  cek('varian Pakai Sendiri tidak dipakai halaman', !HTML.includes('variant_j9p4HIkG-YwicWZCHWywA5r4'));
  cek('1 kartu harga + boleh dipakai sendiri + 4 pembeli', (await p.$$('#harga .pc')).length === 1 && teks.includes('boleh juga dipakai untuk usahamu sendiri.') && teks.includes('4 pembeli = balik modal') && teks.includes('bukan jaminan'));
  cek('garansi 7 hari', teks.includes('garansi berfungsi 7 hari: kalau aplikasi tidak bisa jalan di hp kamu dan tidak bisa kami bantu, uang kembali'));
  cek('WA admin + nama Usaha Digital', src.includes('wa.me/6285166662517') && teks.includes('usaha digital'));
  cek('teks WA calon pembeli', (HTML.match(/text=Halo%20Usaha%20Digital%2C%20saya%20mau%20tanya%20sebelum%20beli%2045%20Mini%20Apps/g)||[]).length === 3);
  cek('hak jual ulang 3 poin', (await p.$$('.ex ol li')).length === 3);
  cek('asisten AI dijelaskan', teks.includes('asisten ai: tanya-jawab cara pakai'));
  cek('link Laundry Beres', teks.includes('punya laundry? ada versi lengkapnya: laundry beres') && src.includes('miniapps.myscalev.com/laundry-beres'));
  const grup = await p.$$eval('#daftar details', d => d.map(x => x.querySelectorAll('.ap').length));
  cek('daftar 45 app dalam 6 kelompok jenis usaha', grup.length === 6 && grup.reduce((a, x) => a + x, 0) === 45, String(grup));
  cek('tanpa scroll horizontal', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  cek('cara bayar tanpa OVO, DANA pertama', (await p.$$eval('#byr input', i => i.map(x => x.value))).join() === 'dana,qris,va_bri');
  cek('pilihan form = 1 paket', (await p.$$eval('#pil input', i => i.map(x => x.value))).join() === 'resell');
  await p.click('a[data-paket=resell]'); await p.waitForTimeout(800);
  cek('tombol paket jual ulang memilih paket itu', await p.$eval('#pil input:checked', i => i.value) === 'resell' && (await p.textContent('#tot')) === 'Rp99.000');
  await p.fill('[name=nama]', 'Tes Rina'); await p.fill('[name=wa]', '0812-3456-7890'); await p.fill('[name=email]', 'rina@gmail.com');
  await p.click('#kirim'); await p.waitForTimeout(500);
  let ps = await p.evaluate(() => window.__pesanan);
  cek('pesanan ke varian jual ulang', ps.length === 1 && ps[0].items[0].variantUniqueId === 'variant_wvTx2Ik_UVChw8snXxut1MY9', JSON.stringify(ps));
  const q = await b.newPage({ viewport: { width: 360, height: 740 } }); await q.addInitScript(TIRUAN); await buka(q);
  await q.fill('[name=nama]', 'Tes Budi'); await q.fill('[name=wa]', '81234567891'); await q.fill('[name=email]', 'budi@gmail.com');
  await q.click('#kirim'); await q.waitForTimeout(500); ps = await q.evaluate(() => window.__pesanan);
  cek('WA diketik 812… dikirim ke Scalev jadi 62812…', ps.length === 1 && ps[0].customer.phone === '6281234567891', JSON.stringify(ps.map(x => x.customer.phone)));
  cek('tanpa klik kartu harga, pesanan tetap ke varian jual ulang (682375)', ps.length === 1 && ps[0].items[0].variantUniqueId === 'variant_wvTx2Ik_UVChw8snXxut1MY9', JSON.stringify(ps));
  cek('tombol cadangan belum tampil sebelum 3 detik', await q.$eval('#cadangan', e => e.hidden));
  await q.waitForTimeout(3000);
  cek('tombol cadangan "Buka halaman pembayaran" tampil sesudah 3 detik, link = halaman bayar', !(await q.$eval('#cadangan', e => e.hidden)) && (await q.$eval('#cadangan a', a => a.href)).endsWith('#bayar'));
  // browser dalam aplikasi Instagram: petunjuk e-wallet + event per browser
  const ig = await (await b.newContext({ userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-A145F) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0 Mobile Safari/537.36 Instagram 310.0.0.0 Android', viewport: { width: 360, height: 740 } })).newPage();
  await ig.addInitScript(TIRUAN); await ig.addInitScript('window.__ev=[];window.fbq=(...a)=>window.__ev.push(a[1]);'); await buka(ig);
  cek('Instagram + DANA: muncul petunjuk pilih QRIS/VA / buka di browser', (await ig.textContent('#tipbayar')).includes('Instagram') && (await ig.textContent('#tipbayar')).includes('Buka di browser'), await ig.textContent('#tipbayar'));
  const nb = await b.newPage({ viewport: { width: 360, height: 740 } }); await nb.addInitScript(TIRUAN); await buka(nb);
  cek('browser biasa: tanpa petunjuk FB/IG', !(await nb.textContent('#tipbayar')).includes('Instagram'));
  await ig.fill('[name=nama]', 'Tes Ina'); await ig.fill('[name=wa]', '081234567892'); await ig.fill('[name=email]', 'ina@gmail.com');
  await ig.click('#kirim'); await ig.waitForTimeout(500);
  const ev = await ig.evaluate(() => window.__ev);
  cek('event PesananDibuat_ig & LanjutBayar_ig tercatat', ev.includes('PesananDibuat_ig') && ev.includes('LanjutBayar_ig'), JSON.stringify(ev));
  cek('tanpa error JS', !err.length, err.join(' | '));
  const s = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await s.addInitScript(TIRUAN); await buka(s);
  await s.evaluate(() => { document.getElementById('sb').style.display = 'none'; document.querySelectorAll('img').forEach(i => i.loading = 'eager'); });
  await s.waitForTimeout(1500);
  await s.screenshot({ path: path.join(__dirname, 'preview-promo-19des.jpg'), fullPage: true, type: 'jpeg', quality: 60 });
  await b.close(); console.log(`\n${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
})();
