#!/usr/bin/env python3
"""V10 "Buka Isinya" — buka paket, isi app asli satu per satu, 45 + AI, offline, ganti merek, pakai/jual, harga. VO ElevenLabs (dipercepat 10%), ±24 dtk.
SFX cuma bunyi benda di layar: kardus (kotak dibuka), ting (hitungan sampai 45), ketik (nama brand), klik (tombol).
Jalankan: python3 gen.py"""
import json, os, sys, subprocess
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from hf_umum import W, H, Kata, scene, captions, tulis

BG, ACC, KRM, INK, PNL, KRD = "#0f3a40", "#7cf0c5", "#f4efe6", "#0b2529", "#1b5058", "#c8955a"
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
  .ph {{ position:absolute; left:302px; top:430px; width:476px; height:646px; border-radius:56px; background:#061417; box-shadow:0 40px 90px rgba(0,0,0,.55); }}
  .in {{ position:absolute; left:18px; top:18px; width:440px; height:610px; border-radius:40px; overflow:hidden; background:#fff; }}
  .in img {{ position:absolute; left:0; top:0; width:440px; }}
"""
CHIP = f"""
  .chip {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:990px; z-index:5; background:{ACC}; color:{INK}; font-size:50px;
     padding:8px 34px 14px; border-radius:40px; box-shadow:0 14px 34px rgba(0,0,0,.4); }}
"""
scenes = {}

# ---------- 1. INI ISI PAKETNYA: kotak dibuka ----------
e1 = t("Kasir,") - 0.15
OP = t("paketnya.") - 0.05
mini = "".join(f'<div id="b-i{i}" class="bi lay" style="left:{x}px">{ico(SL[i], 110)}</div>' for i, x in enumerate([300, 485, 670]))
scenes["kotak"] = (0, e1, scene("kotak", e1, ICO_CSS + f"""
  #b-glow {{ position:absolute; left:240px; top:360px; width:600px; height:600px; border-radius:50%;
     background:radial-gradient(circle, rgba(124,240,197,.65) 0%, rgba(124,240,197,0) 65%); }}
  #b-box {{ position:absolute; left:290px; top:700px; width:500px; height:340px; border-radius:16px; background:{KRD}; box-shadow:0 30px 70px rgba(0,0,0,.5); }}
  #b-box .tp {{ position:absolute; left:215px; top:0; width:70px; height:340px; background:#e8c48f; }}
  #b-box .lb {{ position:absolute; left:40px; bottom:40px; background:{KRM}; color:{INK}; font-size:34px; padding:6px 18px 10px; border-radius:10px; }}
  .fl {{ position:absolute; top:686px; width:250px; height:60px; background:#b5824a; border-radius:12px; }}
  #b-fl1 {{ left:290px; transform-origin:0% 50%; }} #b-fl2 {{ left:540px; transform-origin:100% 50%; }}
  .bi {{ position:absolute; top:640px; }}
""", f"""
  <div id="b-glow" class="lay"></div>
  {mini}
  <div id="b-box"><div class="tp"></div><div class="lb f">45 aplikasi</div></div>
  <div id="b-fl1" class="fl"></div><div id="b-fl2" class="fl"></div>
""", f"""
  tl.fromTo(['#b-box','#b-fl1','#b-fl2'], {{y:300}}, {{y:0, duration:0.4, ease:'power3.out'}}, 0);
  tl.to('#b-box', {{rotation:-2, duration:0.06, yoyo:true, repeat:3}}, {OP - 0.3:.2f});
  tl.to('#b-fl1', {{rotation:-150, duration:0.3, ease:'power2.out'}}, {OP:.2f});
  tl.to('#b-fl2', {{rotation:150, duration:0.3, ease:'power2.out'}}, {OP:.2f});
  tl.fromTo('#b-glow', {{autoAlpha:0, scale:0.3}}, {{autoAlpha:1, scale:1, duration:0.4, ease:'power2.out'}}, {OP + 0.05:.2f});
  for (var i=0;i<3;i++) tl.fromTo('#b-i'+i, {{autoAlpha:0, y:120, scale:0.5}}, {{autoAlpha:1, y:-260 - (i==1?60:0), scale:1, duration:0.45, ease:'back.out(1.6)'}}, {OP + 0.15:.2f} + i*0.08);
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e1 - 0.22:.2f});
"""))

# ---------- 2. KASIR, STOK, NOTA, UTANG, BUKU KAS → total 45 + AI ----------
s2, e2 = e1, t("Semua", 11) - 0.1
SCR = [("Kasir", "hari-kasir.png", t("Kasir,")), ("Stok", "hari-stok.png", t("stok,")), ("Nota", "hari-nota.png", t("nota,")),
       ("Utang", "hari-utang.png", t("utang,")), ("Buku kas", "hari-kas.png", t("buku"))]
TOT = t("45") - s2
scr = "".join(f'<img id="i-s{i}" class="lay" src="assets/app/{f}">' for i, (_, f, _) in enumerate(SCR))
nm = "".join(f'<div id="i-n{i}" class="chip f lay">{n}</div>' for i, (n, _, _) in enumerate(SCR))
G = "".join(f'<div id="g-{i}" class="gi lay" style="left:{150 + (i % 9) * 88}px;top:{500 + (i // 9) * 92}px">{ico(SL[i], 76)}'
            f'<i id="g-ai{i}" class="ai lay">AI</i></div>' for i in range(45))
scenes["isi"] = (s2, e2 - s2, scene("isi", e2 - s2, ICO_CSS + PHONE_CSS + CHIP + f"""
  #i-cnt {{ position:absolute; left:0; right:0; margin:auto; top:300px; width:max-content; color:{KRM}; font-size:64px; }}
  #i-cnt b {{ color:{ACC}; }}
  .gi {{ position:absolute; }}
  .ai {{ position:absolute; right:-8px; top:-8px; background:{ACC}; color:{INK}; font:700 18px Poppins; font-style:normal; padding:1px 7px 3px; border-radius:9px;
     box-shadow:0 4px 10px rgba(0,0,0,.35); }}
  #i-45 {{ position:absolute; top:310px; color:{KRM}; font-size:96px; }}
  #i-45 span {{ color:{ACC}; }}
  #i-v {{ background:{KRM}; }}
""", f"""
  <div id="i-cnt" class="f lay">aplikasi ke-<b id="i-k">1</b></div>
  <div id="i-ph" class="ph lay"><div class="in">{scr}</div></div>
  {nm}
  <div id="i-45" class="f c lay"><span>45</span> aplikasi</div>
  {G}
  <div id="i-v" class="chip f lay">Terbaru, ada fitur AI</div>
""", f"""
  tl.fromTo('#i-ph', {{autoAlpha:0, y:320, rotation:5}}, {{autoAlpha:1, y:0, rotation:0, duration:0.35, ease:'power3.out'}}, 0);
  up('#i-cnt', 0.05, 30);
  var T=[{",".join(f"{s - s2:.2f}" for _, _, s in SCR)}];
  for (var i=0;i<5;i++) {{
    tl.fromTo('#i-s'+i, {{autoAlpha:0, x:140}}, {{autoAlpha:1, x:0, duration:0.22, ease:'power2.out'}}, Math.max(0.05, T[i]-0.1));
    tl.fromTo('#i-n'+i, {{autoAlpha:0, y:30, scale:0.8}}, {{autoAlpha:1, y:0, scale:1, duration:0.22, ease:'back.out(2)'}}, Math.max(0.05, T[i]-0.1));
    if (i<4) {{ tl.set('#i-s'+i, {{autoAlpha:0}}, T[i+1]+0.14); tl.to('#i-n'+i, {{autoAlpha:0, duration:0.08}}, T[i+1]-0.12); }}
    if (i>0) tl.set('#i-k', {{innerText:String(i+1)}}, T[i]);
  }}
  // total 45: HP keluar, grid 45 ikon masuk
  tl.to(['#i-ph','#i-n4','#i-cnt'], {{autoAlpha:0, y:-60, duration:0.2, ease:'power2.in'}}, {TOT - 0.35:.2f});
  slam('#i-45', {TOT - 0.05:.2f});
  for (var i=0;i<45;i++) tl.fromTo('#g-'+i, {{autoAlpha:0, scale:0.3}}, {{autoAlpha:1, scale:1, duration:0.22, ease:'back.out(2)'}}, {TOT:.2f} + i*0.022);
  pop('#i-v', {t("terbaru") - s2 - 0.1:.2f}, 0.6);
  for (var i=0;i<45;i++) tl.fromTo('#g-ai'+i, {{autoAlpha:0, scale:0}}, {{autoAlpha:1, scale:1, duration:0.18, ease:'back.out(3)'}}, {t("AI") - s2 - 0.1:.2f} + i*0.018);
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e2 - s2 - 0.22:.2f});
"""))

# ---------- 3. JALAN DI HP TANPA INTERNET ----------
s3, e3 = e2, t("Ketik") - 0.12
NO = t("tanpa") - s3
scenes["offline"] = (s3, e3 - s3, scene("offline", e3 - s3, PHONE_CSS + CHIP + f"""
  #o-sig {{ position:absolute; left:0; right:0; margin:auto; top:300px; width:190px; height:110px; border-radius:30px; background:{PNL};
     display:flex; align-items:center; justify-content:center; }}
  #o-xw {{ position:absolute; left:20px; top:50px; width:150px; height:12px; rotate:-28deg; }}
  #o-x {{ position:absolute; inset:0; border-radius:6px; background:#ff6b6b; transform-origin:0 50%; }}
  #o-ph {{ top:450px; }}
  #o-chip {{ background:{ACC}; }}
