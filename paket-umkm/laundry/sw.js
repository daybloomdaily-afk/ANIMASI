// Laundry Beres: mode offline.
// PENTING: setiap kali file aplikasi diubah & di-deploy, naikkan VERSI supaya HP pemakai dapat versi baru.
// Halaman alat/ (bonus) dan panduan/ (PDF) sengaja TIDAK masuk INTI: dimuat hanya saat dibuka.
const VERSI = 'lb-2026-12-22a';
const INTI = ['./', 'index.html', 'app.js', 'db.js', 'hitung.js', 'foto.js', 'sinkron.js', 'manifest.webmanifest',
  'ikon/ikon-192.png', 'ikon/ikon-512.png', 'ikon/ikon.svg', 'ikon/apple-touch-icon.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  // selalu ke server. Jalur PERSIS: dulu includes('/laundry/sinkron') ikut menangkap file sinkron.js, jadi aplikasi macet saat offline.
  if (u.pathname === '/laundry/saya' || u.pathname === '/laundry/sinkron') return;
  // Halaman utama selalu dari simpanan; halaman alat/ lewat jalur biasa di bawah (disimpan setelah dibuka).
  if (r.mode === 'navigate' && !u.pathname.includes('/alat/') && !u.pathname.includes('/panduan/')) { e.respondWith(caches.match('index.html').then(hit => hit || fetch(r))); return; }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok && u.pathname.includes('/alat/')) { const c = res.clone(); caches.open(VERSI).then(k => k.put(r, c)); }
    return res;
  })));
});
