#!/usr/bin/env python3
"""Iklan v3 M2 "Jual aplikasi, bukan ebook" (45 Mini Apps hak jual ulang, VO wanita). HyperFrames 1080x1920, pola M3.
Jalankan: python3 ../vo_waktu.py M2 && python3 gen.py && npx --yes hyperframes@0.10.39 render -o out/M2.mp4"""
import json, os, sys
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from m12_umum import *  # noqa: F401,F403

ikon = siapkan_m(P)
ico = ico_f(ikon)
SL = list(ikon)
KT = json.load(open(os.path.join(P, "assets/app/kotak.json")))
words = json.load(open(os.path.join(P, "assets/words.json")))
t = Kata(words).t
VOD = vo_dur(P)
DUR = round(VOD + 2.2, 2)
scenes, sfx = {}, []
HATI = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" fill="{f}" stroke="{s}" stroke-width="1.8"/></svg>'

# ===== 1. EBOOK DIBACA SEKALI LALU BERDEBU (pink) =====
e1 = t("Coba") - 0.1
ttl, ids = title("e-t", 200, 100, [[("Masih", 0), ("jualan", 0)], [("ebook?", 1)]])
TE, TD, TL = t("ebook"), t("dibaca"), t("lupa")
debu = "".join(f'<i id="e-d{i}" class="dd lay" style="left:{380 + (i * 53) % 330}px;top:{600 + (i * 97) % 440}px;width:{10 + i % 3 * 6}px;height:{10 + i % 3 * 6}px"></i>' for i in range(14))
scenes["ebook"] = (0, e1, scene("ebook", e1, TITLE_CSS + f"""
  #e-bk {{ position:absolute; left:360px; top:560px; width:360px; height:480px; perspective:1400px; }}
  #e-pg {{ position:absolute; inset:0; border-radius:10px 24px 24px 10px; background:#fff;
     background-image:repeating-linear-gradient(#fff 0 40px, #e5e7eb 40px 44px); box-shadow:0 30px 60px rgba(0,0,0,.35); }}
  #e-cv {{ position:absolute; inset:0; border-radius:10px 24px 24px 10px; background:linear-gradient(150deg,#f97316,#be123c); transform-origin:0 50%;
     display:flex; flex-direction:column; align-items:center; justify-content:center; color:#fff; box-shadow:0 30px 60px rgba(0,0,0,.35); }}
  #e-cv b {{ font:700 76px Poppins; }} #e-cv i {{ width:200px; height:12px; background:rgba(255,255,255,.6); border-radius:6px; margin-top:22px; }}
  .dd {{ position:absolute; border-radius:50%; background:rgba(120,113,108,.75); z-index:3; }}
  #e-wb {{ position:absolute; left:640px; top:540px; width:120px; height:120px; z-index:3; }}
  .pl2 {{ position:absolute; left:0; right:0; margin:auto; top:1120px; width:max-content; background:#fff; color:{INK}; font-size:58px; padding:12px 40px 20px; border-radius:999px; }}
""", bg(PINK) + ttl + f"""
  <div id="e-bk" class="lay"><div id="e-pg"></div><div id="e-cv"><b>EBOOK</b><i></i><i style="width:140px"></i></div></div>
  {debu}<svg id="e-wb" class="lay" viewBox="0 0 24 24"><path d="M24 0L0 24M24 0v24M24 0H0M24 6c-4 1-5 2-6 6M24 12c-6 1-8 3-9 9M18 0c-1 4-2 5-6 6M12 0c-1 6-3 8-9 9" stroke="#e7e5e4" stroke-width="1" fill="none"/></svg>
  <div id="e-p1" class="pl2 f lay">Dibaca <b style="color:{ORANYE}">1×</b></div>
  <div id="e-p2" class="pl2 f lay">Lalu <b style="color:#64748b">terlupa</b></div>
""", HAND_JS + title_js(ids, [t("Masih"), t("jualan"), TE]) + f"""
  pop('#e-bk', {TE + 0.05:.2f}, 0.5);
  tl.to('#e-cv', {{rotationY:-150, duration:0.45, ease:'power2.inOut'}}, {TD - 0.05:.2f});
  pop('#e-p1', {t("sekali") - 0.05:.2f}, 0.6);
  tl.to('#e-cv', {{rotationY:0, duration:0.35, ease:'power2.inOut'}}, {TL - 0.45:.2f});
  tl.to('#e-p1', {{autoAlpha:0, duration:0.1}}, {TL - 0.1:.2f}); pop('#e-p2', {TL - 0.05:.2f}, 0.6);
  tl.to('#e-bk', {{filter:'grayscale(1) brightness(.75)', duration:0.4}}, {TL - 0.1:.2f});
  for (var i=0;i<14;i++) tl.fromTo('#e-d'+i, {{autoAlpha:0, y:-60}}, {{autoAlpha:1, y:0, duration:0.4, ease:'power1.out'}}, {TL:.2f} + i*0.03);
  tl.fromTo('#e-wb', {{autoAlpha:0, scale:0.4}}, {{autoAlpha:1, scale:1, duration:0.35}}, {TL + 0.2:.2f});
  outAll({e1 - 0.15:.2f});
"""))
sfx += [("pop", TE + 0.05, 0.35), ("whoosh", TD - 0.05, 0.3), ("ting", t("sekali"), 0.3), ("salah", TL, 0.3)]

