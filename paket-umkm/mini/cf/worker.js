// Menyajikan file statis dari KV (Workers Sites) + dukungan Range untuk video.
// Semua aplikasi & halaman member dikunci: butuh cookie "akses" (bertanda tangan) dari aktivasi.
import manifestJSON from '__STATIC_CONTENT_MANIFEST';
import KODE from '../src/member.json';
import URUT from '../src/urutan.json';
import BANTU from '../src/bantuan.json';
const MANIFEST = JSON.parse(manifestJSON);
const PUBLIK = ['index.html', 'aktivasi.html', 'sw.js', 'robots.txt', 'demo-kasir.html']; // demo-kasir: demo /promo (iframe), tanpa data tersimpan
const VARIAN = { 682373: 'satuan', 682374: 'pakai', 682375: 'resell' }; // varian produk Scalev
const NILAI = { laundry: 0, satuan: 1, pakai: 2, resell: 3 }, MAKS_PERANGKAT = 2, JEDA_RESET = 30 * 864e5;
const MAKS_KIRIM = 40, MAKS_TARIK = 500, MAKS_BODY = 256 * 1024; // sinkron Laundry Beres (D1 gratis: 50 query per request)
const MAKS_TANYA = 20, MAKS_LAPOR = 5, MAKS_CERITA = 5; // per pesanan per hari
// bonus PDF (dist/bonus/<nama>.pdf): kebuka setelah kirim cerita (semua paket) / bukti closing pertama (Resell)
const BONUS_CERITA = { resell: 'caption', pakai: 'checklist', satuan: 'checklist' }, BONUS_CLOSING = ['skrip-wa', 'checklist'];
const MODEL_AI = ['@cf/meta/llama-4-scout-17b-16e-instruct', '@cf/meta/llama-3.3-70b-instruct-fp8-fast'];
const JSONH = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const balas = (o, status = 200, h = {}) => new Response(JSON.stringify(o), { status, headers: { ...JSONH, ...h } });

