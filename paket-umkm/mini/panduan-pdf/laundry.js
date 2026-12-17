// PDF panduan Laundry Beres (2 bagian): docs/produk-miniapps/panduan-laundry-beres-{1,2}.md → HTML → PDF A5 (Playwright).
// Pakai: node paket-umkm/mini/panduan-pdf/laundry.js
// Hasil: paket-umkm/mini/panduan-pdf/laundry-beres-1.pdf, laundry-beres-2.pdf
// Markdown yang dikenali (sengaja sedikit): # bab (halaman baru), ##/###, paragraf, - / 1. / - [ ] daftar,
// tabel |..|, > kotak, ![ket](gambar.png), **tebal**, `kode`, ---.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const DOCS = path.join(__dirname, '../../../docs/produk-miniapps');

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>');

function mdKeHtml(md) {
  const L = md.split('\n'), out = [];
  let i = 0, bab = 0, sampul = true;
  while (i < L.length) {
    const t = L[i];
    if (!t.trim() || t.trim() === '---') { i++; continue; }
    if (t.startsWith('# ')) {
      const j = t.slice(2);
      if (sampul && !out.length) { out.push(`<section class="sampul"><div class="merek">${inline(j)}</div>`); i++; continue; }
      if (sampul) { out.push('</section>'); sampul = false; }
      bab++; out.push(`<h1>${inline(j)}</h1>`); i++; continue;
    }
    if (t.startsWith('## ')) { out.push(sampul ? `<div class="judul">${inline(t.slice(3))}</div>` : `<h2>${inline(t.slice(3))}</h2>`); i++; continue; }
    if (t.startsWith('### ')) { out.push(`<h3>${inline(t.slice(4))}</h3>`); i++; continue; }
    if (t.startsWith('![')) {
      const g = [...t.matchAll(/!\[(.*?)\]\((.*?)\)/g)];
      const kotak = out.length && out[out.length - 1].startsWith('<div class="kotak app') ? out.pop() : '';
      out.push(`${kotak ? '<div class="baris">' + kotak : ''}<div class="gbr">${g.map(m => `<figure><img src="file://${path.join(DOCS, m[2])}"><figcaption>${inline(m[1])}</figcaption></figure>`).join('')}</div>${kotak ? '</div>' : ''}`);
      i++; continue;
    }
    if (t.startsWith('>')) {
      const b = []; while (i < L.length && L[i].startsWith('>')) b.push(L[i++].replace(/^>\s?/, ''));
      const isi = b.join(' '), kls = /^\*\*Di aplikasi/.test(isi) ? 'app' : 'catat';
      out.push(`<div class="kotak ${kls}">${inline(isi)}</div>`); continue;
    }
    if (t.startsWith('|')) {
      const r = []; while (i < L.length && L[i].startsWith('|')) r.push(L[i++]);
      const sel = x => x.trim().replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim()));
      const kepala = sel(r[0]), badan = r.slice(2).map(sel);
      out.push(`<table><thead><tr>${kepala.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${badan.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    if (/^(- |\d+\. )/.test(t)) {
      const ol = /^\d+\. /.test(t), it = [];
      while (i < L.length && /^(- |\d+\. )/.test(L[i])) it.push(L[i++].replace(/^(- |\d+\. )/, ''));
      const cek = it.every(x => x.startsWith('[ ] '));
      out.push(`<${ol ? 'ol' : 'ul'}${cek ? ' class="cek"' : ''}>${it.map(x => `<li>${inline(cek ? x.slice(4) : x)}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`);
      continue;
    }
    const p = []; while (i < L.length && L[i].trim() && !/^(#|>|\||- |\d+\. |!\[|---)/.test(L[i])) p.push(L[i++]);
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('\n');
}

const CSS = `@page{size:A5;margin:11mm 10mm 13mm}
*{box-sizing:border-box}body{font:11pt/1.42 system-ui,'Segoe UI',Roboto,sans-serif;color:#0f172a;margin:0}
.sampul{min-height:170mm;break-after:page;display:flex;flex-direction:column;justify-content:center;border-bottom:6px solid #0f766e;margin-bottom:6mm}
.sampul .merek{font-size:30pt;font-weight:800;color:#0f766e;line-height:1.1}.sampul .judul{font-size:17pt;font-weight:700;margin:6px 0 16px}
.sampul p{font-size:11.5pt}
h1{font-size:17pt;color:#0f766e;margin:18px 0 8px;padding-top:8px;border-top:2px solid #99f6e4;break-after:avoid;line-height:1.25}
h2{font-size:13pt;margin:14px 0 4px;break-after:avoid}h3{font-size:12pt;margin:10px 0 4px;break-after:avoid}
p{margin:4px 0 8px}ul,ol{margin:4px 0 10px;padding-left:20px}li{margin:2px 0}
ul.cek{list-style:none;padding-left:4px}ul.cek li::before{content:"☐ ";color:#0f766e;font-weight:700}
table{width:100%;border-collapse:collapse;margin:6px 0 10px;font-size:11pt;break-inside:avoid}
th,td{border:1px solid #cbd5e1;padding:4px 6px;text-align:left;vertical-align:top}th{background:#f0fdfa}
.kotak{border-radius:8px;padding:7px 10px;margin:8px 0;break-inside:avoid}
.kotak.app{border:1.5px solid #5eead4;background:#f0fdfa}.kotak.catat{border:1.5px solid #fdba74;background:#fff7ed}
.baris{display:flex;gap:8px;align-items:flex-start;break-inside:avoid;margin:8px 0}.baris .kotak{flex:1;margin:0}.baris .gbr{margin:0;flex:none}.baris figure{width:30mm}
.gbr{display:flex;gap:8px;justify-content:center;margin:8px 0;break-inside:avoid}
figure{margin:0;width:36mm;text-align:center}figure img{width:100%;border:1px solid #cbd5e1;border-radius:8px}
figcaption{font-size:11pt;color:#475569;line-height:1.3;margin-top:3px}
code{font-family:ui-monospace,monospace;font-size:10.5pt;background:#f1f5f9;padding:0 3px;border-radius:3px}`;

(async () => {
  const b = await chromium.launch();
  for (const n of [1, 2]) {
    const md = fs.readFileSync(path.join(DOCS, `panduan-laundry-beres-${n}.md`), 'utf8');
    const html = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Laundry Beres – Panduan Bagian ${n}</title><style>${CSS}</style></head><body>${mdKeHtml(md)}</body></html>`;
    const tmp = path.join(__dirname, `.laundry-${n}.html`); fs.writeFileSync(tmp, html);
    const p = await b.newPage(); await p.goto('file://' + tmp); await p.waitForLoadState('networkidle');
    const keluar = path.join(__dirname, `laundry-beres-${n}.pdf`);
    await p.pdf({ path: keluar, format: 'A5', printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="font-size:8pt;color:#64748b;width:100%;text-align:center">Laundry Beres · Bagian ${n} · <span class="pageNumber"></span></div>` });
    fs.unlinkSync(tmp); await p.close(); console.log('OK', keluar);
  }
  await b.close();
})();