# ===== 2. APLIKASI DIPAKAI TIAP HARI (hijau) =====
s2, e2 = e1, t("Kasir") - 0.1
d2 = e2 - s2
ttl, ids = title("h-t", 150, 76, [[("Jual", 0), ("yang", 0), ("dipakai", 1)], [("tiap", 1), ("hari", 1)]])
TDp, TT, TA = t("dipakai") - s2, t("tiap") - s2, t("aplikasi") - s2
HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
kal = "".join(f'<div id="h-d{i}" class="dy" style="left:{142 + i * 116}px"><span>{h}</span><i id="h-c{i}" class="lay">✓</i></div>' for i, h in enumerate(HARI))
scenes["harian"] = (s2, d2, scene("harian", d2, TITLE_CSS + ICO_CSS + PHONE_CSS + f"""
  .dy {{ position:absolute; top:500px; width:100px; height:140px; border-radius:22px; background:rgba(255,255,255,.18); color:#fff; text-align:center; font:600 34px Poppins; padding-top:14px; }}
  .dy i {{ position:absolute; left:20px; top:60px; width:60px; height:60px; border-radius:50%; background:{KUNING}; color:#14532d; font:700 40px/60px Poppins; font-style:normal; }}
  #h-ic {{ position:absolute; left:430px; top:730px; }}
  #h-pl {{ position:absolute; left:0; right:0; margin:auto; top:1050px; width:max-content; background:#fff; color:#15803d; font-size:72px; padding:12px 48px 22px; border-radius:999px; }}
""", bg(HIJAU) + ttl + kal + f'<div id="h-ic" class="lay">{ico("kasir", 220)}</div><div id="h-pl" class="f lay">Aplikasi</div>'
    + f'<div id="h-r" class="rip lay"></div>' + HAND.format(id="h-h"), HAND_JS + title_js(ids, [x - s2 for x in (t("Coba"), t("yang", t("Coba")), t("dipakai"), t("tiap"), t("hari"))]) + f"""
  for (var i=0;i<7;i++) tl.fromTo('#h-d'+i, {{autoAlpha:0, y:40}}, {{autoAlpha:1, y:0, duration:0.25}}, 0.05 + i*0.03);
  pop('#h-ic', 0.15, 0.5);
  handIn('#h-h', 540, 840, 0.2); press('#h-h', '#h-r', 540, 840, {max(0.65, TDp):.2f});
  for (var i=0;i<7;i++) {{ tl.fromTo('#h-c'+i, {{autoAlpha:0, scale:0}}, {{autoAlpha:1, scale:1, duration:0.18, ease:'back.out(3)'}}, {TT:.2f} + i*0.09);
     tl.to('#h-h', {{scale:0.88, duration:0.04, yoyo:true, repeat:1, transformOrigin:'45% 5%'}}, {TT:.2f} + i*0.09); }}
  handOut('#h-h', {TT + 0.75:.2f});
  tl.fromTo('#h-ic', {{scale:1}}, {{scale:1.25, duration:0.18, yoyo:true, repeat:1, immediateRender:false}}, {TA:.2f}); pop('#h-pl', {TA:.2f}, 0.6);
  outAll({d2 - 0.12:.2f});
"""))
sfx += [("klik", s2 + max(0.65, TDp), 0.6), ("ting", s2 + TT, 0.3), ("ting", s2 + TT + 0.45, 0.25), ("pop", s2 + TA, 0.4)]

