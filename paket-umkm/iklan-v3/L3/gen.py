#!/usr/bin/env python3
"""Iklan v3 L3 "Mau buka laundry" (Laundry Beres). HyperFrames 1080x1920, pola L1 (lihat ../v3_umum.py).
Adegan panduan PDF memakai rekaman layar asli (kecepatan normal).
Jalankan: python3 gen.py  lalu  npx --yes hyperframes@0.10.39 render -o out/L3.mp4"""
import json, os, sys
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from v3_umum import *  # noqa: F401,F403

words = json.load(open(os.path.join(P, "assets/words.json")))
t = Kata(words).t
VOD = vo_dur(P)
DUR = round(VOD + 2.4, 2)
scenes, sfx = {}, []
MESIN = ('<svg viewBox="0 0 64 64"><rect x="8" y="4" width="48" height="56" rx="8" fill="#fff"/><rect x="8" y="4" width="48" height="12" rx="6" fill="#bfdbfe"/>'
         '<circle cx="32" cy="38" r="15" fill="#3b82f6"/><circle cx="32" cy="38" r="10" fill="#93c5fd"/><circle cx="16" cy="10" r="2.5" fill="#1e3a8a"/></svg>')
KAL = ('<svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="48" rx="8" fill="#fff"/><rect x="6" y="10" width="52" height="14" rx="7" fill="#ef4444"/>'
       '<path d="M18 4v12M46 4v12" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/><text x="32" y="50" font-size="22" font-family="Poppins" font-weight="700" text-anchor="middle" fill="#0f172a">??</text></svg>')

# ===== 1. HOOK (biru) =====
e1 = t("Laundry", 3.5) - 0.1
h1, i1 = title("h-a", 330, 108, [[("Mau", 0), ("buka", 0)], [("laundry,", 1)]])
h2, i2 = title("h-b", 1080, 80, [[("tapi", 0), ("bingung", 0), ("modalnya", 0)], [("balik", 1), ("kapan?", 1)]])
scenes["hook"] = (0, e1, scene("hook", e1, TITLE_CSS + """
  #h-m { left:300px; top:640px; width:230px; height:230px; } #h-k { left:560px; top:640px; width:230px; height:230px; }
  #h-q { position:absolute; left:790px; top:560px; font-size:170px; color:#fde047; }
""", bg(BIRU) + h1 + h2 + f'<div id="h-m" class="ic lay">{MESIN}</div><div id="h-k" class="ic lay">{KAL}</div><div id="h-q" class="f lay">?</div>',
    HAND_JS + title_js(i1, [t("Mau"), t("buka"), t("laundry,")]) + title_js(i2, [t("tapi"), t("bingung"), t("modalnya"), t("balik"), t("kapan?")]) + f"""
  pop('#h-m', 0.35, 0.4);
  tl.to('#h-m', {{rotation:4, duration:0.08, yoyo:true, repeat:7}}, 0.8);
  pop('#h-k', {t("balik") - 0.05:.2f}, 0.4); pop('#h-q', {t("kapan?"):.2f}, 0.3);
  tl.to('#h-q', {{rotation:12, duration:0.12, yoyo:true, repeat:3}}, {t("kapan?") + 0.3:.2f});
  outAll({e1 - 0.2:.2f});
"""))
sfx += [("pop", 0.35, 0.35), ("pop", t("balik") - 0.05, 0.35), ("pop", t("kapan?"), 0.3)]

