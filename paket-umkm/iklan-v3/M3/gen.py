#!/usr/bin/env python3
"""Iklan v3 M3 "45 aplikasi" (45 Mini Apps). HyperFrames 1080x1920, pola L1 (lihat ../v3_umum.py).
Jalankan: python3 gen.py  lalu  npx --yes hyperframes@0.10.39 render -o out/M3.mp4"""
import json, os, sys
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from v3_umum import *  # noqa: F401,F403

words = json.load(open(os.path.join(P, "assets/words.json")))
t = Kata(words).t
VOD = vo_dur(P)
DUR = round(VOD + 2.2, 2)
scenes, sfx = {}, []
ikon = {d["slug"]: d for d in json.load(open(os.path.join(P, "assets/ikon/ikon.json")))}
SL = list(ikon)
ICO_CSS = ".ico { display:flex; align-items:center; justify-content:center; box-shadow:0 8px 20px rgba(0,0,0,.3); }"


def ico(slug, size, extra=""):
    d = ikon[slug]
    return (f'<div class="ico" style="width:{size}px;height:{size}px;border-radius:{size * 0.26:.0f}px;background:linear-gradient(140deg,{d["u1"]},{d["u2"]});{extra}">'
            f'<img src="assets/ikon/{slug}.svg" style="width:{size * 0.62:.0f}px;height:{size * 0.62:.0f}px"></div>')