# ===== 3. KASIR, STOK, CATATAN UTANG, NOTA (biru muda): layar asli per kata =====
s3, e3 = e2, t("Ada") - 0.1
d3 = e3 - s3
L4 = [("kasir", "kasir-c", "Kasir,", (30, 1293, 750, 1640)), ("stok", "stok", "stok,", KT["stok-gas"]),
      ("utang", "utang", "utang,", KT["utang-tot"]), ("nota", "nota", "nota.", KT["nota-doni"])]
row = "".join(f'<div id="j-i{i}" class="ji lay" style="left:{288 + i * 136}px">{ico(s, 96)}</div>' for i, (s, *_ ) in enumerate(L4))
ov = "".join(box(f"j-b{i}", *b) for i, (*_, b) in enumerate(L4))
TW = [t(w) - s3 for _, _, w, _ in L4]
js = ""
for i, tw in enumerate(TW):
    js += f"  swap('#j-{L4[i][1]}', {tw - 0.05:.2f}); hl('#j-b{i}', {tw:.2f});\n"
    js += f"  tl.to('#j-i{i}', {{scale:1.25, opacity:1, duration:0.2}}, {tw - 0.05:.2f}); tl.set('#j-i{i} .ico', {{outline:'7px solid {ORANYE}'}}, {tw - 0.05:.2f});\n"
    if i:
        js += f"  tl.to('#j-b{i - 1}', {{autoAlpha:0, duration:0.08}}, {tw - 0.1:.2f}); tl.to('#j-i{i - 1}', {{scale:1, opacity:0.45, duration:0.15}}, {tw - 0.05:.2f}); tl.set('#j-i{i - 1} .ico', {{outline:'none'}}, {tw - 0.05:.2f});\n"
scenes["empat"] = (s3, d3, scene("empat", d3, ICO_CSS + PHONE_CSS + ".ji { position:absolute; top:130px; } .ji .ico { outline-offset:4px; }", bg(BMUDA) + f"""
  {row}{phone("j", ["kasir-c", "stok", "utang", "nota"], ov)}<div class="tag lay" id="j-tag" style="top:{PY + 120}px">Angka contoh</div>
""", HAND_JS + f"""
  for (var i=0;i<4;i++) tl.fromTo('#j-i'+i, {{autoAlpha:0, y:-40}}, {{autoAlpha:0.45, y:0, duration:0.25}}, 0.02 + i*0.05);
  tl.fromTo('#j-ph', {{y:1800}}, {{y:0, duration:0.35, ease:'power3.out'}}, 0.0); show('#j-tag', 0.3);
{js}  outAll({d3 - 0.12:.2f});
"""))
sfx += [("pop", s3 + tw, 0.35) for tw in TW[:3]] + [("ting", s3 + TW[3], 0.4)]

# ===== 4. ADA 45, SEMUANYA SUDAH JADI (ungu) =====
s4, e4 = e3, t("Ganti") - 0.1
d4 = e4 - s4
TL5, TJ = t("lima") - s4, t("jadi") - s4
scenes["grid"] = (s4, d4, scene("grid", d4, GRID_CSS + f"""
  #g-t {{ position:absolute; left:0; right:0; top:260px; text-align:center; color:#fff; font-size:96px; }}
  #g-t b {{ color:{KUNING}; }}
  #g-c {{ position:absolute; left:0; right:0; margin:auto; top:1210px; width:max-content; background:#fff; color:#6d28d9; font-size:64px; padding:12px 48px 22px; border-radius:999px; }}
""", bg(UNGU) + f'<div id="g-t" class="f lay"><b id="g-n">0</b> aplikasi</div>' + grid(ico, SL, "g", top=560, check=True) + '<div id="g-c" class="f lay">Semuanya sudah jadi</div>', HAND_JS + f"""
  up('#g-t', 0.0, 30);
  {grid_js("g", 0.05, 0.015)}
  var o={{v:0}}; tl.to(o, {{v:45, duration:{max(0.4, TL5 - 0.05):.2f}, ease:'power1.out', onUpdate:function(){{ document.getElementById('g-n').textContent=Math.round(o.v); }}}}, 0.05);
  tl.fromTo('#g-n', {{scale:1}}, {{scale:1.3, duration:0.15, yoyo:true, repeat:1}}, {TL5:.2f});
  for (var i=0;i<45;i++) tl.fromTo('#gk'+i, {{autoAlpha:0, scale:0}}, {{autoAlpha:1, scale:1, duration:0.16, ease:'back.out(3)'}}, {t("semuanya") - s4:.2f} + i*0.012);
  pop('#g-c', {TJ - 0.05:.2f}, 0.5);
  outAll({d4 - 0.12:.2f});
"""))
sfx += [("whoosh", s4 + 0.05, 0.4), ("ting", s4 + TL5, 0.45), ("kasir", s4 + TJ, 0.45)]

