// Susun video iklan 1080x1920 gaya "kartu krem" (meniru pola iklan DapurCuan milik pemilik):
// latar krem, judul gelap + kata kunci oranye, layar HP asli diperbesar, keterangan per frasa di kotak gelap,
// kartu masalah berwarna, grid ikon warna-warni, penutup logo + harga besar. VO pemilik, tanpa musik.
// Pakai: node susun.js [L1 L2 L3 M3]   (butuh klip/ dari rekam-laundry.js, rekam-mini.js, rekam-mini2.js)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = __dirname, KLIP = path.join(D, 'klip'), OUT = path.join(D, 'out'), TMP = path.join(D, 'tmp'), VO = path.join(D, '../vo');
const MINI_SRC = path.join(D, '../../mini/src'), IKON_LB = path.join(D, '../../laundry/ikon/ikon-512.png');
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TMP, { recursive: true });
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
const ff = a => execFileSync('ffmpeg', ['-y', '-v', 'error', ...a]);

// ===== warna per produk =====
const LAUNDRY = { warna: [
    { bg: '#1d4ed8', bg2: '#3b82f6', teks: '#fff', sorot: '#fde047' }, { bg: '#0f766e', bg2: '#14b8a6', teks: '#fff', sorot: '#fde047' },
    { bg: '#eab308', bg2: '#fde047', teks: '#1e3a8a', sorot: '#be185d' }, { bg: '#6d28d9', bg2: '#a78bfa', teks: '#fff', sorot: '#fde047' },
    { bg: '#db2777', bg2: '#f472b6', teks: '#fff', sorot: '#fef08a' }], tutupWarna: { bg: '#1d4ed8', bg2: '#60a5fa', teks: '#fff', sorot: '#fde047' }, nama: 'Laundry Beres', ket: 'Aplikasi kasir laundry di HP',
  harga: 'Rp99.000', pilTeks: 'Harga perkenalan · 100 pembeli pertama', logo: () => `<img src="data:image/png;base64,${fs.readFileSync(IKON_LB).toString('base64')}" style="width:230px;height:230px;border-radius:52px;box-shadow:0 18px 40px #0004">` };
const MINI = { warna: [
    { bg: '#7c3aed', bg2: '#a78bfa', teks: '#fff', sorot: '#fde047' }, { bg: '#0891b2', bg2: '#22d3ee', teks: '#fff', sorot: '#fde047' },
    { bg: '#16a34a', bg2: '#4ade80', teks: '#fff', sorot: '#fef08a' }, { bg: '#d97706', bg2: '#fbbf24', teks: '#3b0764', sorot: '#9f1239' },
    { bg: '#e11d48', bg2: '#fb7185', teks: '#fff', sorot: '#fde047' }], tutupWarna: { bg: '#6d28d9', bg2: '#a78bfa', teks: '#fff', sorot: '#fde047' }, nama: '45 Mini Apps', ket: '45 aplikasi usaha · pakai sendiri atau jual lagi',
  harga: 'Rp99.000', hargaDepan: 'mulai', pilTeks: 'Sekali bayar · tanpa langganan', logo: () => logoGrid() };

