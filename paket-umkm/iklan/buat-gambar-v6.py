# Gambar iklan v6 (pola poster kompetitor: judul besar, 1 visual, catatan 4 centang,
# strip langkah, tombol CTA). Hasil: gambar-3.html, gambar-4.html -> node render.js
import pathlib
D = pathlib.Path(__file__).parent

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;font-family:"Inter Display",Inter,"Noto Color Emoji",sans-serif;color:#fff;background:var(--bg);position:relative}
.glow{position:absolute;inset:0;background:var(--glow)}
.grain{position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.025) 0 2px,transparent 2px 9px)}
.logo{position:absolute;left:44px;top:34px;display:flex;align-items:center;gap:12px;font:700 28px Inter}
.logo img{height:46px}
h1{position:absolute;left:40px;right:40px;top:98px;text-align:center;font-weight:900;font-size:84px;line-height:.98;letter-spacing:-2px;text-shadow:0 6px 0 rgba(0,0,0,.35)}
h1 .a{color:var(--acc)}
.sub{position:absolute;left:40px;right:40px;top:318px;text-align:center;font-weight:800;font-size:38px;color:#fff}
.sub b{color:var(--acc)}
.note{position:absolute;right:46px;top:430px;width:420px;padding:44px 34px 34px;background:#f7efd9;color:#1d1a14;transform:rotate(3deg);box-shadow:0 24px 50px rgba(0,0,0,.55)}
.note:before{content:"";position:absolute;left:50%;top:-18px;width:150px;height:40px;margin-left:-75px;background:rgba(255,255,255,.55);transform:rotate(-4deg)}
.note div{display:flex;gap:16px;align-items:flex-start;font-weight:800;font-size:37px;line-height:1.08;margin-bottom:26px}
.note div:last-child{margin-bottom:0}
.note i{flex:0 0 46px;height:46px;border:4px solid #1d1a14;border-radius:6px;position:relative;margin-top:-2px}
.note i:after{content:"✓";position:absolute;left:4px;top:-22px;font:900 58px Inter;color:var(--tick)}
.phone{position:absolute;width:280px;height:452px;border-radius:38px;background:#0b0b0b;padding:12px;box-shadow:0 30px 60px rgba(0,0,0,.6),0 0 0 3px #333}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top center;border-radius:28px;display:block}
.strip{position:absolute;left:0;right:0;top:985px;height:92px;background:var(--strip);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:40px;letter-spacing:-.5px;transform:rotate(-1.2deg);box-shadow:0 10px 30px rgba(0,0,0,.4)}
.strip span{color:var(--acc2);margin:0 12px}
.cta{position:absolute;left:60px;right:60px;top:1105px;height:150px;border-radius:26px;background:var(--btn);color:#111;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 10px 0 var(--btnd),0 24px 50px rgba(0,0,0,.5)}
.cta .t{font-weight:900;font-size:62px;letter-spacing:-1.5px;line-height:1}
.cta .p{font-weight:800;font-size:34px;margin-top:10px}
.cta .p s{opacity:.55}
.foot{position:absolute;left:0;right:0;top:1284px;text-align:center;font-weight:700;font-size:28px;color:rgba(255,255,255,.85)}
"""

def page(vars_, body):
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>:root{{{vars_}}}{CSS}</style></head>
<body><div class="glow"></div><div class="grain"></div>
<div class="logo"><img src="aset/logo.png">Usaha Digital</div>
{body}</body></html>"""

def note(items):
    return '<div class="note">' + ''.join(f'<div><i></i>{t}</div>' for t in items) + '</div>'

FOOT = '<div class="foot">Lisensi jual ulang &nbsp;•&nbsp; Hosting gratis &nbsp;•&nbsp; Cocok untuk pemula</div>'
CTA = ('<div class="cta"><div class="t">🛒 Ambil Paketnya Sekarang!</div>'
       '<div class="p"><s>Rp199rb</s> Rp99rb sekali bayar · s.d. 31 Des</div></div>')

# ---------- Gambar 3: 45 aplikasi untuk dijual lagi ----------
box = """
<div style="position:absolute;left:52px;top:690px;width:250px;height:280px;transform:perspective(900px) rotateY(24deg) rotate(-4deg);
 background:linear-gradient(160deg,#ffcf3a,#ff8a1f);border-radius:14px;box-shadow:-18px 26px 50px rgba(0,0,0,.6),inset 0 0 0 5px rgba(0,0,0,.15);
 color:#1a1206;text-align:center;padding-top:26px">
 <div style="font:900 120px/0.9 Inter;letter-spacing:-6px">45</div>
 <div style="font:900 34px/1 Inter;margin-top:6px">APLIKASI<br>UMKM</div>
 <div style="margin:14px 18px 0;padding:7px 0;background:#1a1206;color:#ffcf3a;font:900 20px Inter;border-radius:8px">SIAP JUAL ULANG</div>
</div>"""
phones3 = (
    '<div class="phone" style="left:120px;top:440px;transform:rotate(-8deg)"><img src="aset/hari-stok.png"></div>'
    '<div class="phone" style="left:320px;top:460px;transform:rotate(6deg)"><img src="aset/hari-kasir.png"></div>'
)
g3 = page(
    "--bg:#0c0907;--glow:radial-gradient(700px 520px at 30% 62%,rgba(255,120,20,.38),transparent 70%),radial-gradient(600px 400px at 90% 10%,rgba(255,60,20,.25),transparent 70%);"
    "--acc:#ffc928;--acc2:#ffe9a0;--tick:#e0301e;--strip:linear-gradient(90deg,#b5160c,#e8391b,#b5160c);--btn:linear-gradient(180deg,#ffd84a,#ffb81c);--btnd:#b97c00",
    '<h1><span class="a">45 Aplikasi UMKM</span><br>dalam Satu Paket untuk<br>Kamu Jual Lagi!</h1>'
    + phones3 + box
    + note(["45 aplikasi siap pakai &amp; siap jual", "Ganti nama &amp; logo jadi merekmu", "Lisensi jual ulang tertulis", "Tanpa coding, tanpa biaya bulanan"])
    + '<div class="strip">Beli<span>➜</span>Ganti Merek<span>➜</span>Posting di Sosmed<span>➜</span>Jual Ulang</div>'
    + CTA + FOOT,
)

# ---------- Gambar 4: jual aplikasi, bukan PDF ----------
pdf = """
<div style="position:absolute;left:50px;top:470px;width:230px;height:250px;background:#e9e9ee;border-radius:12px;transform:rotate(-7deg);
 box-shadow:0 24px 50px rgba(0,0,0,.55);color:#2a2a33;padding:26px 24px">
 <div style="position:absolute;left:0;right:0;bottom:-74px;text-align:center;font:800 28px/1.1 Inter;color:#fff;transform:rotate(7deg)">dibaca sekali,<br>lalu disimpan</div>
 <div style="width:90px;height:44px;background:#d8322a;color:#fff;font:900 28px/44px Inter;text-align:center;border-radius:8px">PDF</div>
 <div style="margin-top:22px;height:14px;background:#c9c9d2;border-radius:7px"></div>
 <div style="margin-top:14px;height:14px;width:80%;background:#c9c9d2;border-radius:7px"></div>
 <div style="margin-top:14px;height:14px;background:#c9c9d2;border-radius:7px"></div>
 <div style="margin-top:14px;height:14px;width:60%;background:#c9c9d2;border-radius:7px"></div>
 <div style="position:absolute;inset:-10px;display:flex;align-items:center;justify-content:center;font:900 260px/1 Inter;color:#ff3b30;text-shadow:0 6px 20px rgba(0,0,0,.4)">✕</div>
</div>
<div class="phone" style="left:330px;top:440px;transform:rotate(5deg);box-shadow:0 30px 60px rgba(0,0,0,.6),0 0 0 4px #b8ff3c,0 0 60px rgba(184,255,60,.35)"><img src="aset/hari-kasir.png"></div>
<div style="position:absolute;left:265px;top:620px;z-index:5;font:900 80px Inter;color:#b8ff3c;text-shadow:0 4px 14px rgba(0,0,0,.6)">➜</div>
<div style="position:absolute;left:345px;top:900px;padding:8px 18px;background:#b8ff3c;color:#0d1a00;font:900 26px Inter;border-radius:30px;transform:rotate(5deg)">dipakai tiap hari ✓</div>
"""
g4 = page(
    "--bg:#070b16;--glow:radial-gradient(650px 520px at 32% 60%,rgba(60,120,255,.35),transparent 70%),radial-gradient(520px 380px at 92% 12%,rgba(184,255,60,.18),transparent 70%);"
    "--acc:#b8ff3c;--acc2:#b8ff3c;--tick:#2f8f00;--strip:linear-gradient(90deg,#1b2b6b,#2f4bd6,#1b2b6b);--btn:linear-gradient(180deg,#c8ff5a,#9be82a);--btnd:#4f8a00",
    '<h1>Stop Jual PDF!<br><span class="a">Jual Aplikasi</span> yang<br>Dipakai Tiap Hari</h1>'
    + pdf
    + note(["Tanpa stok, tanpa ongkir", "Boleh dijual lagi, harga bebas", "Pakai nama &amp; logomu", "Gampang dijadikan konten"])
    + '<div class="strip">Ganti Merek<span>➜</span>Rekam Demo<span>➜</span>Posting<span>➜</span>Link di Bio</div>'
    + CTA.replace('🛒 Ambil Paketnya Sekarang!', '🛒 Ambil 45 Aplikasinya!') + FOOT,
)

(D / "gambar-3.html").write_text(g3)
(D / "gambar-4.html").write_text(g4)
print("ok")
