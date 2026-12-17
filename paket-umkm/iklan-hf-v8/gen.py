#!/usr/bin/env python3
"""V8 "Satu Hari di Toko" — jam pagi→malam, layar app asli, VO ElevenLabs (Aya), subtitle karaoke. Jalankan: python3 gen.py"""
import json, os, sys, subprocess
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from hf_umum import W, H, Kata, scene, captions, tulis

BG, MUS, KRM, INK, BIR = "#14213d", "#f2b632", "#fdf8ec", "#0b1a33", "#2b4a8a"
words = json.load(open(os.path.join(P, "assets/words.json")))
for w in words:  # perbaiki salah dengar whisper untuk subtitle
    w["text"] = {"mutang,": "ngutang,", "tagi,": "tagih,"}.get(w["text"], w["text"])
K = Kata(words)
t = K.t
VO_DUR = round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                              os.path.join(P, "assets/vo.wav")])) - 0.01, 2)
DUR = round(VO_DUR + 0.8, 2)
ikon = {d["slug"]: d for d in json.load(open(os.path.join(P, "assets/ikon/ikon.json")))}
SL = list(ikon)

def ico(slug, size, extra=""):
    d = ikon[slug]
    return (f'<div class="ico" style="width:{size}px;height:{size}px;border-radius:{size*0.26:.0f}px;'
            f'background:linear-gradient(140deg,{d["u1"]},{d["u2"]});{extra}"><img src="assets/ikon/{slug}.svg" '
            f'style="width:{size*0.62:.0f}px;height:{size*0.62:.0f}px"></div>')

ICO_CSS = ".ico { display:flex; align-items:center; justify-content:center; box-shadow:0 8px 20px rgba(0,0,0,.25); }"
CHK = lambda s, c=INK: f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>'
scenes = {}

# ---------- 1. SATU HARI: 07.00 → 12.00 → 16.00 → 21.00 ----------
e1 = t("satu") - 0.1
J12, J16, J21 = t("jam", 6), t("jam", 10), t("jam", 15)
SC = 440 / 780  # skala screenshot (lebar asli 780) ke layar HP
def ring(x1, y1, x2, y2, dy=0):
    return f"left:{x1*SC-8:.0f}px;top:{y1*SC-8+dy:.0f}px;width:{(x2-x1)*SC+16:.0f}px;height:{(y2-y1)*SC+16:.0f}px"
SCR = [("kasir", "hari-kasir.png", t("kasir")), ("nota", "hari-nota.png", t("struknya")), ("stok", "hari-stok.png", t("gula")),
       ("utang", "hari-utang.png", t("langganan")), ("kas", "hari-kas.png", t("buku"))]
RING = [("nota", ring(30, 993, 465, 1088, -80), t("WhatsApp,") - 0.2), ("stok", ring(400, 228, 751, 377), t("tanda,") - 0.2),
        ("utang", ring(402, 526, 753, 675), t("tagih,") - 0.2), ("kas", ring(26, 225, 753, 418), t("saldo") - 0.1)]
CHIP = [("Struk ke WhatsApp", t("struknya") + 0.1, J12), ("Stok menipis", t("tanda,") - 0.2, J16),
        ("Utang tercatat", t("catet") - 0.1, J21), ("Saldo kelihatan", t("saldo") - 0.1, e1)]