""", f"""
  <div id="o-sig" class="lay"><svg width="120" height="80" viewBox="0 0 30 20"><g fill="{KRM}">
    <rect x="1" y="14" width="4" height="5" rx="1"/><rect x="7" y="10" width="4" height="9" rx="1"/><rect x="13" y="6" width="4" height="13" rx="1"/><rect x="19" y="2" width="4" height="17" rx="1"/></g></svg>
    <div id="o-xw"><div id="o-x"></div></div></div>
  <div id="o-ph" class="ph lay"><div class="in"><img id="o-img" src="assets/app/hari-kasir.png"></div></div>
  <div id="o-chip" class="chip f lay">Tetap jalan tanpa internet</div>
""", f"""
  tl.fromTo('#o-ph', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, 0);
  pop('#o-sig', 0.2, 0.6);
  tl.fromTo('#o-x', {{scaleX:0}}, {{scaleX:1, duration:0.2, ease:'power2.out'}}, {NO:.2f});
  tl.to('#o-sig', {{opacity:0.75, duration:0.2}}, {NO + 0.2:.2f});
  tl.fromTo('#o-img', {{y:0}}, {{y:-140, duration:0.9, ease:'power2.inOut'}}, {NO + 0.2:.2f});
  tl.fromTo('#o-chip', {{autoAlpha:0, y:40, scale:0.8}}, {{autoAlpha:1, y:0, scale:1, duration:0.25, ease:'back.out(2)'}}, {NO + 0.15:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e3 - s3 - 0.22:.2f});
