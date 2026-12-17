#!/usr/bin/env python3
"""V9 "Udah Nggak Laku" — ebook makin seret → aplikasi yang kepakai. VO ElevenLabs (Riri, dipercepat 10%), ±26 dtk.
SFX cuma bunyi benda di layar: spidol (harga dicoret), ting (GRATIS), kasir (layar kasir), ketik (nama brand), klik (tombol).
Jalankan: python3 gen.py"""
import json, os, sys, subprocess
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from hf_umum import W, H, Kata, scene, captions, tulis

BG, ACC, KRM, INK, HIJ, PNL = "#1c1917", "#ff6b4a", "#fdf3e7", "#1c1917", "#1e8f52", "#332b26"
words = json.load(open(os.path.join(P, "assets/words.json")))
K = Kata(words)
t = K.t
VO_DUR = round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                              os.path.join(P, "assets/vo.wav")])) - 0.01, 2)
DUR = round(VO_DUR + 1.2, 2)
ikon = {d["slug"]: d for d in json.load(open(os.path.join(P, "assets/ikon/ikon.json")))}
SL = list(ikon)


def ico(slug, size, extra=""):
    d = ikon[slug]
    return (f'<div class="ico" style="width:{size}px;height:{size}px;border-radius:{size*0.26:.0f}px;'
            f'background:linear-gradient(140deg,{d["u1"]},{d["u2"]});{extra}"><img src="assets/ikon/{slug}.svg" '
            f'style="width:{size*0.62:.0f}px;height:{size*0.62:.0f}px"></div>')


ICO_CSS = ".ico { position:relative; display:flex; align-items:center; justify-content:center; box-shadow:0 8px 20px rgba(0,0,0,.3); }"
PHONE_CSS = f"""
  .ph {{ position:absolute; left:302px; top:430px; width:476px; height:646px; border-radius:56px; background:#0d0b0a; box-shadow:0 40px 90px rgba(0,0,0,.55); }}
  .in {{ position:absolute; left:18px; top:18px; width:440px; height:610px; border-radius:40px; overflow:hidden; background:#fff; }}
  .in img {{ position:absolute; left:0; top:0; width:440px; }}
"""
scenes = {}