screens = "".join(f'<img id="h-s{i}" class="scr lay" src="assets/app/{f}"' + (' style="top:-80px"' if f == "hari-nota.png" else '') + '>' for i, (_, f, _) in enumerate(SCR))
rings = "".join(f'<div id="h-r{i}" class="ring lay" style="{st}"></div>' for i, (_, st, _) in enumerate(RING))
chips = "".join(f'<div id="h-c{i}" class="chip f lay">{n}</div>' for i, (n, _, _) in enumerate(CHIP))
JAM = [("07.00", 0), ("12.00", J12), ("16.00", J16), ("21.00", J21)]
jams = "".join(f'<span id="h-j{i}" class="jm">{n}</span>' for i, (n, _) in enumerate(JAM))
PERSON = f'<svg width="150" height="260" viewBox="0 0 150 260"><circle cx="75" cy="48" r="40" fill="{INK}"/><path d="M10 260v-90a65 65 0 0 1 130 0v90z" fill="{INK}"/></svg>'
scenes["hari"] = (0, e1 + 0.3, scene("hari", e1 + 0.3, f"""
  #sky {{ position:absolute; inset:0; background:#4a90c9; }}
  #sun {{ position:absolute; left:150px; top:320px; width:110px; height:110px; border-radius:50%; background:{MUS}; box-shadow:0 0 60px rgba(242,182,50,.6); }}
  #moon {{ position:absolute; left:150px; top:320px; width:110px; height:110px; border-radius:50%; box-shadow:-26px 10px 0 0 {KRM}; }}
  #h-clk {{ position:absolute; left:0; right:0; margin:auto; top:300px; width:300px; height:110px; border-radius:55px; background:{INK}; overflow:hidden; border:5px solid {MUS};
     box-shadow:0 16px 40px rgba(0,0,0,.35); }}
  .jm {{ position:absolute; left:0; right:0; top:0; line-height:110px; text-align:center; color:{MUS}; font-family:Poppins; font-weight:800; font-size:72px; }}
  #shop {{ position:absolute; left:140px; top:470px; width:800px; height:600px; }}
  #awn {{ position:absolute; left:-20px; top:0; width:840px; height:80px; border-radius:16px;
     background:repeating-linear-gradient(90deg,#d64545 0 70px,{KRM} 70px 140px); box-shadow:0 10px 24px rgba(0,0,0,.3); }}
  #s-in {{ position:absolute; left:20px; top:80px; width:760px; height:520px; background:#ffd98a; overflow:hidden; }}
  #s-shelf1, #s-shelf2 {{ position:absolute; left:40px; width:680px; height:16px; background:#b7793f; border-radius:8px; }}
  #s-shelf1 {{ top:150px; }} #s-shelf2 {{ top:320px; }}
  .box {{ position:absolute; width:90px; height:90px; border-radius:12px; }}
  #shut {{ position:absolute; left:0; top:0; width:760px; height:520px;
     background:repeating-linear-gradient(180deg,#a7b0bd 0 34px,#8c96a5 34px 40px); }}
  #cust {{ position:absolute; left:470px; top:760px; }}
  #h-ph {{ position:absolute; left:302px; top:440px; width:476px; height:636px; border-radius:56px; background:{INK}; box-shadow:0 40px 90px rgba(0,0,0,.5); }}
  #h-in {{ position:absolute; left:18px; top:18px; width:440px; height:600px; border-radius:40px; overflow:hidden; background:#fff; }}
  .scr {{ position:absolute; left:0; top:0; width:440px; }}
  .ring {{ position:absolute; border:6px solid {MUS}; border-radius:18px; box-shadow:0 0 0 9999px rgba(11,26,51,.45); }}
  .chip {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:990px; z-index:5; background:{MUS}; color:{INK}; font-size:50px;
     padding:8px 34px 14px; border-radius:40px; box-shadow:0 14px 34px rgba(0,0,0,.35); }}
""", f"""
  <div id="sky"></div>
  <div id="sun"></div><div id="moon" class="lay"></div>
  <div id="shop" class="lay"><div id="awn"></div>
    <div id="s-in"><div id="s-shelf1"></div><div id="s-shelf2"></div>
      <div class="box" style="left:80px;top:60px;background:#e85d3f"></div><div class="box" style="left:200px;top:60px;background:#3f8ee8"></div>
      <div class="box" style="left:520px;top:60px;background:#3fbf7f"></div><div class="box" style="left:120px;top:230px;background:#f2b632"></div>
      <div class="box" style="left:560px;top:230px;background:#a35ee8"></div>
      <div id="shut"></div></div></div>
  <div id="cust" class="lay">{PERSON}</div>
  <div id="h-ph" class="lay"><div id="h-in">{screens}{rings}</div></div>
  {chips}
  <div id="h-clk">{jams}</div>
""", f"""
  // langit & matahari ikut jam
  tl.set('#moon', {{autoAlpha:0}}, 0);
  tl.fromTo('#sun', {{y:120}}, {{y:0, duration:0.8, ease:'power2.out'}}, 0);
  tl.to('#sky', {{backgroundColor:'#3fa7d6', duration:0.5}}, {J12:.2f});
  tl.to('#sun', {{x:620, y:-10, scale:1.15, duration:0.6, ease:'power2.inOut'}}, {J12:.2f});
  tl.to('#sky', {{backgroundColor:'#e2733a', duration:0.5}}, {J16:.2f});
  tl.to('#sun', {{x:620, y:40, backgroundColor:'#ff9f43', duration:0.6, ease:'power2.inOut'}}, {J16:.2f});
  tl.to('#sky', {{backgroundColor:'{BG}', duration:0.5}}, {J21:.2f});
  tl.to('#sun', {{autoAlpha:0, y:300, duration:0.4}}, {J21:.2f});
  tl.fromTo('#moon', {{autoAlpha:0, x:620, y:120}}, {{autoAlpha:1, y:0, duration:0.5, ease:'power2.out'}}, {J21 + 0.15:.2f});
  // jam berganti
  tl.fromTo('#h-clk', {{autoAlpha:1, scale:0.85}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(1.7)'}}, 0);
  var J=[{",".join(f"{j:.2f}" for _, j in JAM)}];
  for (var i=1;i<4;i++) {{
    tl.fromTo('#h-j'+i, {{yPercent:100, autoAlpha:1}}, {{yPercent:0, duration:0.25, ease:'power3.out', immediateRender:false}}, J[i]);
    tl.to('#h-j'+(i-1), {{yPercent:-100, autoAlpha:0, duration:0.25, ease:'power3.out'}}, J[i]);
  }}
  tl.set(['#h-j1','#h-j2','#h-j3'], {{yPercent:100, autoAlpha:0}}, 0);
  // toko buka, pembeli datang
  tl.fromTo('#shop', {{autoAlpha:1, y:30}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, 0);
  tl.to('#shut', {{yPercent:-100, duration:0.45, ease:'power2.inOut'}}, {t("buka,") - 0.1:.2f});
  tl.fromTo('#cust', {{autoAlpha:0, x:300}}, {{autoAlpha:1, x:0, duration:0.4, ease:'power2.out'}}, {t("pembeli") - 0.05:.2f});
  tl.to('#cust', {{autoAlpha:0, x:-120, duration:0.2}}, {t("kasir") - 0.25:.2f});
  // HP + layar app asli
  tl.fromTo('#h-ph', {{autoAlpha:0, y:260, rotation:5}}, {{autoAlpha:1, y:0, rotation:0, duration:0.35, ease:'power3.out'}}, {t("kasir") - 0.2:.2f});
  var T=[{",".join(f"{s:.2f}" for _, _, s in SCR)}];
  for (var i=0;i<5;i++) tl.fromTo('#h-s'+i, {{autoAlpha:0, x:120}}, {{autoAlpha:1, x:0, duration:0.2, ease:'power2.out'}}, T[i]-0.1);
  for (var i=0;i<4;i++) tl.set('#h-s'+i, {{autoAlpha:0}}, T[i+1]+0.12);
  var R=[{",".join(f"{s:.2f}" for _, _, s in RING)}], RE=[{",".join(f"{SCR[i+2][2] - 0.12 if i < 3 else e1:.2f}" for i in range(4))}];
  for (var i=0;i<4;i++) {{
    tl.fromTo('#h-r'+i, {{autoAlpha:0, scale:1.25}}, {{autoAlpha:1, scale:1, duration:0.25, ease:'back.out(2)'}}, R[i]);
    if (i<3) tl.to('#h-r'+i, {{autoAlpha:0, duration:0.1}}, RE[i]);
  }}
  var C=[{",".join(f"{s:.2f}" for _, s, _ in CHIP)}], CE=[{",".join(f"{e - 0.12:.2f}" for _, _, e in CHIP[:3])}];
  for (var i=0;i<4;i++) {{
    tl.fromTo('#h-c'+i, {{autoAlpha:0, y:40, scale:0.8}}, {{autoAlpha:1, y:0, scale:1, duration:0.25, ease:'back.out(2)'}}, C[i]);
    if (i<3) tl.to('#h-c'+i, {{autoAlpha:0, duration:0.1}}, CE[i]);
  }}
  // toko tutup (rolling door turun di belakang HP)
  tl.to('#shut', {{yPercent:0, duration:0.45, ease:'power2.inOut'}}, {t("tutup,") - 0.1:.2f});
  tl.to(['#h-ph','#h-c3','#shop','#h-clk','#moon'], {{autoAlpha:0, y:-60, duration:0.22, ease:'power2.in'}}, {e1 - 0.22:.2f});
"""))