# ===== 5. GANTI NAMA & LOGO JADI MEREKMU (pink) =====
s5, e5 = e4, t("Posting") - 0.1
d5 = e5 - s5
TG, TN, TLg, TM = t("Ganti") - s5, t("nama") - s5, t("logonya") - s5, t("merekmu") - s5
NM = "Rina Apps"
nspans, ov = merek_body(NM, logo=True)
scenes["merek"] = (s5, d5, scene("merek", d5, PHONE_CSS + MEREK_CSS, bg(PINK) + f"""
  <div id="m-hd" class="head f lay">Ganti nama & logo</div>
  <div id="m-lb" class="fm lay">Nama usaha</div>
  <div id="m-in" class="lay"><div id="m-q" class="f">{nspans}<i id="m-cur"></i></div></div>
  {phone("m", ["merek-a", "merek-b"], ov)}
  <div id="m-c1" class="chip f lay">Jadi <b>merekmu</b> sendiri</div>
""", HAND_JS + f"""
  up('#m-hd', 0.02, 30);
  tl.fromTo('#m-ph', {{y:1800}}, {{y:0, duration:0.35, ease:'power3.out'}}, 0.0);
  up('#m-lb', 0.15, 20); tl.fromTo('#m-in', {{autoAlpha:0, scale:0.85}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(1.7)'}}, 0.15);
  handIn('#m-h', 280, 60, 0.1); press('#m-h', '#m-r', 280, 60, {max(0.5, TG):.2f});
  tl.to('#m-cur', {{opacity:0, duration:0.01, yoyo:true, repeat:9, repeatDelay:0.2}}, 0.2);
  for (var i=0;i<{len(NM)};i++) tl.set('#m-'+i, {{opacity:1}}, {TN - 0.05:.2f} + i*0.06);
  handTo('#m-h', 68, 64, {TLg - 0.45:.2f}); press('#m-h', '#m-r', 68, 64, {TLg - 0.05:.2f});
  hl('#m-lb2', {TLg:.2f}); pop('#m-lg', {TLg + 0.05:.2f}, 0.4); handOut('#m-h', {TLg + 0.25:.2f});
  tl.to(['#m-lb2','#m-in','#m-lb'], {{autoAlpha:0, duration:0.12}}, {TM - 0.2:.2f});
  swap('#m-merek-b', {TM - 0.1:.2f}); hl('#m-hb', {TM - 0.05:.2f}); chip('#m-c1', {TM:.2f});
  tl.fromTo('#m-ph', {{scale:1}}, {{scale:1.04, duration:0.12, yoyo:true, repeat:1, immediateRender:false}}, {TM - 0.1:.2f});
  outAll({d5 - 0.12:.2f});
"""))
sfx += [("klik", s5 + max(0.5, TG), 0.6), ("ketik", s5 + TN - 0.05, 0.5), ("klik", s5 + TLg - 0.05, 0.6), ("pop", s5 + TLg + 0.05, 0.35), ("ting", s5 + TM, 0.5)]