def grid(pre, top=560, check=False):
    out = []
    for i, s in enumerate(SL):
        x, y = 66 + (i % 9) * 106, top + (i // 9) * 112
        ck = (f'<i id="{pre}k{i}" class="ck lay">✓</i>' if check else "")
        out.append(f'<div id="{pre}{i}" class="gi lay" style="left:{x}px;top:{y}px">{ico(s, 90)}{ck}</div>')
    return "".join(out)


GRID_CSS = ICO_CSS + f""".gi {{ position:absolute; }}
  .ck {{ position:absolute; right:-10px; top:-10px; width:40px; height:40px; border-radius:50%; background:#22c55e; color:#fff; font:700 28px/40px Poppins;
     text-align:center; font-style:normal; box-shadow:0 4px 10px rgba(0,0,0,.35); }}"""


def kat(id_, slugs, label):
    """kepala adegan: 2 ikon + nama jenis usaha."""
    ic = "".join(ico(s, 96, "display:inline-flex;margin-right:14px;vertical-align:middle") for s in slugs)
    return f'<div id="{id_}" class="head f lay" style="top:150px">{ic}<span style="vertical-align:middle">{label}</span></div>'


# ===== 1. GRID 45 (ungu) =====
e1 = t("buat") - 0.1
T45 = t("45")
scenes["grid"] = (0, e1, scene("grid", e1, GRID_CSS + f"""
  #g-t {{ position:absolute; left:0; right:0; top:250px; text-align:center; color:#fff; font-size:96px; }}
  #g-t b {{ color:{KUNING}; }}
""", bg(UNGU) + f'<div id="g-t" class="f lay">1 paket, <b id="g-n">0</b> aplikasi</div>' + grid("g"), HAND_JS + f"""
  up('#g-t', 0.0, 30);
  for (var i=0;i<45;i++) tl.fromTo('#g'+i, {{autoAlpha:0, scale:0.2, x:(i%9-4)*-60, y:500}}, {{autoAlpha:1, scale:1, x:0, y:0, duration:0.35, ease:'back.out(1.6)'}}, 0.1 + i*0.022);
  var o={{v:0}}; tl.to(o, {{v:45, duration:0.9, ease:'power1.out', onUpdate:function(){{ document.getElementById('g-n').textContent=Math.round(o.v); }}}}, 0.1);
  tl.fromTo('#g-n', {{scale:1}}, {{scale:1.3, duration:0.15, yoyo:true, repeat:1}}, {T45:.2f});
  outAll({e1 - 0.15:.2f});
"""))
sfx += [("whoosh", 0.1, 0.4), ("ting", T45, 0.45)]

# ===== 2. WARUNG (biru muda): kasir + hitung modal =====
s2, e2 = e1, t("buat", 4.5) - 0.1
d2 = e2 - s2
TK, TH = t("kasir") - s2, t("hitung") - s2
ov = box("w-ng", 26, 606, 377, 741) + box("w-ps", 20, 1305, 760, 1660) + box("w-md", 45, 300, 520, 400) + tool("w")
scenes["warung"] = (s2, d2, scene("warung", d2, ICO_CSS + PHONE_CSS, bg(BMUDA) + kat("w-hd", ["kasir", "hpp"], "Warung") + f"""
  {phone("w", ["kasir-a", "kasir-b", "hpp"], ov)}
  <div id="w-c2" class="chip f lay">Modal & <b>untung</b> per produk</div>
""", HAND_JS + f"""
  up('#w-hd', 0.02, 30);
  tl.fromTo('#w-ph', {{y:1800}}, {{y:0, duration:0.4, ease:'power3.out'}}, 0.02);
  zoom('#w-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#w-h', 200, 673, 0.15); press('#w-h', '#w-r', 200, 673, {TK - 0.25:.2f});
  swap('#w-kasir-b', {TK - 0.12:.2f}); hl('#w-ps', {TK:.2f}); handOut('#w-h', {TK + 0.05:.2f});
  tl.to('#w-ps', {{autoAlpha:0, duration:0.12}}, {TH - 0.1:.2f});
  swap('#w-hpp', {TH:.2f}); zoom('#w-zz', 1.15, 390, 734, {TH:.2f}, 0.01); hl('#w-md', {TH + 0.1:.2f}); chip('#w-c2', {TH + 0.1:.2f});
  outAll({d2 - 0.12:.2f});
"""))
sfx += [("klik", s2 + TK - 0.25, 0.6), ("kasir", s2 + TK, 0.5), ("ting", s2 + TH + 0.1, 0.4)]

# ===== 3. LAUNDRY (toska): nota + status =====
s3, e3 = e2, t("buat", 7.5) - 0.1
d3 = e3 - s3
TN, TS = t("nota") - s3, t("status") - s3
ov = box("l-nt", 31, 970, 749, 1200) + box("l-st", 525, 1032, 731, 1095) + tool("l")
scenes["laundry"] = (s3, d3, scene("laundry", d3, ICO_CSS + PHONE_CSS, bg(TOSKA) + kat("l-hd", ["laundry", "tarif-laundry"], "Laundry") + f"""
  {phone("l", ["laundry"], ov)}
  <div id="l-c1" class="chip f lay">Status: <b>Siap diambil</b></div>
""", HAND_JS + f"""
  up('#l-hd', 0.02, 30);
  tl.fromTo('#l-ph', {{x:900}}, {{x:0, duration:0.35, ease:'power3.out'}}, 0);
  zoom('#l-zz', 1.15, 390, 900, 0, 0.01);
  hl('#l-nt', {TN:.2f});
  tl.to('#l-nt', {{autoAlpha:0, duration:0.12}}, {TS - 0.1:.2f}); hl('#l-st', {TS:.2f});
  tl.fromTo('#l-st', {{scale:1}}, {{scale:1.12, duration:0.15, yoyo:true, repeat:3, immediateRender:false}}, {TS + 0.35:.2f});
  chip('#l-c1', {TS + 0.05:.2f});
  outAll({d3 - 0.12:.2f});
"""))
sfx += [("pop", s3 + TN, 0.35), ("ting", s3 + TS, 0.4)]

# ===== 4. BENGKEL (kuning): servis + stok =====
s4, e4 = e3, t("semua") - 0.1
d4 = e4 - s4
TV, TSK = t("servis") - s4, t("stok,") - s4
MEN = [437, 627, 811]
ov = box("b-sv", 31, 620, 749, 830) + "".join(box(f"b-m{i}", 580, y, 728, y + 47) for i, y in enumerate(MEN))
scenes["bengkel"] = (s4, d4, scene("bengkel", d4, ICO_CSS + PHONE_CSS, bg(KNG) + kat("b-hd", ["servis", "stok"], "Bengkel") + f"""
  {phone("b", ["servis", "stok"], ov)}
  <div id="b-c1" class="chip f lay">Catatan <b>servis</b></div>
  <div id="b-c2" class="chip f lay">Stok <b>menipis</b> ketahuan</div>
""", HAND_JS + f"""
  up('#b-hd', 0.02, 30);
  tl.fromTo('#b-ph', {{x:900}}, {{x:0, duration:0.35, ease:'power3.out'}}, 0);
  zoom('#b-zz', 1.15, 390, 734, 0, 0.01);
  hl('#b-sv', {TV - 0.3:.2f}); chip('#b-c1', {TV - 0.3:.2f});
  tl.to(['#b-sv','#b-c1'], {{autoAlpha:0, duration:0.1}}, {TSK - 0.15:.2f});
  swap('#b-stok', {TSK - 0.1:.2f});
  for (var i=0;i<3;i++) {{ hl('#b-m'+i, {TSK:.2f} + i*0.1); }}
  tl.to(['#b-m0','#b-m1','#b-m2'], {{opacity:0.2, duration:0.1, yoyo:true, repeat:1}}, {TSK + 0.35:.2f});
  chip('#b-c2', {TSK + 0.05:.2f});
  outAll({d4 - 0.12:.2f});
"""))
sfx += [("pop", s4 + TV - 0.3, 0.35), ("ting", s4 + TSK, 0.4)]

# ===== 5. SEMUA DI HP, SEKALI BAYAR (hijau): grid dicentang =====
s5, e5 = e4, t("pakai") - 0.1
d5 = e5 - s5
TB = t("sekali") - s5
scenes["semua"] = (s5, d5, scene("semua", d5, GRID_CSS + f"""
  #a-t {{ position:absolute; left:0; right:0; top:250px; text-align:center; color:#fff; font-size:84px; }}
  #a-c {{ position:absolute; left:0; right:0; margin:auto; top:1200px; width:max-content; background:#fff; color:#15803d; font-size:64px; padding:14px 50px 22px; border-radius:999px; }}
""", bg(HIJAU) + '<div id="a-t" class="f lay">Semua jalan di HP</div>' + grid("a", check=True) + '<div id="a-c" class="f lay">Sekali bayar</div>', HAND_JS + f"""
  up('#a-t', 0.02, 30);
  for (var i=0;i<45;i++) tl.fromTo('#a'+i, {{autoAlpha:0, scale:0.6}}, {{autoAlpha:1, scale:1, duration:0.2}}, 0.02 + i*0.006);
  for (var i=0;i<45;i++) tl.fromTo('#ak'+i, {{autoAlpha:0, scale:0}}, {{autoAlpha:1, scale:1, duration:0.18, ease:'back.out(3)'}}, 0.35 + i*0.018);
  pop('#a-c', {TB:.2f}, 0.5);
  outAll({d5 - 0.12:.2f});
"""))
sfx += [("ting", s5 + 0.35, 0.3), ("ting", s5 + 1.0, 0.3), ("kasir", s5 + TB + 0.1, 0.5)]

# ===== 6. PAKAI SENDIRI (biru) + 7. HAK JUAL ULANG (pink): ganti merek =====
s6, e6 = e5, t("Lihat") - 0.1
d6 = e6 - s6
TU, TA, TN = t("usahamu,") - s6, t("atau") - s6, t("namamu.") - s6
NM = "Rina Apps"
nspans = "".join(f'<span id="m-{i}" style="opacity:0">{c if c != " " else "&nbsp;"}</span>' for i, c in enumerate(NM))
ov = box("m-hb", 120, 12, 430, 110) + tool("m")
scenes["merek"] = (s6, d6, scene("merek", d6, PHONE_CSS + f"""
  #m-in {{ position:absolute; left:190px; top:1150px; width:700px; height:112px; border-radius:28px; background:#fff; display:flex; align-items:center; padding-left:34px;
     border:6px solid {ORANYE}; box-shadow:0 20px 50px rgba(0,0,0,.35); z-index:12; }}
  #m-lb {{ position:absolute; left:190px; top:1085px; color:#fff; font-size:34px; z-index:12; background:{INK}; padding:4px 16px 8px; border-radius:12px; }}
  #m-q {{ color:{INK}; font-size:56px; display:flex; white-space:nowrap; }}
  #m-cur {{ width:4px; height:58px; background:{INK}; margin-left:4px; }}
""", bg(BIRU) + bg(PINK, "bg2", True) + f"""
  <div id="m-hd" class="head f lay">Pakai sendiri untuk usahamu</div>
  <div id="m-lb" class="fm lay">Hak jual ulang: ganti merek</div>
  <div id="m-in" class="lay"><div id="m-q" class="f">{nspans}<i id="m-cur"></i></div></div>
  {phone("m", ["merek-a", "merek-b"], ov)}
  <div id="m-c1" class="chip f lay">Jual lagi <b>atas namamu</b></div>
""", HAND_JS + f"""
  up('#m-hd', 0.02, 30);
  tl.fromTo('#m-ph', {{y:1800}}, {{y:0, duration:0.4, ease:'power3.out'}}, 0.02);
  zoom('#m-zz', 1.15, 390, 734, 0, 0.01);
  hl('#m-hb', {TU - 0.3:.2f});
  tl.to(['#m-hd','#m-hb'], {{autoAlpha:0, duration:0.15}}, {TA - 0.15:.2f});
  tl.fromTo('#bg2', {{autoAlpha:0}}, {{autoAlpha:1, duration:0.35}}, {TA - 0.1:.2f});
  up('#m-lb', {TA:.2f}, 20); tl.fromTo('#m-in', {{autoAlpha:0, scale:0.85}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(1.7)'}}, {TA:.2f});
  handIn('#m-h', 280, 60, {TA + 0.1:.2f}); press('#m-h', '#m-r', 280, 60, {TA + 0.55:.2f});
  tl.to('#m-cur', {{opacity:0, duration:0.01, yoyo:true, repeat:9, repeatDelay:0.25}}, {TA:.2f});
  for (var i=0;i<{len(NM)};i++) tl.set('#m-'+i, {{opacity:1}}, {TA + 0.9:.2f} + i*0.08);
  handOut('#m-h', {TA + 1.0:.2f});
  swap('#m-merek-b', {TN - 0.45:.2f}); hl('#m-hb', {TN - 0.4:.2f});
  tl.fromTo('#m-ph', {{scale:1}}, {{scale:1.04, duration:0.12, yoyo:true, repeat:1, immediateRender:false}}, {TN - 0.45:.2f});
  tl.to(['#m-in','#m-lb'], {{autoAlpha:0, duration:0.15}}, {TN - 0.5:.2f}); chip('#m-c1', {TN - 0.35:.2f});
  outAll({d6 - 0.12:.2f});
"""))
sfx += [("pop", s6 + TU - 0.3, 0.3), ("klik", s6 + TA + 0.7, 0.6), ("ketik", s6 + TA + 0.9, 0.5), ("ting", s6 + TN - 0.4, 0.5)]

# ===== 8. PENUTUP (ungu) =====
s7 = e6
d7 = DUR - s7
TL = t("Lihat") - s7
logo = "".join(ico(s, 100, "display:inline-flex;margin:8px") for s in ["kasir", "laundry", "servis", "stok"])
body = tutup_body(nama="45 Mini Apps", sb="Satu paket", p1="Sekali bayar · tanpa langganan", p2="Sudah termasuk hak jual ulang", ck="Lihat daftar lengkapnya di link")
body = body.replace('<img id="c-logo" class="lay" src="assets/logo.svg">', f'<div id="c-logo" class="lay" style="width:480px;text-align:center">{logo}</div>')
scenes["tutup"] = (s7, d7, scene("tutup", d7, ICO_CSS + TUTUP_CSS + "#c-logo { width:480px !important; height:auto !important; top:200px !important; } #c-ck { font-size:60px; }",
                                 bg(UNGU) + body, tutup_js(d7, 0.35, 0.6, 1.0, TL, TL + 0.3)))
sfx += [("pop", s7 + 0.02, 0.35), ("kasir", s7 + 0.75, 0.6), ("ting", s7 + TL + 0.3, 0.3)]

cw = [w for w in words if e1 - 0.1 <= w["start"] < s7 - 0.1]
cap, ng = captions(cw, DUR, hl=KUNING, fg="#ffffff", bg="rgba(15,23,42,.88)", top=1610)
scenes["caps"] = (0, DUR, cap)
tulis(P, scenes, sfx, DUR, VOD)
print("M3 dur", DUR, "caps", ng, "sfx", len(sfx))
