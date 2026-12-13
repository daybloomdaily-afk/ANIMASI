# Gambar iklan v7: offer "tren 2027 mini apps" + tumpukan isi paket.
# Pakai CSS/template dari v6. Hasil: gambar-5.html, gambar-6.html -> node render.js gambar-5 gambar-6
import pathlib, importlib.util
D = pathlib.Path(__file__).parent
spec = importlib.util.spec_from_file_location("v6", D / "buat-gambar-v6.py")
v6 = importlib.util.module_from_spec(spec); spec.loader.exec_module(v6)
page, note = v6.page, v6.note

EXTRA = """
<style>
.badge{position:absolute;left:50%;top:96px;transform:translateX(-50%) rotate(-2deg);padding:10px 26px;background:#e8391b;color:#fff;font:900 32px Inter;border-radius:12px;letter-spacing:1px;box-shadow:0 8px 24px rgba(0,0,0,.4);white-space:nowrap}
.ai{position:absolute;padding:10px 20px;border-radius:40px;background:linear-gradient(90deg,#8b5cf6,#d946ef);color:#fff;font:900 30px Inter;box-shadow:0 10px 30px rgba(139,92,246,.6)}
.stack{position:absolute;left:60px;right:60px;top:268px;background:rgba(255,255,255,.06);border:3px solid rgba(255,201,40,.55);border-radius:28px;padding:22px 34px}
.stack div{display:flex;align-items:center;gap:20px;font:800 40px/1.1 "Inter Display",Inter,"Noto Color Emoji";padding:12px 0;border-bottom:2px dashed rgba(255,255,255,.18)}
.stack div:last-child{border-bottom:0}
.stack em{font-style:normal;flex:0 0 58px;font-size:46px;text-align:center}
.stack small{display:block;font:700 26px Inter;color:rgba(255,255,255,.7);margin-top:4px}
.price{position:absolute;left:60px;right:60px;top:826px;text-align:center}
.price .l{font:800 36px Inter;color:rgba(255,255,255,.85)}
.price .l s{color:#ff6b5a}
.price .b{font:900 120px/1 Inter;color:#ffc928;letter-spacing:-4px;text-shadow:0 6px 0 rgba(0,0,0,.35)}
.price .u{display:inline-block;margin-top:8px;padding:8px 22px;background:#e8391b;border-radius:10px;font:900 30px Inter}
</style>"""

FIRE = ("--bg:#0c0907;--glow:radial-gradient(700px 520px at 30% 62%,rgba(255,120,20,.38),transparent 70%),radial-gradient(600px 400px at 90% 10%,rgba(255,60,20,.25),transparent 70%);"
        "--acc:#ffc928;--acc2:#ffe9a0;--tick:#e0301e;--strip:linear-gradient(90deg,#b5160c,#e8391b,#b5160c);--btn:linear-gradient(180deg,#ffd84a,#ffb81c);--btnd:#b97c00")
CTA = ('<div class="cta"><div class="t">🛒 Ambil Paketnya Sekarang!</div>'
       '<div class="p"><s>Rp199rb</s> Rp99rb sekali bayar · naik 1 Januari</div></div>')
FOOT = '<div class="foot">Sekali bayar &nbsp;•&nbsp; Tanpa biaya bulanan &nbsp;•&nbsp; Cocok untuk pemula</div>'

# ---------- Gambar 5: tren 2027, mini apps ----------
g5_body = EXTRA + """
<div class="badge">🔥 TREN PRODUK DIGITAL 2027</div>
<h1 style="top:170px;font-size:80px">Jual PDF Itu Cara Lama.<br>Sekarang Eranya<br><span class="a">Mini Apps!</span></h1>
<div class="phone" style="left:60px;top:470px;transform:rotate(-9deg)"><img src="aset/hari-stok.png"></div>
<div class="phone" style="left:260px;top:450px;transform:rotate(5deg)"><img src="aset/hari-kasir.png"></div>
<div class="ai" style="left:330px;top:410px;transform:rotate(6deg)">✨ + AI</div>
<div style="position:absolute;left:60px;top:880px;padding:12px 22px;background:#ffc928;color:#1a1206;font:900 32px Inter;border-radius:14px;transform:rotate(-4deg);box-shadow:0 10px 30px rgba(0,0,0,.5)">45 MINI APPS UMKM</div>
""" + note(["Banyak fitur dalam 1 aplikasi", "Dipilih yang paling dibutuhkan UMKM", "Sudah ada AI di dalamnya", "Tanpa coding, tanpa riset"]).replace('top:430px', 'top:470px') + """
<div class="strip">Ganti Merek<span>➜</span>Posting<span>➜</span>Jual<span>➜</span>Cuan</div>
""" + CTA + FOOT
g5 = page(FIRE, g5_body)

# ---------- Gambar 6: tumpukan isi paket ----------
g6_body = EXTRA + """
<h1 style="top:100px;font-size:66px;letter-spacing:-1.5px">Mau Cuan dari Produk Digital?<br><span class="a">Semua Sudah Jadi, Tinggal Jual!</span></h1>
<div class="stack">
 <div><em>📱</em><span>45 Mini Apps UMKM + AI<small>kasir, stok, nota, utang, buku kas, dll</small></span></div>
 <div><em>📜</em><span>Lisensi Jual Ulang Tertulis</span></div>
 <div><em>🏷️</em><span>Alat Ganti Merek Otomatis</span></div>
 <div><em>📣</em><span>Materi Promosi Siap Posting</span></div>
 <div><em>🎬</em><span>48 Video Tutorial + Panduan</span></div>
 <div><em>☁️</em><span>Hosting Gratis, Tanpa Server</span></div>
</div>
<div class="price"><div class="l">Semua ini, normalnya <s>Rp199rb</s></div><div class="b">Rp99rb</div><div class="u">⏰ Harga naik 1 Januari 2027</div></div>
""" + CTA.replace('<div class="p"><s>Rp199rb</s> Rp99rb sekali bayar · naik 1 Januari</div>', '<div class="p">Sekali bayar · langsung bisa dijual</div>') + FOOT
g6 = page(FIRE, g6_body).replace('.cta{position:absolute;left:60px;right:60px;top:1105px', '.cta{position:absolute;left:60px;right:60px;top:1090px')

(D / "gambar-5.html").write_text(g5)
(D / "gambar-6.html").write_text(g6)
print("ok")