# ---------- 1. EBOOK MAKIN SERET: harga dicoret turun ----------
e1 = t("Isinya") - 0.1
S1, S2 = t("sekarang"), t("seret.")
scenes["seret"] = (0, e1, scene("seret", e1, f"""
  #r-shelf {{ position:absolute; left:110px; top:900px; width:860px; height:30px; border-radius:10px; background:#6b4a33; box-shadow:0 14px 30px rgba(0,0,0,.5); }}
  #r-doc {{ position:absolute; left:170px; top:420px; width:380px; height:480px; border-radius:22px; background:#e9e1d6; box-shadow:0 20px 50px rgba(0,0,0,.45); }}
  #r-doc .fold {{ position:absolute; right:0; top:0; width:90px; height:90px; background:linear-gradient(225deg,{BG} 50%,#c9bfb2 50%); border-top-right-radius:22px; }}
  #r-doc .pdf {{ position:absolute; left:34px; top:40px; background:#d64545; color:#fff; font-size:40px; padding:4px 20px 10px; border-radius:12px; }}
  #r-doc .ln {{ position:absolute; left:34px; height:18px; border-radius:9px; background:#c9bfb2; }}
  #r-doc .ttl {{ position:absolute; left:34px; right:34px; top:150px; color:#5b5047; font-size:44px; line-height:1.1; }}
  .dust {{ position:absolute; border-radius:50%; background:rgba(255,255,255,.18); }}
  #r-tag {{ position:absolute; left:600px; top:470px; width:330px; height:400px; }}
  .pr {{ position:absolute; left:0; width:330px; text-align:center; font-size:76px; white-space:nowrap; }}
  #r-p0 {{ top:0; color:{KRM}; }} #r-p1 {{ top:130px; color:#ffb199; }} #r-p2 {{ top:260px; color:{ACC}; }}
  .strike {{ position:absolute; left:10px; width:310px; height:12px; border-radius:6px; background:{ACC}; transform-origin:0 50%; }}
  #r-k0 {{ top:46px; }} #r-k1 {{ top:176px; }}
  #r-arw {{ position:absolute; left:860px; top:350px; }}
""", f"""
  <div id="r-doc"><div class="fold"></div><div class="pdf f">PDF</div>
    <div class="ttl f">Ebook &amp; Template Bisnis</div>
    <div class="ln" style="top:330px;width:300px"></div><div class="ln" style="top:370px;width:250px"></div><div class="ln" style="top:410px;width:280px"></div></div>
  <div class="dust" style="left:210px;top:440px;width:14px;height:14px"></div><div class="dust" style="left:470px;top:560px;width:10px;height:10px"></div>
  <div class="dust" style="left:300px;top:820px;width:18px;height:18px"></div><div class="dust" style="left:520px;top:760px;width:12px;height:12px"></div>
  <div id="r-shelf"></div>
  <div id="r-tag">
    <div id="r-p0" class="pr f">Rp50rb</div><div id="r-k0" class="strike lay"></div>
    <div id="r-p1" class="pr f lay">Rp25rb</div><div id="r-k1" class="strike lay"></div>
    <div id="r-p2" class="pr f lay">Rp10rb</div>
  </div>
""", f"""
  tl.fromTo('#r-doc', {{y:40, rotation:-3}}, {{y:0, rotation:0, duration:0.45, ease:'power3.out'}}, 0);
  tl.fromTo('#r-shelf', {{scaleX:0.6}}, {{scaleX:1, duration:0.4, ease:'power3.out'}}, 0);
  tl.fromTo('.dust', {{y:-30, opacity:0}}, {{y:0, opacity:1, duration:1.6, ease:'sine.out', stagger:0.15}}, 0.2);
  tl.fromTo('#r-p0', {{autoAlpha:0, scale:0.7}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(1.7)'}}, 0.15);
  tl.fromTo('#r-k0', {{autoAlpha:1, scaleX:0}}, {{autoAlpha:1, scaleX:1, duration:0.3, ease:'power2.out'}}, {S1:.2f});
  tl.to('#r-p0', {{opacity:0.45, duration:0.2}}, {S1 + 0.3:.2f});
  up('#r-p1', {S1 + 0.2:.2f}, 30);
  tl.fromTo('#r-k1', {{autoAlpha:1, scaleX:0}}, {{autoAlpha:1, scaleX:1, duration:0.15, ease:'power2.out'}}, {S2 - 0.08:.2f});
  tl.to('#r-p1', {{opacity:0.45, duration:0.2}}, {S2 + 0.3:.2f});
  up('#r-p2', {S2 + 0.12:.2f}, 30);
  tl.to('#r-doc', {{rotation:-4, y:12, duration:0.6, ease:'power2.inOut'}}, {S2:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e1 - 0.22:.2f});
"""))

# ---------- 2. GAMPANG DICARI VERSI GRATIS ----------
s2, e2 = e1, t("Yang") - 0.1
Q = "ebook template bisnis"
qspans = "".join(f'<span id="q-{i}" class="lay" style="position:static">{c if c != " " else "&nbsp;"}</span>' for i, c in enumerate(Q))
RES = ["Ebook Bisnis Online (PDF)", "500 Template Canva", "Panduan Jualan Lengkap"]
res = "".join(f'<div id="c-r{i}" class="res lay" style="top:{560 + i*170}px"><div class="th"></div>'
              f'<span class="fm">{n}</span><b id="c-g{i}" class="gr f lay">GRATIS</b></div>' for i, n in enumerate(RES))