# ===== 2. SIMULASI (toska): Lainnya -> Alat bonus -> Simulasi =====
s2, e2 = e1, t("Masukkan") - 0.1
d2 = e2 - s2
LG, TSM = t("Laundry", 3.5) - s2, t("simulasi") - s2
scenes["simulasi"] = (s2, d2, scene("simulasi", d2, PHONE_CSS + """
  #s-logo { position:absolute; left:0; right:0; top:620px; margin:auto; width:300px; height:300px; z-index:11; }
  #s-nm { position:absolute; left:0; right:0; top:960px; text-align:center; color:#fff; font-size:96px; z-index:11; }
""", bg(TOSKA) + f"""
  <div id="s-hd" class="head f lay"><img src="assets/logo.svg">Simulasi buka laundry</div>
  {phone("s", ["menu", "alat", "sim"], box("s-b1", 30, 690, 750, 792) + box("s-b2", 30, 280, 750, 340) + tool("s"))}
  <img id="s-logo" class="lay" src="assets/logo.svg"><div id="s-nm" class="f lay">Laundry Beres</div>
""", HAND_JS + f"""
  tl.fromTo('#s-logo', {{autoAlpha:0, scale:0.3, rotation:-20}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.4, ease:'back.out(1.8)'}}, {LG:.2f});
  up('#s-nm', {LG + 0.2:.2f}, 40);
  tl.to(['#s-logo','#s-nm'], {{autoAlpha:0, scale:0.4, y:-560, duration:0.3, ease:'power2.in'}}, {LG + 0.65:.2f});
  up('#s-hd', {LG + 0.85:.2f}, 30);
  tl.fromTo('#s-ph', {{y:1800}}, {{y:0, duration:0.45, ease:'power3.out'}}, {LG + 0.6:.2f});
  zoom('#s-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#s-h', 390, 741, {LG + 0.9:.2f}); hl('#s-b1', {TSM - 0.15:.2f}); press('#s-h', '#s-r', 390, 741, {TSM:.2f});
  swap('#s-alat', {TSM + 0.15:.2f}); tl.set('#s-b1', {{autoAlpha:0}}, {TSM + 0.15:.2f});
  handTo('#s-h', 390, 310, {TSM + 0.2:.2f}); hl('#s-b2', {TSM + 0.55:.2f}); press('#s-h', '#s-r', 390, 310, {TSM + 0.8:.2f});
  swap('#s-sim', {TSM + 0.95:.2f}); tl.set('#s-b2', {{autoAlpha:0}}, {TSM + 0.95:.2f}); handOut('#s-h', {TSM + 1.0:.2f});
"""))
sfx += [("pop", s2 + LG, 0.45), ("klik", s2 + TSM, 0.6), ("klik", s2 + TSM + 0.8, 0.6)]

# ===== 3. INPUT + HASIL (kuning -> ungu): modal mesin, tarif -> balik modal =====
s3, e3 = e2, t("Dapat") - 0.1
d3 = e3 - s3
TMO, TTR, TBL = t("modal") - s3, t("tarif,") - s3, t("balik", 10) - s3
ov = (patch("i-m", 52, 432, 377, 502, "25000000", 33) + patch("i-t", 52, 585, 377, 655, "7000", 33)
      + box("i-pk", 26, 923, 754, 1417) + box("i-bm", 40, 1330, 520, 1412) + tool("i"))
scenes["input"] = (s3, d3, scene("input", d3, PHONE_CSS, bg(KNG) + bg(UNGU, "bg2", True) + f"""
  <div id="i-hd" class="head f lay">Masukkan modal & tarif</div>
  <div id="i-hd2" class="head f lay">Perkiraan balik modal</div>
  {phone("i", ["sim"], ov)}
  <div id="i-tag" class="tag lay">Angka contoh</div>
  <div id="i-c1" class="chip f lay">Balik modal <b>±18 bulan</b></div>
""", HAND_JS + f"""
  up('#i-hd', 0.02, 30); pop('#i-tag', 0.2, 0.6);
  zoom('#i-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#i-h', 215, 467, 0.05); press('#i-h', '#i-r', 215, 467, {TMO:.2f});
  tl.set('#i-m', {{autoAlpha:1}}, {TMO + 0.02:.2f}); typeIn('#i-m-', 8, {TMO + 0.08:.2f}, 0.05);
  handTo('#i-h', 215, 620, {TTR - 0.42:.2f}); press('#i-h', '#i-r', 215, 620, {TTR:.2f});
  tl.set('#i-t', {{autoAlpha:1}}, {TTR + 0.02:.2f}); typeIn('#i-t-', 4, {TTR + 0.08:.2f}, 0.06);
  handOut('#i-h', {TTR + 0.4:.2f});
  tl.to('#i-hd', {{autoAlpha:0, duration:0.15}}, {TTR + 0.45:.2f});
  tl.fromTo('#bg2', {{autoAlpha:0}}, {{autoAlpha:1, duration:0.35}}, {TTR + 0.5:.2f}); up('#i-hd2', {TTR + 0.6:.2f}, 30);
  zoom('#i-zz', 1.15, 390, 954, {TTR + 0.55:.2f}, 0.5);
  hl('#i-pk', {TTR + 1.0:.2f});
  tl.to('#i-pk', {{autoAlpha:0, duration:0.15}}, {TBL - 0.2:.2f}); hl('#i-bm', {TBL - 0.1:.2f}); chip('#i-c1', {TBL:.2f});
  outAll({d3 - 0.15:.2f});
"""))
sfx += [("klik", s3 + TMO, 0.6), ("ketik", s3 + TMO + 0.08, 0.45), ("klik", s3 + TTR, 0.6), ("ketik", s3 + TTR + 0.08, 0.4), ("ting", s3 + TBL, 0.5)]

