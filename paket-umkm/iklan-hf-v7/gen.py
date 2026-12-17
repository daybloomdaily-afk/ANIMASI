#!/usr/bin/env python3
"""V7 "Rp99rb Dapet Apa?" — motion graphic penuh, VO ElevenLabs (Riri), subtitle karaoke. Jalankan: python3 gen.py"""
import json, os, sys
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from hf_umum import W, H, Kata, scene, captions, tulis

BG, MUS, KRM, INK, HIJ = "#0f3d2e", "#f2b632", "#fdf8ec", "#0b2219", "#1f6b4f"
words = json.load(open(os.path.join(P, "assets/words.json")))
for w in words:  # perbaiki salah dengar whisper untuk subtitle
    w["text"] = {"Ketup": "Ketuk"}.get(w["text"], w["text"])
K = Kata(words)
t = K.t
import subprocess
VO_DUR = round(float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",os.path.join(P,"assets/vo.wav")])) - 0.01, 2)
DUR = round(VO_DUR + 0.8, 2)
ikon = {d["slug"]: d for d in json.load(open(os.path.join(P, "assets/ikon/ikon.json")))}
SL = list(ikon)  # 45 slug

def ico(slug, size, extra=""):
    d = ikon[slug]
    return (f'<div class="ico" style="width:{size}px;height:{size}px;border-radius:{size*0.26:.0f}px;'
            f'background:linear-gradient(140deg,{d["u1"]},{d["u2"]});{extra}"><img src="assets/ikon/{slug}.svg" '
            f'style="width:{size*0.62:.0f}px;height:{size*0.62:.0f}px"></div>')

ICO_CSS = ".ico { display:flex; align-items:center; justify-content:center; box-shadow:0 8px 20px rgba(0,0,0,.25); }"
TAG = f"""<div class="tag"><div class="hole"></div><div class="tp f">Rp99.000</div></div>"""
TAG_CSS = f"""
  .tag {{ position:absolute; width:600px; height:290px; background:{MUS}; border-radius:36px 36px 36px 36px; box-shadow:0 30px 60px rgba(0,0,0,.35);
     display:flex; align-items:center; justify-content:center; }}
  .tag .hole {{ position:absolute; left:40px; top:50%; width:46px; height:46px; margin-top:-23px; border-radius:50%; background:{BG}; }}
  .tag .tp {{ color:{INK}; font-size:108px; margin-left:56px; white-space:nowrap; }}
"""
scenes = {}

# ---------- 1. HOOK: label harga + "dapet apa?" ----------
e1 = t("Dua") - 0.12
scenes["hook"] = (0, e1 + 0.3, scene("hook", e1 + 0.3, TAG_CSS + f"""
  #h-str {{ position:absolute; left:538px; top:0; width:4px; height:420px; background:{KRM}; opacity:.5; transform-origin:50% 0; }}
  #h-tag {{ left:240px; top:360px; transform-origin:50% -200px; }}
  #h-q {{ position:absolute; top:760px; color:{KRM}; font-size:104px; }}
  #h-q b {{ color:{MUS}; }}
""", f"""
  <div id="h-str"></div>
  <div id="h-tag" class="lay">{TAG.replace('class="tag"', 'class="tag" style="position:relative"')}</div>
  <div id="h-q" class="f c lay">Dapet <b>apa?</b></div>
""", f"""
  
  tl.fromTo('#h-tag', {{autoAlpha:1, y:-140}}, {{autoAlpha:1, y:0, duration:0.5, ease:'bounce.out'}}, 0);
  tl.fromTo('#h-tag', {{rotation:-6}}, {{rotation:5, duration:0.5, yoyo:true, repeat:3, ease:'sine.inOut'}}, 0.6);
  pop('#h-q', {t("biasanya"):.2f}, 0.4);
  tl.to('#h-q', {{scale:1.12, duration:0.12, yoyo:true, repeat:1}}, {t("apa?"):.2f});
  tl.to(['#h-tag','#h-q','#h-str'], {{autoAlpha:0, y:-80, duration:0.22, ease:'power2.in'}}, {e1:.2f});
"""))

# ---------- 2. TIMBANGAN: kopi / kuota vs 45 aplikasi ----------
s2, e2 = t("Dua") - 0.15, t("kasir,") - 0.1
CUP = f'''<svg width="120" height="130" viewBox="0 0 120 130"><path d="M14 30h76l-8 92H22z" fill="{KRM}"/><path d="M88 48h10a16 16 0 0 1 0 32h-12" fill="none" stroke="{KRM}" stroke-width="9"/>
<path d="M14 30h76v14H14z" fill="#8b5a2b"/><path d="M40 4c-6 8 6 12 0 20M62 4c-6 8 6 12 0 20" stroke="{KRM}" stroke-width="5" fill="none" opacity=".6"/></svg>'''
SIG = f'''<svg width="210" height="150" viewBox="0 0 210 150"><rect x="10" y="100" width="32" height="40" rx="6" fill="{KRM}"/><rect x="60" y="70" width="32" height="70" rx="6" fill="{KRM}"/>
<rect x="110" y="40" width="32" height="100" rx="6" fill="{KRM}"/><rect x="160" y="10" width="32" height="130" rx="6" fill="{KRM}"/></svg>'''
icons_r = "".join(f'<div id="b-i{i}" class="bi lay" style="left:{(i % 5) * 55}px;top:{-(i // 5) * 52}px">{ico(SL[i*4 % 45], 52)}</div>' for i in range(15))
scenes["timbang"] = (s2, e2 - s2, scene("timbang", e2 - s2, ICO_CSS + f"""
  #b-lbl {{ position:absolute; top:310px; color:{KRM}; font-size:64px; }}
  #b-beam {{ position:absolute; left:240px; top:600px; width:600px; height:0; transform-origin:50% 50%; }}
  #b-bar {{ position:absolute; left:0; top:-9px; width:600px; height:18px; border-radius:9px; background:{KRM}; }}
  #b-post {{ position:absolute; left:528px; top:600px; width:24px; height:440px; background:{KRM}; border-radius:12px; }}
  #b-base {{ position:absolute; left:380px; top:1030px; width:320px; height:30px; background:{KRM}; border-radius:15px; }}
  .pan {{ position:absolute; top:0; width:280px; height:0; }}
  .pan .rope {{ position:absolute; left:138px; top:0; width:4px; height:210px; background:{KRM}; opacity:.6; }}
  .pan .dish {{ position:absolute; left:0; top:210px; width:280px; height:34px; border-radius:0 0 140px 140px; background:{MUS}; }}
  #b-pl {{ left:-140px; }} #b-pr {{ left:460px; }}
  .stack {{ position:absolute; left:0; width:340px; bottom:-210px; height:300px; }}
  #b-cups {{ position:absolute; left:10px; top:60px; display:flex; gap:20px; }}
  #b-sig {{ position:absolute; left:35px; top:40px; width:210px; height:150px; }}
  #b-sigt {{ position:absolute; left:0; width:210px; top:222px; text-align:center; color:{MUS}; font-size:40px; }}
  .bi {{ position:absolute; }}
  #b-icons {{ position:absolute; left:2px; top:150px; width:276px; height:60px; }}
  #b-cnt {{ position:absolute; top:285px; color:{MUS}; font-size:190px; }}
  #b-cntl {{ position:absolute; top:478px; font-size:54px !important; color:{KRM}; font-size:62px; }}
  #b-yy {{ position:absolute; left:0; right:0; top:1280px; text-align:center; color:{KRM}; font-size:46px; opacity:.85; }}
""", f"""
  <div id="b-lbl" class="fm c">biasanya…</div>
  <div id="b-post"></div><div id="b-base"></div>
  <div id="b-beam"><div id="b-bar"></div>
    <div id="b-pl" class="pan"><div class="rope"></div><div class="dish"></div>
      <div id="b-cups" class="lay">{CUP}{CUP}</div>
      <div id="b-sig" class="lay">{SIG}<div id="b-sigt" class="f">1 BULAN</div></div></div>
    <div id="b-pr" class="pan"><div class="rope"></div><div class="dish"></div><div id="b-icons" data-layout-allow-overflow>{icons_r}</div></div>
  </div>
  <div id="b-cnt" class="f c lay"><span id="b-num">0</span></div>
  <div id="b-cntl" class="f c lay">APLIKASI USAHA</div>
""", f"""
  up('#b-lbl', 0.1, 30);
  tl.fromTo(['#b-post','#b-base','#b-beam'], {{autoAlpha:0, y:80}}, {{autoAlpha:1, y:0, duration:0.3, ease:'power3.out', stagger:0.04}}, 0);
  tl.set('#b-beam', {{rotation:-12}}, 0);
  tl.set(['#b-pl','#b-pr'], {{rotation:12}}, 0);
  pop('#b-cups', {t("ngopi") - s2 - 0.1:.2f}, 0.5);
  tl.to('#b-cups', {{autoAlpha:0, scale:0.5, duration:0.18}}, {t("kuota") - s2 - 0.2:.2f});
  pop('#b-sig', {t("kuota") - s2:.2f}, 0.5);
  // "Di sini": timbangan miring ke kanan, aplikasi berjatuhan
  out('#b-lbl', {t("Di", 7) - s2 - 0.1:.2f});
  tl.to('#b-beam', {{rotation:14, duration:0.9, ease:'elastic.out(1,0.5)'}}, {t("kamu", 7) - s2:.2f});
  tl.to(['#b-pl','#b-pr'], {{rotation:-14, duration:0.9, ease:'elastic.out(1,0.5)'}}, {t("kamu", 7) - s2:.2f});
  for (var i=0;i<15;i++) tl.fromTo('#b-i'+i, {{autoAlpha:0, y:-500}}, {{autoAlpha:1, y:0, duration:0.35, ease:'bounce.out'}}, {t("Di", 7) - s2:.2f} + i*0.09);
  pop('#b-cnt', {t("empat") - s2 - 0.15:.2f}, 0.5);
  var o={{n:0}}; tl.to(o, {{n:45, duration:{t("lima") + 0.3 - t("empat"):.2f}, ease:'power1.out', onUpdate:function(){{ document.getElementById('b-num').textContent=Math.round(o.n); }}}}, {t("empat") - s2:.2f});
  up('#b-cntl', {t("aplikasi", 9) - s2:.2f}, 30);
  tl.to(['#b-cnt','#b-cntl','#b-post','#b-base','#b-beam'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {e2 - s2 - 0.22:.2f});
"""))

# ---------- 3. ISI: 5 layar app asli berganti + laundry & kos ----------
s3, e3 = e2, t("Bukan") - 0.1
APPS = [("kasir,", "hari-kasir.png", "Kasir"), ("stok,", "hari-stok.png", "Stok"), ("nota,", "hari-nota.png", "Nota"),
        ("utang,", "hari-utang.png", "Utang"), ("buku", "hari-kas.png", "Buku Kas")]
phones = "".join(f'<img id="i-s{i}" class="scr lay" src="assets/app/{f}">' for i, (_, f, _) in enumerate(APPS))
chips = "".join(f'<div id="i-c{i}" class="chip f lay">{n}</div>' for i, (_, _, n) in enumerate(APPS))
scenes["isi"] = (s3, e3 - s3, scene("isi", e3 - s3, ICO_CSS + f"""
  #i-ph {{ position:absolute; left:330px; top:330px; width:420px; height:770px; border-radius:64px; background:{INK}; padding:22px;
     box-shadow:0 40px 90px rgba(0,0,0,.45); }}
  #i-in {{ position:absolute; left:18px; top:18px; width:384px; height:734px; border-radius:44px; overflow:hidden; background:#fff; }}
  .scr {{ position:absolute; left:0; top:0; width:384px; }}
  .chip {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:296px; z-index:5; background:{MUS}; color:{INK}; font-size:52px;
     padding:8px 34px 14px; border-radius:40px; }}
  .ex {{ position:absolute; top:990px; display:flex; align-items:center; gap:18px; background:{KRM}; border-radius:30px; padding:14px 28px 14px 14px; }}
  .ex span {{ color:{INK}; font-size:44px; }}
  #i-l {{ left:110px; }} #i-k {{ left:620px; }}
""", f"""
  <div id="i-ph" class="lay"><div id="i-in">{phones}</div></div>
  {chips}
  <div id="i-l" class="ex lay">{ico("laundry", 84)}<span class="f">Laundry</span></div>
  <div id="i-k" class="ex lay">{ico("kos", 84)}<span class="f">Kos</span></div>
""", f"""
  tl.fromTo('#i-ph', {{autoAlpha:0, y:300, rotation:6}}, {{autoAlpha:1, y:0, rotation:0, duration:0.4, ease:'power3.out'}}, 0);
  var T=[{",".join(f"{t(k) - s3:.2f}" for k, _, _ in APPS)}];
  for (var i=0;i<5;i++) {{
    tl.fromTo('#i-s'+i, {{autoAlpha:0, x:120}}, {{autoAlpha:1, x:0, duration:0.2, ease:'power2.out'}}, Math.max(0.05, T[i]-0.1));
    tl.fromTo('#i-c'+i, {{autoAlpha:0, y:-40, scale:0.7}}, {{autoAlpha:1, y:0, scale:1, duration:0.22, ease:'back.out(2)'}}, Math.max(0.05, T[i]-0.1));
    if (i<4) {{ tl.to('#i-c'+i, {{autoAlpha:0, duration:0.08}}, T[i+1]-0.12); }}
  }}
  tl.to('#i-c4', {{autoAlpha:0, duration:0.12}}, {t("sampai") - s3:.2f});
  tl.to('#i-ph', {{scale:0.84, y:-50, duration:0.3, ease:'power2.inOut'}}, {t("sampai") - s3:.2f});
  pop('#i-l', {t("laundry") - s3 - 0.05:.2f}, 0.5); pop('#i-k', {t("kos.") - s3 - 0.05:.2f}, 0.5);
  tl.to(['#i-ph','#i-l','#i-k'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {e3 - s3 - 0.22:.2f});
"""))

# ---------- 4. PAKAI SENDIRI → BOLEH DIJUAL LAGI ----------
s4, e4 = e3, t("Ganti") - 0.1
CHK = f'<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>'
scenes["jual"] = (s4, e4 - s4, scene("jual", e4 - s4, TAG_CSS + f"""
  #j-a {{ position:absolute; left:140px; top:300px; width:800px; height:150px; background:{HIJ}; border-radius:40px; display:flex; align-items:center; gap:26px; padding:0 34px; }}
  #j-a .ck {{ width:90px; height:90px; border-radius:45px; background:{MUS}; display:flex; align-items:center; justify-content:center; flex:none; }}
  #j-a span {{ color:{KRM}; font-size:42px; white-space:nowrap; }}
  #j-tag {{ left:240px; top:510px; }}
  #j-st {{ position:absolute; left:240px; top:730px; width:600px; padding:16px 0 22px; text-align:center; background:#d93a2b; color:#fff; font-size:64px;
     border:8px solid #fff; border-radius:24px; transform:rotate(-8deg); box-shadow:0 20px 40px rgba(0,0,0,.35); }}
  #j-pd {{ position:absolute; top:990px; color:{KRM}; font-size:70px; }}
  #j-pd b {{ color:{MUS}; }}
""", f"""
  <div id="j-a" class="lay"><div class="ck">{CHK}</div><span class="f">Dipakai sendiri buat usahamu</span></div>
  <div id="j-tag" class="tag lay"><div class="hole"></div><div class="tp f">Rp99.000</div></div>
  <div id="j-st" class="f lay">BOLEH DIJUAL LAGI</div>
""", f"""
  tl.fromTo('#j-tag', {{autoAlpha:0, y:200}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, 0);
  tl.fromTo('#j-a', {{autoAlpha:0, x:-120}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.6)'}}, {t("dipakai") - s4 - 0.1:.2f});
  tl.to('#j-a', {{autoAlpha:0.35, scale:0.94, duration:0.25}}, {t("tapi") - s4:.2f});
  tl.fromTo('#j-st', {{autoAlpha:0, scale:2.4, rotation:-20}}, {{autoAlpha:1, scale:1, rotation:-8, duration:0.22, ease:'power4.in'}}, {t("jual") - s4 - 0.1:.2f});
  tl.fromTo('#j-tag', {{x:0}}, {{x:10, duration:0.04, yoyo:true, repeat:5}}, {t("jual") - s4 + 0.12:.2f});
  tl.to(['#j-a','#j-tag','#j-st'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {e4 - s4 - 0.22:.2f});
"""))

# ---------- 5. GANTI MEREK (alat asli) ----------
s5, e5 = e4, t("tutorial") - 0.1
SC = 900 / 780  # skala screenshot (780 px lebar asli @2x)
scenes["merek"] = (s5, e5 - s5, scene("merek", e5 - s5, f"""
  #m-card {{ position:absolute; left:90px; top:300px; width:900px; height:780px; border-radius:40px; overflow:hidden; background:#fff; box-shadow:0 40px 90px rgba(0,0,0,.45); }}
  #m-card img {{ position:absolute; left:0; top:-{int(150*SC)}px; width:900px; }}
  #m-typ {{ position:absolute; left:{int(70*SC)}px; top:{int((505-150)*SC)}px; width:{int(620*SC)}px; height:{int(90*SC)}px; background:#fff; color:#111;
     font-family:Inter, sans-serif; font-size:36px; font-weight:400; line-height:{int(90*SC)}px; }}
  #m-cur {{ display:inline-block; width:3px; height:40px; background:#0f766e; vertical-align:middle; margin-left:3px; }}
  #m-logo {{ position:absolute; left:{int(70*SC)}px; top:{int((1225-150)*SC)}px; display:flex; align-items:center; gap:22px; }}
  #m-logo .lg {{ width:96px; height:96px; border-radius:24px; background:linear-gradient(140deg,#0e9f8f,#2dd4bf); color:#fff;
     font-family:Poppins; font-weight:700; font-size:42px; display:flex; align-items:center; justify-content:center; }}
  #m-logo span {{ font-family:Inter, sans-serif; font-size:34px; color:#111; }}
  #m-ph {{ position:absolute; left:340px; top:300px; width:400px; height:800px; border-radius:52px; background:{INK}; padding:18px; box-shadow:0 40px 90px rgba(0,0,0,.45); }}
  #m-in {{ position:absolute; left:18px; top:18px; width:364px; height:764px; border-radius:36px; overflow:hidden; background:#0b1d22; }}
  #m-in img {{ position:absolute; left:0; top:0; width:364px; }}
  #m-ok {{ position:absolute; left:680px; top:290px; width:130px; height:130px; border-radius:70px; background:{MUS}; display:flex; align-items:center; justify-content:center;
     box-shadow:0 16px 40px rgba(0,0,0,.35); }}
""", f"""
  <div id="m-card" class="lay"><img src="assets/app/ganti-merek.png">
    <div id="m-typ"><span id="m-txt"></span><span id="m-cur"></span></div>
    <div id="m-logo" class="lay"><div class="lg">KJ</div><span>logo-kamu.png</span></div></div>
  <div id="m-ph" class="lay"><div id="m-in"><img src="assets/app/sesudah-depan.png"></div></div>
  <div id="m-ok" class="lay"><svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></div>
""", f"""
  tl.fromTo('#m-card', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, 0);
  var nama='Kasir Juragan', o={{n:0}};
  tl.to(o, {{n:nama.length, duration:{t("kamu,", 23) - t("namanya") + 0.2:.2f}, ease:'none', onUpdate:function(){{ document.getElementById('m-txt').textContent=nama.slice(0,Math.round(o.n)); }}}}, {t("namanya") - s5:.2f});
  tl.fromTo('#m-cur', {{opacity:1}}, {{opacity:0, duration:0.25, yoyo:true, repeat:7, ease:'steps(1)'}}, 0.2);
  pop('#m-logo', {t("logo,") - s5 - 0.1:.2f}, 0.3);
  tl.to('#m-card', {{autoAlpha:0, x:-200, duration:0.2, ease:'power2.in'}}, {t("selesai.") - s5 - 0.25:.2f});
  tl.fromTo('#m-ph', {{autoAlpha:0, x:250}}, {{autoAlpha:1, x:0, duration:0.25, ease:'power3.out'}}, {t("selesai.") - s5 - 0.1:.2f});
  pop('#m-ok', {t("selesai.") - s5 + 0.05:.2f}, 0.3);
  tl.to(['#m-ph','#m-ok'], {{autoAlpha:0, y:-60, duration:0.18, ease:'power2.in'}}, {e5 - s5 - 0.2:.2f});
"""))

# ---------- 6. BONUS: video tutorial + halaman jualan ----------
s6, e6 = e5, t("Sekali") - 0.1
PLAY = f'<svg width="90" height="90" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="{MUS}"/><path d="M10 7.5l6 4.5-6 4.5z" fill="{INK}"/></svg>'
PAGE = f'<svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3" fill="{MUS}"/><path d="M3 8h18M7 12h10M7 15.5h6"/></svg>'
scenes["bonus"] = (s6, e6 - s6, scene("bonus", e6 - s6, f"""
  .bc {{ position:absolute; left:140px; width:800px; height:260px; background:{KRM}; border-radius:44px; display:flex; align-items:center; gap:34px; padding:0 44px;
     box-shadow:0 24px 50px rgba(0,0,0,.3); }}
  .bc span {{ color:{INK}; font-size:58px; line-height:1.1; }}
  #o-1 {{ top:400px; }} #o-2 {{ top:720px; }}
  #o-h {{ position:absolute; top:250px; color:{MUS}; font-size:56px; }}
""", f"""
  <div id="o-1" class="bc lay">{PLAY}<span class="f">Video tutorial</span></div>
  <div id="o-2" class="bc lay">{PAGE}<span class="f">Halaman jualan<br>siap pakai</span></div>
""", f"""
  tl.fromTo('#o-1', {{autoAlpha:0, x:-300}}, {{autoAlpha:1, x:0, duration:0.32, ease:'back.out(1.5)'}}, 0.02);
  tl.fromTo('#o-2', {{autoAlpha:0, x:300}}, {{autoAlpha:1, x:0, duration:0.32, ease:'back.out(1.5)'}}, {t("halaman") - s6 - 0.1:.2f});
  tl.to(['#o-1','#o-2'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {e6 - s6 - 0.22:.2f});
"""))

# ---------- 7. HARGA + CTA ----------
s7 = e6
d7 = DUR - s7
scenes["harga"] = (s7, d7, scene("harga", d7, TAG_CSS + f"""
  #p-tag {{ left:240px; top:300px; }}
  .pc {{ position:absolute; left:0; right:0; margin:auto; width:max-content; background:{HIJ}; color:{KRM}; font-size:46px; padding:12px 36px 18px; border-radius:40px; }}
  #p-c1 {{ top:620px; }} #p-c2 {{ top:720px; }}
  #p-c3 {{ top:820px; background:{KRM}; color:#c0392b; }}
  #p-btn {{ position:absolute; left:240px; top:940px; width:600px; height:140px; border-radius:70px; background:{MUS}; color:{INK}; font-size:58px;
     display:flex; align-items:center; justify-content:center; box-shadow:0 20px 50px rgba(0,0,0,.35); }}
  #p-hand {{ position:absolute; left:640px; top:1020px; }}
""", f"""
  <div id="p-tag" class="tag lay"><div class="hole"></div><div class="tp f">Rp99.000</div></div>
  <div id="p-c1" class="pc f lay">sekali bayar</div>
  <div id="p-c2" class="pc f lay">tanpa biaya bulanan</div>
  <div id="p-c3" class="pc f lay">cuma sampai 31 Desember</div>
  <div id="p-btn" class="f lay">Pesan Sekarang</div>
  <svg id="p-hand" class="lay" width="120" height="140" viewBox="0 0 24 28"><path d="M9 2.5a1.8 1.8 0 0 1 3.6 0V12l5.4 1.2c1.6.4 2.5 1.9 2.1 3.5L18.4 24c-.3 1.1-1.3 1.9-2.5 1.9H10c-.8 0-1.6-.4-2.1-1L3 18.6a1.9 1.9 0 0 1 2.7-2.6L9 18.6z" fill="#fff" stroke="{INK}" stroke-width="1.2"/></svg>
""", f"""
  tl.fromTo('#p-tag', {{autoAlpha:0, scale:0.5, rotation:-10}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.4, ease:'back.out(1.6)'}}, 0);
  up('#p-c1', 0.15, 40);
  up('#p-c2', {t("nggak") - s7 - 0.1:.2f}, 40);
  up('#p-c3', {t("Harga") - s7 - 0.05:.2f}, 40);
  tl.to('#p-c3', {{scale:1.08, duration:0.15, yoyo:true, repeat:1}}, {t("31") - s7:.2f});
  pop('#p-btn', {t("Ketuk") - s7 - 0.15:.2f}, 0.6);
  tl.fromTo('#p-hand', {{autoAlpha:0, x:80, y:80}}, {{autoAlpha:1, x:0, y:0, duration:0.25, ease:'power2.out'}}, {t("pesan") - s7:.2f});
  tl.to('#p-btn', {{scale:0.94, duration:0.1, yoyo:true, repeat:1}}, {t("sekarang.") - s7:.2f});
  tl.to('#p-btn', {{scale:1.05, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut'}}, {t("sekarang.") - s7 + 0.3:.2f});
"""))

# ---------- SUBTITLE ----------
cap, ng = captions(words, DUR, hl=MUS, fg="#ffffff", bg="rgba(11,34,25,.92)", top=1120)
scenes["caps"] = (0, DUR, cap)

# ---------- SFX (pack bos) ----------
sfx = [("K1", 0.4, 0.5), ("P6", t("biasanya"), 0.45),
       ("W1", s2, 0.4), ("P4", t("ngopi") - 0.1, 0.45), ("P4", t("kuota"), 0.45), ("W10", t("kamu", 7), 0.4),
       ("K2", t("lima") + 0.3, 0.45)]
sfx += [("P2", t(k), 0.32) for k, _, _ in APPS] + [("P6", t("laundry"), 0.4), ("P6", t("kos."), 0.4)]
sfx += [("W4", s4, 0.4), ("P4", t("dipakai"), 0.4), ("P8", t("jual") - 0.05, 0.5), ("P6", t("produk"), 0.4),
        ("W1", s5, 0.4), ("P4", t("logo,"), 0.45), ("K5", t("selesai."), 0.5),
        ("W10", s6, 0.35), ("P6", t("halaman"), 0.4),
        ("W4", s7, 0.4), ("K1", s7 + 0.1, 0.55), ("P4", t("nggak") - 0.05, 0.4), ("K2", t("Harga"), 0.4), ("K5", t("sekarang."), 0.5)]

tulis(P, scenes, DUR, BG, sfx, vo_dur=VO_DUR)
print("V7 dur", DUR, "caption groups", ng, "sfx", len(sfx))