# ---------- 2. SATU HP, SEMUA BERES + dipakai berbagai usaha ----------
s2, e2 = e1, t("Ada") - 0.1
USAHA = [("kasir", "Warung"), ("laundry", "Laundry"), ("kos", "Kos"), ("catering", "Catering"), ("servis", "Servis"), ("jahit", "Jahit")]
grid = "".join(f'<div id="u-{i}" class="us lay" style="left:{130 + (i % 3) * 280}px;top:{380 + (i // 3) * 330}px">{ico(s, 170)}<span class="f">{n}</span></div>'
               for i, (s, n) in enumerate(USAHA))
U0 = t("aplikasi", 22)
scenes["beres"] = (s2, e2 - s2, scene("beres", e2 - s2, ICO_CSS + f"""
  #b-1 {{ position:absolute; top:400px; color:{KRM}; font-size:170px; }}
  #b-2 {{ position:absolute; top:640px; left:0; right:0; margin:auto; width:max-content; display:flex; align-items:center; gap:24px; }}
  #b-2 .ck {{ width:110px; height:110px; border-radius:55px; background:{MUS}; display:flex; align-items:center; justify-content:center; }}
  #b-2 span {{ color:{MUS}; font-size:90px; }}
  .us {{ position:absolute; width:260px; display:flex; flex-direction:column; align-items:center; gap:16px; }}
  .us span {{ color:{KRM}; font-size:44px; }}
""", f"""
  <div id="b-1" class="f c lay">1 HP.</div>
  <div id="b-2" class="lay"><div class="ck">{CHK(70)}</div><span class="f">Semua beres.</span></div>
  {grid}
""", f"""
  slam('#b-1', {t("satu") - s2 - 0.05:.2f});
  pop('#b-2', {t("semua") - s2 - 0.05:.2f}, 0.5);
  tl.to(['#b-1','#b-2'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {U0 - s2 - 0.22:.2f});
  for (var i=0;i<6;i++) pop('#u-'+i, {U0 - s2:.2f} + i*0.38, 0.4);
  tl.to({[f"#u-{i}" for i in range(6)]}, {{autoAlpha:0, scale:0.8, duration:0.2, ease:'power2.in'}}, {e2 - s2 - 0.22:.2f});
"""))