# ===== 4. PANDUAN PDF (pink): rekaman layar asli =====
s4, e4 = e3, t("plus") - 0.1
d4 = e4 - s4
scenes["pdf"] = (s4, d4, scene("pdf", d4, PHONE_CSS, bg(PINK) + f"""
  <div id="p-hd" class="head f lay">📘 Panduan PDF</div>
  {phone("p", [])}
""", HAND_JS + f"""
  up('#p-hd', 0.02, 30);
  outAll({d4 - 0.15:.2f});
"""))
scenes["pdf-ov"] = (s4, d4, scene("pdf-ov", d4, PHONE_CSS, '<div id="p-c1" class="chip f lay">Buka laundry <b>dari nol</b></div>', HAND_JS + f"""
  chip('#p-c1', {t("panduan") - s4:.2f});
  tl.to('#p-c1', {{autoAlpha:0, duration:0.15}}, {d4 - 0.15:.2f});
"""))
VID = [("v1", "pdf", s4, d4, 0.0)]
sfx += [("pop", s4 + 0.02, 0.3), ("pop", t("panduan"), 0.3)]

# ===== 5. KASIR (biru muda): nama terketik, tambah ke nota =====
s5, e5 = e4, t("Sekali") - 0.1
d5 = e5 - s5
TA, TS = t("aplikasi") - s5, t("siap") - s5
ov = patch("k-nm", 52, 304, 723, 377, "Mbak Dewi", 33) + box("k-it", 40, 1040, 740, 1150) + tool("k")
scenes["kasir"] = (s5, d5, scene("kasir", d5, PHONE_CSS, bg(BMUDA) + f"""
  <div id="k-hd" class="head f lay">Plus aplikasi kasirnya</div>
  {phone("k", ["kasir-a", "kasir-c"], ov)}
  <div id="k-c1" class="chip f lay">Nota <b>Rp35.000</b> jadi</div>
  <div id="k-hd2" class="head f lay">Siap dipakai begitu buka</div>
""", HAND_JS + f"""
  up('#k-hd', 0.02, 30);
  tl.fromTo('#k-ph', {{x:900}}, {{x:0, duration:0.35, ease:'power3.out'}}, 0);
  zoom('#k-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#k-h', 388, 340, 0.15); press('#k-h', '#k-r', 388, 340, {TA:.2f});
  tl.set('#k-nm', {{autoAlpha:1}}, {TA + 0.02:.2f}); typeIn('#k-nm-', 9, {TA + 0.08:.2f}, 0.05);
  handTo('#k-h', 390, 962, {TA + 0.45:.2f}); press('#k-h', '#k-r', 390, 962, {TA + 0.9:.2f});
  swap('#k-kasir-c', {TA + 1.02:.2f}); tl.set('#k-nm', {{autoAlpha:0}}, {TA + 1.02:.2f}); handOut('#k-h', {TA + 1.05:.2f});
  hl('#k-it', {TA + 1.1:.2f}); chip('#k-c1', {TA + 1.1:.2f});
  tl.to('#k-hd', {{autoAlpha:0, duration:0.15}}, {TS - 0.1:.2f}); up('#k-hd2', {TS:.2f}, 30);
  outAll({d5 - 0.15:.2f});
"""))
sfx += [("klik", s5 + TA, 0.6), ("ketik", s5 + TA + 0.08, 0.45), ("klik", s5 + TA + 0.9, 0.6), ("kasir", s5 + TA + 1.1, 0.55), ("pop", s5 + TS, 0.3)]

# ===== 6. PENUTUP (ungu) =====
s6 = e5
d6 = DUR - s6
TSB, TRP = t("Sekali") - s6, t("Rp99.000.") - s6
scenes["tutup"] = (s6, d6, scene("tutup", d6, TUTUP_CSS, bg(UNGU) + tutup_body(p1="Aplikasi + panduan PDF"),
                                 tutup_js(d6, TSB, TRP, TRP + 0.6, TRP + 1.0, TRP + 1.3)))
sfx += [("pop", s6 + 0.02, 0.35), ("kasir", s6 + TRP + 0.15, 0.6), ("ting", s6 + TRP + 1.3, 0.3)]

cw = [w for w in words if e1 - 0.1 <= w["start"] < s6 - 0.1]
cap, ng = captions(cw, DUR, hl=KUNING, fg="#ffffff", bg="rgba(15,23,42,.88)", top=1610)
scenes["caps"] = (0, DUR, cap)
tulis(P, scenes, sfx, DUR, VOD, videos=VID, z_over=("pdf-ov",))
print("L3 dur", DUR, "caps", ng, "sfx", len(sfx))
