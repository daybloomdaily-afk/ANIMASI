#!/usr/bin/env python3
"""Iklan v3 L1 "Uangnya ke mana?" (Laundry Beres). HyperFrames, 1080x1920.
Satu frasa VO = satu aksi: kursor tangan mengetuk, kolom disorot, angka terketik, hasil disorot + SFX.
Layar HP = gambar asli per langkah dari rekaman aplikasi + 1 potong rekaman layar asli (nota -> buku kas) kecepatan normal.
Jalankan: python3 gen.py  lalu  npx --yes hyperframes@0.10.39 render"""
import json, os, sys, subprocess
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(os.path.dirname(P)))
from hf_umum import W, H, Kata, scene, captions

words = json.load(open(os.path.join(P, "assets/words.json")))
t = Kata(words).t
VO_DUR = round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                              os.path.join(P, "assets/vo.wav")])) - 0.01, 2)
DUR = round(VO_DUR + 1.5, 2)

INK, KUNING, ORANYE = "#0f172a", "#fde047", "#f97316"
BIRU, TOSKA, KNG, UNGU, PINK = ("#1e3a8a", "#3b82f6"), ("#115e59", "#14b8a6"), ("#d97706", "#fbbf24"), ("#4c1d95", "#8b5cf6"), ("#9d174d", "#ec4899")

# ---------- HP: layar asli 780x1688 diskala ke lebar 540 ----------
SW, SH = 540, round(540 * 1688 / 780)          # 540 x 1169
K = SW / 780
PX, PY = (W - SW) // 2, 300                     # posisi layar di kanvas
PHONE_CSS = f"""
  .ph {{ position:absolute; left:{PX - 16}px; top:{PY - 16}px; width:{SW + 32}px; height:{SH + 32}px; border-radius:62px; background:#0b1220;
     box-shadow:0 40px 90px rgba(0,0,0,.45); }}
  .scr {{ position:absolute; left:16px; top:16px; width:{SW}px; height:{SH}px; border-radius:46px; overflow:hidden; background:#fff; }}
  .z {{ position:absolute; left:0; top:0; width:780px; height:1688px; transform-origin:0 0; transform:scale({K:.5f}); }}
  .zz {{ position:absolute; inset:0; transform-origin:0 0; }}
  .zz img {{ position:absolute; left:0; top:0; width:780px; height:1688px; }}
  .box {{ position:absolute; border:9px solid {ORANYE}; border-radius:22px; box-shadow:0 0 0 9999px rgba(15,23,42,0); }}
  .typ {{ position:absolute; font:500 31px Inter, sans-serif; color:#111; display:flex; }}
  .typ span {{ opacity:0; }}
  .hand {{ position:absolute; left:0; top:0; width:150px; height:175px; z-index:9; filter:drop-shadow(0 8px 10px rgba(0,0,0,.35)); }}
  .rip {{ position:absolute; width:120px; height:120px; margin:-60px 0 0 -60px; border-radius:50%; border:8px solid {ORANYE}; z-index:8; }}
  .chip {{ position:absolute; left:0; right:0; margin:auto; width:max-content; background:#fff; color:{INK}; font-size:52px; padding:14px 40px 20px;
     border-radius:999px; box-shadow:0 18px 40px rgba(0,0,0,.3); z-index:12; }}
  .chip b {{ color:{ORANYE}; }}
  .tag {{ position:absolute; right:{PX - 40}px; top:{PY + 40}px; background:{INK}; color:#fff; font:600 30px Poppins; padding:6px 18px 9px; border-radius:14px; z-index:12; }}
  .head {{ position:absolute; left:0; right:0; top:140px; text-align:center; color:#fff; font-size:60px; text-shadow:0 6px 20px rgba(0,0,0,.25); }}
"""
HAND = ('<svg viewBox="0 0 24 28" class="hand lay" id="{id}"><path d="M9 2.5a1.8 1.8 0 0 1 3.6 0V12l5.4 1.2c1.6.4 2.5 1.9 2.1 3.5L18.4 24c-.3 1.1-1.3 1.9-2.5 '
        '1.9H10c-.8 0-1.6-.4-2.1-1L3 18.6a1.9 1.9 0 0 1 2.7-2.6L9 18.6z" fill="#fff" stroke="#0f172a" stroke-width="1.1"/></svg>')
