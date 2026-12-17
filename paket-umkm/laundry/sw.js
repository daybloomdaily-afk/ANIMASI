// Laundry Beres: mode offline.
// PENTING: setiap kali file aplikasi diubah & di-deploy, naikkan VERSI supaya HP pemakai dapat versi baru.
// Halaman alat/ (bonus) sengaja TIDAK masuk INTI: dimuat hanya saat dibuka.
const VERSI = 'lb-2026-12-17a';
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
  if (u.pathname.includes('/laundry/saya') || u.pathname.includes('/laundry/sinkron')) return; // selalu ke server
  if (r.mode === 'navigate') { e.respondWith(caches.match('index.html').then(hit => hit || fetch(r))); return; }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok && u.pathname.includes('/alat/')) { const c = res.clone(); caches.open(VERSI).then(k => k.put(r, c)); }
    return res;
  })));
});