// ===== ikon 45 aplikasi (dari kode aplikasi asli) =====
const IKON = new Function(fs.readFileSync(path.join(MINI_SRC, 'ikon.js'), 'utf8') + ';return IKON')();
const APPS = JSON.parse(fs.readFileSync(path.join(MINI_SRC, 'urutan.json'))).map(s => {
  const t = fs.readFileSync(path.join(MINI_SRC, 'apps', s + '.js'), 'utf8');
  let j = t.match(/judul:'([^']+)'/)[1].split(/ & | \(/)[0].trim(); const w = j.split(' '); if (w.length > 2) j = w.slice(0, 2).join(' ');
  return { slug: s, judul: j, ikon: t.match(/ikon:'([^']+)'/)[1] };
});
const WARNA = ['#1f8a5b', '#e8892a', '#d9466f', '#3b6fe0', '#14a3b8', '#7c4ddb', '#e0533d', '#2f9e44', '#c2378f', '#f0a500', '#4c5fd5', '#0f9d8a'];
const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IKON[n] || IKON.grid}</svg>`;
const tile = (a, i, uk = 96) => `<div class="tl"><div class="ti" style="width:${uk}px;height:${uk}px;background:linear-gradient(160deg,${WARNA[i % 12]}cc,${WARNA[i % 12]})">${svg(a.ikon)}</div><div class="tn">${a.judul}</div></div>`;
const logoGrid = () => `<div style="display:grid;grid-template-columns:repeat(3,62px);gap:12px;padding:26px;background:#fff;border-radius:52px;box-shadow:0 18px 40px #0004">${
  [0, 3, 6, 9, 1, 4, 7, 10, 2].map(i => `<div style="width:62px;height:62px;border-radius:16px;background:${WARNA[i]}"></div>`).join('')}</div>`;

// ===== geometri HP =====
// z = besar layar (1 = lebar 560px). fy = bagian layar (0 atas .. 1 bawah) yang ditaruh di tengah (y 880).
const RASIO = 1688 / 780;
function hp(z, fy, atas) {
  const w = Math.round(560 * z / 2) * 2, h = Math.round(w * RASIO / 2) * 2, x = (1080 - w) / 2;
  let y = atas; if (atas == null) y = Math.max(Math.min(Math.round(880 - fy * h), 420), 1760 - h);
  return { w, h, x, y, b: Math.round(24 * z), r: Math.round(78 * z) };
}

// ===== CSS dasar =====
const FONT = `<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700;800&display=block" rel="stylesheet">`;
const CSS = t => `${FONT}<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;background:transparent;font-family:'Barlow Semi Condensed',sans-serif;color:${t.judul}}
o{color:${t.sorot}}.ab{position:absolute}
.tl{display:flex;flex-direction:column;align-items:center;gap:8px;width:104px}.ti{border-radius:26px;display:grid;place-items:center;box-shadow:0 8px 18px #0003;border:4px solid #fff}
.ti svg{width:54%;height:54%}.tn{font-size:19px;font-weight:700;text-align:center;line-height:1.05}
.kt{background:#fff;border-radius:26px;box-shadow:0 10px 28px #0000001a;padding:26px 34px;display:flex;align-items:center;gap:26px;font-size:50px;font-weight:700;width:880px;color:#1f2937}
.kt i{width:84px;height:84px;border-radius:22px;display:grid;place-items:center;flex:none}.kt i svg{width:58%;height:58%}
.bd{left:50%;transform:translateX(-50%);background:#fff;border:3px solid #1d2a22;border-radius:999px;padding:6px 26px;font-size:30px;font-weight:700;color:#1d2a22}</style>`;
const LATAR = c => `<style>body{background:radial-gradient(ellipse 85% 60% at 50% 40%,${c.bg2} 0%,${c.bg} 75%)!important}</style>`;

// ===== lapisan per adegan (PNG transparan 1080x1920) =====
const bezel = (g, badge) => `<div class="ab" style="left:${g.x - g.b}px;top:${g.y - g.b}px;width:${g.w + 2 * g.b}px;height:${g.h + 2 * g.b}px;border:${g.b}px solid #161a1d;border-radius:${g.r}px;box-shadow:0 30px 70px #5a3a1a40"></div>
${badge ? `<div class="ab bd" style="top:${Math.max(g.y + Math.round(g.h * .085), 150)}px">Angka contoh</div>` : ''}`;
const judul = (html, top = 170, size = 104) => `<div class="ab" style="left:50px;right:50px;top:${top}px;text-align:center;font-size:${size}px;font-weight:800;line-height:1.02;letter-spacing:-.01em">${html}</div>`;
const kartu = (top, ikon, warna, teks, besar) => besar
  ? `<div class="ab" style="left:100px;width:880px;top:${top}px;background:${warna};color:#fff;border-radius:30px;padding:34px;text-align:center;box-shadow:0 16px 36px #0003"><div style="font-size:46px;font-weight:700;opacity:.9">${besar}</div><div style="font-size:120px;font-weight:800;line-height:1">${teks}</div></div>`
  : `<div class="ab kt" style="left:100px;top:${top}px"><i style="background:${warna}">${svg(ikon)}</i>${teks}</div>`;