G0 = t("dicari") - s2
scenes["cari"] = (s2, e2 - s2, scene("cari", e2 - s2, f"""
  #c-bar {{ position:absolute; left:140px; top:380px; width:800px; height:120px; border-radius:60px; background:{KRM}; display:flex; align-items:center;
     padding-left:40px; gap:22px; box-shadow:0 20px 50px rgba(0,0,0,.45); }}
  #c-q {{ color:{INK}; font-size:44px; display:flex; white-space:nowrap; }}
  #c-cur {{ width:4px; height:52px; background:{ACC}; margin-left:4px; }}
  .res {{ position:absolute; left:140px; width:800px; height:140px; border-radius:30px; background:{PNL}; display:flex; align-items:center; padding:0 28px; gap:24px; }}
  .res .th {{ width:84px; height:84px; border-radius:18px; background:#4a3f38; flex:none; }}
  .res span {{ color:{KRM}; font-size:36px; flex:1; white-space:nowrap; }}
  .gr {{ position:relative; background:{HIJ}; color:#fff; font-size:34px; padding:6px 20px 10px; border-radius:16px; }}
""", f"""
  <div id="c-bar"><svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>
    <div id="c-q" class="fm">{qspans}<i id="c-cur"></i></div></div>
  {res}
""", f"""
  tl.fromTo('#c-bar', {{autoAlpha:0, y:40}}, {{autoAlpha:1, y:0, duration:0.3, ease:'power3.out'}}, 0);
  for (var i=0;i<{len(Q)};i++) tl.set('#q-'+i, {{autoAlpha:1}}, 0.25 + i*0.045);
  tl.to('#c-cur', {{opacity:0, duration:0.01, yoyo:true, repeat:9, repeatDelay:0.25}}, 0.3);
  for (var i=0;i<3;i++) tl.fromTo('#c-r'+i, {{autoAlpha:0, y:40}}, {{autoAlpha:1, y:0, duration:0.25, ease:'power3.out'}}, {G0:.2f} + i*0.12);
  for (var i=0;i<3;i++) tl.fromTo('#c-g'+i, {{autoAlpha:0, scale:1.8}}, {{autoAlpha:1, scale:1, duration:0.22, ease:'back.out(2)'}}, {t("gratisnya.") - s2 - 0.05:.2f} + i*0.1);
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e2 - s2 - 0.22:.2f});
"""))

# ---------- 3. YANG DICARI SEKARANG: aplikasi yang langsung kepakai ----------
s3, e3 = e2, t("45") - 0.1
A0, KP = t("aplikasi") - s3, t("kepakai.") - s3
SC = 440 / 780
scenes["kasir"] = (s3, e3 - s3, scene("kasir", e3 - s3, PHONE_CSS + f"""
  #k-t {{ position:absolute; top:330px; color:{KRM}; font-size:76px; }}
  #k-t b {{ color:{ACC}; }}
  #k-ring {{ position:absolute; left:{14*SC:.0f}px; top:{246*SC:.0f}px; width:{752*SC:.0f}px; height:{170*SC:.0f}px; border:6px solid {ACC}; border-radius:18px; }}
  #k-chip {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:990px; background:{ACC}; color:{INK}; font-size:50px;
     padding:8px 34px 14px; border-radius:40px; box-shadow:0 14px 34px rgba(0,0,0,.4); }}
""", f"""
  <div id="k-t" class="f c lay">Yang dicari <b>sekarang?</b></div>
  <div id="k-ph" class="ph lay"><div class="in"><img src="assets/app/hari-kasir.png"><div id="k-ring" class="lay"></div></div></div>
  <div id="k-chip" class="f lay">Langsung kepakai</div>
""", f"""
  up('#k-t', 0.05, 40);
  tl.to('#k-t', {{y:-50, scale:0.8, duration:0.3, ease:'power2.inOut'}}, {A0 - 0.3:.2f});
  tl.fromTo('#k-ph', {{autoAlpha:0, y:320, rotation:5}}, {{autoAlpha:1, y:0, rotation:0, duration:0.4, ease:'power3.out'}}, {A0 - 0.25:.2f});
  tl.fromTo('#k-ring', {{autoAlpha:0, scale:1.2}}, {{autoAlpha:1, scale:1, duration:0.25, ease:'back.out(2)'}}, {KP - 0.05:.2f});
  tl.fromTo('#k-chip', {{autoAlpha:0, y:40, scale:0.8}}, {{autoAlpha:1, y:0, scale:1, duration:0.25, ease:'back.out(2)'}}, {KP:.2f});
  tl.fromTo('#k-ph', {{scale:1}}, {{scale:1.03, duration:0.12, yoyo:true, repeat:1, immediateRender:false}}, {KP:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e3 - s3 - 0.22:.2f});
"""))