# ujung jari di svg (viewBox 24x28 -> 150x175): x 10.8*6.25, y 0.8*6.25
TIPX, TIPY = 67, 5
HAND_JS = f"""
  function handIn(h, x, y, t){{ tl.fromTo(h, {{autoAlpha:0, x:x-{TIPX}+260, y:y-{TIPY}+300}}, {{autoAlpha:1, x:x-{TIPX}, y:y-{TIPY}, duration:0.45, ease:'power2.out'}}, t); }}
  function handTo(h, x, y, t){{ tl.to(h, {{x:x-{TIPX}, y:y-{TIPY}, duration:0.42, ease:'power2.inOut'}}, t); }}
  function press(h, r, x, y, t){{ tl.to(h, {{scale:0.86, duration:0.08, yoyo:true, repeat:1, transformOrigin:'45% 5%'}}, t);
     tl.set(r, {{left:x, top:y}}, t-0.01);
     tl.fromTo(r, {{autoAlpha:1, scale:0.3}}, {{autoAlpha:0, scale:1.5, duration:0.5, ease:'power2.out'}}, t); }}
  function typeIn(pre, n, t, gap){{ for (var i=0;i<n;i++) tl.set(pre+i, {{opacity:1}}, t + i*(gap||0.07)); }}
  function hl(s, t){{ tl.fromTo(s, {{autoAlpha:0, scale:1.25}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(2)'}}, t); }}
  function zoom(z, s, fx, fy, t, d){{ tl.to(z, {{transformOrigin:'0px 0px', scale:s, x:{SW / 2 / K:.1f} - fx*s, y:{SH / 2 / K:.1f} - fy*s, duration:d||0.6, ease:'power2.inOut'}}, t); }}
"""


def bg_css(c):
    return f"#bg {{ position:absolute; inset:0; background:radial-gradient(ellipse 90% 70% at 50% 38%, {c[1]} 0%, {c[0]} 80%); }}"


def phone(sid, imgs, extra=""):
    im = "".join(f'<img id="{sid}-{n}" src="assets/app/{n}.png"{"" if i == 0 else " class=lay"}>' for i, n in enumerate(imgs))
    return f'<div id="{sid}-ph" class="ph"><div class="scr"><div class="z"><div id="{sid}-zz" class="zz">{im}{extra}</div></div></div></div>'


def typ(id_, x, y, txt):
    return f'<div class="typ" style="left:{x}px;top:{y}px">' + "".join(f'<span id="{id_}{i}">{c}</span>' for i, c in enumerate(txt)) + "</div>"


def box(id_, x1, y1, x2, y2):
    return f'<div id="{id_}" class="box lay" style="left:{x1 - 8}px;top:{y1 - 8}px;width:{x2 - x1 + 16}px;height:{y2 - y1 + 16}px"></div>'


scenes, sfx = {}, []

# ================= 1. HOOK (biru): judul kata per kata, cucian & nota bertambah, uang terbang =================
s1, e1 = 0.0, t("Pakai") - 0.08
ICON = {
    "basket": '<svg viewBox="0 0 64 64"><path d="M8 26h48l-6 28a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3z" fill="#fde047"/><path d="M8 26h48" stroke="#0f172a" stroke-width="4"/>'
              '<path d="M20 26 30 10M44 26 34 10" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M22 34v14M32 34v14M42 34v14" stroke="#b45309" stroke-width="4" stroke-linecap="round"/></svg>',
    "nota": '<svg viewBox="0 0 64 64"><path d="M14 6h36v52l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff"/><path d="M22 20h20M22 30h20M22 40h12" stroke="#3b82f6" stroke-width="4" stroke-linecap="round"/></svg>',
    "dompet": '<svg viewBox="0 0 64 64"><rect x="6" y="16" width="52" height="38" rx="8" fill="#92400e"/><rect x="38" y="28" width="22" height="14" rx="5" fill="#b45309"/><circle cx="46" cy="35" r="3" fill="#fde047"/></svg>',
    "uang": '<svg viewBox="0 0 64 40"><rect x="2" y="2" width="60" height="36" rx="5" fill="#22c55e" stroke="#14532d" stroke-width="3"/><circle cx="32" cy="20" r="9" fill="#bbf7d0"/></svg>',
}
ic = "".join(f'<div id="h-i{i}" class="lay hi" style="left:{x}px;top:{y}px">{ICON["basket" if i % 2 == 0 else "nota"]}</div>'
             for i, (x, y) in enumerate([(150, 640), (380, 600), (610, 640), (840, 600), (265, 820), (725, 820)]))