const grid = (dari, sampai, sorot = []) => `<div class="ab" style="left:36px;right:36px;top:470px;display:grid;grid-template-columns:repeat(9,1fr);row-gap:26px;justify-items:center">${
  APPS.map((a, i) => i >= dari && i < sampai ? tile(a, i) : '<div class="tl"></div>').join('')}</div>`;
const tutup = (t, langkah) => `<div class="ab" style="left:0;right:0;top:250px;display:flex;flex-direction:column;align-items:center;text-align:center">
  ${t.logo()}<div style="font-size:112px;font-weight:800;margin-top:40px;line-height:1">${t.nama}</div>
  <div style="font-size:44px;font-weight:700;opacity:.88;margin-top:14px">${t.ket}</div>
  <div style="margin-top:34px;opacity:${langkah > 0 ? 1 : 0}"><span style="font-size:${t.hargaDepan ? 60 : 0}px;font-weight:800;color:${t.sorot}">${t.hargaDepan || ''} </span><span style="font-size:200px;font-weight:800;color:${t.sorot};line-height:.95;letter-spacing:-.02em">${t.harga}</span></div>
  <div style="margin-top:22px;opacity:${langkah > 1 ? 1 : 0};background:#fff;color:${t.bg};font-size:44px;font-weight:700;padding:12px 38px;border-radius:999px">${t.pilTeks}</div></div>`;
const PANAH = t => `<svg class="ab" style="left:490px;top:0" width="100" height="110" viewBox="0 0 24 26" fill="none" stroke="${t.sorot}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v19M4 14l8 8 8-8"/></svg>`;
// keterangan bawah (kotak gelap, kata kunci oranye)
const ket = html => `<style>b{color:#ffd23f}</style><div class="ab" style="left:60px;right:60px;top:1395px;display:flex;justify-content:center"><div style="background:#262626ee;color:#fff;border-radius:20px;padding:16px 34px;font-size:60px;font-weight:700;line-height:1.08;text-align:center;max-width:960px">${html}</div></div>`;