# ---------- 4. 45 APLIKASI, VERSI 2026, ADA AI ----------
s4, e4 = e3, t("Bisa") - 0.1
G = "".join(f'<div id="g-{i}" class="gi lay" style="left:{150 + (i % 9) * 88}px;top:{500 + (i // 9) * 92}px">{ico(SL[i], 76)}'
            f'<i id="g-ai{i}" class="ai lay">AI</i></div>' for i in range(45))
scenes["empat5"] = (s4, e4 - s4, scene("empat5", e4 - s4, ICO_CSS + f"""
  .gi {{ position:absolute; }}
  .ai {{ position:absolute; right:-8px; top:-8px; background:{ACC}; color:{INK}; font:700 18px Poppins; font-style:normal; padding:1px 7px 3px; border-radius:9px;
     box-shadow:0 4px 10px rgba(0,0,0,.35); }}
  #n-45 {{ position:absolute; top:310px; color:{KRM}; font-size:96px; }}
  #n-45 span {{ color:{ACC}; }}
  #n-v {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:990px; background:{KRM}; color:{INK}; font-size:46px; padding:8px 30px 14px; border-radius:36px; }}
  #n-ai {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:990px; background:{ACC}; color:{INK}; font-size:46px; padding:8px 30px 14px; border-radius:36px; }}
""", f"""
  <div id="n-45" class="f c lay"><span>45</span> aplikasi usaha</div>
  {G}
  <div id="n-v" class="f lay">Versi terbaru 2026</div>
  <div id="n-ai" class="f lay">Ada fitur AI di tiap aplikasi</div>
""", f"""
  slam('#n-45', 0.05);
  for (var i=0;i<45;i++) tl.fromTo('#g-'+i, {{autoAlpha:0, scale:0.3}}, {{autoAlpha:1, scale:1, duration:0.22, ease:'back.out(2)'}}, 0.15 + i*0.025);
  pop('#n-v', {t("versi", 9) - s4 - 0.05:.2f}, 0.6);
  tl.to('#n-v', {{autoAlpha:0, y:-30, duration:0.15}}, {t("Udah") - s4 - 0.2:.2f});
  pop('#n-ai', {t("AI") - s4 - 0.2:.2f}, 0.6);
  for (var i=0;i<45;i++) tl.fromTo('#g-ai'+i, {{autoAlpha:0, scale:0}}, {{autoAlpha:1, scale:1, duration:0.18, ease:'back.out(3)'}}, {t("AI") - s4 - 0.1:.2f} + i*0.018);
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e4 - s4 - 0.22:.2f});
"""))

# ---------- 5. PAKAI SENDIRI / JADI PRODUK DIGITAL ----------
s5, e5 = e4, t("Tinggal") - 0.1
scenes["jalur"] = (s5, e5 - s5, scene("jalur", e5 - s5, f"""
  .jl {{ position:absolute; left:150px; width:780px; height:300px; border-radius:40px; padding:40px 46px; }}
  .jl .k {{ font-size:34px; opacity:.75; }}
  .jl .b {{ font-size:66px; margin-top:12px; line-height:1.08; }}
  #j-1 {{ top:360px; background:{KRM}; color:{INK}; }}
  #j-2 {{ top:700px; background:{ACC}; color:{INK}; }}
  #j-or {{ position:absolute; left:0; right:0; margin:auto; top:664px; width:110px; height:72px; border-radius:36px; background:{BG}; color:{KRM}; font-size:36px;
     display:flex; align-items:center; justify-content:center; z-index:2; }}
""", f"""
  <div id="j-1" class="jl lay"><div class="k fm">Pilihan 1</div><div class="b f">Pakai buat<br>usahamu</div></div>
  <div id="j-or" class="f lay">atau</div>
  <div id="j-2" class="jl lay"><div class="k fm">Pilihan 2</div><div class="b f">Jual jadi produk<br>digitalmu</div></div>
""", f"""
  tl.fromTo('#j-1', {{autoAlpha:0, x:-260}}, {{autoAlpha:1, x:0, duration:0.35, ease:'back.out(1.4)'}}, {t("pakai") - s5 - 0.15:.2f});
  pop('#j-or', {t("atau", 15) - s5 - 0.05:.2f}, 0.5);
  tl.fromTo('#j-2', {{autoAlpha:0, x:260}}, {{autoAlpha:1, x:0, duration:0.35, ease:'back.out(1.4)'}}, {t("jadi", 16) - s5 - 0.1:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e5 - s5 - 0.22:.2f});
"""))

