# v5: pola poster padat (hook tantangan → Daripada begini / Jadi begini → 3 langkah → banner CTA), isi = keunggulan kita.
# python3 buat-gambar.py && node render.js
import json
IK = {i['slug']: i for i in json.load(open('../video-iklan/src/ikon.json'))}
def ikon(s, n=64, abu=False):
    i = IK[s]; svg = i['svg'].replace('<svg ', f'<svg width="{n*.56:.0f}" height="{n*.56:.0f}" ')
    bg = '#475569,#64748b' if abu else f"{i['u1']},{i['u2']}"
    return f'<div class="ik" style="width:{n}px;height:{n}px;background:linear-gradient(140deg,{bg})">{svg}</div>'

CSS = """*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px;font-family:Inter,"Noto Color Emoji",sans-serif;overflow:hidden;position:relative}
.D{font-family:"Inter Display",Inter,"Noto Color Emoji",sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-1px}
.brand{position:absolute;top:30px;left:40px;display:flex;align-items:center;gap:10px;font-weight:800;font-size:22px}
.brand img{width:40px;height:40px;border-radius:9px}
.badge{position:absolute;top:22px;right:26px;width:170px;height:170px;border-radius:99px;display:grid;place-items:center;text-align:center;transform:rotate(10deg);font-weight:900;line-height:1.05;box-shadow:0 10px 30px #0006}
h1{position:absolute;left:40px;right:200px;top:86px;font-size:72px;line-height:.98;text-shadow:0 4px 0 #0005}
.sub{position:absolute;left:40px;right:40px;top:352px;border-radius:18px;padding:14px 22px;font-size:25px;font-weight:700;line-height:1.3;text-align:center}
.pan{position:absolute;top:448px;width:490px;height:480px;border-radius:26px;padding:62px 22px 0;overflow:hidden}
.pan .tt{position:absolute;top:-2px;left:50%;transform:translateX(-50%);padding:10px 30px;border-radius:0 0 18px 18px;font-size:30px;white-space:nowrap}
.pan ul{list-style:none;position:absolute;right:18px;top:78px;width:255px}
.pan li{font-size:21px;font-weight:700;line-height:1.2;margin-bottom:14px;display:flex;gap:8px}
.pan li i{font-style:normal;flex:none;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;font-size:18px;font-weight:900;color:#fff}
.x i{background:#dc2626}.v i{background:#16a34a}
.hp{position:absolute;left:22px;top:74px;width:190px;height:330px;border-radius:26px;border:7px solid #0b0f19;overflow:hidden;box-shadow:0 14px 30px #0008}
.hp img{width:100%;display:block}
.pill{position:absolute;left:22px;right:22px;bottom:18px;border-radius:14px;padding:12px;font-size:27px;font-weight:900;text-align:center}
.lg{position:absolute;top:948px;left:40px;right:40px;text-align:center;font-size:28px}
.st{position:absolute;top:996px;left:40px;right:40px;display:flex;align-items:center;gap:10px}
.st .c{flex:1;border-radius:20px;padding:14px 12px;display:flex;gap:12px;align-items:center;height:118px}
.st .c .e{font-size:50px}.st .c b{display:block;font-size:25px;font-weight:900}.st .c span{font-size:19px;font-weight:600;line-height:1.2}
.st .ar{font-size:34px;font-weight:900}
.cta{position:absolute;left:30px;right:30px;bottom:28px;height:180px;border-radius:26px;text-align:center;padding-top:22px}
.cta .D{font-size:52px}.cta p{font-size:22px;font-weight:700;margin-top:8px}
.cta .h{font-size:30px;font-weight:900;margin-top:6px}.cta s{opacity:.7;text-decoration-thickness:3px}
.ik{border-radius:28%;display:grid;place-items:center;color:#fff;flex:none}
.grid{position:absolute;left:22px;top:74px;width:190px;height:330px;border-radius:26px;background:#1e293b;border:7px solid #0b0f19;display:flex;flex-wrap:wrap;gap:10px;padding:18px 14px;align-content:flex-start}
"""
def page(body, extra=''):
    return f'<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><style>{CSS}{extra}</style></head><body>{body}</body></html>'