"""))

# ---------- 4. KETIK NAMA BRAND → semua app atas nama kamu ----------
s4, e4 = e3, t("Pakai") - 0.12
NM = "Kasir Juragan"
nspans = "".join(f'<span id="m-{i}" class="lay" style="position:static">{c if c != " " else "&nbsp;"}</span>' for i, c in enumerate(NM))
TY = t("Ketik") - s4 + 0.15
SW = t("semua", 15) - s4
scenes["merek"] = (s4, e4 - s4, scene("merek", e4 - s4, PHONE_CSS + CHIP + f"""
  #m-lb {{ position:absolute; left:214px; top:300px; color:{KRM}; font-size:28px; opacity:.8; }}
  #m-box {{ position:absolute; left:190px; top:345px; width:700px; height:112px; border-radius:28px; background:{KRM}; display:flex; align-items:center; padding-left:34px;
     border:5px solid {ACC}; box-shadow:0 20px 50px rgba(0,0,0,.45); }}
  #m-q {{ color:{INK}; font-size:54px; display:flex; white-space:nowrap; }}
  #m-cur {{ width:4px; height:58px; background:{INK}; margin-left:4px; }}
  #m-ph {{ top:490px; height:626px; }} #m-ph .in {{ height:590px; }}
  #m-chip {{ top:1000px; }}