# ---------- 6. GANTI NAMA JADI BRAND KAMU + tutorial & halaman jualan ----------
s6, e6 = e5, t("Rp99.000") - 0.15
NM = "Kasir Juragan"
nspans = "".join(f'<span id="m-{i}" class="lay" style="position:static">{c if c != " " else "&nbsp;"}</span>' for i, c in enumerate(NM))
TY = t("ganti") - s6
BR = t("brand") - s6
scenes["merek"] = (s6, e6 - s6, scene("merek", e6 - s6, PHONE_CSS + f"""
  #m-box {{ position:absolute; left:190px; top:345px; width:700px; height:112px; border-radius:28px; background:{KRM}; display:flex; align-items:center; padding-left:34px;
     border:5px solid {ACC}; box-shadow:0 20px 50px rgba(0,0,0,.45); }}
  #m-lb {{ position:absolute; left:214px; top:300px; color:{KRM}; font-size:28px; opacity:.8; }}
  #m-q {{ color:{INK}; font-size:54px; display:flex; white-space:nowrap; }}
  #m-cur {{ width:4px; height:58px; background:{ACC}; margin-left:4px; }}
  #m-ph {{ top:490px; height:626px; }} #m-ph .in {{ height:590px; }}
  .stk {{ position:absolute; font-size:44px; padding:10px 30px 16px; border-radius:22px; box-shadow:0 16px 36px rgba(0,0,0,.45); white-space:nowrap; }}
  #m-s1 {{ left:120px; top:700px; background:{KRM}; color:{INK}; }}
  #m-s2 {{ left:540px; top:930px; background:{ACC}; color:{INK}; }}
""", f"""
  <div id="m-lb" class="fm lay">Nama merek kamu</div>
  <div id="m-box" class="lay"><div id="m-q" class="f">{nspans}<i id="m-cur"></i></div></div>
  <div id="m-ph" class="ph lay"><div class="in"><img id="m-a" src="assets/app/sebelum.png"><img id="m-b" class="lay" src="assets/app/sesudah-depan.png"></div></div>
  <div id="m-s1" class="stk f lay">+ Tutorial</div>
  <div id="m-s2" class="stk f lay">+ Halaman jualan</div>
""", f"""
  tl.fromTo('#m-ph', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, 0);
  up('#m-lb', 0.1, 20); tl.fromTo('#m-box', {{autoAlpha:0, scale:0.85}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(1.7)'}}, 0.1);
  for (var i=0;i<{len(NM)};i++) tl.set('#m-'+i, {{autoAlpha:1}}, {TY:.2f} + i*0.055);
  tl.to('#m-cur', {{opacity:0, duration:0.01, yoyo:true, repeat:13, repeatDelay:0.25}}, 0.2);
  tl.fromTo('#m-b', {{autoAlpha:0, scale:1.08}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'power2.out'}}, {BR:.2f});
  tl.fromTo('#m-ph', {{scale:1}}, {{scale:1.04, duration:0.12, yoyo:true, repeat:1, immediateRender:false}}, {BR:.2f});
  tl.fromTo('#m-s1', {{autoAlpha:0, scale:1.6, rotation:-14}}, {{autoAlpha:1, scale:1, rotation:-6, duration:0.24, ease:'power3.out'}}, {t("tutorial") - s6 - 0.05:.2f});
  tl.fromTo('#m-s2', {{autoAlpha:0, scale:1.6, rotation:12}}, {{autoAlpha:1, scale:1, rotation:5, duration:0.24, ease:'power3.out'}}, {t("halaman") - s6 - 0.05:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e6 - s6 - 0.22:.2f});
"""))