LANGKAH = lambda bg, fg: f'''
<div class="st">
 <div class="c" style="background:{bg};color:{fg}"><div class="e">📦</div><div><b>1. Ambil Paket</b><span>45 aplikasi + video tutorial</span></div></div><div class="ar" style="color:#fb923c">➜</div>
 <div class="c" style="background:{bg};color:{fg}"><div class="e">✏️</div><div><b>2. Ganti Merek</b><span>isi nama, logo, WA → 1 ZIP</span></div></div><div class="ar" style="color:#fb923c">➜</div>
 <div class="c" style="background:{bg};color:{fg}"><div class="e">🚀</div><div><b>3. Online-kan</b><span>hosting gratis, siap ditawarkan</span></div></div>
</div>'''

# ---------- GAMBAR 1 (gelap) ----------
abu = ''.join(ikon(s, 46, True) for s in ['prompt-ai','nama-usaha','kalender-promo','cek-promo','harga-online','penawaran','skala-resep','hpp','target','pajak','bagi-hasil','arisan'])
g1 = page(f'''
<div class="brand" style="color:#fff"><img src="aset/logo.png">Usaha Digital</div>
<div class="badge" style="background:radial-gradient(#fdba74,#ea580c);color:#1a0d05;font-size:24px">PROMO<br>AKHIR TAHUN<br><span style="font-size:42px">99rb</span></div>
<h1 class="D" style="color:#fff;font-size:62px;top:140px;right:40px;white-space:nowrap">Jualan produk digital?<br>Jual yang dipakai UMKM<br><span style="color:#fb923c">tiap hari!</span></h1>
<div class="sub" style="background:#ffffff14;color:#e2e8f0;border:2px solid #fb923c55">Daripada jual tools yang dicoba sekali lalu dihapus, kenapa nggak jual <b style="color:#fb923c">45 aplikasi kasir, stok, nota, utang</b> yang dibuka tiap hari?</div>
<div class="pan" style="left:40px;background:linear-gradient(#1e293b,#0f172a);border:3px solid #334155;color:#cbd5e1">
 <div class="tt D" style="background:#334155;color:#fff">Daripada begini…</div>
 <div class="grid" style="opacity:.75">{abu}<div style="position:absolute;inset:0;display:grid;place-items:center;font-size:150px;font-weight:900;color:#e2e8f0;background:#0f172acc">?</div></div>
 <ul class="x"><li><i>✕</i>Dicoba sekali, lalu dihapus</li><li><i>✕</i>Butuh API / biaya bulanan</li><li><i>✕</i>Pembeli bingung buat apa</li><li><i>✕</i>Setelah beli, nggak ada yang bantu</li></ul>
 <div class="pill" style="background:#334155;color:#fff">Ujungnya: nggak kepake 😞</div>
</div>
<div class="pan" style="right:40px;background:linear-gradient(#3a1a08,#1a0d05);border:3px solid #fb923c;color:#fff;box-shadow:0 0 50px #fb923c44">
 <div class="tt D" style="background:#fb923c;color:#1a0d05">Jadi begini!</div>
 <div class="hp"><img src="aset/sesudah-depan.png"></div>
 <ul class="v"><li><i>✓</i>45 aplikasi harian UMKM</li><li><i>✓</i>Jalan tanpa internet, tanpa biaya bulanan</li><li><i>✓</i>Ganti merek 1 formulir, jadi milikmu</li><li><i>✓</i>48 video tutorial langkah demi langkah</li></ul>
 <div class="pill" style="background:#fb923c;color:#1a0d05">Dipakai tiap hari ✓</div>
</div>
<div class="lg D" style="color:#fde68a">✨ Cuma 3 langkah — tanpa coding ✨</div>
{LANGKAH('#fff7ed', '#1a0d05')}
<div class="cta" style="background:linear-gradient(90deg,#ea580c,#fb923c);color:#1a0d05;box-shadow:0 0 0 4px #fde68a66">
 <div class="D">👉 Ambil 45 aplikasinya sekarang!</div>
 <div class="h"><s>Rp199rb</s> Rp99rb sekali bayar · s.d. 31 Des</div>
 <p>Garansi Berfungsi · Hosting gratis · Bisa dicek isinya dulu</p>
</div>''', 'body{background:radial-gradient(900px 600px at 80% 0%,#7c2d1288,transparent 70%),linear-gradient(170deg,#0a1628,#050b16 70%,#1a0d05)}')