# ---------- 3. ADA 45: pakai sendiri / jual dengan brand sendiri ----------
s3, e3 = e2, t("Sembilan") - 0.1
G = "".join(f'<div id="g-{i}" class="gi lay" style="left:{150 + (i % 9) * 88}px;top:{320 + (i // 9) * 88}px">{ico(SL[i], 76)}</div>' for i in range(45))
D0 = t("dengan")
scenes["ada45"] = (s3, e3 - s3, scene("ada45", e3 - s3, ICO_CSS + f"""
  .gi {{ position:absolute; }}
  .pl {{ position:absolute; left:0; right:0; margin:auto; width:max-content; display:flex; align-items:center; gap:22px; padding:12px 40px 12px 14px; border-radius:60px; }}
  .pl .ck {{ width:84px; height:84px; border-radius:42px; display:flex; align-items:center; justify-content:center; flex:none; }}
  .pl span {{ font-size:48px; white-space:nowrap; }}
  #a-1 {{ top:820px; background:{BIR}; }} #a-1 .ck {{ background:{MUS}; }} #a-1 span {{ color:{KRM}; }}
  #a-2 {{ top:950px; background:{MUS}; }} #a-2 .ck {{ background:{INK}; }} #a-2 span {{ color:{INK}; }}
  #a-ph {{ position:absolute; left:332px; top:320px; width:416px; height:740px; border-radius:52px; background:{INK}; box-shadow:0 40px 90px rgba(0,0,0,.5); }}
  #a-in {{ position:absolute; left:18px; top:18px; width:380px; height:704px; border-radius:36px; overflow:hidden; background:#0b1d22; }}
  #a-in img {{ position:absolute; left:0; top:0; width:380px; }}
  #a-ok {{ position:absolute; left:690px; top:300px; width:130px; height:130px; border-radius:65px; background:{MUS}; display:flex; align-items:center; justify-content:center;
     box-shadow:0 16px 40px rgba(0,0,0,.35); }}
""", f"""
  {G}
  <div id="a-1" class="pl lay"><div class="ck">{CHK(54)}</div><span class="f">Pakai sendiri buat usahamu</span></div>
  <div id="a-2" class="pl lay"><div class="ck">{CHK(54, MUS)}</div><span class="f">Jual jadi produk digitalmu</span></div>
  <div id="a-ph" class="lay"><div id="a-in"><img src="assets/app/sesudah-depan.png"></div></div>
  <div id="a-ok" class="lay">{CHK(80)}</div>
""", f"""
  for (var i=0;i<45;i++) tl.fromTo('#g-'+i, {{autoAlpha:0, scale:0.3}}, {{autoAlpha:1, scale:1, duration:0.22, ease:'back.out(2)'}}, {t("Ada") - s3:.2f} + i*0.028);
  tl.fromTo('#a-1', {{autoAlpha:0, x:-200}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.6)'}}, {t("pakai") - s3 - 0.1:.2f});
  tl.fromTo('#a-2', {{autoAlpha:0, x:200}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.6)'}}, {t("jual") - s3 - 0.1:.2f});
  tl.to('.gi, #a-1, #a-2', {{autoAlpha:0, y:-60, duration:0.22, ease:'power2.in'}}, {D0 - s3 - 0.25:.2f});
  tl.fromTo('#a-ph', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, {D0 - s3:.2f});
  pop('#a-ok', {t("sendiri.", 33.5) - s3 - 0.05:.2f}, 0.3);
  tl.to(['#a-ph','#a-ok'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {e3 - s3 - 0.22:.2f});
"""))

