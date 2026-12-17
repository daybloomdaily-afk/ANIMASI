// Mini Apps UMKM: supaya semua aplikasi tetap jalan tanpa internet.
const VERSI = 'mini-e822052ffb';
const BERKAS = ["./", "index.html", "kasir.html", "nota.html", "buku-kas.html", "stok.html", "pesanan.html", "utang.html", "pelanggan.html", "katalog.html", "prompt-ai.html", "hpp.html", "harga-online.html", "cek-promo.html", "balik-modal.html", "gaji.html", "laundry.html", "antrean.html", "servis.html", "olshop.html", "kos.html", "penawaran.html", "kalender-promo.html", "skala-resep.html", "belanja.html", "catering.html", "tarif-laundry.html", "titip-jual.html", "reseller.html", "arisan.html", "ternak.html", "grosir.html", "stempel.html", "label-harga.html", "pajak.html", "shift.html", "jahit.html", "percetakan.html", "konter.html", "rental.html", "target.html", "cicilan.html", "repack.html", "bagi-hasil.html", "supplier.html", "tagihan.html", "nama-usaha.html"];
self.addEventListener('install', e => {
  // satu per satu: aplikasi yang tidak termasuk paket pembeli (dikunci) dilewati saja
  e.waitUntil(caches.open(VERSI).then(c => Promise.allSettled(BERKAS.map(b => fetch(b).then(r => r.ok ? c.put(b, r) : r.body && r.body.cancel())))).then(() => self.skipWaiting()));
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