uang = "".join(f'<div id="h-u{i}" class="lay hu">{ICON["uang"]}</div>' for i in range(4))
T1 = [t("Laundry"), t("ramai"), t("tiap"), t("hari,")]
T2 = [t("tapi"), t("akhir"), t("bulan,"), t("uangnya"), t("ke"), t("mana?")]
scenes["hook"] = (s1, e1 - s1, scene("hook", e1 - s1, bg_css(BIRU) + f"""
  .ttl {{ position:absolute; left:100px; right:100px; text-align:center; color:#fff; }}
  .ttl span {{ display:inline-block; opacity:0; margin:0 10px; }}
  #h-t1 {{ top:330px; font-size:104px; }} #h-t2 {{ top:1020px; font-size:80px; }}
  .y {{ color:{KUNING}; }}
  .hi {{ position:absolute; width:150px; height:150px; }} .hi svg {{ width:100%; height:100%; }}
  #h-dom {{ position:absolute; left:440px; top:1260px; width:200px; height:200px; }} #h-dom svg {{ width:100%; height:100%; }}
  .hu {{ position:absolute; left:470px; top:1300px; width:140px; height:90px; }} .hu svg {{ width:100%; height:100%; }}
  #h-q {{ position:absolute; left:650px; top:1210px; font-size:160px; color:{KUNING}; }}
""", f"""
  <div id="bg"></div>
  <div id="h-t1" class="ttl f"><span id="h-w0">Laundry</span><span id="h-w1" class="y">ramai</span><br><span id="h-w2">tiap</span><span id="h-w3">hari,</span></div>
  {ic}
  <div id="h-t2" class="ttl f"><span id="h-v0">tapi</span><span id="h-v1">akhir</span><span id="h-v2">bulan,</span><br>
     <span id="h-v3" class="y">uangnya</span><span id="h-v4" class="y">ke</span><span id="h-v5" class="y">mana?</span></div>
  {uang}
  <div id="h-dom" class="lay">{ICON["dompet"]}</div>
  <div id="h-q" class="f lay">?</div>
""", f"""
  var T1={json.dumps(T1)}, T2={json.dumps(T2)};
  for (var i=0;i<4;i++) tl.fromTo('#h-w'+i, {{opacity:0, y:50, scale:0.7}}, {{opacity:1, y:0, scale:1, duration:0.28, ease:'back.out(2)'}}, Math.max(0, T1[i]-0.05));
  for (var i=0;i<6;i++) pop('#h-i'+i, 0.25 + i*0.22, 0.3);
  tl.to('.hi', {{y:-12, duration:0.3, yoyo:true, repeat:3, ease:'sine.inOut', stagger:0.05}}, 1.5);
  tl.to('.hi', {{autoAlpha:0.25, duration:0.3}}, {T2[0] - 0.05:.2f});
  for (var i=0;i<6;i++) tl.fromTo('#h-v'+i, {{opacity:0, y:40, scale:0.7}}, {{opacity:1, y:0, scale:1, duration:0.26, ease:'back.out(2)'}}, Math.max(0, T2[i]-0.05));
  pop('#h-dom', {T2[1]:.2f}, 0.4);
  var U=[[-330,-260,-30],[300,-300,25],[-180,-420,-15],[220,-460,40]];
  for (var i=0;i<4;i++) tl.fromTo('#h-u'+i, {{autoAlpha:1, x:0, y:0, rotation:0, scale:0.5}}, {{x:U[i][0], y:U[i][1], rotation:U[i][2]*4, scale:1, duration:0.7, ease:'power2.out'}}, {T2[3]:.2f} + i*0.08);
  tl.to('.hu', {{autoAlpha:0, duration:0.25}}, {T2[3] + 0.75:.2f});
  pop('#h-q', {T2[5] - 0.05:.2f}, 0.3);
  tl.to('#h-q', {{rotation:12, duration:0.12, yoyo:true, repeat:3}}, {T2[5] + 0.3:.2f});
  tl.to('#root > *:not(#bg)', {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {e1 - s1 - 0.22:.2f});
"""))
sfx += [("pop", 0.25 + i * 0.22, 0.35) for i in range(6)] + [("whoosh", T2[3], 0.55)]

