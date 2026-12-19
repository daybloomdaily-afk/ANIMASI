// Rekam layar ASLI 45 Mini Apps (data contoh bawaan) untuk iklan M3 + PDF panduan Laundry (L3). Pakai: node rekam-mini.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { hp, rekam } = require('./rekam-bantu.js');
const DIST = path.resolve(__dirname, '../../mini/dist'), TMP = path.join(DIST, '_rekam.html');
const jeda = (p, ms) => p.waitForTimeout(ms);
const gulir = async (p, dy, n = 30, ms = 45) => { for (let i = 0; i < n; i++) { await p.evaluate(y => scrollBy(0, y), dy / n); await jeda(p, ms); } };
const buka = async (p, slug) => {
  fs.writeFileSync(TMP, fs.readFileSync(path.join(DIST, slug + '.html'), 'utf8').replace(/\/\*MEREK\*\/[\s\S]*?\/\*\/MEREK\*\//, () => "/*MEREK*/const MEREK={nama:'Toko Contoh',warna:'#0f766e',wa:'',logo:'',kaki:'',beranda:'index.html'};/*/MEREK*/"));
  await p.goto('file://' + TMP); await jeda(p, 500);
  await p.evaluate(() => document.querySelectorAll('.banner,.foot').forEach(e => e.remove()));
};
const tab = (p, t) => p.click(`#tabs [data-t="${t}"]`);
const ketukTeks = async (p, t) => { await p.locator('main').getByText(t, { exact: false }).first().click(); };
(async () => {
  const { b, p, galat } = await hp();
  try {
    // hub 45 aplikasi
    await p.goto('file://' + path.join(DIST, 'index.html')); await jeda(p, 600);
    await rekam(p, 'm-hub', async () => { await jeda(p, 400); await gulir(p, 2600, 60, 40); await jeda(p, 300); });
    // warung: kasir
    await buka(p, 'kasir'); await tab(p, 'kasir'); await jeda(p, 400);
    await rekam(p, 'm-kasir', async () => { for (const t of ['Nasi Goreng', 'Es Teh', 'Es Teh', 'Ayam Geprek']) { await ketukTeks(p, t); await jeda(p, 380); } await gulir(p, 500, 12, 40); await jeda(p, 600); });
    // warung: hitung modal (HPP)
    await buka(p, 'hpp'); await jeda(p, 300);
    await rekam(p, 'm-hpp', async () => { await jeda(p, 400); await p.locator('main .item').first().click().catch(() => {}); await jeda(p, 1400); await gulir(p, 400, 10, 40); await jeda(p, 500); });
    // laundry: nota & status cucian
    await buka(p, 'laundry'); await tab(p, 'proses').catch(() => {}); await jeda(p, 400);
    await rekam(p, 'm-laundry', async () => { await jeda(p, 500); await p.locator('main .item[data-act=ubah]').first().click(); await jeda(p, 900); await p.getByText('Kabari siap', { exact: false }).first().scrollIntoViewIfNeeded().catch(() => {}); await jeda(p, 1200); });
    // bengkel: catat servis & stok
    await buka(p, 'servis'); await jeda(p, 300);
    await rekam(p, 'm-servis', async () => { await jeda(p, 500); await p.locator('main .item[data-act=ubah]').first().click(); await jeda(p, 900); await p.getByText('Jasa / sparepart', { exact: false }).first().scrollIntoViewIfNeeded().catch(() => {}); await jeda(p, 1100); });
    await buka(p, 'stok'); await jeda(p, 300);
    await rekam(p, 'm-stok', async () => { await jeda(p, 400); await gulir(p, 500, 15, 50); await jeda(p, 800); });
    fs.rmSync(TMP, { force: true });
    // PDF panduan Laundry Bagian 1 di layar HP (halaman PDF asli dirender jadi gambar)
    const pdf = path.resolve(__dirname, '../../mini/panduan-pdf/laundry-beres-1.pdf'), pd = path.join(__dirname, 'klip/_pdf'); fs.mkdirSync(pd, { recursive: true });
    execFileSync('pdftoppm', ['-r', '110', '-f', '1', '-l', '4', '-png', pdf, path.join(pd, 'h')]);
    const img = fs.readdirSync(pd).filter(f => f.endsWith('.png')).sort();
    fs.writeFileSync(path.join(pd, 'lihat.html'), `<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0;background:#525659;font-family:sans-serif">
<div style="position:sticky;top:0;background:#323639;color:#fff;padding:12px 14px;font-size:14px;z-index:2">laundry-beres-1.pdf</div>${img.map(f => `<img src="${f}" style="display:block;width:92%;margin:10px auto;box-shadow:0 2px 8px rgba(0,0,0,.4)">`).join('')}</body>`);
    await p.goto('file://' + path.join(pd, 'lihat.html')); await jeda(p, 700);
    await rekam(p, 'pdf', async () => { await jeda(p, 600); await gulir(p, 1900, 70, 45); await jeda(p, 500); });
    fs.rmSync(pd, { recursive: true, force: true });
    if (galat.length) console.log('GALAT:', galat);
  } finally { await b.close(); fs.rmSync(TMP, { force: true }); }
})();
