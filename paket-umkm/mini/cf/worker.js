// Menyajikan file statis dari KV (Workers Sites) + dukungan Range untuk video.
// Semua aplikasi & halaman member dikunci: butuh cookie "akses" (bertanda tangan) dari aktivasi.
import manifestJSON from '__STATIC_CONTENT_MANIFEST';
import KODE from '../src/member.json';
import URUT from '../src/urutan.json';
const MANIFEST = JSON.parse(manifestJSON);
const PUBLIK = ['index.html', 'aktivasi.html', 'sw.js', 'robots.txt'];
const VARIAN = { 682373: 'satuan', 682374: 'pakai', 682375: 'resell' }; // varian produk Scalev
const NILAI = { satuan: 1, pakai: 2, resell: 3 }, MAKS_PERANGKAT = 2;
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
// boleh membuka file p (path tanpa "/" depan)?
function boleh(tok, p) {
  if (PUBLIK.includes(p) || p.startsWith('img/')) return true;
  if (!tok) return false;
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
function paketDari(od) {
  let pk = null;
  for (const l of od.orderlines || []) {
    const v = typeof l.variant === 'object' && l.variant ? l.variant.id : l.variant, n = l.product_name || '';
    const k = VARIAN[v] || (/resell/i.test(n) ? 'resell' : /pakai sendiri/i.test(n) ? 'pakai' : /satuan/i.test(n) ? 'satuan' : null);
    if (k && (!pk || NILAI[k] > NILAI[pk])) pk = k;
  }
  return pk;
}
const halamanMember = p => `/m/${KODE[p]}/`;

async function aktivasi(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  const nomor = String(b.nomor || '').trim().replace(/^#/, '').toLowerCase(), email = String(b.email || '').trim().toLowerCase();
  const dev = String(b.perangkat || '').slice(0, 60);
  if (!nomor || !email || !dev) return balas({ pesan: 'Isi nomor pesanan dan email dulu.' }, 400);
  const kunci = 'o:' + nomor;
  let rec = await env.AKTIVASI.get(kunci, 'json');
  if (rec) {
    if (rec.email !== email) return balas({ pesan: 'Email tidak cocok dengan pesanan ini. Pakai email yang diisi saat membeli.' }, 403);
  } else {
    let od;
    try { od = await cariPesanan(env, nomor); } catch (e) { return balas({ pesan: 'Server pesanan sedang sibuk. Coba lagi beberapa menit lagi.', kode: String(e.message).slice(0, 40) }, 502); }
    if (!od) return balas({ pesan: 'Nomor pesanan tidak ditemukan. Cek lagi di email / WA bukti pembelian.' }, 404);
    if (String((od.customer && od.customer.email) || od.email || '').trim().toLowerCase() !== email)
      return balas({ pesan: 'Email tidak cocok dengan pesanan ini. Pakai email yang diisi saat membeli.' }, 403);
    if (!['paid', 'settled'].includes(od.payment_status) && od.status !== 'completed')
      return balas({ pesan: 'Pesanan belum lunas. Kalau sudah bayar, tunggu beberapa menit lalu coba lagi.' }, 402);
    const paket = paketDari(od);
    if (!paket) return balas({ pesan: 'Pesanan ini bukan pembelian Mini Apps UMKM.' }, 403);
    rec = { email, paket, app: null, perangkat: [] };
  }
  if (rec.paket === 'satuan' && !rec.app) {
    if (!URUT.includes(b.app)) { await env.AKTIVASI.put(kunci, JSON.stringify(rec)); return balas({ pilihApp: true, pesan: 'Pesanan ditemukan ✅ Sekarang pilih 1 aplikasi kamu, lalu tekan Aktifkan.' }); }
    rec.app = b.app;
  }
  if (!rec.perangkat.includes(dev)) {
    if (rec.perangkat.length >= MAKS_PERANGKAT) return balas({ pesan: `Pesanan ini sudah aktif di ${MAKS_PERANGKAT} perangkat. Ganti HP? Chat WA admin untuk reset.` }, 403);
    rec.perangkat.push(dev);
  }
  await env.AKTIVASI.put(kunci, JSON.stringify(rec));
  const tok = { o: nomor, p: rec.paket, a: rec.paket === 'satuan' ? rec.app : '*' };
  const ke = String(b.ke || '').replace(/^\/+/, '');
  return balas({ pesan: 'Berhasil diaktifkan ✅ Membuka aplikasi…', ke: ke && boleh(tok, ke.endsWith('/') ? ke + 'index.html' : ke) ? '/' + ke : halamanMember(rec.paket) }, 200,
    { 'set-cookie': `akses=${await buatToken(env, tok)}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` });
}

async function resetAdmin(req, env) {
  let b; try { b = await req.json(); } catch { return balas({ pesan: 'Data tidak terbaca.' }, 400); }
  if (!env.ADMIN_KUNCI || b.kunci !== env.ADMIN_KUNCI) return balas({ pesan: 'Kunci admin salah.' }, 403);
  const kunci = 'o:' + String(b.nomor || '').trim().replace(/^#/, '').toLowerCase(), rec = await env.AKTIVASI.get(kunci, 'json');
  if (!rec) return balas({ pesan: 'Pesanan ini belum pernah diaktifkan.' }, 404);
  rec.perangkat = [];
  await env.AKTIVASI.put(kunci, JSON.stringify(rec));
  return balas({ pesan: `Perangkat direset ✅ (paket ${rec.paket}${rec.app ? ', app ' + rec.app : ''}). Pembeli bisa aktivasi lagi.` });
}
const TIPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json', txt: 'text/plain; charset=utf-8', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml',
  webp: 'image/webp', ico: 'image/x-icon', mp4: 'video/mp4', webmanifest: 'application/manifest+json' };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'POST' && url.pathname === '/aktivasi') return aktivasi(req, env);
    if (req.method === 'POST' && url.pathname === '/admin/reset') return resetAdmin(req, env);
    if (!['GET', 'HEAD'].includes(req.method)) return new Response('Method not allowed', { status: 405 });
    let p = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (p === '' || p.endsWith('/')) p += 'index.html';
    let key = MANIFEST[p];
    if (!key && MANIFEST[p + '/index.html']) return Response.redirect(`${url.origin}/${p}/${url.search}`, 301);
    if (!key && MANIFEST[p + '.html']) key = MANIFEST[(p += '.html')];
    if (!key) return new Response('Halaman tidak ditemukan', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });

    if (!boleh(await bacaToken(env, req), p)) {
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
