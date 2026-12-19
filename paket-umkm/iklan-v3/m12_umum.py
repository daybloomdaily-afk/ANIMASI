"""Bagian bersama iklan v3 M1 & M2 (45 Mini Apps): HP lebih kecil (takarir di atas area tombol Reels), ikon & grid 45,
adegan ganti merek "Rina Apps", font tulisan tangan. Zona aman: teks penting y < 1536 (20% bawah) dan x < 950 (12% kanan)."""
import json, os, shutil, sys
os.environ.setdefault("V3_HP", "480,270")
U = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, U)
from v3_umum import *  # noqa: F401,F403
from v3_umum import SD

SD["spidol"] = (0.50, 0.03)
CAP_TOP = 1400  # takarir 1400..1520
FONT_CSS = "@font-face { font-family: Caveat; src: url('assets/font/caveat.woff2') format('woff2'); font-weight:700; }\n  .hw { font-family: Caveat, cursive; font-weight:700; }"
ICO_CSS = ".ico { display:flex; align-items:center; justify-content:center; box-shadow:0 8px 20px rgba(0,0,0,.3); }"
GRID_CSS = ICO_CSS + f""" .gi {{ position:absolute; }}
  .ck {{ position:absolute; right:-10px; top:-10px; width:38px; height:38px; border-radius:50%; background:#22c55e; color:#fff; font:700 26px/38px Poppins;
     text-align:center; font-style:normal; box-shadow:0 4px 10px rgba(0,0,0,.35); }}"""


def siapkan_m(P):
    siapkan(P, sfx_extra=[(os.path.join(U, "../iklan-hf-v10/assets/sfx-pack/spidol.mp3"), "spidol"), (os.path.join(U, "L2/assets/sfx/salah.mp3"), "salah")])
    return {d["slug"]: d for d in json.load(open(os.path.join(P, "assets/ikon/ikon.json")))}


def ico_f(ikon):
    def ico(slug, size, extra="", id_=""):
        d = ikon[slug]
        return (f'<div{f" id={id_}" if id_ else ""} class="ico" style="width:{size}px;height:{size}px;border-radius:{size * 0.26:.0f}px;'
                f'background:linear-gradient(140deg,{d["u1"]},{d["u2"]});{extra}"><img src="assets/ikon/{slug}.svg" style="width:{size * 0.62:.0f}px;height:{size * 0.62:.0f}px"></div>')
    return ico


def grid(ico, slugs, pre, top=560, check=False):
    """45 ikon 9x5, x 70..920 (di luar 12% kanan)."""
    out = []
    for i, s in enumerate(slugs):
        x, y = 70 + (i % 9) * 106, top + (i // 9) * 108
        ck = f'<i id="{pre}k{i}" class="ck lay">✓</i>' if check else ""
        out.append(f'<div id="{pre}{i}" class="gi lay" style="left:{x}px;top:{y}px">{ico(s, 82)}{ck}</div>')
    return "".join(out)


def grid_js(pre, t0=0.1, gap=0.022):
    return (f"  for (var i=0;i<45;i++) tl.fromTo('#{pre}'+i, {{autoAlpha:0, scale:0.2, x:(i%9-4)*-60, y:500}}, "
            f"{{autoAlpha:1, scale:1, x:0, y:0, duration:0.35, ease:'back.out(1.6)'}}, {t0} + i*{gap});")


MEREK_CSS = f"""
  #m-in {{ position:absolute; left:190px; top:1130px; width:700px; height:112px; border-radius:28px; background:#fff; display:flex; align-items:center; padding-left:34px;
     border:6px solid {ORANYE}; box-shadow:0 20px 50px rgba(0,0,0,.35); z-index:12; }}
  #m-lb {{ position:absolute; left:190px; top:1065px; color:#fff; font-size:34px; z-index:12; background:{INK}; padding:4px 16px 8px; border-radius:12px; }}
  #m-q {{ color:{INK}; font-size:56px; display:flex; white-space:nowrap; }}
  #m-cur {{ width:4px; height:58px; background:{INK}; margin-left:4px; }}
  #m-lg {{ position:absolute; left:24px; top:20px; width:88px; height:88px; border-radius:24px; background:linear-gradient(140deg,#f472b6,#db2777);
     color:#fff; font:700 38px/88px Poppins; text-align:center; }}
"""


def merek_body(nama="Rina Apps", logo=False):
    nspans = "".join(f'<span id="m-{i}" style="opacity:0">{c if c != " " else "&nbsp;"}</span>' for i, c in enumerate(nama))
    lg = '<div id="m-lg" class="lay">RA</div>' if logo else ""
    ov = lg + box("m-hb", 120, 12, 430, 110) + box("m-lb2", 18, 14, 118, 114) + tool("m")
    return nspans, ov