# ===== 6. POSTING DEMO DI SOSMED, LINK DI BIO (kuning) — tanpa logo merek sosmed =====
s6, e6 = e5, t("Sembilan") - 0.1
d6 = e6 - s6
TP, TDm, TS, TTr, TB = t("Posting") - s6, t("demonya") - s6, t("sosmed") - s6, t("taruh") - s6, t("bio") - s6
hati = "".join(f'<div id="s-h{i}" class="hh lay" style="left:{700 + (i % 3) * 50}px">{HATI.format(f="#ef4444", s="#ef4444")}</div>' for i in range(5))
RANTAI = '<svg viewBox="0 0 24 24" style="width:44px;height:44px;vertical-align:middle;margin-right:10px"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" stroke="#2563eb" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>'
scenes["sosmed"] = (s6, d6, scene("sosmed", d6, PHONE_CSS + f"""
  #s-cd {{ position:absolute; left:210px; top:250px; width:660px; height:1060px; border-radius:40px; background:#fff; box-shadow:0 30px 70px rgba(0,0,0,.35); overflow:hidden; }}
  .av {{ width:84px; height:84px; border-radius:50%; background:linear-gradient(140deg,#f472b6,#db2777); color:#fff; font:700 34px/84px Poppins; text-align:center; flex:none; }}
  #s-hd {{ display:flex; align-items:center; gap:20px; padding:24px 28px; font:700 38px Poppins; color:{INK}; }}
  #s-md {{ position:relative; margin:0 28px; height:760px; border-radius:26px; overflow:hidden; background:#e2e8f0; }}
  #s-md img {{ position:absolute; left:0; top:0; width:100%; transform-origin:50% 40%; }}
  #s-pb {{ position:absolute; left:50%; top:50%; width:150px; height:150px; margin:-75px 0 0 -75px; border-radius:50%; background:rgba(15,23,42,.65); }}
  #s-pb:after {{ content:''; position:absolute; left:58px; top:42px; border-left:52px solid #fff; border-top:33px solid transparent; border-bottom:33px solid transparent; }}
  #s-pr {{ position:absolute; left:0; bottom:0; height:10px; width:100%; background:{ORANYE}; transform-origin:0 50%; }}
  #s-cp {{ padding:18px 28px; font:500 32px Inter; color:#334155; display:flex; gap:22px; align-items:center; }}
  #s-cp svg {{ width:46px; height:46px; }}
  .hh {{ position:absolute; top:1150px; width:70px; height:70px; z-index:5; }}
  #s-pf {{ position:absolute; left:170px; top:420px; width:740px; border-radius:40px; background:#fff; padding:44px 40px; box-shadow:0 30px 70px rgba(0,0,0,.35); text-align:center; }}
  #s-pf .av {{ width:170px; height:170px; line-height:170px; font-size:64px; margin:0 auto 20px; }}
  #s-nm {{ font:700 54px Poppins; color:{INK}; }} #s-bio {{ font:500 36px Inter; color:#475569; margin:10px 0 26px; }}
  #s-ln {{ display:inline-block; font:700 40px Poppins; color:#2563eb; padding:16px 30px 20px; border-radius:22px; background:#eff6ff; position:relative; }}
  #s-lb {{ position:absolute; inset:-12px; border:8px solid {ORANYE}; border-radius:28px; }}
""", bg(KNG) + f"""
  <div id="s-cd" class="lay">
    <div id="s-hd"><div class="av">RA</div>Rina Apps</div>
    <div id="s-md"><img id="s-im" src="assets/app/kasir-c.png"><div id="s-pb"></div><div id="s-pr"></div></div>
    <div id="s-cp">{HATI.format(f="none", s="#334155")}<span>Kasir di HP buat warungmu. Link di bio</span></div>
  </div>{hati}
  <div id="s-pf" class="lay"><div class="av">RA</div><div id="s-nm">Rina Apps</div><div id="s-bio">Aplikasi kasir & stok untuk UMKM</div>
    <div id="s-ln">{RANTAI}Link di bio<div id="s-lb" class="lay"></div></div></div>
  <div id="s-r" class="rip lay"></div>{HAND.format(id="s-hn")}
""", HAND_JS + f"""
  tl.fromTo('#s-cd', {{autoAlpha:0, y:700, rotation:4}}, {{autoAlpha:1, y:0, rotation:0, duration:0.4, ease:'power3.out'}}, {max(0.02, TP - 0.1):.2f});
  handIn('#s-hn', 540, 680, {TP + 0.2:.2f}); press('#s-hn', '#s-r', 540, 680, {max(TP + 0.6, TDm - 0.05):.2f});
  tl.to('#s-pb', {{autoAlpha:0, scale:1.4, duration:0.2}}, {max(TP + 0.65, TDm):.2f}); handOut('#s-hn', {max(TP + 0.75, TDm + 0.1):.2f});
  tl.to('#s-im', {{scale:1.15, duration:{max(0.6, TTr - TDm):.2f}, ease:'none'}}, {TDm:.2f}); tl.fromTo('#s-pr', {{scaleX:0}}, {{scaleX:1, duration:{max(0.6, TTr - TDm):.2f}, ease:'none'}}, {TDm:.2f});
  for (var i=0;i<5;i++) tl.fromTo('#s-h'+i, {{autoAlpha:0, y:0, scale:0.5}}, {{autoAlpha:1, y:-420 - i*40, scale:1, duration:0.9, ease:'power1.out'}}, {TS - 0.05:.2f} + i*0.12);
  for (var i=0;i<5;i++) tl.to('#s-h'+i, {{autoAlpha:0, duration:0.2}}, {TS + 0.75:.2f} + i*0.12);
  tl.to('#s-cd', {{autoAlpha:0, x:-500, duration:0.3, ease:'power2.in'}}, {TTr - 0.15:.2f});
  tl.fromTo('#s-pf', {{autoAlpha:0, x:500}}, {{autoAlpha:1, x:0, duration:0.35, ease:'power3.out'}}, {TTr - 0.05:.2f});
  handIn('#s-hn', 540, 860, {TTr + 0.2:.2f}); press('#s-hn', '#s-r', 540, 860, {TB - 0.1:.2f}); hl('#s-lb', {TB:.2f});
  outAll({d6 - 0.12:.2f});
"""))
sfx += [("whoosh", s6 + max(0.02, TP - 0.1), 0.4), ("klik", s6 + max(TP + 0.6, TDm - 0.05), 0.6), ("pop", s6 + TS, 0.3),
        ("whoosh", s6 + TTr - 0.1, 0.3), ("klik", s6 + TB - 0.1, 0.6), ("ting", s6 + TB, 0.45)]

