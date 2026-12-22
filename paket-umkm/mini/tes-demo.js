// Tes demo Kasir Simpel (dist/demo-kasir.html) + lapisan demo di /promo (../landing/dist/landing.html).
// Pakai: python3 build.py && (cd ../landing && python3 build.py) && node tes-demo.js
// Asal asli ditiru lewat route Playwright: /promo di https://miniapps.myscalev.com.
// Di /promo, demo ditanam (iframe srcdoc): SEMUA request ke workers.dev dibuat menggantung (meniru timeout jaringan pemilik).
const { chromium } = require('playwright'), fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const DEMO = fs.readFileSync(path.join(__dirname, 'dist/demo-kasir.html'), 'utf8');
const LP = fs.readFileSync(path.join(__dirname, '../landing/dist/landing.html'), 'utf8');
const WORKER = 'https://mini-apps.untungbersih.workers.dev', PROMO = 'https://miniapps.myscalev.com/promo';
let lulus = 0, gagal = 0;
const cek = (nama, ok, info = '') => { ok ? lulus++ : gagal++; console.log(`${ok ? '✓' : '✗'} ${nama}${ok ? '' : '  → ' + info}`); };

// logo uji: PNG transparan, JPG besar (4000x3000), file rusak
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'logo-'));
execFileSync('python3', ['-c', `
from PIL import Image, ImageDraw
import os, sys
d = sys.argv[1]
im = Image.new('RGBA', (600, 400), (0, 0, 0, 0)); ImageDraw.Draw(im).ellipse((150, 50, 450, 350), fill=(200, 30, 60, 255)); im.save(d + '/transparan.png')
b = Image.new('RGB', (4000, 3000)); g = ImageDraw.Draw(b)
for i in range(0, 4000, 40): g.line((i, 0, 4000 - i, 3000), fill=(i % 255, 90, 200), width=12)
b.save(d + '/besar.jpg', quality=92)
open(d + '/rusak.png', 'wb').write(b'\\x89PNG\\r\\n\\x1a\\n' + os.urandom(3000))`, TMP]);
const LOGO = n => path.join(TMP, n);

// pengintai: hitung akses penyimpanan browser & pendaftaran service worker
const INTAI = `window.__intai={ls:0,sw:0};for(const k of ['getItem','setItem','removeItem','clear','key'])
 {const a=Storage.prototype[k];Storage.prototype[k]=function(...x){window.__intai.ls++;return a.apply(this,x)}}
 if(navigator.serviceWorker){navigator.serviceWorker.register=()=>{window.__intai.sw++;return Promise.reject()}}`;

async function halamanDemo(b, lebar) {
  const p = await b.newPage({ viewport: { width: lebar, height: 780 } });
  const err = []; p.on('pageerror', e => err.push(e.message));
  await p.route(WORKER + '/**', r => r.fulfill({ contentType: 'text/html', body: DEMO }));
  // isi localStorage milik aplikasi member dulu (satu domain), lalu pasang pengintai
  await p.goto(WORKER + '/robots.txt').catch(() => {});
  await p.evaluate(() => { localStorage.setItem('mini:usaha', '{"nama":"Toko Asli Member"}'); localStorage.setItem('mini:kasir', '{"trx":[1,2]}'); });
  const awal = await p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
  await p.addInitScript(INTAI);
  await p.goto(WORKER + '/demo-kasir.html', { waitUntil: 'load' }); await p.waitForTimeout(300);
  return { p, err, awal };
}
const bayar = async p => {
  await p.locator('.prod button').nth(0).click(); await p.locator('.prod button').nth(3).click();
  await p.locator('[data-act=pas]').first().click(); await p.click('form[data-form=bayar] .btn.main');
};
const tutupLembar = p => p.click('[data-act=_tutup]');

