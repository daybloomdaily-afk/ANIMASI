// Menyajikan file statis dari KV (Workers Sites) + dukungan Range untuk video.
import manifestJSON from '__STATIC_CONTENT_MANIFEST';
const MANIFEST = JSON.parse(manifestJSON);
const TIPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json', txt: 'text/plain; charset=utf-8', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml',
  webp: 'image/webp', ico: 'image/x-icon', mp4: 'video/mp4', webmanifest: 'application/manifest+json' };

export default {
  async fetch(req, env) {
    if (!['GET', 'HEAD'].includes(req.method)) return new Response('Method not allowed', { status: 405 });
    const url = new URL(req.url);
    let p = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (p === '' || p.endsWith('/')) p += 'index.html';
    let key = MANIFEST[p];
    if (!key && MANIFEST[p + '/index.html']) return Response.redirect(`${url.origin}/${p}/${url.search}`, 301);
    if (!key && MANIFEST[p + '.html']) key = MANIFEST[(p += '.html')];
    if (!key) return new Response('Halaman tidak ditemukan', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });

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
