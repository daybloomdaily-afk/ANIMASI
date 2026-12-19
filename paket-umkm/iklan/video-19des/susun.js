// Susun video iklan 1080x1920: teks besar di atas, rekaman layar HP asli, VO, kartu penutup. Tanpa musik.
// Pakai: node susun.js [L1 L2 L3 M3]   (butuh klip/ dari rekam-laundry.js, rekam-mini.js, rekam-mini2.js)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = __dirname, KLIP = path.join(D, 'klip'), OUT = path.join(D, 'out'), TMP = path.join(D, 'tmp'), VO = path.join(D, '../vo');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
const SCR = { w: 582, h: 1260, x: (1080 - 582) / 2, y: 540 };  // layar HP (rasio rekaman 780x1688)
const LAUNDRY = { bg: '#0b3b4a', aksen: '#5eead4', nama: 'Laundry Beres', ket: 'Aplikasi kasir laundry di HP' };
const MINI = { bg: '#14161a', aksen: '#a0ef46', nama: '45 Mini Apps', ket: 'Pakai sendiri atau jual lagi' };
// adegan: [mulai, selesai, teks (<em> = warna aksen), [[klip, dari, sampai]]]
const V = {
  L1: { tema: LAUNDRY, vo: 'L1', tutup: 18.5, adegan: [
    [0, 4.2, 'Laundry ramai tiap hari, tapi akhir bulan <em>uangnya ke mana?</em>', [['cucian']]],
    [4.2, 8.4, 'Tiap nota masuk, <em>kas langsung tercatat</em>', [['nota-kas']]],
    [8.4, 12.3, 'Listrik, air, sabun jadi <em>modal per kg</em>', [['biaya']]],
    [12.3, 15.0, 'Akhir bulan, <em>laba bersih kelihatan</em>', [['laba-nov']]],
    [15.0, 18.5, 'Perlu <em>berapa kg lagi</em> untuk balik modal bulan ini', [['impas-des']]]] },
  L2: { tema: LAUNDRY, vo: 'L2', tutup: 19.7, sub: 'Jalan di HP, tanpa internet', adegan: [
    [0, 3.5, 'Cucian pelanggan <em>ketuker?</em>', [['cucian', 0, 3.6]]],
    [3.5, 6.1, 'Urusannya panjang, bisa sampai <em>ganti rugi</em>', [['cucian', 3.6]]],
    [6.1, 11.5, 'Tiap cucian masuk: <em>kode + jumlah potong + foto</em>', [['terima']]],
    [11.5, 14.8, 'Saat diambil, <em>jumlahnya dicek ulang</em>', [['serah']]],
    [14.8, 19.7, 'Cucian siap? <em>Kabari lewat WhatsApp</em>, sekali ketuk', [['kabari']]]] },
  L3: { tema: LAUNDRY, vo: 'L3', tutup: 18.3, adegan: [
    [0, 3.8, 'Mau buka laundry? <em>Modal balik kapan?</em>', [['simulasi', 0, 2.4]]],
    [3.8, 6.6, 'Ada <em>simulasi buka laundry</em>', [['simulasi', 2.4, 3.6]]],
    [6.6, 11.5, 'Isi modal mesin & tarif, lihat <em>perkiraan balik modal</em>', [['simulasi', 3.6]]],
    [11.5, 14.6, 'Panduan PDF: <em>buka laundry dari nol</em>', [['pdf']]],
    [14.6, 18.3, 'Plus <em>aplikasi kasirnya</em>, siap dipakai begitu buka', [['kasir']]]] },
  M3: { tema: MINI, vo: 'M3', tutup: 18.9, adegan: [
    [0, 2.1, '1 paket, <em>45 aplikasi</em>', [['m-grid', 0, 2.2]]],
    [2.1, 4.7, 'Warung: <em>kasir & hitung modal</em>', [['m-kasir'], ['m-hpp']]],
    [4.7, 7.8, 'Laundry: <em>nota & status cucian</em>', [['m-laundry']]],
    [7.8, 10.7, 'Bengkel: <em>catat servis & stok</em>', [['m-servis'], ['m-stok']]],
    [10.7, 13.2, 'Semua jalan di HP, <em>sekali bayar</em>', [['m-grid', 2.2]]],
    [13.2, 18.9, '<em>Pakai sendiri</em> untuk usahamu, atau <em>jual lagi</em> atas namamu', [['m-merek']]]] },
};
const CSS = t => `*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:Inter,sans-serif;background:transparent;overflow:hidden}
em{font-style:normal;color:${t.aksen}}`;
const htmlAdegan = (t, teks) => `<style>${CSS(t)}
.lubang{position:absolute;left:${SCR.x}px;top:${SCR.y}px;width:${SCR.w}px;height:${SCR.h}px;border-radius:44px;box-shadow:0 0 0 3000px ${t.bg};outline:12px solid #0a0a0a;outline-offset:0}
.bingkai{position:absolute;left:${SCR.x - 14}px;top:${SCR.y - 14}px;width:${SCR.w + 28}px;height:${SCR.h + 28}px;border-radius:56px;border:3px solid rgba(255,255,255,.25)}
.teks{position:absolute;left:60px;right:60px;top:150px;height:350px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;font-weight:800;font-size:66px;line-height:1.12;letter-spacing:-.02em;text-shadow:0 4px 18px rgba(0,0,0,.35)}
.label{position:absolute;left:0;right:0;top:${SCR.y + SCR.h + 30}px;text-align:center;color:rgba(255,255,255,.55);font-size:26px;font-weight:600}</style>
<div class="lubang"></div><div class="bingkai"></div><div class="teks"><div>${teks}</div></div><div class="label">Tampilan asli aplikasi · data contoh</div>`;
const htmlTutup = (t, sub) => `<style>${CSS(t)}body{background:radial-gradient(circle at 50% 35%,${t.aksen}33,transparent 60%),${t.bg};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:44px}
.ik{width:170px;height:170px;border-radius:44px;background:${t.aksen};color:${t.bg};display:grid;place-items:center;font-size:110px;font-weight:900}
h1{font-size:116px;font-weight:900;letter-spacing:-.03em;line-height:1}.ket{font-size:44px;color:rgba(255,255,255,.75);font-weight:600}
.sb{font-size:78px;font-weight:800;color:${t.aksen}}.cek{font-size:60px;font-weight:800;background:${t.aksen};color:${t.bg};padding:28px 70px;border-radius:999px}</style>
<div class="ik">✓</div><h1>${t.nama}</h1><div class="ket">${sub || t.ket}</div><div class="sb">Sekali bayar</div><div class="cek">Cek di link ↓</div>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const png = async (html, f) => { await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: f, omitBackground: true }); };
  for (const id of (process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(V))) {
    const v = V[id], t = v.tema, vo = path.join(VO, v.vo + '.mp3'), total = +(dur(vo) + 0.6).toFixed(2), bag = [];
    v.adegan.forEach(([a, z, teks, klip], i) => {
      const ov = path.join(TMP, `${id}-${i}.png`), lama = z - a, per = lama / klip.length, part = [];
      klip.forEach(([k, dari = 0, sampai], j) => {
        const f = path.join(KLIP, k + '.mp4'), sp = sampai ?? dur(f), pj = sp - dari, o = path.join(TMP, `${id}-${i}-${j}.mp4`);
        // klip lebih panjang -> dipercepat; lebih pendek -> frame terakhir ditahan
        const vf = pj > per ? `setpts=(PTS-STARTPTS)*${(per / pj).toFixed(4)}` : `setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=${(per - pj + 0.1).toFixed(2)}`;
        execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(dari), '-to', String(sp), '-i', f, '-vf', `${vf},fps=30,scale=${SCR.w}:${SCR.h}`, '-t', per.toFixed(3), '-an', '-c:v', 'libx264', '-crf', '14', o]);
        part.push(o);
      });
      bag.push({ ov, part, lama, teks });
    });
    const tutup = path.join(TMP, `${id}-tutup.png`);
    for (const x of bag) await png(htmlAdegan(t, x.teks), x.ov);
    await png(htmlTutup(t, v.sub), tutup);
    // tiap adegan: latar + klip di posisi layar + bingkai/teks di atas
    const seg = [];
    bag.forEach((x, i) => {
      const cat = path.join(TMP, `${id}-${i}-cat.txt`); fs.writeFileSync(cat, x.part.map(f => `file '${f}'`).join('\n'));
      const o = path.join(TMP, `${id}-${i}-seg.mp4`);
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'lavfi', '-i', `color=c=${t.bg}:s=1080x1920:r=30:d=${x.lama}`, '-f', 'concat', '-safe', '0', '-i', cat, '-loop', '1', '-i', x.ov,
        '-filter_complex', `[0][1]overlay=${SCR.x}:${SCR.y}:shortest=0[a];[a][2]overlay=0:0,trim=duration=${x.lama},format=yuv420p`, '-r', '30', '-c:v', 'libx264', '-crf', '17', o]);
      seg.push(o);
    });
    const lt = +(total - v.tutup).toFixed(2), ot = path.join(TMP, `${id}-tutup.mp4`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-loop', '1', '-i', tutup, '-vf', `scale=1080:1920,zoompan=z='min(1+on*0.0006,1.05)':d=1:s=1080x1920:fps=30,format=yuv420p`, '-t', String(lt), '-c:v', 'libx264', '-crf', '17', ot]);
    seg.push(ot);
    const cat = path.join(TMP, `${id}-all.txt`); fs.writeFileSync(cat, seg.map(f => `file '${f}'`).join('\n'));
    const out = path.join(OUT, `${id}.mp4`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', cat, '-i', vo, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '160k', '-af', 'apad', '-t', String(total), '-movflags', '+faststart', out]);
    console.log(`${id}: ${out} ${dur(out).toFixed(2)} dtk (VO ${dur(vo).toFixed(2)})`);
  }
  await b.close(); fs.rmSync(TMP, { recursive: true, force: true });
})();