""", f"""
  <div id="m-lb" class="fm lay">Nama brand kamu</div>
  <div id="m-box" class="lay"><div id="m-q" class="f">{nspans}<i id="m-cur"></i></div></div>
  <div id="m-ph" class="ph lay"><div class="in"><img id="m-a" src="assets/app/sebelum.png"><img id="m-b" class="lay" src="assets/app/sesudah-depan.png"></div></div>
  <div id="m-chip" class="chip f lay">Semua atas nama kamu</div>
""", f"""
  tl.fromTo('#m-ph', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, 0);
  up('#m-lb', 0.05, 20); tl.fromTo('#m-box', {{autoAlpha:0, scale:0.85}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(1.7)'}}, 0.05);
  for (var i=0;i<{len(NM)};i++) tl.set('#m-'+i, {{autoAlpha:1}}, {TY:.2f} + i*0.055);
  tl.to('#m-cur', {{opacity:0, duration:0.01, yoyo:true, repeat:11, repeatDelay:0.25}}, 0.2);
  tl.fromTo('#m-b', {{autoAlpha:0, scale:1.08}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'power2.out'}}, {SW:.2f});
  tl.fromTo('#m-ph', {{scale:1}}, {{scale:1.04, duration:0.12, yoyo:true, repeat:1, immediateRender:false}}, {SW:.2f});
  tl.fromTo('#m-chip', {{autoAlpha:0, y:40, scale:0.8}}, {{autoAlpha:1, y:0, scale:1, duration:0.25, ease:'back.out(2)'}}, {t("atas") - s4 - 0.1:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e4 - s4 - 0.22:.2f});
"""))

# ---------- 5. PAKAI SENDIRI / JUAL LAGI ----------
s5, e5 = e4, t("Rp99.000") - 0.15
scenes["jalur"] = (s5, e5 - s5, scene("jalur", e5 - s5, f"""
  .jl {{ position:absolute; left:150px; width:780px; height:300px; border-radius:40px; padding:40px 46px; }}
  .jl .k {{ font-size:34px; opacity:.75; }}
  .jl .b {{ font-size:66px; margin-top:12px; line-height:1.08; }}
  #j-1 {{ top:360px; background:{KRM}; color:{INK}; }}
  #j-2 {{ top:700px; background:{ACC}; color:{INK}; }}
  #j-or {{ position:absolute; left:0; right:0; margin:auto; top:664px; width:110px; height:72px; border-radius:36px; background:{BG}; color:{KRM}; font-size:36px;
     display:flex; align-items:center; justify-content:center; z-index:2; }}
""", f"""
  <div id="j-1" class="jl lay"><div class="k fm">Pilihan 1</div><div class="b f">Pakai buat<br>usaha sendiri</div></div>
  <div id="j-or" class="f lay">atau</div>
  <div id="j-2" class="jl lay"><div class="k fm">Pilihan 2</div><div class="b f">Jual lagi<br>pakai brandmu</div></div>
""", f"""
  tl.fromTo('#j-1', {{autoAlpha:0, x:-260}}, {{autoAlpha:1, x:0, duration:0.35, ease:'back.out(1.4)'}}, 0.02);
  pop('#j-or', {t("atau", 18) - s5 - 0.05:.2f}, 0.5);
  tl.fromTo('#j-2', {{autoAlpha:0, x:260}}, {{autoAlpha:1, x:0, duration:0.35, ease:'back.out(1.4)'}}, {t("jual") - s5 - 0.15:.2f});
  tl.to('#root > *', {{autoAlpha:0, y:-50, duration:0.2, ease:'power2.in'}}, {e5 - s5 - 0.22:.2f});