# ================= 2. LAUNDRY BERES + nota masuk -> kas tercatat (toska) =================
s2, e2 = e1, t("Listrik,") - 0.05
V0 = t("setiap") - 0.02                     # rekaman layar asli mulai
VM = 1.94                                   # detik di klip nota-kas saat mulai
SIMPAN = V0 + (2.50 - VM)                   # di klip: Simpan nota diketuk 2.50
KAS = V0 + (3.50 - VM)                      # di klip: tab Kas diketuk 3.50
V1 = e2                                     # rekaman selesai
LG = t("Pakai") - s2
scenes["nota"] = (s2, e2 - s2, scene("nota", e2 - s2, bg_css(TOSKA) + PHONE_CSS + f"""
  #n-logo {{ position:absolute; left:0; right:0; top:620px; margin:auto; width:300px; height:300px; z-index:11; }}
  #n-nm {{ position:absolute; left:0; right:0; top:960px; text-align:center; color:#fff; font-size:96px; z-index:11; }}
  #n-hd {{ display:flex; align-items:center; justify-content:center; gap:22px; }}
  #n-hd img {{ width:86px; height:86px; }}
""", f"""
  <div id="bg"></div>
  <div id="n-hd" class="head f lay"><img src="assets/logo.svg">Laundry Beres</div>
  {phone("n", ["cucian"])}
  <img id="n-logo" class="lay" src="assets/logo.svg"><div id="n-nm" class="f lay">Laundry Beres</div>
""", f"""
  tl.fromTo('#n-logo', {{autoAlpha:0, scale:0.3, rotation:-20}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.4, ease:'back.out(1.8)'}}, {LG:.2f});
  up('#n-nm', {LG + 0.25:.2f}, 40);
  tl.to(['#n-logo','#n-nm'], {{autoAlpha:0, scale:0.4, y:-560, duration:0.3, ease:'power2.in'}}, {LG + 0.85:.2f});
  tl.fromTo('#n-hd', {{autoAlpha:0, scale:0.7}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(2)'}}, {LG + 1.15:.2f});
  tl.fromTo('#n-ph', {{y:1800}}, {{y:0, duration:0.5, ease:'power3.out'}}, {LG + 1.0:.2f});
  tl.to('#n-zz', {{y:-160, duration:0.9, ease:'sine.inOut'}}, {LG + 1.4:.2f});
"""))
sfx += [("pop", s2 + LG, 0.5), ("whoosh", s2 + LG + 1.0, 0.35)]

# lapisan di atas rekaman: kursor tangan + sorotan (koordinat = piksel klip 780x1688)
d2o = V1 - V0
scenes["nota-ov"] = (V0, d2o, scene("nota-ov", d2o, PHONE_CSS + """
  .ph { background:transparent; box-shadow:none; } .scr { background:transparent; }
""", f"""
  <div id="o-ph" class="ph"><div class="scr"><div class="z"><div id="o-zz" class="zz">
    {box("o-row", 40, 1400, 740, 1560)}
    <div id="o-r" class="rip lay"></div>{HAND.format(id="o-h")}
  </div></div></div></div>
  <div id="o-chip" class="chip f lay" style="top:{PY + SH - 40}px">Kas <b>+Rp31.500</b> tercatat</div>
""", HAND_JS + f"""
  handIn('#o-h', 390, 1435, {SIMPAN - V0 - 0.5:.2f});
  press('#o-h', '#o-r', 390, 1435, {SIMPAN - V0:.2f});
  handTo('#o-h', 544, 1630, {KAS - V0 - 0.45:.2f});
  press('#o-h', '#o-r', 544, 1630, {KAS - V0:.2f});
  tl.to('#o-h', {{autoAlpha:0, y:'+=200', duration:0.3}}, {KAS - V0 + 0.25:.2f});
  hl('#o-row', {KAS - V0 + 0.3:.2f});
  tl.fromTo('#o-chip', {{autoAlpha:0, y:40, scale:0.7}}, {{autoAlpha:1, y:0, scale:1, duration:0.3, ease:'back.out(2)'}}, {KAS - V0 + 0.35:.2f});
"""))
sfx += [("klik", SIMPAN, 0.7), ("klik", KAS, 0.7), ("kasir", KAS + 0.32, 0.6)]