# ===== 7. PENUTUP (ungu): Rp99.000, sekali bayar, sudah termasuk hak jual ulang (23 Des) =====
s7 = e6
d7 = DUR - s7
TR = t("Sembilan") - s7; TSk = t("sekali", t("Sembilan")) - s7; TSd = t("sudah", t("Sembilan")) - s7; TC = t("Cek") - s7
logo = "".join(ico(s, 100, "display:inline-flex;margin:8px") for s in ["kasir", "stok", "utang", "nota"])
body = tutup_body(nama="45 Mini Apps", sb="Siap dijual pakai merekmu", harga="Rp99.000", p1="Sekali bayar", p2="Sudah termasuk hak jual ulang", ck="Cek di link")
body = body.replace('<img id="c-logo" class="lay" src="assets/logo.svg">', f'<div id="c-logo" class="lay">{logo}</div>')
# urutan muncul ikut VO: "sembilan puluh sembilan ribu" -> harga, "sekali bayar" -> pil 1, "sudah termasuk hak jual ulang" -> pil 2, "Cek di link"
scenes["tutup"] = (s7, d7, scene("tutup", d7, ICO_CSS + TUTUP_CSS + "#c-logo { width:480px !important; height:auto !important; top:200px !important; text-align:center; }"
                                 " #c-hg { font-size:136px; } #c-p1 { font-size:54px; background:" + KUNING + "; } #c-p2 { font-size:40px; }",
                                 bg(UNGU) + body, tutup_js(d7, 0.3, TR, TSk, TSd, TC)))
sfx += [("pop", s7 + 0.02, 0.35), ("kasir", s7 + TR, 0.6), ("pop", s7 + TSk, 0.3), ("pop", s7 + TSd, 0.3), ("ting", s7 + TC, 0.3)]

cw = [w for w in words if w["start"] < s7 - 0.1]
cap, ng = captions(cw, DUR, hl=KUNING, fg="#ffffff", bg="rgba(15,23,42,.88)", top=CAP_TOP)
scenes["caps"] = (0, DUR, cap)
tulis(P, scenes, sfx, DUR, VOD)
print("M2 dur", DUR, "caps", ng, "sfx", len(sfx))