"""))

# ---------- 6. HARGA + CTA ----------
s6 = e5
d6 = DUR - s6
CL = t("sekarang.", 23) - s6
scenes["harga"] = (s6, d6, scene("harga", d6, f"""
  .tag {{ position:absolute; width:620px; height:290px; background:{ACC}; border-radius:36px; box-shadow:0 30px 60px rgba(0,0,0,.45);
     display:flex; align-items:center; justify-content:center; }}
  .tag .hole {{ position:absolute; left:40px; top:50%; width:46px; height:46px; margin-top:-23px; border-radius:50%; background:{BG}; }}
  .tag .tp {{ color:{INK}; font-size:96px; margin-left:70px; white-space:nowrap; }}
  #p-tag {{ left:230px; top:330px; }}
  #p-c1 {{ position:absolute; left:0; right:0; margin:auto; width:max-content; top:680px; background:{KRM}; color:{INK}; font-size:50px; padding:12px 40px 18px; border-radius:40px; }}
  #p-btn {{ position:absolute; left:240px; top:840px; width:600px; height:140px; border-radius:70px; background:{KRM}; color:{INK}; font-size:58px;
     display:flex; align-items:center; justify-content:center; box-shadow:0 20px 50px rgba(0,0,0,.45); }}
  #p-hand {{ position:absolute; left:640px; top:920px; }}
""", f"""
  <div id="p-tag" class="tag lay"><div class="hole"></div><div class="tp f">Rp99.000</div></div>
  <div id="p-c1" class="f lay">aja, sekali bayar</div>
  <div id="p-btn" class="f lay">Pesan Sekarang</div>
  <svg id="p-hand" class="lay" width="120" height="140" viewBox="0 0 24 28"><path d="M9 2.5a1.8 1.8 0 0 1 3.6 0V12l5.4 1.2c1.6.4 2.5 1.9 2.1 3.5L18.4 24c-.3 1.1-1.3 1.9-2.5 1.9H10c-.8 0-1.6-.4-2.1-1L3 18.6a1.9 1.9 0 0 1 2.7-2.6L9 18.6z" fill="#fff" stroke="{INK}" stroke-width="1.2"/></svg>
""", f"""
  tl.fromTo('#p-tag', {{autoAlpha:0, scale:0.5, rotation:-10}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.4, ease:'back.out(1.6)'}}, 0.05);
  up('#p-c1', {t("aja.") - s6 - 0.1:.2f}, 40);
  pop('#p-btn', {t("Ketuk") - s6 - 0.15:.2f}, 0.6);
  tl.fromTo('#p-hand', {{autoAlpha:0, x:80, y:80}}, {{autoAlpha:1, x:0, y:0, duration:0.25, ease:'power2.out'}}, {t("pesan") - s6 - 0.1:.2f});
  tl.to('#p-btn', {{scale:0.94, duration:0.1, yoyo:true, repeat:1}}, {CL:.2f});
  tl.to('#p-btn', {{scale:1.05, duration:0.3, yoyo:true, repeat:1, ease:'sine.inOut'}}, {CL + 0.3:.2f});
"""))

# ---------- SUBTITLE ----------
cap, ng = captions(words, DUR, hl=ACC, fg="#ffffff", bg="rgba(11,37,41,.92)", top=1120)
scenes["caps"] = (0, DUR, cap)

# ---------- SFX: hanya benda yang ada di layar ----------
sfx = [("kardus", OP, 0.6),
       ("ting", s2 + TOT, 0.35),
       ("ketik", s4 + TY, 0.5),
       ("klik", s6 + CL, 0.7)]

tulis(P, scenes, DUR, BG, sfx, vo_dur=VO_DUR)
print("V10 dur", DUR, "caption groups", ng, "sfx", len(sfx))