# ================= 3. listrik, air, sabun -> modal per kilo (kuning -> ungu) =================
s3, e3 = e2, t("Akhir", 12) - 0.08
TL, TA, TS, TD = t("Listrik,"), t("air,"), t("sabun"), t("dihitung")
TM = t("modal") - 0.2
FLD = [("listrik", 54, 1220, 380, 1304, "450000", TL), ("air", 400, 1220, 724, 1304, "150000", TA), ("det", 54, 1390, 380, 1474, "250000", TS)]
CARD = [("Listrik", "#facc15", "M13 2 4 14h7l-1 8 9-12h-7z"), ("Air", "#38bdf8", "M12 2C8 8 5 11 5 15a7 7 0 0 0 14 0c0-4-3-7-7-13z"),
        ("Sabun", "#a78bfa", "M5 9h14v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM9 9V6h6v3M10 3h4")]
cards = "".join(f'<div id="b-c{i}" class="cd f lay" style="left:{60 + i * 330}px"><i style="background:{c}"><svg viewBox="0 0 24 24"><path d="{p}" fill="#fff"/></svg></i>{n}</div>'
                for i, (n, c, p) in enumerate(CARD))
ovl = "".join(box(f"b-f{i}", x1, y1, x2, y2) + typ(f"b-t{i}-", x1 + 24, y1 + 22, v) for i, (_, x1, y1, x2, y2, v, _) in enumerate(FLD))
scenes["biaya"] = (s3, e3 - s3, scene("biaya", e3 - s3, bg_css(KNG) + PHONE_CSS + f"""
  #bg2 {{ position:absolute; inset:0; background:radial-gradient(ellipse 90% 70% at 50% 38%, {UNGU[1]} 0%, {UNGU[0]} 80%); }}
  .cd {{ position:absolute; top:120px; width:300px; height:130px; background:#fff; border-radius:30px; display:flex; align-items:center; gap:16px; padding-left:22px;
     font-size:48px; color:{INK}; box-shadow:0 16px 34px rgba(0,0,0,.25); }}
  .cd i {{ width:76px; height:76px; border-radius:22px; display:flex; align-items:center; justify-content:center; }} .cd svg {{ width:50px; height:50px; }}
  #b-hd {{ top:150px; }}
""", f"""
  <div id="bg"></div><div id="bg2" class="lay"></div>
  {cards}
  <div id="b-hd" class="head f lay">Modal per kilo dihitung otomatis</div>
  {phone("b", ["biaya-kosong", "biaya-hasil"], ovl + box("b-hpp", 54, 508, 380, 652) + '<div id="b-r" class="rip lay"></div>' + HAND.format(id="b-h"))}
  <div id="b-tag" class="tag lay">Angka contoh</div>
  <div id="b-chip" class="chip f lay" style="top:{PY + SH - 40}px">Modal per kg <b>Rp1.885</b></div>
""", HAND_JS + f"""
  tl.fromTo('#b-ph', {{x:900}}, {{x:0, duration:0.35, ease:'power3.out'}}, 0);
  zoom('#b-zz', 1.15, 390, 1300, 0.05, 0.45);
  var F={json.dumps([[x1, y1, x2, y2, len(v), tt - s3] for (_, x1, y1, x2, y2, v, tt) in FLD])};
  handIn('#b-h', (F[0][0]+F[0][2])/2, (F[0][1]+F[0][3])/2, Math.max(0.1, F[0][5]-0.45));
  for (var i=0;i<3;i++) {{
    var cx=(F[i][0]+F[i][2])/2, cy=(F[i][1]+F[i][3])/2, tt=F[i][5];
    if (i>0) handTo('#b-h', cx, cy, tt-0.42);
    press('#b-h', '#b-r', cx, cy, tt);
    pop('#b-c'+i, tt-0.02, 0.5);
    tl.fromTo('#b-f'+i, {{autoAlpha:0}}, {{autoAlpha:1, duration:0.12}}, tt+0.05);
    typeIn('#b-t'+i+'-', F[i][4], tt+0.12, 0.06);
    tl.to('#b-f'+i, {{autoAlpha:0, duration:0.15}}, tt+0.6);
  }}
  // dihitung jadi modal per kilo
  tl.to('#b-h', {{autoAlpha:0, duration:0.2}}, {TD - s3 - 0.1:.2f});
  tl.fromTo('#bg2', {{autoAlpha:0}}, {{autoAlpha:1, duration:0.35}}, {TD - s3 - 0.05:.2f});
  tl.to('.cd', {{autoAlpha:0, y:-80, duration:0.25, stagger:0.05, ease:'power2.in'}}, {TD - s3 - 0.05:.2f});
  up('#b-hd', {TD - s3 + 0.25:.2f}, 30);
  zoom('#b-zz', 1, 390, 844, {TD - s3:.2f}, 0.35);
  tl.to('.typ', {{autoAlpha:0, duration:0.1}}, {TD - s3 + 0.2:.2f});
  tl.fromTo('#b-biaya-hasil', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.4, ease:'power2.out'}}, {TD - s3 + 0.2:.2f});
  zoom('#b-zz', 1.9, 217, 600, {TD - s3 + 0.55:.2f}, 0.5);
  hl('#b-hpp', {TM - s3:.2f});
  pop('#b-tag', {TM - s3 + 0.1:.2f}, 0.6);
  tl.fromTo('#b-chip', {{autoAlpha:0, y:40, scale:0.7}}, {{autoAlpha:1, y:0, scale:1, duration:0.3, ease:'back.out(2)'}}, {TM - s3 + 0.15:.2f});
  tl.to('#root > *:not(#bg):not(#bg2)', {{autoAlpha:0, duration:0.15}}, {e3 - s3 - 0.15:.2f});
"""))
for (_, *_r, v, tt) in FLD:
    sfx += [("klik", tt, 0.6), ("ketik", tt + 0.12, 0.45), ("pop", tt - 0.02, 0.25)]