(async () => {
  const b = await chromium.launch();
  // ---- statis: kode fitur yang dikunci tidak ada di file demo ----
  for (const kata of ['localStorage', 'serviceWorker', 'kirimWA', 'buatPDF', 'pdfDoc', 'window.print', 'navigator.share', 'formP(', 'hapusP', 'pdfNota', 'simpanUsaha', 'unduh('])
    cek(`file demo tanpa "${kata}"`, !DEMO.includes(kata));

  for (const lebar of [360, 390]) {
    const { p, err, awal } = await halamanDemo(b, lebar);
    const info = await p.evaluate(() => ({ lebar: document.documentElement.scrollWidth, tab: document.querySelector('.tabs .on')?.textContent,
      kartu: !!document.querySelector('#demoKartu h2'), produk: document.querySelectorAll('.prod button').length, ket: document.querySelector('[data-ket]')?.textContent }));
    cek(`${lebar}px: tanpa geser samping`, info.lebar <= lebar, info.lebar);
    cek(`${lebar}px: tab Kasir terbuka, data contoh terisi`, info.tab === 'Kasir' && info.produk >= 5, JSON.stringify(info));
    cek(`${lebar}px: kartu "Pasang nama & logo usahamu" + kalimat logo hanya diproses di HP`, info.kartu && /Logo hanya diproses di HP kamu/.test(info.ket));
    await p.screenshot({ path: path.join(TMP, `demo-${lebar}.png`) });

    if (lebar === 360) {
      // logo: rusak → pesan jelas, logo contoh tetap
      await p.setInputFiles('#demoKartu input[type=file]', LOGO('rusak.png')); await p.waitForTimeout(300);
      const g = await p.evaluate(() => ({ teks: document.querySelector('[data-galat]').hidden ? '' : document.querySelector('[data-galat]').textContent, logo: U.logo }));
      cek('logo rusak: pesan "Gambar tidak bisa dibaca", logo contoh dipakai', /tidak bisa dibaca/.test(g.teks) && !g.logo, JSON.stringify(g));
      // JPG besar → dikecilkan maks 256 px
      await p.setInputFiles('#demoKartu input[type=file]', LOGO('besar.jpg')); await p.waitForFunction(() => U.logo, null, { timeout: 8000 });
      const uk = await p.evaluate(async () => { const i = new Image(); i.src = U.logo; await i.decode(); return [i.naturalWidth, i.naturalHeight, document.querySelector('[data-galat]').hidden] });
      cek('logo JPG 4000×3000 dikecilkan ≤256 px, pesan galat hilang', Math.max(uk[0], uk[1]) <= 256 && uk[2], uk);
      // PNG transparan
      await p.setInputFiles('#demoKartu input[type=file]', LOGO('transparan.png')); await p.waitForTimeout(400);
      const uk2 = await p.evaluate(async () => { const i = new Image(); i.src = U.logo; await i.decode(); return [i.naturalWidth, i.naturalHeight] });
      cek('logo PNG transparan terbaca (≤256 px)', uk2[0] === 256 && uk2[1] <= 256, uk2);
      await p.fill('#demoKartu input[name=nama]', 'Warung Bu Tes');

      // transaksi 1: struk besar dengan nama pengunjung + watermark
      await bayar(p); await p.waitForSelector('[data-pratinjau] img');
      const s = await p.evaluate(async () => { const img = document.querySelector('[data-pratinjau] img'); await img.decode();
        const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data; let merah = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 240 && d[i] - d[i + 1] > 12 && d[i] - d[i + 2] > 12) merah++;
        return { w: img.naturalWidth, merah, lebarTampil: img.getBoundingClientRect().width, teks: document.querySelector('.sheet').innerText } });
      cek('struk tampil besar (≥280 px di layar)', s.lebarTampil >= 280, s.lebarTampil);
      cek('struk diberi watermark merah tipis "CONTOH"', s.merah > 500, s.merah);
      cek('struk: "Transaksi demo 1 dari 3"', /Transaksi demo 1 dari 3/.test(s.teks), s.teks.slice(0, 200));
      // nama pengunjung tergambar di struk: bandingkan dengan struk nama lain (gambar harus beda)
      const strukA = await p.$eval('[data-pratinjau] img', i => i.src);
      await p.screenshot({ path: path.join(TMP, 'struk-360.png') });
      // tombol terkunci
      for (const t of ['Cetak struk', 'Kirim gambar / WA', 'PDF']) {
        await p.locator('.sheet button', { hasText: t }).click();
        const k = await p.evaluate(() => document.querySelector('.sheet').innerText);
        cek(`"${t}" → "Ada di versi lengkap" + tombol beli`, /Ada di versi lengkap/.test(k) && /Beli versi lengkap/.test(k), k.slice(0, 120));
        await p.evaluate(() => APP.lembarStruk(D.trx[D.trx.length - 1], true));
      }
      await tutupLembar(p);
      for (const [tab, act] of [['Produk', 'baruP'], ['Produk', 'ubahP'], ['Riwayat', 'pdfRekap']]) {
        await p.click(`.tabs button:has-text("${tab}")`); await p.locator(`[data-act=${act}]`).first().click();
        const k = await p.evaluate(() => document.querySelector('.sheet')?.innerText || '');
        cek(`${tab} → ${act} terkunci: "Ada di versi lengkap"`, /Ada di versi lengkap/.test(k), k.slice(0, 100)); await tutupLembar(p);
      }
      await p.click('.tabs button:has-text("Kasir")');
      // transaksi 2, 3, lalu ke-4 ditolak dengan ajakan beli
      await p.fill('#demoKartu input[name=nama]', 'Nama Lain Sekali');
      await bayar(p); await p.waitForSelector('[data-pratinjau] img'); const strukB = await p.$eval('[data-pratinjau] img', i => i.src); await tutupLembar(p);
      cek('nama usaha yang diketik ikut tergambar di struk', strukA !== strukB);
      await bayar(p); await p.waitForSelector('[data-pratinjau] img');
      cek('transaksi ke-3: "Ini yang terakhir"', /3 dari 3\. Ini yang terakhir/.test(await p.evaluate(() => document.querySelector('.sheet').innerText))); await tutupLembar(p);
      const n3 = await p.evaluate(() => D.trx.length);
      await bayar(p); await p.waitForTimeout(300);
      const aj = await p.evaluate(() => ({ teks: document.querySelector('.sheet')?.innerText || '', n: D.trx.length }));
      cek('transaksi ke-4 ditolak + ajakan beli', aj.n === n3 && /Demo sudah 3 transaksi/.test(aj.teks) && /Beli versi lengkap/.test(aj.teks), JSON.stringify(aj).slice(0, 160));
    }
    const intai = await p.evaluate(() => window.__intai);
    await p.evaluate(() => { delete Storage.prototype.getItem; });   // pengintai dilepas sebelum membaca isi untuk dibandingkan
    const sesudah = await p.evaluate(() => JSON.stringify(Object.entries(localStorage).sort()));
    cek(`${lebar}px: localStorage tidak berubah & tidak diakses demo`, sesudah === awal && intai.ls === 0, `${intai.ls} akses`);
    cek(`${lebar}px: service worker tidak didaftarkan`, intai.sw === 0);
    if (lebar === 360) {
      // buka langsung (bukan iframe): tombol beli menuju /promo#beli (hash tidak ikut di request, jadi cek alamat halaman)
      await p.route(PROMO, r => r.fulfill({ contentType: 'text/html', body: '<p>promo</p>' }));
      await p.click('.sheet [data-act=beli]'); await p.waitForURL(PROMO + '#beli', { timeout: 4000 }).catch(() => {});
      cek('tanpa iframe: tombol beli membuka /promo#beli', p.url() === PROMO + '#beli', p.url());
    }
    cek(`${lebar}px: tanpa error JS`, !err.length, err.join(' | '));
    await p.close();
  }

  // ---- /promo: tombol, lapisan iframe, postMessage dengan cek asal, event piksel ----
  for (const lebar of [360, 390]) {
    const p = await b.newPage({ viewport: { width: lebar, height: 780 } });
    const err = []; p.on('pageerror', e => err.push(e.message));
    await p.addInitScript(`window.__ev=[];window.fbq=(a,n)=>window.__ev.push(n)`);
    await p.route(PROMO, r => r.fulfill({ contentType: 'text/html', body: LP }));
    const keWorker = [], gagalWorker = [];
    const keStat = [], gagalStat = [];
    await p.route(/workers\.dev/, r => { keWorker.push({ url: r.request().url(), t: Date.now() }) }); // tidak pernah dijawab
    await p.route(/usaha-digital-app\.pages\.dev\/statistik/, r => { keStat.push({ url: r.request().url(), t: Date.now() }) }); // statistik digantung
    p.on('requestfailed', q => { if (/workers\.dev/.test(q.url())) gagalWorker.push({ url: q.url(), t: Date.now() }); if (/pages\.dev\/statistik/.test(q.url())) gagalStat.push({ url: q.url(), t: Date.now() }) });
    await p.route(/scalev\.com\/(?!promo)/, r => r.abort());
    await p.goto(PROMO, { waitUntil: 'load' }); await p.waitForTimeout(500);
    const t = await p.evaluate(() => {
      const d = [...document.querySelectorAll('[data-demo]')], hero = document.querySelector('.hero .btn-v'), dh = document.querySelector('.hero [data-demo]');
      const fs = el => parseFloat(getComputedStyle(el).fontSize), bg = el => getComputedStyle(el).backgroundImage;
      return { n: d.length, urut: hero.compareDocumentPosition(dh) & Node.DOCUMENT_POSITION_FOLLOWING, dekatHarga: !!document.querySelector('#harga [data-demo]'),
        menonjol: /gradient/.test(bg(hero)) && !/gradient/.test(bg(dh)) && fs(hero) >= fs(dh), struk: !!document.querySelector('#struk img[alt*="struk"]'),
        lebar: document.documentElement.scrollWidth, teks: document.querySelector('#struk').innerText };
    });
    cek(`/promo ${lebar}px: tombol demo di bawah tombol utama + dekat harga + di bagian struk`, t.n === 3 && t.urut && t.dekatHarga, JSON.stringify(t).slice(0, 150));
    cek(`/promo ${lebar}px: tombol beli tetap paling menonjol`, t.menonjol);
    cek(`/promo ${lebar}px: bagian "Struk dengan logo usahamu" + gambar, tanpa klaim penghasilan/testimoni`, t.struk && !/juta|omzet naik|penghasilan|testimoni|untung \d/i.test(t.teks));
    cek(`/promo ${lebar}px: tanpa geser samping`, t.lebar <= lebar, t.lebar);
    if (lebar === 360) await p.screenshot({ path: path.join(TMP, 'promo-atas-360.png') });
    if (lebar === 360) { await p.locator('#struk').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('#struk').scrollIntoView()); await p.waitForTimeout(400); await p.screenshot({ path: path.join(TMP, 'promo-struk-360.png') }); }

    await p.locator('.hero [data-demo]').click();
    const fr = await (await p.waitForSelector('#demoLapis iframe')).contentFrame();
    await fr.waitForSelector('#demoKartu h2'); await p.waitForTimeout(300);
    const lp = await p.evaluate(() => { const r = document.querySelector('#demoLapis').getBoundingClientRect(); return { tampil: !document.querySelector('#demoLapis').hidden, w: r.width, h: r.height, tutup: !!document.querySelector('#demoTutup') } });
    cek(`/promo ${lebar}px: demo terbuka layar penuh + tombol tutup`, lp.tampil && lp.w === lebar && lp.h >= 770 && lp.tutup, JSON.stringify(lp));
    cek('demo dibuka lewat srcdoc (bukan dari Worker)', fr.url() === 'about:srcdoc' && await p.evaluate(() => !document.querySelector('#demoLapis iframe').hasAttribute('src')), fr.url());
    cek('demo bermerek Usaha Digital (judul + tulisan bawah)', await fr.evaluate(() => /Usaha Digital/.test(document.title) && /Usaha Digital/.test(document.querySelector('.foot').textContent) && !/Untung Bersih/.test(document.documentElement.outerHTML)), await fr.evaluate(() => document.title));
    if (lebar === 360) await p.screenshot({ path: path.join(TMP, 'promo-demo-360.png') });
    // pesan palsu dari halaman sendiri (bukan dari iframe) diabaikan
    await p.evaluate(() => window.postMessage({ demo: 'beli' }, '*')); await p.waitForTimeout(200);
    cek('pesan "beli" palsu (bukan dari iframe Worker) diabaikan', await p.evaluate(() => !document.querySelector('#demoLapis').hidden && !window.__ev.includes('DemoKlikBeli')));
    await fr.setInputFiles('#demoKartu input[type=file]', LOGO('transparan.png')); await p.waitForTimeout(400);
    cek('logo terpasang di demo', await fr.evaluate(() => /^data:image/.test(U.logo) && /Logo terpasang/.test(document.querySelector('#demoKartu [data-ket]').textContent)));
    await fr.fill('#demoKartu input[name=nama]', 'Toko Uji Srcdoc');
    for (let n = 1; n <= 3; n++) {
      await fr.evaluate(() => { document.querySelectorAll('[data-act=_tutup]').forEach(x => x.click()) });
      await fr.locator('.prod button').nth(1).click(); await fr.locator('[data-act=pas]').first().click(); await fr.click('form[data-form=bayar] .btn.main');
      await fr.waitForSelector('[data-pratinjau] img'); await p.waitForTimeout(300);
      if (n === 1) {
        cek('struk tampil dengan nama + logo pengunjung', await fr.evaluate(() => { const i = document.querySelector('[data-pratinjau] img'); return i.naturalWidth > 200 && U.nama === 'Toko Uji Srcdoc' && !!U.logo }));
        if (lebar === 360) await p.screenshot({ path: path.join(TMP, 'promo-demo-struk-360.png') });
      }
      cek(`transaksi demo ${n} dari 3`, await fr.evaluate(n => document.querySelector('.sheet').innerText.includes(`Transaksi demo ${n} dari 3`), n));
    }
    await fr.evaluate(() => document.querySelectorAll('[data-act=_tutup]').forEach(x => x.click()));
    await fr.locator('.prod button').nth(1).click(); await fr.locator('[data-act=pas]').first().click(); await fr.click('form[data-form=bayar] .btn.main'); await p.waitForTimeout(300);
    cek('transaksi ke-4 ditolak, muncul ajakan beli', await fr.evaluate(() => /Demo sudah 3 transaksi/.test(document.querySelector('.sheet').innerText) && !!document.querySelector('.sheet [data-act=beli]')));
    await fr.click('.sheet [data-act=beli]'); await p.waitForFunction(() => Math.abs(document.querySelector('#beli').getBoundingClientRect().top) < 120, null, { timeout: 5000 }).catch(() => {});
    const ak = await p.evaluate(() => ({ ev: window.__ev, tutup: document.querySelector('#demoLapis').hidden, beli: Math.abs(document.querySelector('#beli').getBoundingClientRect().top) < 120 }));
    cek('event DemoBuka, DemoLogo, DemoStruk, DemoKlikBeli tercatat', ['DemoBuka', 'DemoLogo', 'DemoStruk', 'DemoKlikBeli'].every(n => ak.ev.includes(n)), ak.ev.join(','));
    cek('tombol beli di demo: lapisan tertutup, layar menuju form', ak.tutup && ak.beli, JSON.stringify(ak));
    // tombol tutup
    await p.locator('#harga [data-demo]').click(); await p.click('#demoTutup');
    cek('tombol "Tutup demo" menutup lapisan', await p.evaluate(() => document.querySelector('#demoLapis').hidden));
    cek(`/promo ${lebar}px: tanpa error JS`, !err.length, err.join(' | '));
    cek('tidak ada satu pun request ke workers.dev (statistik lewat alamat Pages)', keWorker.length === 0 && keStat.length === 1, keWorker.map(q => q.url).join(' ') + ' | stat ' + keStat.length);
    if (lebar === 360) { // popup statistik: dibatalkan sendiri setelah ±5 detik, diam-diam
      const st = keStat.find(q => /statistik/.test(q.url)); await p.waitForTimeout(Math.max(0, st.t + 6000 - Date.now()));
      const gg = gagalStat.find(q => /statistik/.test(q.url)), dt = gg && gg.t - st.t;
      cek('/statistik menggantung: dibatalkan sekitar 5 detik, tanpa error', !!gg && dt >= 4500 && dt <= 6500 && !err.length, dt);
    }
    await p.close();
  }

  // ---- demo di halaman asing: pesan "halo" dari asal tak dikenal diabaikan, tidak ada pesan keluar ----
  {
    const p = await b.newPage();
    await p.route('https://jahat.contoh/**', r => r.fulfill({ contentType: 'text/html', body: `<script>window.__m=[];addEventListener('message',e=>__m.push(e.data))</script><iframe src="${WORKER}/demo-kasir.html" style="width:400px;height:700px"></iframe>` }));
    await p.route(WORKER + '/demo-kasir.html', r => r.fulfill({ contentType: 'text/html', body: DEMO }));
    await p.goto('https://jahat.contoh/x'); const fr = await (await p.waitForSelector('iframe')).contentFrame(); await fr.waitForSelector('#demoKartu h2');
    await p.evaluate(() => document.querySelector('iframe').contentWindow.postMessage({ demo: 'halo' }, '*'));
    await fr.setInputFiles('#demoKartu input[type=file]', LOGO('transparan.png')); await p.waitForTimeout(400);
    cek('di situs asing: demo tidak mengirim pesan ke halaman induk', (await p.evaluate(() => window.__m.length)) === 0);
    await p.close();
  }
  await b.close();
  console.log(`\nscreenshot: ${TMP}`);
  console.log(`${lulus} lulus, ${gagal} gagal`); process.exit(gagal ? 1 : 0);
})();