# ---------- GAMBAR 2 (terang) ----------
g2 = page(f'''
<div class="brand" style="color:#0f172a"><img src="aset/logo.png">Usaha Digital</div>
<div class="badge" style="background:#0f172a;color:#fff;font-size:22px">TANPA<br><span style="font-size:40px;color:#fb923c">CODING</span><br>sama sekali</div>
<h1 class="D" style="color:#0f172a;text-shadow:none;font-size:64px;top:126px;right:40px;white-space:nowrap">Pengin punya aplikasi<br><span style="color:#ea580c">atas nama sendiri?</span><br>Nggak perlu bikin dari nol!</h1>
<div class="sub" style="background:#0f172a;color:#fff">Tinggal pakai <b style="color:#fb923c">45 aplikasi UMKM yang sudah jadi</b>, ganti nama &amp; logonya, lalu tawarkan ke warung, laundry, kos, bengkel…</div>
<div class="pan" style="left:40px;background:#e2e8f0;border:3px solid #cbd5e1;color:#334155">
 <div class="tt D" style="background:#64748b;color:#fff">Daripada begini…</div>
 <div class="hp" style="background:#0b1020;padding:16px 12px;font:600 15px/1.5 'JetBrains Mono',monospace;color:#64748b">
  <div style="color:#f472b6">function</div><div style="color:#93c5fd">&nbsp;kasir() {{</div><div>&nbsp;&nbsp;// ???</div><div style="color:#fca5a5">&nbsp;&nbsp;Error: 404</div><div>&nbsp;&nbsp;// error lagi</div><div style="color:#fca5a5">&nbsp;&nbsp;undefined</div><div>}}</div><div style="font-size:70px;text-align:center;margin-top:16px">😵‍💫</div></div>
 <ul class="x"><li><i>✕</i>Belajar coding berbulan-bulan</li><li><i>✕</i>Bayar developer mahal</li><li><i>✕</i>Sewa server &amp; langganan API</li><li><i>✕</i>Bingung mau bikin aplikasi apa</li></ul>
 <div class="pill" style="background:#64748b;color:#fff">Belum jualan, sudah capek 😓</div>
</div>
<div class="pan" style="right:40px;background:#fff7ed;border:3px solid #ea580c;color:#1a0d05;box-shadow:0 20px 50px #ea580c33">
 <div class="tt D" style="background:#ea580c;color:#fff">Jadi begini!</div>
 <div class="hp"><img src="aset/sesudah-app.png"></div>
 <ul class="v"><li><i>✓</i>45 aplikasi siap pakai: kasir, stok, nota, utang…</li><li><i>✓</i>Isi nama, logo, WA → semua jadi merekmu</li><li><i>✓</i>Jalan offline di HP &amp; laptop</li><li><i>✓</i>Sekali bayar, tanpa biaya bulanan</li></ul>
 <div class="pill" style="background:#ea580c;color:#fff">Online hari ini ✓</div>
</div>
<div class="lg D" style="color:#0f172a">⚡ Cuma 3 langkah — gampang &amp; cepat ⚡</div>
{LANGKAH('#fff', '#0f172a')}
<div class="cta" style="background:#0f172a;color:#fff">
 <div class="D">👉 <span style="color:#fb923c">Lihat isinya</span> &amp; ambil paketnya!</div>
 <div class="h"><s>Rp199rb</s> <span style="color:#fb923c">Rp99rb</span> sekali bayar · s.d. 31 Des</div>
 <p style="color:#cbd5e1">Garansi Berfungsi · 48 video tutorial · Panduan lengkap dari nol</p>
</div>''', 'body{background:radial-gradient(900px 600px at 80% 0%,#fed7aa,transparent 70%),#f8fafc} .st .c{box-shadow:0 8px 20px #0f172a18}')
open('gambar-1.html','w').write(g1); open('gambar-2.html','w').write(g2)