sfx += [("ting", TM, 0.5)]

# ================= 4. akhir bulan, laba bersih kelihatan (pink) =================
s4, e4 = e3, t("Lengkap") - 0.08
TB, TLB = t("Akhir", 12), t("laba")
scenes["laba"] = (s4, e4 - s4, scene("laba", e4 - s4, bg_css(PINK) + PHONE_CSS, f"""
  <div id="bg"></div>
  <div id="l-hd" class="head f lay">Laba bersih tiap bulan</div>
  {phone("l", ["laba-des", "laba-nov"], box("l-bl", 54, 244, 724, 330) + box("l-lb", 400, 508, 724, 652) + '<div id="l-r" class="rip lay"></div>' + HAND.format(id="l-h"))}
  <div id="l-tag" class="tag lay">Angka contoh</div>
  <div id="l-chip" class="chip f lay" style="top:{PY + SH - 40}px">Laba bersih <b id="l-n">Rp0</b></div>
""", HAND_JS + f"""
  up('#l-hd', 0.05, 30);
  zoom('#l-zz', 1.15, 390, 740, 0, 0.01);
  handIn('#l-h', 400, 287, 0.0);
  press('#l-h', '#l-r', 400, 287, {TB - s4 + 0.35:.2f});
  hl('#l-bl', {TB - s4 + 0.35:.2f});
  tl.set('#l-laba-nov', {{autoAlpha:1}}, {TB - s4 + 0.6:.2f});
  tl.to(['#l-bl','#l-h'], {{autoAlpha:0, duration:0.2}}, {TB - s4 + 0.75:.2f});
  zoom('#l-zz', 1.7, 562, 580, {TLB - s4 - 0.35:.2f}, 0.5);
  hl('#l-lb', {TLB - s4 + 0.1:.2f});
  pop('#l-tag', {TLB - s4 + 0.1:.2f}, 0.6);
  tl.fromTo('#l-chip', {{autoAlpha:0, y:40, scale:0.7}}, {{autoAlpha:1, y:0, scale:1, duration:0.3, ease:'back.out(2)'}}, {TLB - s4 + 0.1:.2f});
  var o={{v:0}};
  tl.to(o, {{v:1584770, duration:0.9, ease:'power2.out', onUpdate:function(){{ document.getElementById('l-n').textContent='Rp'+Math.round(o.v).toLocaleString('de-DE'); }}}}, {TLB - s4 + 0.2:.2f});
  tl.to('#root > *:not(#bg)', {{autoAlpha:0, duration:0.2}}, {e4 - s4 - 0.2:.2f});
"""))
sfx += [("klik", TB + 0.35, 0.6), ("kasir", TLB + 0.15, 0.55), ("ting", TLB + 1.1, 0.35)]

