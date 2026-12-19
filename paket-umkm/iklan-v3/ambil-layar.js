// Layar aplikasi asli untuk iklan v3 M1/M2: screenshot HP 390x844 @2x (=780x1688, data contoh bawaan aplikasi)
// + posisi target (boundingBox x2) ke assets/app/kotak.json.  Pakai: node ambil-layar.js M1   (atau M2)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const D = path.join(__dirname, '../mini/dist/');
const V = process.argv[2], OUT = path.join(__dirname, V, 'assets/app');
fs.mkdirSync(OUT, { recursive: true });
const kotak = {};
const bx = async (pg, nama, loc) => { const b = await loc.first().boundingBox(); kotak[nama] = [b.x, b.y, b.x + b.width, b.y + b.height].map(v => Math.round(v * 2)); };
(async () => {
  const b = await chromium.launch();
  const buka = async app => { const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); await p.goto('file://' + D + app + '.html'); await p.waitForTimeout(1000); return p; };
  const foto = (p, n) => p.screenshot({ path: path.join(OUT, n + '.png') });
  // Kasir: kosong -> ketuk Nasi Goreng -> ketuk Es Teh
  let p = await buka('kasir');
  await bx(p, 'kasir-ng', p.locator('text=Nasi Goreng')); await bx(p, 'kasir-et', p.locator('text=Es Teh'));
  await foto(p, 'kasir-a');
  await p.locator('text=Nasi Goreng').first().click(); await p.waitForTimeout(300); await foto(p, 'kasir-b');
  await p.locator('text=Es Teh').first().click(); await p.waitForTimeout(300); await foto(p, 'kasir-c');
  await bx(p, 'kasir-psn', p.locator('text=Pesanan').last());
  await p.close();
  // Utang Piutang, Stok, Nota: layar data contoh
  p = await buka('utang');
  await bx(p, 'utang-tot', p.locator('text=Total yang belum dibayar orang').locator('..'));
  await bx(p, 'utang-ani', p.locator('text=Bu Ani (warung sebelah)').locator('..').locator('..'));
  await bx(p, 'utang-btn', p.locator('text=+ Catat piutang'));
  await foto(p, 'utang'); await p.close();
  p = await buka('stok');
  await bx(p, 'stok-mn', p.locator('text=Stok menipis').locator('..'));
  await bx(p, 'stok-gas', p.getByText('Menipis', { exact: true }));
  await foto(p, 'stok'); await p.close();
  p = await buka('nota');
  await bx(p, 'nota-doni', p.locator('text=Pak Doni').locator('..').locator('..'));
  await bx(p, 'nota-blm', p.locator('text=Belum dibayar').locator('..'));
  await foto(p, 'nota'); await p.close();
  await b.close();
  fs.writeFileSync(path.join(OUT, 'kotak.json'), JSON.stringify(kotak, null, 1));
  console.log(kotak);
})();