const IK = { bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>', drop: '<path d="M12 2.7s7 7.6 7 12.3a7 7 0 0 1-14 0c0-4.7 7-12.3 7-12.3Z"/>', bubble: '<circle cx="8" cy="15" r="5"/><circle cx="16.5" cy="8.5" r="3.5"/><circle cx="18" cy="17" r="2"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>', shirt: IKON.shirt };
Object.assign(IKON, IK);

// ===== naskah: adegan [mulai, selesai, {klip, z, fy, atas, badge, lapis:[[t lokal, html]]}] + keterangan global [t, html] =====
const V = {
  L1: { tema: LAUNDRY, vo: 'L1', adegan: [
    [0, 4.3, { klip: [['cucian', 0, 4.3]], z: .95, atas: 960, lapis: [[0, judul('Laundry <o>ramai</o><br>tiap hari,')], [1.68, judul('Laundry <o>ramai</o><br>tiap hari,<br><span style="font-size:84px">tapi akhir bulan...<br><o>uangnya ke mana?</o></span>', 120)]] }],
    [4.3, 5.8, { klip: [['cucian', 4.3]], z: 1.05, fy: .35 }],
    [5.8, 8.45, { klip: [['nota-kas']], z: 1.4, fy: .42 }],
    [8.45, 10.25, { lapis: [[0, judul('Biaya tiap bulan', 300, 96)], [0.03, kartu(540, 'bolt', '#f5b301', 'Listrik')], [0.75, kartu(700, 'drop', '#3b82f6', 'Air')], [1.33, kartu(860, 'bubble', '#0ea5a4', 'Sabun &amp; pewangi')]] }],
    [10.25, 12.45, { klip: [['biaya', 2.2]], z: 1.45, fy: .62 }],
    [12.45, 15.05, { klip: [['laba-nov', 1.1]], z: 1.7, fy: .27, badge: 1 }],
    [15.05, 18.55, { klip: [['impas-des']], z: 1.6, fy: .4, badge: 1 }],
    [18.55, 22.1, { tutup: [0, .5, 1.1] }]],
    ket: [[4.3, 'Pakai <b>Laundry Beres</b>.'], [5.8, 'Setiap nota masuk,<br><b>kas</b> langsung <b>tercatat</b>.'], [8.45, '<b>Listrik</b>, <b>air</b>, dan <b>sabun</b>'], [10.25, 'dihitung jadi<br><b>modal per kilo</b>.'],
      [12.45, 'Akhir bulan,<br><b>laba bersih</b>nya kelihatan.'], [15.05, 'Lengkap dengan <b>berapa kilo lagi</b><br>supaya balik modal.'], [18.6, '<b>Sekali bayar</b>,<br>tanpa langganan.'], [20.75, 'Cek di <b>link</b>.']] },
  L2: { tema: LAUNDRY, vo: 'L2', adegan: [
    [0, 3.6, { klip: [['cucian', 0, 3.6]], z: .95, atas: 960, lapis: [[0, judul('Cucian pelanggan<br><o>ketuker?</o>')], [1.36, judul('Cucian pelanggan<br><o>ketuker?</o><br><span style="font-size:84px">Urusannya panjang.</span>')]] }],
    [3.6, 6.2, { lapis: [[0, kartu(420, 'alert', '#e0533d', 'Pelanggan komplain')], [0.5, kartu(580, 'shirt', '#7c4ddb', 'Baju dicari-cari')], [1.0, kartu(760, '', '#b42318', 'Ganti rugi', 'Bisa sampai')]] }],
    [6.2, 8.3, { klip: [['terima', 0, 2.2]], z: 1.25, fy: .3 }],
    [8.3, 11.7, { klip: [['terima', 2.2]], z: 1.45, fy: .42 }],
    [11.7, 14.9, { klip: [['serah']], z: 1.45, fy: .36 }],
    [14.9, 16.8, { klip: [['kabari', 0, 2.2]], z: 1.3, fy: .3 }],
    [16.8, 19.9, { klip: [['kabari', 2.2]], z: 1.7, fy: .3 }],
    [19.9, 23.8, { tutup: [0, .4, 2.3] }]],
    ket: [[3.6, 'Bisa sampai <b>ganti rugi</b>.'], [6.2, 'Di <b>Laundry Beres</b>,<br>tiap cucian masuk'], [8.3, 'dapat <b>kode</b>, <b>jumlah potong</b>,<br>dan <b>foto</b>.'], [11.7, 'Waktu diambil, jumlahnya<br><b>dicek ulang</b> dulu.'],
      [14.9, 'Cucian sudah <b>siap</b>.'], [16.8, 'Kabari pelanggan lewat<br><b>WhatsApp</b>, sekali ketuk.'], [19.9, 'Jalan di HP<br><b>tanpa internet</b>,'], [22.2, '<b>sekali bayar</b>.']] },
  L3: { tema: LAUNDRY, vo: 'L3', adegan: [
    [0, 3.9, { klip: [['simulasi', 0, 2.4]], z: .95, atas: 960, lapis: [[0, judul('Mau buka<br><o>laundry,</o>')], [1.24, judul('Mau buka<br><o>laundry,</o><br><span style="font-size:84px">tapi bingung modalnya<br><o>balik kapan?</o></span>', 120)]] }],
    [3.9, 6.75, { klip: [['simulasi', 2.4, 3.6]], z: 1.1, fy: .3 }],
    [6.75, 9.05, { klip: [['simulasi', 3.6, 5.4]], z: 1.5, fy: .33, badge: 1 }],
    [9.05, 11.6, { klip: [['simulasi', 5.4]], z: 1.55, fy: .7, badge: 1 }],
    [11.6, 14.0, { klip: [['pdf', 0, 3]], z: 1.15, fy: .4 }],
    [14.0, 18.3, { klip: [['kasir']], z: 1.25, fy: .38 }],
    [18.3, 21.5, { tutup: [0, 1.0, 1.5] }]],
    ket: [[3.9, '<b>Laundry Beres</b> punya<br>simulasi buka laundry.'], [6.75, 'Masukkan <b>modal mesin</b><br>dan <b>tarif</b>,'], [9.05, 'langsung kelihatan<br><b>perkiraan balik modal</b>.'], [11.6, 'Dapat <b>panduan</b><br>buka laundry dari nol,'],
      [14.0, 'plus <b>aplikasi kasir</b>nya,<br>siap dipakai begitu buka.'], [18.3, '<b>Sekali bayar</b>, Rp99.000.']] },
  M3: { tema: MINI, vo: 'M3', adegan: [
    [0, 2.05, { lapis: [[0, judul('1 paket,<br><o>45 aplikasi</o>', 150)], [0, grid(0, 18)], [0.35, grid(18, 36)], [0.7, grid(36, 45)]] }],
    [2.05, 4.7, { klip: [['m-kasir'], ['m-hpp']], z: 1.3, fy: .45 }],
    [4.7, 7.8, { klip: [['m-laundry']], z: 1.3, fy: .38 }],
    [7.8, 10.7, { klip: [['m-servis'], ['m-stok']], z: 1.3, fy: .38 }],
    [10.7, 13.2, { lapis: [[0, judul('Semua jalan di <o>HP</o>', 200, 96)], [0, grid(0, 45)], [1.3, `<div class="ab" style="left:0;right:0;top:1240px;text-align:center"><span style="background:#fff;color:#16a34a;font-size:56px;font-weight:800;padding:14px 44px;border-radius:999px">Sekali bayar</span></div>`]] }],
    [13.2, 14.95, { klip: [['m-merek', 0, 1.6]], z: 1.2, fy: .35 }],
    [14.95, 19.1, { klip: [['m-merek', 1.6]], z: 1.8, fy: .1 }],
    [19.1, 21.4, { tutup: [0, .3, .8] }]],
    ket: [[0, 'Satu paket, <b>45 aplikasi</b>,'], [2.05, 'buat <b>warung</b>:<br>kasir dan hitung modal,'], [4.7, 'buat <b>laundry</b>:<br>nota dan status cucian,'], [7.8, 'buat <b>bengkel</b>:<br>catat servis dan stok,'],
      [10.7, 'semua jalan di HP,<br><b>sekali bayar</b>.'], [13.2, 'Pakai sendiri<br>untuk <b>usahamu</b>,'], [14.95, 'atau versi <b>hak jual ulang</b>:<br>jual lagi atas namamu.'], [19.1, 'Lihat daftar lengkapnya<br>di <b>link</b>.']] },
};

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const png = async (html, f, latar) => { await p.setContent(html + (latar ? LATAR(latar) : ''), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: f, omitBackground: !latar }); return f; };
  for (const id of (process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(V))) {
    const v = V[id], vo = path.join(VO, v.vo + '.mp3'), total = +(dur(vo) + 0.6).toFixed(2), seg = [];
    for (const [i, [a, z0, s]] of v.adegan.entries()) {
      const z = i === v.adegan.length - 1 ? total : z0, lama = +(z - a).toFixed(3), fl = [];
      const c = s.tutup ? v.tema.tutupWarna : v.tema.warna[i % v.tema.warna.length], t = { ...v.tema, ...c, judul: c.teks };
      const inp = ['-loop', '1', '-t', String(lama), '-i', await png(CSS(t), path.join(TMP, `${id}-${i}-latar.png`), c)];
      let cur = '0', n = 1;
      if (s.klip) {
        const g = hp(s.z, s.fy, s.atas), per = lama / s.klip.length, part = [];
        s.klip.forEach(([k, dari = 0, sampai], j) => {
          const f = path.join(KLIP, k + '.mp4'), sp = sampai ?? dur(f), pj = sp - dari, o = path.join(TMP, `${id}-${i}-${j}.mp4`);
          const vf = pj > per ? `setpts=(PTS-STARTPTS)*${(per / pj).toFixed(4)}` : `setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=${(per - pj + 0.1).toFixed(2)}`;
          ff(['-ss', String(dari), '-to', String(sp), '-i', f, '-vf', `${vf},fps=30,scale=${g.w}:${g.h}`, '-t', per.toFixed(3), '-an', '-c:v', 'libx264', '-crf', '14', o]); part.push(o);
        });
        const cat = path.join(TMP, `${id}-${i}-cat.txt`); fs.writeFileSync(cat, part.map(f => `file '${f}'`).join('\n'));
        inp.push('-f', 'concat', '-safe', '0', '-i', cat); fl.push(`[${cur}][${n}]overlay=${g.x}:${g.y}:shortest=0[v${n}]`); cur = `v${n}`; n++;
        inp.push('-loop', '1', '-t', String(lama), '-i', await png(CSS(t) + bezel(g, s.badge), path.join(TMP, `${id}-${i}-bz.png`)));
        fl.push(`[${cur}][${n}]overlay=0:0[v${n}]`); cur = `v${n}`; n++;
      }
      const lapis = s.lapis ? [...s.lapis] : [];
      if (s.tutup) s.tutup.forEach((tt, k) => lapis.push([tt, tutup(t, k), k > 0]));
      for (const [k, [tt, html]] of lapis.entries()) {
        // lapisan judul berganti (bukan menumpuk) bila berikutnya juga judul di adegan yang sama
        const isJ = x => s.tutup || x[1].includes('font-size:104px'), j = isJ([0, html]);
        const ganti = j ? lapis.slice(k + 1).find(isJ) : null, gantiLama = j && lapis.slice(0, k).some(isJ);
        const sampai = ganti ? ganti[0] : lama + 1;
        inp.push('-loop', '1', '-t', String(lama), '-i', await png(CSS(t) + html, path.join(TMP, `${id}-${i}-l${k}.png`)));
        fl.push(`[${n}]format=rgba${gantiLama ? '' : `,fade=in:st=${tt}:d=0.18:alpha=1`}[f${n}]`, `[${cur}][f${n}]overlay=0:0:enable='between(t,${tt},${sampai - 0.001})'[v${n}]`); cur = `v${n}`; n++;
      }
      if (s.tutup) {
        inp.push('-loop', '1', '-t', String(lama), '-i', await png(CSS(t) + PANAH(t), path.join(TMP, `${id}-${i}-panah.png`)));
        fl.push(`[${cur}][${n}]overlay=0:'1600+18*sin(t*6)'[v${n}]`); cur = `v${n}`; n++;
      }
      const o = path.join(TMP, `${id}-${i}-seg.mp4`);
      ff([...inp, '-filter_complex', fl.length ? fl.join(';') + `;[${cur}]trim=duration=${lama},format=yuv420p[out]` : `[0]trim=duration=${lama},format=yuv420p[out]`, '-map', '[out]', '-r', '30', '-c:v', 'libx264', '-crf', '16', o]);
      seg.push(o);
    }
    const cat = path.join(TMP, `${id}-all.txt`), polos = path.join(TMP, `${id}-polos.mp4`); fs.writeFileSync(cat, seg.map(f => `file '${f}'`).join('\n'));
    ff(['-f', 'concat', '-safe', '0', '-i', cat, '-c', 'copy', polos]);
    // keterangan global: tiap frasa tampil sampai frasa berikutnya
    const inp = ['-i', polos, '-i', vo], fl = []; let cur = '0:v';
    for (const [k, [tt, html]] of v.ket.entries()) {
      const sampai = v.ket[k + 1] ? v.ket[k + 1][0] : total + 1, n = k + 2;
      inp.push('-loop', '1', '-t', String(total), '-i', await png(CSS({ judul: '#fff', sorot: '#ffd23f' }) + ket(html), path.join(TMP, `${id}-k${k}.png`)));
      fl.push(`[${n}]format=rgba,fade=in:st=${tt}:d=0.12:alpha=1[f${n}]`, `[${cur}][f${n}]overlay=0:0:enable='between(t,${tt},${sampai - 0.001})'[v${n}]`); cur = `v${n}`;
    }
    const out = path.join(OUT, `${id}.mp4`);
    ff([...inp, '-filter_complex', fl.join(';') + `;[${cur}]format=yuv420p[out]`, '-map', '[out]', '-map', '1:a', '-c:v', 'libx264', '-crf', '20', '-preset', 'medium',
      '-c:a', 'aac', '-b:a', '160k', '-af', 'apad', '-t', String(total), '-r', '30', '-movflags', '+faststart', out]);
    console.log(`${id}: ${out} ${dur(out).toFixed(2)} dtk (VO ${dur(vo).toFixed(2)})`);
  }
  await b.close(); fs.rmSync(TMP, { recursive: true, force: true });
})();
