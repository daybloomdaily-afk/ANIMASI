// Mini Apps UMKM: supaya semua aplikasi tetap jalan tanpa internet.
const VERSI = 'mini-7e85047691';
const BERKAS = ["./", "index.html", "kasir.html", "nota.html", "buku-kas.html", "stok.html", "pesanan.html", "utang.html", "pelanggan.html", "katalog.html", "prompt-ai.html", "hpp.html", "harga-online.html", "cek-promo.html", "balik-modal.html", "gaji.html", "laundry.html", "antrean.html", "servis.html", "olshop.html", "kos.html", "penawaran.html"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // jaringan dulu (supaya dapat versi terbaru), kalau gagal pakai simpanan
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(VERSI).then(k => k.put(r, c)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
});