# ---------- 7. HARGA + CTA ----------
s7 = e6
d7 = DUR - s7
scenes["harga"] = (s7, d7, scene("harga", d7, f"""
  .tag {{ position:absolute; width:620px; height:290px; background:{ACC}; border-radius:36px; box-shadow:0 30px 60px rgba(0,0,0,.45);
     display:flex; align-items:center; justify-content:center; }}
  .tag .hole {{ position:absolute; left:40px; top:50%; width:46px; height:46px; margin-top:-23px; border-radius:50%; background:{BG}; }}
  .tag .tp {{ color:{INK}; font-size:96px; margin-left:70px; white-space:nowrap; }}
  #p-tag {{ left:230px; top:330px; }}
  #p-c1 {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:680px; background:{KRM}; color:{INK}; font-size:50px; padding:12px 40px 18px; border-radius:40px; }}
  #p-btn {{ position:absolute; left:240px; top:840px; width:600px; height:140px; border-radius:70px; background:{HIJ}; color:#fff; font-size:58px;
     display:flex; align-items:center; justify-content:center; box-shadow:0 20px 50px rgba(0,0,0,.45); }}
  #p-hand {{ position:absolute; left:640px; top:920px; }}
""", f"""
  <div id="p-tag" class="tag lay"><div class="hole"></div><div class="tp f">Rp99.000</div></div>
  <div id="p-c1" class="f lay">sekali bayar</div>
  <div id="p-btn" class="f lay">Pesan Sekarang</div>
  <svg id="p-hand" class="lay" width="120" height="140" viewBox="0 0 24 28"><path d="M9 2.5a1.8 1.8 0 0 1 3.6 0V12l5.4 1.2c1.6.4 2.5 1.9 2.1 3.5L18.4 24c-.3 1.1-1.3 1.9-2.5 1.9H10c-.8 0-1.6-.4-2.1-1L3 18.6a1.9 1.9 0 0 1 2.7-2.6L9 18.6z" fill="#fff" stroke="{INK}" stroke-width="1.2"/></svg>
""", f"""
  tl.fromTo('#p-tag', {{autoAlpha:0, scale:0.5, rotation:-10}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.4, ease:'back.out(1.6)'}}, 0.05);
  up('#p-c1', {t("sekali") - s7 - 0.1:.2f}, 40);
  pop('#p-btn', {t("Ketuk") - s7 - 0.15:.2f}, 0.6);
  tl.fromTo('#p-hand', {{autoAlpha:0, x:80, y:80}}, {{autoAlpha:1, x:0, y:0, duration:0.25, ease:'power2.out'}}, {t("pesan") - s7 - 0.1:.2f});
  tl.to('#p-btn', {{scale:0.94, duration:0.1, yoyo:true, repeat:1}}, {t("sekarang.", 24) - s7:.2f});
  tl.to('#p-btn', {{scale:1.05, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut'}}, {t("sekarang.", 24) - s7 + 0.3:.2f});
"""))

# ---------- SUBTITLE ----------
cap, ng = captions(words, DUR, hl=ACC, fg="#ffffff", bg="rgba(28,25,23,.92)", top=1120)
scenes["caps"] = (0, DUR, cap)

# ---------- SFX: hanya benda yang ada di layar ----------
sfx = [("spidol", S1, 0.5), ("spidol", S2, 0.5),
       ("ting", t("gratisnya.") - 0.05, 0.35),
       ("kasir", t("kepakai."), 0.45),
       ("ketik", s6 + TY, 0.5),
       ("klik", t("sekarang.", 24), 0.7)]

tulis(P, scenes, DUR, BG, sfx, vo_dur=VO_DUR)
print("V9 dur", DUR, "caption groups", ng, "sfx", len(sfx))