# ---------- 4. HARGA + CTA ----------
s4 = e3
d4 = DUR - s4
scenes["harga"] = (s4, d4, scene("harga", d4, f"""
  .tag {{ position:absolute; width:600px; height:290px; background:{MUS}; border-radius:36px; box-shadow:0 30px 60px rgba(0,0,0,.35);
     display:flex; align-items:center; justify-content:center; }}
  .tag .hole {{ position:absolute; left:40px; top:50%; width:46px; height:46px; margin-top:-23px; border-radius:50%; background:{BG}; }}
  .tag .tp {{ color:{INK}; font-size:108px; margin-left:56px; white-space:nowrap; }}
  #p-tag {{ left:240px; top:330px; }}
  #p-c1 {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:680px; background:{BIR}; color:{KRM}; font-size:50px; padding:12px 40px 18px; border-radius:40px; }}
  #p-btn {{ position:absolute; left:240px; top:840px; width:600px; height:140px; border-radius:70px; background:{MUS}; color:{INK}; font-size:58px;
     display:flex; align-items:center; justify-content:center; box-shadow:0 20px 50px rgba(0,0,0,.35); }}
  #p-hand {{ position:absolute; left:640px; top:920px; }}
""", f"""
  <div id="p-tag" class="tag lay"><div class="hole"></div><div class="tp f">Rp99.000</div></div>
  <div id="p-c1" class="f lay">sekali bayar</div>
  <div id="p-btn" class="f lay">Pesan Sekarang</div>
  <svg id="p-hand" class="lay" width="120" height="140" viewBox="0 0 24 28"><path d="M9 2.5a1.8 1.8 0 0 1 3.6 0V12l5.4 1.2c1.6.4 2.5 1.9 2.1 3.5L18.4 24c-.3 1.1-1.3 1.9-2.5 1.9H10c-.8 0-1.6-.4-2.1-1L3 18.6a1.9 1.9 0 0 1 2.7-2.6L9 18.6z" fill="#fff" stroke="{INK}" stroke-width="1.2"/></svg>
""", f"""
  tl.fromTo('#p-tag', {{autoAlpha:0, scale:0.5, rotation:-10}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.4, ease:'back.out(1.6)'}}, 0);
  up('#p-c1', {t("sekali") - s4 - 0.1:.2f}, 40);
  pop('#p-btn', {t("ketuk") - s4 - 0.15:.2f}, 0.6);
  tl.fromTo('#p-hand', {{autoAlpha:0, x:80, y:80}}, {{autoAlpha:1, x:0, y:0, duration:0.25, ease:'power2.out'}}, {t("pesan") - s4:.2f});
  tl.to('#p-btn', {{scale:0.94, duration:0.1, yoyo:true, repeat:1}}, {t("sekarang.") - s4:.2f});
  tl.to('#p-btn', {{scale:1.05, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut'}}, {t("sekarang.") - s4 + 0.3:.2f});
"""))

