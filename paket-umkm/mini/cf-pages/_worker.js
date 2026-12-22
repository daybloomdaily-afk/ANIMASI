// Alamat Cloudflare Pages (permanen: usaha-digital-app.pages.dev; uji: mini-apps-uji.pages.dev): SEMUA request diteruskan ke Worker mini-apps lewat
// service binding MINI (bukan fetch ke workers.dev). URL asli (host pages.dev) ikut, jadi cookie, redirect,
// aktivasi, aplikasi, dan sinkron Laundry otomatis memakai alamat ini sendiri.
export default { fetch: (req, env) => env.MINI.fetch(req) };