# ================= 5. berapa kilo lagi supaya balik modal (biru) =================
s5, e5 = e4, t("Sekali") - 0.1
TK, TBM = t("kilo", 15), t("balik")
scenes["impas"] = (s5, e5 - s5, scene("impas", e5 - s5, bg_css(("#1d4ed8", "#60a5fa")) + PHONE_CSS + f"""
  #i-big {{ position:absolute; left:0; right:0; top:{PY + SH - 120}px; margin:auto; width:max-content; background:{KUNING}; color:{INK}; border-radius:40px;
     padding:16px 50px 26px; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,.35); z-index:12; }}
  #i-big .a {{ font-size:46px; }} #i-big .n {{ font-size:120px; line-height:1; }}
""", f"""
  <div id="bg"></div>
  <div id="i-hd" class="head f lay">Kapan balik modal?</div>
  {phone("i", ["impas-a", "impas-b"], box("i-bx", 36, 836, 744, 944))}
  <div id="i-big" class="f lay"><div class="a">Perlu</div><div class="n"><span id="i-n">38</span> kg</div><div class="a">lagi bulan ini</div></div>
""", HAND_JS + f"""
  up('#i-hd', 0.05, 30);
  zoom('#i-zz', 1.15, 390, 860, 0.15, 0.6);
  tl.set('#i-impas-b', {{autoAlpha:1}}, {TK - s5 - 0.45:.2f});
  hl('#i-bx', {TK - s5 - 0.3:.2f});
  tl.fromTo('#i-big', {{autoAlpha:0, scale:0.4}}, {{autoAlpha:1, scale:1, duration:0.4, ease:'back.out(1.8)'}}, {TK - s5:.2f});
  tl.fromTo('#i-n', {{scale:1}}, {{scale:1.25, duration:0.15, yoyo:true, repeat:1}}, {TBM - s5:.2f});
  tl.to('#root > *:not(#bg)', {{autoAlpha:0, duration:0.2}}, {e5 - s5 - 0.2:.2f});
"""))
sfx += [("ting", TK, 0.5), ("pop", TBM, 0.3)]

# ================= 6. PENUTUP (ungu): sekali bayar, Rp99.000, cek di link =================
s6 = e5
d6 = DUR - s6
TSB, TBY, TTL, TCK = t("Sekali") - s6, t("bayar,") - s6, t("tanpa") - s6, t("Cek") - s6
scenes["tutup"] = (s6, d6, scene("tutup", d6, bg_css(UNGU) + f"""
  #c-logo {{ position:absolute; left:0; right:0; margin:auto; top:250px; width:220px; height:220px; }}
  #c-nm {{ position:absolute; left:0; right:0; top:500px; text-align:center; color:#fff; font-size:96px; }}
  #c-sb {{ position:absolute; left:0; right:0; top:660px; text-align:center; color:#fff; font-size:64px; }}
  #c-hg {{ position:absolute; left:0; right:0; margin:auto; top:770px; width:max-content; background:{KUNING}; color:{INK}; font-size:150px; padding:10px 60px 26px;
     border-radius:44px; box-shadow:0 26px 60px rgba(0,0,0,.4); }}
  .pl {{ position:absolute; left:0; right:0; margin:auto; width:max-content; background:#fff; color:{INK}; font-size:46px; padding:12px 36px 18px; border-radius:999px; }}
  #c-p1 {{ top:1010px; }} #c-p2 {{ top:1110px; font-size:38px; background:rgba(255,255,255,.18); color:#fff; }}
  #c-ck {{ position:absolute; left:0; right:0; top:1290px; text-align:center; color:{KUNING}; font-size:84px; }}
  #c-ar {{ position:absolute; left:0; right:0; margin:auto; top:1410px; width:120px; height:120px; }}
""", f"""
  <div id="bg"></div>
  <img id="c-logo" class="lay" src="assets/logo.svg">
  <div id="c-nm" class="f lay">Laundry Beres</div>
  <div id="c-sb" class="fm lay">Sekali bayar</div>
  <div id="c-hg" class="f lay">Rp99.000</div>
  <div id="c-p1" class="pl f lay">Tanpa langganan</div>
  <div id="c-p2" class="pl fm lay">Harga perkenalan · 100 pembeli pertama</div>
  <div id="c-ck" class="f lay">Cek di link</div>
  <svg id="c-ar" class="lay" viewBox="0 0 24 24"><path d="M12 3v15M5 12l7 7 7-7" stroke="{KUNING}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
""", f"""
  pop('#c-logo', 0.02, 0.3); up('#c-nm', 0.15, 40);
  up('#c-sb', {TSB:.2f}, 30);
  tl.fromTo('#c-hg', {{autoAlpha:0, scale:1.6}}, {{autoAlpha:1, scale:1, duration:0.25, ease:'power4.in'}}, {TBY:.2f});
  pop('#c-p1', {TTL:.2f}, 0.6);
  up('#c-p2', {TTL + 0.6:.2f}, 30);
  pop('#c-ck', {TCK - 0.05:.2f}, 0.6);
  pop('#c-ar', {TCK + 0.2:.2f}, 0.5);
  tl.to('#c-ar', {{y:30, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut'}}, {TCK + 0.55:.2f});
"""))
sfx += [("pop", s6 + 0.02, 0.4), ("kasir", s6 + TBY + 0.2, 0.6), ("pop", s6 + TTL, 0.3), ("ting", s6 + TCK, 0.35)]

