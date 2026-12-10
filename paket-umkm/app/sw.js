// Untung Bersih: mode offline.
// PENTING: setiap kali index.html diubah & di-deploy, naikkan VERSI di bawah
// supaya HP pemakai dapat tawaran "Versi baru tersedia".
const VERSI = 'ub-2026-12-11c';
const INTI = ['./', 'index.html', 'manifest.webmanifest', 'ikon/ikon-192.png', 'ikon/ikon-512.png', 'ikon/ikon.svg', 'ikon/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI && k !== 'ub-font').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'perbarui') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Font Google: simpan setelah pertama kali dimuat
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('ub-font').then(c => c.match(r).then(hit => hit || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // Halaman aplikasi: selalu dari simpanan (cepat & jalan tanpa internet)
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(hit => hit || fetch(r)));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
