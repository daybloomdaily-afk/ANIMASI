// Tambahan M3: grid 45 aplikasi (tangkapan layar asli tiap aplikasi) + aplikasi kasir sebelum/sesudah ganti merek.
const fs = require('fs'), path = require('path');
const { hp, rekam } = require('./rekam-bantu.js');
const DIST = path.resolve(__dirname, '../../mini/dist'), TMP = path.join(DIST, '_rekam.html');
const URUT = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../mini/src/urutan.json')));
const jeda = (p, ms) => p.waitForTimeout(ms);
const gulir = async (p, dy, n = 30, ms = 45) => { for (let i = 0; i < n; i++) { await p.evaluate(y => scrollBy(0, y), dy / n); await jeda(p, ms); } };
const merek = m => fs.writeFileSync(TMP, fs.readFileSync(path.join(DIST, 'kasir.html'), 'utf8').replace(/\/\*MEREK\*\/[\s\S]*?\/\*\/MEREK\*\//, () => `/*MEREK*/const MEREK=${JSON.stringify(m)};/*/MEREK*/`));
(async () => {
  const { b, p } = await hp();
  try {
    const g = path.join(DIST, '_grid.html');
    fs.writeFileSync(g, `<!doctype html><meta name=viewport content="width=device-width"><body style="margin:0;background:#f1f5f9;font-family:system-ui,sans-serif">
<div style="padding:14px 12px 4px;font-weight:800;font-size:20px;color:#0f172a">45 aplikasi <span style="color:#0f766e">siap pakai</span></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px 10px">${URUT.map((s, i) => `<div style="background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.12)"><img src="img/${s}.jpg" style="width:100%;display:block;aspect-ratio:9/16;object-fit:cover;object-position:top"><div style="font-size:10px;padding:3px 5px;color:#334155">${i + 1}</div></div>`).join('')}</div></body>`);
    await p.goto('file://' + g); await jeda(p, 900);
    await rekam(p, 'm-grid', async () => { await jeda(p, 300); await gulir(p, 3200, 80, 35); await jeda(p, 300); });
    fs.rmSync(g, { force: true });
    merek({ nama: 'Toko Contoh', warna: '#0f766e', wa: '', logo: '', kaki: '', beranda: '' });
    await p.goto('file://' + TMP); await jeda(p, 600); await p.evaluate(() => document.querySelectorAll('.banner,.foot').forEach(e => e.remove()));
    await rekam(p, 'm-merek', async () => {
      await jeda(p, 1300);
      merek({ nama: 'Rina Apps', warna: '#db2777', wa: '6281200000000', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23db2777'/%3E%3Ctext x='32' y='44' font-size='36' font-family='Arial' font-weight='bold' fill='white' text-anchor='middle'%3ER%3C/text%3E%3C/svg%3E", kaki: '', beranda: '' });
      await p.goto('file://' + TMP); await jeda(p, 400); await p.evaluate(() => document.querySelectorAll('.banner,.foot').forEach(e => e.remove())); await jeda(p, 1800);
    });
  } finally { await b.close(); fs.rmSync(TMP, { force: true }); }
})();