# ================= takarir karaoke (setelah judul pembuka, sebelum penutup) =================
cw = [w for w in words if e1 - 0.1 <= w["start"] < s6 - 0.1]
cap, ng = captions(cw, DUR, hl=KUNING, fg="#ffffff", bg="rgba(15,23,42,.88)", top=1610)
scenes["caps"] = (0, DUR, cap)

# ================= tulis index.html =================
SD = {"klik": (0.34, 0.035), "ketik": (0.78, 0.11), "ting": (1.20, 0.07), "kasir": (1.15, 0.07), "pop": (1.18, 0.29), "whoosh": (1.27, 0.16)}
Z = {"caps": 30, "nota-ov": 20}
hosts = "\n".join(
    f'      <div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{st:.3f}" data-duration="{du:.3f}" '
    f'data-track-index="{3 if sid == "caps" else 2}" data-track-kind="{"captions" if sid == "caps" else "graphics"}" data-width="{W}" data-height="{H}" '
    f'style="z-index:{Z.get(sid, 10)}"></div>' for sid, (st, du, _) in scenes.items())
rows = []
for i, (n, tt, v) in enumerate(sorted(sfx, key=lambda x: x[1])):
    d, off = SD[n]
    rows.append(f'      <audio id="sfx{i}" class="clip" src="assets/sfx/{n}.mp3" data-start="{max(0.0, tt - off):.3f}" data-duration="{d}" '
                f'data-volume="{v}" data-track-index="{6 + i}"></audio>')
video = (f'      <div id="rek" style="position:absolute;left:{PX}px;top:{PY}px;width:{SW}px;height:{SH}px;border-radius:46px;overflow:hidden;z-index:15">\n'
         f'        <video id="v1" class="clip" src="assets/klip/nota-kas.mp4" data-start="{V0:.3f}" data-duration="{V1 - V0:.3f}" data-media-start="{VM}" '
         f'data-track-index="0" data-has-audio="false" data-volume="0" muted playsinline style="width:{SW}px;height:{SH}px;display:block"></video>\n      </div>')
index = f"""<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {{ margin:0; padding:0; box-sizing:border-box; }}
      html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:{INK}; }}
      #root {{ position:relative; width:{W}px; height:{H}px; overflow:hidden; background:{INK}; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="{W}" data-height="{H}">
{hosts}
{video}
      <audio id="vo" class="clip" src="assets/vo.wav" data-start="0" data-duration="{VO_DUR}" data-volume="1" data-track-index="4"></audio>
      <audio id="musik" class="clip" src="assets/musik.mp3" data-start="0" data-duration="{DUR}" data-volume="0.08" data-fade-in="0.3" data-fade-out="1.0" data-track-index="5"></audio>
{chr(10).join(rows)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
os.makedirs(os.path.join(P, "compositions"), exist_ok=True)
open(os.path.join(P, "index.html"), "w").write(index)
for sid, (_, _, html) in scenes.items():
    open(os.path.join(P, f"compositions/{sid}.html"), "w").write(html)
print("L1 dur", DUR, "scenes", list(scenes), "caption groups", ng, "sfx", len(sfx))
print("video", round(V0, 2), "->", round(V1, 2), "simpan", round(SIMPAN, 2), "kas", round(KAS, 2))
