// Bahan 2 video panduan: "mulai" (Video 0: setelah bayar → aktivasi → member → urutan belajar) dan "nawarin" (cara nawarin ke UMKM).
// Hasil: ../video-iklan/public/tutorial/<slug>/NN.png + data.json (format sama dengan rekam-tutorial.js)
// Pakai: python3 build.py && node rekam-panduan.js && cd ../video-iklan && node render-tutorial.mjs mulai nawarin
const { chromium } = require('playwright'), path = require('path'), http = require('http'), fs = require('fs');
const DIST = path.join(__dirname, 'dist'), OUT = path.join(__dirname, '../video-iklan/public/tutorial'), KODE = require('./src/member.json');
const IKON = eval(fs.readFileSync(path.join(__dirname, 'src/ikon.js'), 'utf8').replace(/^[\s\S]*?const IKON=/, '(').replace(/};[\s\S]*$/, '})'));
const ubin = (ik, u1, u2) => `<span class="ubin" style="--u1:${u1};--u2:${u2}"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[ik]}</svg></span>`;
const M = `/m/${KODE.resell}/`;
const srv = http.createServer((q, s) => {
  if (q.method === 'POST') { s.setHeader('content-type', 'application/json'); return s.end(JSON.stringify(q.url === '/aktivasi' ? { pesan: 'Berhasil diaktifkan ✅ Membuka aplikasi…' } : {})); }
  let f = path.join(DIST, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : f.endsWith('.jpg') ? 'image/jpeg' : 'application/octet-stream' }); s.end(d); });
}).listen(0);

(async () => {
  const b = await chromium.launch({ args: ['--lang=id-ID'] });
  async function rekam(slug, data, langkah) {
    const dir = path.join(OUT, slug); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'id-ID' });
    const frames = []; let n = 0;
    const foto = async (l, jenis, sel) => {
      let kotak = null;
      if (sel) kotak = await p.evaluate(s => {
        const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return null;
        e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height };
      }, sel);
      await p.waitForTimeout(350); const f = String(++n).padStart(2, '0') + '.png';
      await p.screenshot({ path: path.join(dir, f) }); frames.push({ img: f, langkah: l, kotak, jenis });
    };
    const buka = async (u, t = 700) => { await p.goto(`http://localhost:${srv.address().port}${u}`); await p.waitForTimeout(t); };
    await langkah(p, foto, buka);
    await p.close();
    fs.writeFileSync(path.join(dir, 'data.json'), JSON.stringify({ slug, ...data, frames }, null, 1));
    console.log('🎬', slug, frames.map(f => f.langkah + 1 + f.jenis[0]).join(' '));
  }

  await rekam('mulai', {
    judul: 'Mulai dari Sini', ringkas: 'Setelah bayar: aktivasi, masuk halaman member, lalu urutan belajar supaya tidak bingung.',
    warna: '#0f766e', ubin: ubin('shield', '#0f766e', '#2dd4bf'), bantu: [
      'Setelah bayar, buka **email bukti pembelian**. Salin **nomor pesanan**, lalu buka link aksesnya.',
      'Isi **nomor pesanan** dan **email saat membeli**, lalu ketuk **Aktifkan**. Bisa dipakai di **2 perangkat**.',
      'Kamu masuk **halaman member**. Simpan link-nya: bookmark, atau kirim ke WA sendiri.',
      'Urutan belajar: buka **Panduan PDF**, tonton video aplikasi, lalu (Paket Resell) **Ganti Merek** → **Online-kan** → **Materi Promosi**.',
      'Bingung? Cari di **FAQ** atau tanya **Asisten AI** 24 jam. Aplikasi error? Isi **Lapor Gangguan**.'],
    penutup: 'Mulai sekarang: buka **Panduan PDF** dan ikuti bab demi bab.',
  }, async (p, foto, buka) => {
    await buka('/aktivasi.html');
    await foto(0, 'sorot', '#nomor');
    await p.fill('#nomor', '261211ABCDE'); await p.fill('#email', 'kamu@email.com');
    await foto(1, 'sorot', '#form');
    await foto(1, 'ketuk', '#kirim');
    await p.click('#kirim'); await p.waitForTimeout(400);
    await foto(1, 'hasil', '#pesan');
    await buka(M);
    await foto(2, 'sorot', '.simpan');
    await foto(3, 'ketuk', '#pdf');
    await foto(3, 'sorot', '#reseller');
    await foto(4, 'sorot', '#faq');
    await p.fill('#q', 'Saya ganti HP, gimana?');
    await p.evaluate(() => { const c = document.querySelector('#chat'); c.insertAdjacentHTML('beforeend', '<div class="m u">Saya ganti HP, gimana?</div><div class="m a">Buka link aktivasi di HP baru, isi nomor pesanan dan email. Kalau 2 slot penuh, ketuk "Ya, lepas perangkat terlama". Bisa 1x tiap 30 hari.</div>'); document.querySelector('#q').value = ''; });
    await foto(4, 'sorot', '#asisten');
    await foto(4, 'sorot', '#lapor');
  });

  await rekam('nawarin', {
    judul: 'Cara Nawarin ke UMKM', ringkas: 'Pilih target, demo 2 menit pakai data contoh, kirim link, dan tentukan harga sendiri. Tanpa janji penghasilan.',
    warna: '#c2410c', ubin: ubin('share', '#c2410c', '#fb923c'), bantu: [
      'Pilih **target yang dekat**: warung, laundry, kos, bengkel. Cocokkan aplikasinya, misalnya warung → **Kasir, Stok, Utang**.',
      'Demo **2 menit** di HP-mu pakai **data contoh**. Tunjukkan 1 kegiatan harian mereka: catat jualan atau utang pelanggan.',
      'Tekankan: jalan **tanpa internet**, **tanpa biaya bulanan**, data tersimpan di HP mereka sendiri.',
      'Kirim **link aplikasimu** + caption dari **Materi Promosi**, supaya mereka coba sendiri.',
      'Harga **kamu tentukan sendiri**. Jangan menjanjikan penghasilan ke pembeli.'],
    penutup: 'Setelah ada yang beli: kirim **video tutorial** aplikasinya dan ajari **unduh cadangan** rutin.',
  }, async (p, foto, buka) => {
    await buka('/index.html');
    await foto(0, 'layar');
    await buka('/kasir.html');
    await foto(1, 'layar');
    await buka('/utang.html');
    await foto(1, 'layar');
    await p.click('header [data-t="_atur"]'); await p.waitForTimeout(300);
    await p.evaluate(() => { const h = [...document.querySelectorAll('.card h2')].find(x => /Data aplikasi/.test(x.textContent)); if (h) h.parentElement.id = 'kartuData'; });
    await foto(2, 'sorot', '#kartuData');
    await buka(M + 'promosi.html', 1200);
    await p.fill('#nama', 'Kasir Juragan'); await p.fill('#wa', '0812 3456 7890'); await p.fill('#link', 'kasirjuragan.workers.dev');
    await p.dispatchEvent('#link', 'input'); await p.waitForTimeout(300);
    await foto(3, 'sorot', '#link');
    await foto(3, 'sorot', '#paket');
    await foto(4, 'sorot', '#hs');
  });
  await b.close(); srv.close();
})();