// ---- token akses: base64url(json).base64url(hmac) ----
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const kunciHmac = env => crypto.subtle.importKey('raw', new TextEncoder().encode(env.RAHASIA), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
async function buatToken(env, isi) {
  const d = b64(new TextEncoder().encode(JSON.stringify(isi)));
  return d + '.' + b64(await crypto.subtle.sign('HMAC', await kunciHmac(env), new TextEncoder().encode(d)));
}
async function bacaToken(env, req) {
  const m = /(?:^|;\s*)akses=([\w-]+)\.([\w-]+)/.exec(req.headers.get('cookie') || '');
  if (!m || !env.RAHASIA) return null;
  const sah = b64(await crypto.subtle.sign('HMAC', await kunciHmac(env), new TextEncoder().encode(m[1])));
  if (sah !== m[2]) return null;
  try { return JSON.parse(atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return null; }
}
// token sah hanya kalau perangkatnya masih terdaftar di pesanan (bisa dilepas lewat reset mandiri/admin).
// KV dibaca per request, disimpan di memori Worker 3 menit supaya hemat.
const CACHE = new Map();
async function bacaRec(env, nomor) {
  const c = CACHE.get(nomor);
  if (c && Date.now() - c.t < 180e3) return c.rec;
  const rec = await env.AKTIVASI.get('o:' + nomor, 'json');
  CACHE.set(nomor, { t: Date.now(), rec });
  return rec;
}
async function tokenSah(env, req) {
  const tok = await bacaToken(env, req);
  if (!tok || !tok.o || !tok.d) return null;
  const rec = await bacaRec(env, tok.o);
  return rec && rec.perangkat.includes(tok.d) ? tok : null;
}
const tanggal = ms => new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
const hariIni = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); // tanggal WIB
// hitung pemakaian harian (KV, kedaluwarsa 2 hari). Kembalikan false kalau sudah lewat batas.
async function kuota(env, kunci, maks) {
  const k = `n:${kunci}:${hariIni()}`, n = Number(await env.AKTIVASI.get(k)) || 0;
  if (n >= maks) return false;
  await env.AKTIVASI.put(k, String(n + 1), { expirationTtl: 172800 });
  return true;
}
// boleh membuka file p (path tanpa "/" depan)?
function boleh(tok, p, rec) {
  if (PUBLIK.includes(p) || p.startsWith('img/')) return true;
  if (!tok) return false;
  if (p.startsWith('laundry/')) return tok.p === 'laundry' || tok.l === 1;
  if (tok.p === 'laundry') return false;
  if (p.startsWith('bonus/')) return !!(rec && (rec.bonus || []).includes(p.slice(6).replace(/\.pdf$/, '')));
  if (p.startsWith('m/')) {
    const k = p.split('/')[1];
    return k === KODE.video || (k === KODE.satuan && tok.p === 'satuan') || (k === KODE.pakai && tok.p !== 'satuan') || (k === KODE.resell && tok.p === 'resell');
  }
  return tok.a === '*' || p === tok.a + '.html';
}

// ---- cek pesanan di Scalev ----
async function cariPesanan(env, nomor) {
  const api = env.SCALEV_API || 'https://api.scalev.com', h = { authorization: `Bearer ${env.SCALEV_KEY}`, 'user-agent': 'mini-apps-aktivasi/1.0' };
  const r = await fetch(`${api}/v3/orders?search=${encodeURIComponent(nomor)}&search_field=order_id&page_size=10`, { headers: h });
  if (!r.ok) throw new Error('scalev ' + r.status);
  const o = ((await r.json()).data || []).find(x => String(x.order_id).toLowerCase() === nomor);
  if (!o) return null;
  const r2 = await fetch(`${api}/v3/orders/${o.id}`, { headers: h });
  if (!r2.ok) throw new Error('scalev ' + r2.status);
  const d = await r2.json();
  return d.data || d;
}
// cari pesanan lewat email + nomor WA pembeli (tanpa nomor pesanan)
const normHp = x => { let d = String(x || '').replace(/\D/g, ''); if (d.startsWith('0')) d = '62' + d.slice(1); else if (d.startsWith('8')) d = '62' + d; return d; };
const lunasKah = od => ['paid', 'settled'].includes(od.payment_status) || od.status === 'completed';
async function cariPesananKontak(env, email, hp) {
  const api = env.SCALEV_API || 'https://api.scalev.com', h = { authorization: `Bearer ${env.SCALEV_KEY}`, 'user-agent': 'mini-apps-aktivasi/1.0' };
  const r = await fetch(`${api}/v3/orders?search=${encodeURIComponent(email)}&search_field=customer_email&page_size=25`, { headers: h });
  if (!r.ok) throw new Error('scalev ' + r.status);
  const semua = ((await r.json()).data || []).filter(x => String((x.customer && x.customer.email) || '').trim().toLowerCase() === email);
  if (!semua.length) return { galat: 'email' };
  const cocok = semua.filter(x => normHp(x.customer && x.customer.phone) === hp).slice(0, 10);
  if (!cocok.length) return { galat: 'hp' };
  const det = await Promise.all(cocok.map(async o => {
    const r2 = await fetch(`${api}/v3/orders/${o.id}`, { headers: h });
    if (!r2.ok) throw new Error('scalev ' + r2.status);
    const d = await r2.json(), od = d.data || d;
    if (!od.customer) od.customer = o.customer;
    return od;
  }));
  const milik = det.map(od => ({ od, paket: paketDari(od) })).filter(x => x.paket);
  if (!milik.length) return { galat: 'bukan' };
  const lunas = milik.filter(x => lunasKah(x.od));
  if (!lunas.length) return { galat: 'belum' };
  return { lunas: lunas.sort((a, b) => NILAI[b.paket] - NILAI[a.paket]) };
}
// Laundry Beres: produk terpisah. ID varian Scalev diisi di env LAUNDRY_VARIAN (pisahkan dengan koma).
let LAUNDRY_VARIAN = [];
const laundryKah = (v, n) => LAUNDRY_VARIAN.includes(String(v)) || /laundry beres/i.test(n);
function paketDari(od) {
  let pk = null;
  for (const l of od.orderlines || []) {
    const v = typeof l.variant === 'object' && l.variant ? l.variant.id : l.variant, n = l.product_name || '';
    const k = laundryKah(v, n) ? 'laundry' : VARIAN[v] || (/resell/i.test(n) ? 'resell' : /pakai sendiri/i.test(n) ? 'pakai' : /satuan/i.test(n) ? 'satuan' : null);
    if (k && (!pk || NILAI[k] > NILAI[pk])) pk = k;
  }
  return pk;
}
const adaLaundry = od => (od.orderlines || []).some(l => laundryKah(typeof l.variant === 'object' && l.variant ? l.variant.id : l.variant, l.product_name || ''));
const halamanMember = p => (p === 'laundry' ? '/laundry/' : `/m/${KODE[p]}/`);

async function aktivasi(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  let nomor = String(b.nomor || '').trim().replace(/^#/, '').toLowerCase();
  const email = String(b.email || '').trim().toLowerCase(), hp = normHp(b.wa), dev = String(b.perangkat || '').slice(0, 60);
  if (!email || !dev || (!nomor && hp.length < 10)) return balas({ pesan: 'Isi email dan nomor WhatsApp yang dipakai saat membeli.' }, 400);
  let dariKontak = null;
  if (!nomor) {
    let h;
    try { h = await cariPesananKontak(env, email, hp); } catch (e) { return balas({ pesan: 'Server pesanan sedang sibuk. Coba lagi beberapa menit lagi.', kode: String(e.message).slice(0, 40) }, 502); }
    if (h.galat === 'email') return balas({ pesan: 'Email ini tidak ditemukan di pesanan mana pun. Pakai email yang diisi saat membeli (cek ejaannya).' }, 404);
    if (h.galat === 'hp') return balas({ pesan: 'Nomor WhatsApp tidak cocok dengan email ini. Pakai nomor WA yang diisi saat membeli.' }, 403);
    if (h.galat === 'bukan') return balas({ pesan: 'Pesanan dengan email ini bukan pembelian Mini Apps UMKM.' }, 403);
    if (h.galat === 'belum') return balas({ pesan: 'Pesanan belum lunas. Kalau sudah bayar, tunggu beberapa menit lalu coba lagi.' }, 402);
    // paket tertinggi. Kalau semuanya Satuan: utamakan pesanan yang belum pilih aplikasi, lalu yang sudah aktif di perangkat ini.
    let pilih = h.lunas[0];
    if (pilih.paket === 'satuan') {
      const recs = await Promise.all(h.lunas.map(x => env.AKTIVASI.get('o:' + String(x.od.order_id).toLowerCase(), 'json')));
      const i = recs.findIndex(r => !r || !r.app), j = recs.findIndex(r => r && r.perangkat.includes(dev));
      pilih = h.lunas[i >= 0 ? i : j >= 0 ? j : 0];
    }
    nomor = String(pilih.od.order_id).toLowerCase(); dariKontak = pilih;
  }
  const kunci = 'o:' + nomor;
  let rec = await env.AKTIVASI.get(kunci, 'json');
  if (rec) {
    if (rec.email !== email) return balas({ pesan: 'Email tidak cocok dengan pesanan ini. Pakai email yang diisi saat membeli.' }, 403);
  } else {
    let od = dariKontak && dariKontak.od;
    if (!od) try { od = await cariPesanan(env, nomor); } catch (e) { return balas({ pesan: 'Server pesanan sedang sibuk. Coba lagi beberapa menit lagi.', kode: String(e.message).slice(0, 40) }, 502); }
    if (!od) return balas({ pesan: 'Nomor pesanan tidak ditemukan. Cek lagi di email / WA bukti pembelian.' }, 404);
    if (String((od.customer && od.customer.email) || od.email || '').trim().toLowerCase() !== email)
      return balas({ pesan: 'Email tidak cocok dengan pesanan ini. Pakai email yang diisi saat membeli.' }, 403);
    if (!lunasKah(od))
      return balas({ pesan: 'Pesanan belum lunas. Kalau sudah bayar, tunggu beberapa menit lalu coba lagi.' }, 402);
    const paket = paketDari(od);
    if (!paket) return balas({ pesan: 'Pesanan ini bukan pembelian Mini Apps UMKM.' }, 403);
    rec = { email, paket, app: null, perangkat: [], nama: potong(od.customer && (od.customer.name || od.customer.full_name), 60), laundry: adaLaundry(od) };
  }
  if (rec.paket === 'satuan' && !rec.app) {
    if (!URUT.includes(b.app)) { await env.AKTIVASI.put(kunci, JSON.stringify(rec)); return balas({ pilihApp: true, pesan: 'Pesanan ditemukan ✅ Sekarang pilih 1 aplikasi kamu, lalu tekan Aktifkan.' }); }
    rec.app = b.app;
  }
  let pesan = 'Berhasil diaktifkan ✅ Membuka aplikasi…';
  if (!rec.perangkat.includes(dev)) {
    if (rec.perangkat.length >= MAKS_PERANGKAT) {
      // reset mandiri: lepas perangkat TERLAMA, maksimal 1x per 30 hari
      const boleh = !rec.resetTerakhir || Date.now() - rec.resetTerakhir >= JEDA_RESET;
      if (!boleh) return balas({ pesan: `Pesanan ini sudah aktif di ${MAKS_PERANGKAT} perangkat, dan reset mandiri sudah dipakai tanggal ${tanggal(rec.resetTerakhir)}. Reset berikutnya bisa mulai ${tanggal(rec.resetTerakhir + JEDA_RESET)}. Sambil menunggu, pakai salah satu perangkat yang sudah aktif.` }, 403);
      if (!b.lepas) return balas({ konfirmasiReset: true, pesan: `Pesanan ini sudah aktif di ${MAKS_PERANGKAT} perangkat. Ganti HP? Kamu bisa melepas perangkat yang PALING LAMA diaktifkan, lalu memakai perangkat ini. Perangkat lama langsung tidak bisa membuka halaman member. Reset mandiri hanya bisa 1x tiap 30 hari.` });
      rec.perangkat.shift();
      rec.resetTerakhir = Date.now();
      pesan = 'Perangkat lama dilepas, perangkat ini aktif ✅ Membuka aplikasi…';
    }
    rec.perangkat.push(dev);
  }
  hurufPerangkat(rec, dev);
  await env.AKTIVASI.put(kunci, JSON.stringify(rec));
  CACHE.delete(nomor);
  const tok = { o: nomor, p: rec.paket, a: rec.paket === 'satuan' ? rec.app : rec.paket === 'laundry' ? '-' : '*', d: dev, l: rec.laundry ? 1 : 0 };
  const ke = String(b.ke || '').replace(/^\/+/, '');
  return balas({ pesan, ke: ke && boleh(tok, ke.endsWith('/') ? ke + 'index.html' : ke) ? '/' + ke : halamanMember(rec.paket) }, 200,
    { 'set-cookie': `akses=${await buatToken(env, tok)}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` });
}

async function resetAdmin(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  if (!env.ADMIN_KUNCI || b.kunci !== env.ADMIN_KUNCI) return balas({ pesan: 'Kunci admin salah.' }, 403);
  const kunci = 'o:' + String(b.nomor || '').trim().replace(/^#/, '').toLowerCase(), rec = await env.AKTIVASI.get(kunci, 'json');
  if (!rec) return balas({ pesan: 'Pesanan ini belum pernah diaktifkan.' }, 404);
  rec.perangkat = [];
  delete rec.resetTerakhir;
  await env.AKTIVASI.put(kunci, JSON.stringify(rec));
  CACHE.delete(kunci.slice(2));
  return balas({ pesan: `Perangkat direset ✅ (paket ${rec.paket}${rec.app ? ', app ' + rec.app : ''}). Pembeli bisa aktivasi lagi.` });
}
// ---- lapor gangguan: dari halaman member (cookie) atau dari halaman aktivasi (email + WA, belum bisa masuk) ----
const potong = (x, n) => String(x || '').trim().slice(0, n);
async function lapor(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  const tok = await tokenSah(env, req);
  let nomor = tok && tok.o, email = '';
  if (!tok) {
    nomor = potong(b.nomor, 40).replace(/^#/, '').toLowerCase(); email = potong(b.email, 100).toLowerCase();
    const hp = normHp(b.wa);
    if (!nomor && hp.length >= 10) nomor = 'wa:' + hp;
    if (!nomor || !/^\S+@\S+\.\S+$/.test(email)) return balas({ pesan: 'Isi email dan nomor WhatsApp yang dipakai saat membeli.' }, 400);
  }
  const masalah = potong(b.masalah, 1500);
  if (masalah.length < 10) return balas({ pesan: 'Ceritakan masalahnya dulu (minimal 1 kalimat).' }, 400);
  const gambar = typeof b.gambar === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(b.gambar) && b.gambar.length < 400e3 ? b.gambar : null;
  const ip = req.headers.get('cf-connecting-ip') || 'x';
  if (!(await kuota(env, 'l:' + (tok ? nomor : 'ip:' + ip), MAKS_LAPOR))) return balas({ pesan: `Batas ${MAKS_LAPOR} laporan per hari sudah tercapai. Laporanmu sebelumnya sudah kami terima, coba lagi besok.` }, 429);
  const isi = { waktu: new Date().toISOString(), nomor, email, masuk: !!tok, paket: tok ? tok.p : null, app: potong(b.app, 60), masalah,
    langkah: potong(b.langkah, 1500), perangkat: potong(b.perangkat, 200), ua: potong(req.headers.get('user-agent'), 200), gambar };
  await env.AKTIVASI.put(`l:${isi.waktu}:${nomor}`, JSON.stringify(isi), { expirationTtl: 180 * 86400 });
  return balas({ pesan: 'Laporan terkirim ✅ Kami cek dan perbaiki. Kabar perbaikan dikirim lewat email dan muncul sebagai update di halaman member.' });
}
async function laporanAdmin(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  if (!env.ADMIN_KUNCI || b.kunci !== env.ADMIN_KUNCI) return balas({ pesan: 'Kunci admin salah.' }, 403);
  const daftar = await env.AKTIVASI.list({ prefix: 'l:', limit: 1000 });
  const kunci = daftar.keys.map(k => k.name).sort().reverse().slice(0, 50);
  const isi = await Promise.all(kunci.map(k => env.AKTIVASI.get(k, 'json')));
  return balas({ laporan: isi.filter(Boolean) });
}

// ---- testimoni: cerita 1 ketukan (semua paket) + bukti closing pertama (Resell) → buka bonus PDF ----
const tambahBonus = (rec, daftar) => { rec.bonus = [...new Set([...(rec.bonus || []), ...daftar])]; };
async function simpanRec(env, nomor, rec) { await env.AKTIVASI.put('o:' + nomor, JSON.stringify(rec)); CACHE.delete(nomor); }
// ---- Laundry Beres: huruf nota per perangkat + sinkron D1 ----
// Huruf tidak pernah dipakai ulang (HP pengganti dapat huruf berikutnya), supaya nomor nota lama tetap unik.
function hurufPerangkat(rec, dev) {
  rec.huruf = rec.huruf || {};
  if (!rec.huruf[dev]) rec.huruf[dev] = String.fromCharCode(65 + Object.keys(rec.huruf).length);
  return rec.huruf[dev];
}
async function laundrySaya(req, env) {
  const tok = await tokenSah(env, req);
  if (!tok) return balas({ pesan: 'Aktivasi dulu.' }, 401);
  if (tok.p !== 'laundry' && tok.l !== 1) return balas({ pesan: 'Bukan pembelian Laundry Beres.' }, 403);
  const rec = await bacaRec(env, tok.o);
  let huruf = rec.huruf && rec.huruf[tok.d];
  if (!huruf) { const r = { ...rec }; huruf = hurufPerangkat(r, tok.d); await simpanRec(env, tok.o, r); }
  return balas({ huruf, perangkatKe: rec.perangkat.indexOf(tok.d) + 1 });
}
let skemaSiap = false;
async function siapkanSkema(db) {
  if (skemaSiap) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS catatan (toko TEXT, jenis TEXT, id TEXT, data TEXT, ubah INTEGER, perangkat TEXT, hapus INTEGER DEFAULT 0, rev INTEGER, PRIMARY KEY (toko, jenis, id))'),
    db.prepare('CREATE INDEX IF NOT EXISTS catatan_rev ON catatan (toko, rev)'),
    db.prepare('CREATE TABLE IF NOT EXISTS toko_rev (toko TEXT PRIMARY KEY, rev INTEGER)')]);
  skemaSiap = true;
}
// POST {sejak, kirim:[{jenis,id,data,ubah,hapus}]} → {rev, terima:[...], lagi}
// Identitas dari cookie aktivasi (cek tanda tangan saja, tanpa baca KV supaya hemat kuota). Yang terakhir diubah menang.
async function laundrySinkron(req, env) {
  const tok = await bacaToken(env, req);
  if (!tok || !tok.o || !tok.d) return balas({ pesan: 'Aktivasi dulu.' }, 401);
  if (tok.p !== 'laundry' && tok.l !== 1) return balas({ pesan: 'Bukan pembelian Laundry Beres.' }, 403);
  if (!env.LAUNDRY_DB) return balas({ pesan: 'Sinkron belum aktif.' }, 503);
  const teks = await req.text();
  if (teks.length > MAKS_BODY) return balas({ pesan: 'Data terlalu besar.' }, 413);
  let b; try { b = JSON.parse(teks); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  const kirim = Array.isArray(b.kirim) ? b.kirim : [], sejak = Number(b.sejak) || 0, toko = tok.o, db = env.LAUNDRY_DB;
  if (kirim.length > MAKS_KIRIM) return balas({ pesan: `Maksimal ${MAKS_KIRIM} baris per kirim.` }, 413);
  try {
    await siapkanSkema(db);
    if (kirim.length) {
      const rev = await db.prepare('INSERT INTO toko_rev (toko, rev) VALUES (?, 1) ON CONFLICT(toko) DO UPDATE SET rev = rev + 1 RETURNING rev').bind(toko).first('rev');
      await db.batch(kirim.map(k => db.prepare(`INSERT INTO catatan (toko, jenis, id, data, ubah, perangkat, hapus, rev) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(toko, jenis, id) DO UPDATE SET data = excluded.data, ubah = excluded.ubah, perangkat = excluded.perangkat, hapus = excluded.hapus, rev = excluded.rev
        WHERE excluded.ubah > catatan.ubah`).bind(toko, String(k.jenis).slice(0, 20), String(k.id).slice(0, 60), JSON.stringify(k.data || {}), Number(k.ubah) || 0, tok.d, k.hapus ? 1 : 0, rev)));
    }
    const kini = (await db.prepare('SELECT rev FROM toko_rev WHERE toko = ?').bind(toko).first('rev')) || 0;
    const { results } = await db.prepare('SELECT jenis, id, data, ubah, hapus, rev FROM catatan WHERE toko = ? AND rev > ? AND rev <= ? AND (perangkat != ? OR ? = 0) ORDER BY rev LIMIT ?')
      .bind(toko, sejak, kini, tok.d, sejak, MAKS_TARIK).all(); // sejak 0 = HP baru/pasang ulang: kirim semua, termasuk miliknya sendiri
    const lagi = results.length === MAKS_TARIK;
    return balas({ rev: lagi ? results[results.length - 1].rev : kini, lagi, terima: results.map(r => ({ jenis: r.jenis, id: r.id, data: JSON.parse(r.data), ubah: r.ubah, hapus: r.hapus })) });
  } catch (e) {
    return balas({ pesan: 'Server sinkron sedang penuh/sibuk. Data aman di HP, coba lagi nanti.', kode: String(e.message).slice(0, 60) }, 503);
  }
}
async function saya(req, env) {
  const tok = await tokenSah(env, req);
  if (!tok) return balas({ pesan: 'Aktivasi dulu.' }, 401);
  const rec = await bacaRec(env, tok.o);
  return balas({ paket: rec.paket, nama: rec.nama || '', bonus: rec.bonus || [], cerita: !!rec.cerita, closing: !!rec.closing });
}
async function cerita(req, env) {
  const tok = await tokenSah(env, req);
  if (!tok) return balas({ pesan: 'Aktivasi dulu.' }, 401);
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  const pilihan = potong(b.pilihan, 80);
  if (pilihan.length < 3) return balas({ pesan: 'Pilih salah satu jawaban dulu.' }, 400);
  if (!(await kuota(env, 'c:' + tok.o, MAKS_CERITA))) return balas({ pesan: 'Ceritamu sudah kami terima. Terima kasih!' }, 429);
  const rec = { ...(await env.AKTIVASI.get('o:' + tok.o, 'json')) };
  const nama = potong(b.nama, 40) || rec.nama || '';
  const isi = { waktu: new Date().toISOString(), nomor: tok.o, paket: tok.p, nama, kota: potong(b.kota, 40), pilihan, positif: b.positif !== false,
    app: potong(b.app, 60), teks: potong(b.teks, 600), izin: b.izin !== false };
  // 1 cerita per pesanan: kirim ulang (mis. tambah kalimat) menimpa yang lama
  const kunci = rec.cerita ? `c:${rec.cerita}:${tok.o}` : `c:${isi.waktu}:${tok.o}`;
  if (rec.cerita) isi.waktu = rec.cerita;
  await env.AKTIVASI.put(kunci, JSON.stringify(isi));
  rec.cerita = isi.waktu; tambahBonus(rec, [BONUS_CERITA[tok.p]]);
  await simpanRec(env, tok.o, rec);
  return balas({ pesan: 'Makasih banyak! Bonusmu sudah kebuka 🎁', bonus: rec.bonus });
}
async function closing(req, env) {
  const tok = await tokenSah(env, req);
  if (!tok) return balas({ pesan: 'Aktivasi dulu.' }, 401);
  if (tok.p !== 'resell') return balas({ pesan: 'Tantangan closing khusus Paket Resell.' }, 403);
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  const gambar = typeof b.gambar === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(b.gambar) && b.gambar.length < 400e3 ? b.gambar : null;
  if (!gambar) return balas({ pesan: 'Pilih screenshot bukti closing dulu (foto chat / transfer).' }, 400);
  if (!(await kuota(env, 'k:' + tok.o, 3))) return balas({ pesan: 'Batas 3 kiriman per hari. Coba lagi besok.' }, 429);
  const rec = { ...(await env.AKTIVASI.get('o:' + tok.o, 'json')) };
  const isi = { waktu: new Date().toISOString(), nomor: tok.o, nama: potong(b.nama, 40) || rec.nama || '', app: potong(b.app, 60), teks: potong(b.teks, 600), izin: b.izin !== false, gambar };
  await env.AKTIVASI.put(`k:${isi.waktu}:${tok.o}`, JSON.stringify(isi));
  rec.closing = rec.closing || isi.waktu; tambahBonus(rec, BONUS_CLOSING);
  await simpanRec(env, tok.o, rec);
  return balas({ pesan: 'Selamat closing pertama! 🎉 2 bonus baru sudah kebuka.', bonus: rec.bonus });
}
async function ceritaAdmin(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  if (!env.ADMIN_KUNCI || b.kunci !== env.ADMIN_KUNCI) return balas({ pesan: 'Kunci admin salah.' }, 403);
  const ambil = async pre => { const d = await env.AKTIVASI.list({ prefix: pre, limit: 1000 });
    return (await Promise.all(d.keys.map(k => k.name).sort().reverse().slice(0, 60).map(k => env.AKTIVASI.get(k, 'json')))).filter(Boolean); };
  return balas({ cerita: await ambil('c:'), closing: await ambil('k:') });
}

// ---- Asisten AI (Workers AI): jawab dari isi panduan/FAQ saja ----
const SISTEM = `${BANTU.ai}

FAQ resmi:
${BANTU.faq.map(([, t, j]) => `- ${t} → ${j}`).join('\n')}

Batasan produk:
${BANTU.batasan.map(x => '- ' + x).join('\n')}

Aturan menjawab:
- Jawab dalam Bahasa Indonesia santai dan singkat (maksimal 120 kata), langkah bernomor kalau perlu.
- Hanya jawab berdasarkan informasi di atas. Kalau tidak ada di informasi, bilang belum tahu dan sarankan cek Panduan PDF / video di halaman member. Jangan mengarang fitur, harga, atau kebijakan.
- Jangan menjanjikan atau memperkirakan penghasilan/keuntungan. Kalau ditanya, jelaskan tidak ada jaminan penghasilan.
- Tidak ada layanan WA/chat admin, jangan sarankan menghubungi admin lewat WA.
- Kalau pengguna melaporkan error, aplikasi tidak jalan, bug, data hilang karena kerusakan, atau keluhan, beri 1-2 langkah cek cepat lalu minta isi form Lapor Gangguan, dan akhiri jawaban dengan tanda [LAPOR].
- Tolak permintaan di luar produk ini (misalnya menulis kode, PR, topik lain) dengan sopan.`;
async function tanya(req, env) {
  const tok = await tokenSah(env, req);
  if (!tok) return balas({ pesan: 'Aktivasi dulu untuk memakai Asisten AI.' }, 401);
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  const q = potong(b.q, 500);
  if (q.length < 3) return balas({ pesan: 'Tulis pertanyaannya dulu.' }, 400);
  if (!env.AI) return balas({ pesan: 'Asisten AI belum aktif.' }, 503);
  if (!(await kuota(env, 't:' + tok.o, MAKS_TANYA))) return balas({ pesan: `Batas ${MAKS_TANYA} pertanyaan hari ini sudah habis. Coba lagi besok, atau cari di FAQ dan Panduan PDF.` }, 429);
  const riwayat = (Array.isArray(b.riwayat) ? b.riwayat : []).slice(-4)
    .filter(m => m && ['user', 'assistant'].includes(m.role)).map(m => ({ role: m.role, content: potong(m.content, 600) }));
  const messages = [{ role: 'system', content: SISTEM }, ...riwayat, { role: 'user', content: q }];
  for (const model of MODEL_AI) {
    try {
      const r = await env.AI.run(model, { messages, max_tokens: 400, temperature: 0.3 });
      let jawab = String((r && r.response) || '').trim();
      if (!jawab) continue;
      const lapor = /\[LAPOR\]/i.test(jawab);
      jawab = jawab.replace(/\s*\[LAPOR\]\s*/gi, ' ').trim();
      return balas({ jawab, lapor });
    } catch (e) { /* coba model berikutnya */ }
  }
  return balas({ pesan: 'Asisten AI sedang sibuk. Coba lagi sebentar, atau cari di FAQ dan Panduan PDF.' }, 502);
}

// ---- notifikasi pesanan ke email pemilik (cron tiap 5 menit): order baru & order lunas ----
// Pengirim: EMAIL_URL + EMAIL_KUNCI (Google Apps Script di Gmail bos, gratis, lihat apps-script-email.gs) atau RESEND_KEY.
// NOTIF_EMAIL = tujuan notif pemilik. Tanpa pengirim: tidak melakukan apa-apa.
const rupiah = n => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
const BAYAR = { qris: 'QRIS', va_mandiri: 'VA Mandiri', va_bca: 'VA BCA', va_bni: 'VA BNI', va_bri: 'VA BRI', va_permata: 'VA Permata' };
const tahap = o => (o.status === 'completed' || o.status === 'confirmed' || ['paid', 'settled'].includes(o.payment_status)) ? 'lunas'
  : ['canceled', 'cancelled', 'expired', 'rejected'].includes(o.status) ? null : 'baru';
async function kirimEmail(env, subject, html, ke) {
  const to = ke || env.NOTIF_EMAIL;
  if (env.EMAIL_URL) {
    const r = await fetch(env.EMAIL_URL, { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kunci: env.EMAIL_KUNCI, to, subject, html }) });
    const t = await r.text();
    if (!r.ok || t.trim() !== 'ok') throw new Error('apps script ' + r.status + ' ' + t.slice(0, 200));
    return;
  }
  const r = await fetch((env.RESEND_API || 'https://api.resend.com') + '/emails', { method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.NOTIF_DARI || 'Notif Mini Apps <onboarding@resend.dev>', to: [to], subject, html }) });
  if (!r.ok) throw new Error('resend ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
function emailPesanan(o, t) {
  const c = o.customer || {}, produk = (o.orderlines || []).map(l => l.product_name + (l.variant && l.variant.name ? ' (' + l.variant.name + ')' : '')).join(', ') || 'Mini Apps UMKM';
  const hp = normHp(c.phone), e = s => String(s == null ? '' : s).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
  const baris = [['Pesanan', '#' + o.order_id], ['Produk', produk], ['Total', rupiah(o.gross_revenue)], ['Bayar', BAYAR[o.payment_method] || o.payment_method || '-'],
    ['Status', t === 'lunas' ? 'LUNAS ✅' : 'Menunggu dibayar ⏳'], ['Nama', c.name], ['WA', hp ? `<a href="https://wa.me/${hp}">+${hp}</a>` : '-'], ['Email', c.email],
    ['Waktu', new Date(o.created_at).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB']];
  const subject = t === 'lunas' ? `💰 LUNAS ${rupiah(o.gross_revenue)} · ${c.name || ''} · #${o.order_id}` : `🛒 Order baru ${rupiah(o.gross_revenue)} · ${c.name || ''} · #${o.order_id}`;
  const html = `<div style="font-family:system-ui,sans-serif;max-width:520px"><h2 style="color:#0f766e">${t === 'lunas' ? 'Pesanan LUNAS 💰' : 'Ada order baru 🛒'}</h2>
<table style="border-collapse:collapse;width:100%">${baris.map(([k, v]) => `<tr><td style="padding:6px 10px;color:#6b7280;border-bottom:1px solid #eee">${k}</td><td style="padding:6px 10px;border-bottom:1px solid #eee"><b>${k === 'WA' ? v : e(v)}</b></td></tr>`).join('')}</table>
${t === 'baru' ? '<p style="color:#6b7280;font-size:14px">Belum dibayar. Kalau sampai batas waktu belum lunas, bisa disapa lewat WA di atas.</p>' : ''}
<p><a href="https://app.scalev.id/orders" style="color:#0f766e">Buka di Scalev</a></p></div>`;
  return { subject, html };
}
// ---- pengingat bayar ke PEMBELI: 1 jam & 24 jam setelah pesan, kalau masih belum bayar ----
const JAM = 3600e3;
function emailPengingat(o, ke) {
  const c = o.customer || {}, e = s => String(s == null ? '' : s).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
  const nama = e(String(c.name || '').trim().split(/\s+/)[0] || 'Kak'), m = o.payment_method || '';
  const cara = m === 'qris' ? 'Bayar QRIS di HP: simpan/screenshot kode QR di halaman bayar → buka DANA/OVO/ShopeePay/m-banking → Scan → pilih gambar dari Galeri.'
    : /^va_/.test(m) ? 'Salin nomor Virtual Account di halaman bayar → bayar lewat m-banking/ATM.'
    : 'Buka halaman bayar → ikuti petunjuk → konfirmasi di aplikasi e-wallet kamu.';
  // o harus berisi orderlines (detail pesanan). Produk di luar Laundry Beres & 45 Apps memakai nama produknya sendiri.
  const pk = paketDari(o), lain = e(((o.orderlines || [])[0] || {}).product_name || 'Usaha Digital');
  const produk = pk === 'laundry' ? 'Laundry Beres' : pk ? 'Mini Apps UMKM' : lain;
  const akses = pk === 'laundry' ? 'link akses Laundry Beres' : pk ? 'link akses 45 aplikasi' : 'link akses';
  const subject = ke === 1 ? `Pesananmu belum dibayar · ${produk} #${o.order_id}` : `Pengingat terakhir: kode bayar segera hangus · #${o.order_id}`;
  const html = `<div style="font-family:system-ui,sans-serif;max-width:520px;color:#111">
<p>Halo ${nama},</p>
<p>${ke === 1 ? `Pesanan <b>${produk}</b> kamu sudah kami terima, tinggal dibayar.` : `Pesanan <b>${produk}</b> kamu masih menunggu pembayaran dan kode bayarnya <b>segera hangus</b>.`}
Setelah lunas, ${akses} langsung dikirim otomatis ke email ini.</p>
<p style="margin:22px 0"><a href="${e(o.payment_url)}" style="background:#16a34a;color:#fff;padding:13px 22px;border-radius:10px;text-decoration:none;font-weight:700">Bayar Sekarang ${rupiah(o.gross_revenue)}</a></p>
<p style="color:#374151;font-size:14px">${e(cara)}</p>
<p style="color:#6b7280;font-size:13px">Pesanan #${e(o.order_id)}. Sudah bayar? Abaikan email ini.</p></div>`;
  return { subject, html };
}
// log Cloudflare (observability): 1 baris per pengingat. Tanpa email/nama/nomor WA pembeli.
const tanpaKontak = t => String(t || '').replace(/[^\s"'<>,;]+@[^\s"'<>,;]+/g, '[email]').replace(/\+?\d[\d\s-]{8,}\d/g, '[nomor]').slice(0, 300);
function logPengingat(pesanan, tahap, hasil, alasan) { console.log(JSON.stringify({ log: 'pengingat', pesanan, tahap, hasil, ...(alasan ? { alasan } : {}) })); }
async function ingatkanPembeli(env, daftar) {
  const now = Date.now(), lunas = new Set(), terbaru = {};
  for (const o of daftar) {
    const em = String((o.customer && o.customer.email) || '').trim().toLowerCase();
    if (!em) continue;
    if (tahap(o) === 'lunas') { lunas.add(em); continue; }
    if (o.status !== 'pending' || !o.payment_url || /^tes\b/i.test((o.customer && o.customer.name) || '')) continue;
    if (!terbaru[em] || o.created_at > terbaru[em].created_at) terbaru[em] = o;   // 1 pembeli pesan berkali-kali: cukup yang terbaru
  }
  for (const [em, o] of Object.entries(terbaru)) {
    if (lunas.has(em)) continue;
    const umur = now - new Date(o.created_at).getTime(), k = 'ig:' + o.order_id, sudah = parseInt(await env.AKTIVASI.get(k) || '0', 10) || 0;
    // batas bayar: QRIS 48 jam; VA & e-wallet 24 jam (DANA dibatalkan otomatis). Pengingat kedua dikirim sebelum hangus.
    const [kedua, stop] = o.payment_method === 'qris' ? [24 * JAM, 46 * JAM] : [20 * JAM, 23.5 * JAM];
    const ke = umur >= stop ? 0 : umur >= kedua ? 2 : umur >= JAM ? 1 : 0;
    if (!ke || sudah >= ke) continue;
    // daftar pesanan Scalev tidak memuat orderlines, jadi produk dibaca dari detail pesanan. Gagal → dicoba lagi cron berikutnya.
    const r = await fetch(`${env.SCALEV_API || 'https://api.scalev.com'}/v3/orders/${o.id}`, { headers: { authorization: `Bearer ${env.SCALEV_KEY}`, 'user-agent': 'mini-apps-aktivasi/1.0' } });
    const d = r.ok ? await r.json() : {}, lines = (d.data || d).orderlines;
    if (!lines || !lines.length) { logPengingat(o.order_id, ke, 'ditunda', 'detail pesanan ' + r.status); continue; }
    const m = emailPengingat({ ...o, orderlines: lines }, ke);
    try { await kirimEmail(env, m.subject, m.html, em); }
    catch (e) { const alasan = tanpaKontak(e.message); logPengingat(o.order_id, ke, 'gagal', alasan); throw new Error(alasan); }
    logPengingat(o.order_id, ke, 'berhasil');
    await env.AKTIVASI.put(k, ke + '|' + new Date().toISOString(), { expirationTtl: 7 * 86400 });   // bukti: tahap + waktu kirim
    if (env.NOTIF_EMAIL) try {   // salinan ke pemilik sebagai bukti terkirim
      await kirimEmail(env, `📨 Salinan pengingat ${ke} · #${o.order_id}`, `<p style="font-family:system-ui;color:#6b7280">Pengingat ${ke} terkirim ke ${em} · ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })} WIB</p>` + m.html);
    } catch (e) { console.log('salinan pengingat gagal', tanpaKontak(e.message)); }
  }
}

// angka asli untuk popup landing (tanpa nama): pembuka halaman & checkout sejak kemarin (WIB)
const tglWib = t => new Date(new Date(t).getTime() + 7 * 36e5).toISOString().slice(0, 10);
const kemarin = () => tglWib(Date.now() - 864e5);
async function catatCheckout(env, daftar) {
  const d = hariIni(), dk = kemarin(), em = new Set();
  for (const o of daftar) if (o.created_at && [d, dk].includes(tglWib(o.created_at)) && !/^tes\b/i.test((o.customer && o.customer.name) || ''))
    em.add(String((o.customer && o.customer.email) || o.order_id).toLowerCase());
  const k = 'st:co:' + d, lama = Number(await env.AKTIVASI.get(k)) || 0;
  if (em.size !== lama) await env.AKTIVASI.put(k, String(em.size), { expirationTtl: 3 * 86400 });
}
async function statistik(url, env) {
  const d = hariIni(), kl = 'st:lh:' + d;
  let hari = Number(await env.AKTIVASI.get(kl)) || 0;
  if (url.searchParams.get('hit') === '1') { hari++; await env.AKTIVASI.put(kl, String(hari), { expirationTtl: 3 * 86400 }); }
  const lihat = hari + (Number(await env.AKTIVASI.get('st:lh:' + kemarin())) || 0);
  const checkout = Number(await env.AKTIVASI.get('st:co:' + d)) || 0;   // pesanan kemarin + hari ini
  return balas({ lihat, checkout }, 200, { 'access-control-allow-origin': '*', 'cache-control': 'no-store' });
}

async function cekPesananBaru(env) {
  if (!(env.EMAIL_URL || env.RESEND_KEY) || !env.SCALEV_KEY) return;
  const api = env.SCALEV_API || 'https://api.scalev.com', h = { authorization: `Bearer ${env.SCALEV_KEY}`, 'user-agent': 'mini-apps-aktivasi/1.0' };
  const r = await fetch(`${api}/v3/orders?page_size=25`, { headers: h });
  if (!r.ok) throw new Error('scalev ' + r.status);
  const daftar = (await r.json()).data || [], awal = !(await env.AKTIVASI.get('nt:mulai'));
  try { await catatCheckout(env, daftar); } catch (e) { console.log('statistik gagal', e.message); }
  try { await ingatkanPembeli(env, daftar); } catch (e) { console.log('pengingat gagal', e.message); }
  if (!env.NOTIF_EMAIL) return;
  for (const o of daftar.reverse()) {
    const t = tahap(o), k = 'nt:' + o.order_id, lama = await env.AKTIVASI.get(k);
    if (!t || lama === t || lama === 'lunas') continue;
    if (!awal) {
      // pesanan lunas yang belum pernah dikabari sebagai "baru": cukup 1 email lunas
      const r2 = await fetch(`${api}/v3/orders/${o.id}`, { headers: h }), d = r2.ok ? await r2.json() : {}, od = { ...o, ...(d.data || d) };
      if (!od.customer) od.customer = o.customer;
      const m = emailPesanan(od, tahap(od) || t);
      await kirimEmail(env, m.subject, m.html);
    }
    await env.AKTIVASI.put(k, t, { expirationTtl: 60 * 86400 });
  }
  if (awal) await env.AKTIVASI.put('nt:mulai', new Date().toISOString());
}

const TIPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json', txt: 'text/plain; charset=utf-8', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml',
  webp: 'image/webp', ico: 'image/x-icon', mp4: 'video/mp4', webmanifest: 'application/manifest+json' };

export default {
  async scheduled(ev, env, ctx) { if (env.LAUNDRY_VARIAN) LAUNDRY_VARIAN = String(env.LAUNDRY_VARIAN).split(',').map(x => x.trim()); ctx.waitUntil(cekPesananBaru(env)); },
  async fetch(req, env) {
    const url = new URL(req.url);
    if (env.LAUNDRY_VARIAN) LAUNDRY_VARIAN = String(env.LAUNDRY_VARIAN).split(',').map(x => x.trim());
    if (req.method === 'GET' && url.pathname === '/laundry/saya') return laundrySaya(req, env);
    if (req.method === 'POST' && url.pathname === '/laundry/sinkron') return laundrySinkron(req, env);
    if (req.method === 'POST' && url.pathname === '/aktivasi') return aktivasi(req, env);
    if (req.method === 'POST' && url.pathname === '/admin/reset') return resetAdmin(req, env);
    if (req.method === 'POST' && url.pathname === '/admin/laporan') return laporanAdmin(req, env);
    if (req.method === 'POST' && url.pathname === '/lapor') return lapor(req, env);
    if (req.method === 'POST' && url.pathname === '/tanya') return tanya(req, env);
    if (req.method === 'POST' && url.pathname === '/saya') return saya(req, env);
    if (req.method === 'POST' && url.pathname === '/cerita') return cerita(req, env);
    if (req.method === 'POST' && url.pathname === '/closing') return closing(req, env);
    if (req.method === 'POST' && url.pathname === '/admin/cerita') return ceritaAdmin(req, env);
    if (req.method === 'GET' && url.pathname === '/statistik') return statistik(url, env);
    if (!['GET', 'HEAD'].includes(req.method)) return new Response('Method not allowed', { status: 405 });
    let p = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (p === '' || p.endsWith('/')) p += 'index.html';
    let key = MANIFEST[p];
    if (!key && MANIFEST[p + '/index.html']) return Response.redirect(`${url.origin}/${p}/${url.search}`, 301);
    if (!key && MANIFEST[p + '.html']) key = MANIFEST[(p += '.html')];
    if (!key) return new Response('Halaman tidak ditemukan', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });

    const tokP = PUBLIK.includes(p) || p.startsWith('img/') ? null : await tokenSah(env, req);
    if (!boleh(tokP, p, tokP && p.startsWith('bonus/') ? await bacaRec(env, tokP.o) : null)) {
      const akt = await env.__STATIC_CONTENT.get(MANIFEST['aktivasi.html'], 'text');
      return new Response(req.method === 'HEAD' ? null : akt, { status: 401, headers: { 'content-type': TIPE.html, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    }

    const ext = p.split('.').pop().toLowerCase();
    const h = new Headers({ 'content-type': TIPE[ext] || 'application/octet-stream', 'accept-ranges': 'bytes', etag: `"${key}"` });
    h.set('cache-control', ['html', 'js', 'json', 'txt'].includes(ext) ? 'no-cache' : 'public, max-age=86400');
    if (p.startsWith('m/')) h.set('x-robots-tag', 'noindex, nofollow');
    if (req.headers.get('if-none-match') === `"${key}"`) return new Response(null, { status: 304, headers: h });

    const data = await env.__STATIC_CONTENT.get(key, 'arrayBuffer');
    if (!data) return new Response('Halaman tidak ditemukan', { status: 404 });
    const n = data.byteLength, r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
    if (r) {
      let a = r[1] === '' ? n - Number(r[2]) : Number(r[1]), b = r[1] !== '' && r[2] !== '' ? Number(r[2]) : n - 1;
      a = Math.max(0, a); b = Math.min(b, n - 1);
      if (a > b) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${n}` } });
      h.set('content-range', `bytes ${a}-${b}/${n}`); h.set('content-length', String(b - a + 1));
      return new Response(req.method === 'HEAD' ? null : data.slice(a, b + 1), { status: 206, headers: h });
    }
    h.set('content-length', String(n));
    return new Response(req.method === 'HEAD' ? null : data, { headers: h });
  },
};