# ---------- SUBTITLE ----------
cap, ng = captions(words, DUR, hl=MUS, fg="#ffffff", bg="rgba(11,26,51,.92)", top=1120)
scenes["caps"] = (0, DUR, cap)

# ---------- SFX ----------
sfx = [("W1", 0.05, 0.4), ("W4", t("buka,") - 0.1, 0.45), ("K1", t("pembeli"), 0.4), ("W1", t("kasir") - 0.2, 0.4),
       ("P2", t("struknya"), 0.32), ("P6", t("WhatsApp,") - 0.2, 0.4)]
sfx += [("W10", j, 0.3) for j in (J12, J16, J21)]
sfx += [("P2", t("gula"), 0.32), ("P6", t("tanda,") - 0.2, 0.4), ("P2", t("langganan"), 0.32), ("P6", t("tagih,") - 0.2, 0.4),
        ("W4", t("tutup,") - 0.1, 0.45), ("P2", t("buku"), 0.32), ("P6", t("saldo") - 0.1, 0.4),
        ("K2", t("satu"), 0.5), ("K5", t("semua"), 0.45), ("W1", U0, 0.35),
        ("W10", t("Ada"), 0.35), ("P4", t("pakai"), 0.4), ("P8", t("jual") - 0.05, 0.45), ("W1", D0, 0.35), ("K5", t("sendiri.", 33.5), 0.45),
        ("W4", s4, 0.4), ("K1", s4 + 0.1, 0.55), ("P4", t("sekali") - 0.05, 0.4), ("K5", t("sekarang."), 0.5)]

tulis(P, scenes, DUR, BG, sfx, vo_dur=VO_DUR)
print("V8 dur", DUR, "caption groups", ng, "sfx", len(sfx))
