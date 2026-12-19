#!/usr/bin/env python3
"""Iklan v3 L2 "Cucian ketuker" (Laundry Beres). HyperFrames 1080x1920, pola L1 (lihat ../v3_umum.py).
Jalankan: python3 gen.py  lalu  npx --yes hyperframes@0.10.39 render -o out/L2.mp4"""
import json, os, sys
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from v3_umum import *  # noqa: F401,F403

words = json.load(open(os.path.join(P, "assets/words.json")))
t = Kata(words).t
VOD = vo_dur(P)
DUR = round(VOD + 2.2, 2)
scenes, sfx = {}, []
SHIRT = '<svg viewBox="0 0 64 64"><path d="M22 6 8 14l5 12 7-3v35h24V23l7 3 5-12-14-8c-2 5-6 7-10 7s-8-2-10-7z" fill="{c}" stroke="#0f172a" stroke-width="2.5"/></svg>'

# ===== 1. HOOK (biru): cucian ketuker? baju bertukar =====
e1 = t("Hah,") - 0.1
h1, i1 = title("h-a", 330, 104, [[("Cucian", 0), ("pelanggan", 0)], [("ketuker?", 1)]])
h2, i2 = title("h-b", 1150, 84, [[("Urusannya", 0), ("panjang.", 1)]])
scenes["hook"] = (0, e1, scene("hook", e1, TITLE_CSS + """
  #h-s1 { left:250px; top:700px; width:240px; height:240px; } #h-s2 { left:590px; top:700px; width:240px; height:240px; }
  .lbl { position:absolute; top:950px; width:240px; text-align:center; color:#fff; font-size:40px; }
""", bg(BIRU) + h1 + h2 + f"""
  <div id="h-s1" class="ic lay">{SHIRT.format(c="#fde047")}</div><div id="h-s2" class="ic lay">{SHIRT.format(c="#f472b6")}</div>
  <div id="h-l1" class="lbl fm lay" style="left:250px">Bu Ani</div><div id="h-l2" class="lbl fm lay" style="left:590px">Pak Budi</div>
""", HAND_JS + title_js(i1, [t("Cucian"), t("pelanggan"), t("ketuker?")]) + title_js(i2, [t("Urusannya"), t("panjang.")]) + f"""
  pop('#h-s1', 0.2, 0.4); pop('#h-s2', 0.35, 0.4); up('#h-l1', 0.4, 20); up('#h-l2', 0.5, 20);
  tl.to('#h-s1', {{x:340, duration:0.5, ease:'power2.inOut'}}, {t("ketuker?"):.2f});
  tl.to('#h-s2', {{x:-340, duration:0.5, ease:'power2.inOut'}}, {t("ketuker?"):.2f});
  tl.to(['#h-s1','#h-s2'], {{rotation:10, duration:0.08, yoyo:true, repeat:5}}, {t("ketuker?") + 0.55:.2f});
  outAll({e1 - 0.2:.2f});
"""))
sfx += [("pop", 0.2, 0.3), ("pop", 0.35, 0.3), ("whoosh", t("ketuker?"), 0.55)]

# ===== 2. MASALAH (merah): komplain -> ganti rugi =====
s2, e2 = e1, t("Di") - 0.1
d2 = e2 - s2
scenes["masalah"] = (s2, d2, scene("masalah", d2, """
  .kd { position:absolute; left:140px; width:800px; border-radius:36px; background:#fff; color:#0f172a; padding:34px 44px; box-shadow:0 20px 50px rgba(0,0,0,.3); }
  #m-1 { top:420px; font-size:56px; } #m-2 { top:640px; font-size:56px; }
  #m-3 { top:900px; background:#fde047; text-align:center; } #m-3 .a { font-size:46px; } #m-3 .b { font-size:120px; line-height:1.1; color:#b91c1c; }
""", bg(MERAH) + """
  <div id="m-1" class="kd f lay">😠 Pelanggan komplain</div>
  <div id="m-2" class="kd f lay">🔎 Baju dicari-cari</div>
  <div id="m-3" class="kd f lay"><div class="a">Bisa sampai</div><div class="b">Ganti rugi</div></div>
""", HAND_JS + f"""
  tl.fromTo('#m-1', {{autoAlpha:0, x:-300}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.5)'}}, 0.02);
  tl.fromTo('#m-2', {{autoAlpha:0, x:300}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.5)'}}, {t("bisa") - s2 - 0.1:.2f});
  tl.fromTo('#m-3', {{autoAlpha:0, scale:1.6}}, {{autoAlpha:1, scale:1, duration:0.22, ease:'power4.in'}}, {t("ganti") - s2 - 0.05:.2f});
  tl.to('#m-3', {{x:12, duration:0.05, yoyo:true, repeat:5}}, {t("ganti") - s2 + 0.2:.2f});
  outAll({d2 - 0.15:.2f});
"""))
sfx += [("pop", s2 + 0.02, 0.35), ("pop", t("bisa") - 0.1, 0.35), ("salah", t("ganti") + 0.15, 0.4)]

# ===== 3. TERIMA (toska): nama, kode, jumlah potong, foto =====
s3, e3 = e2, t("Waktu") - 0.1
d3 = e3 - s3
TN, TK, TP, TF = t("cucian", 7) - s3, t("kode,") - s3, t("jumlah") - s3, t("foto.") - s3
POT = [("kemeja", 52, 1412, 265, 1495, "3"), ("kaos", 286, 1412, 494, 1495, "4"), ("celana", 512, 1412, 723, 1495, "2")]
ov = (patch("t-nm", 52, 299, 723, 377, "Bu Ani") + box("t-kd", 95, 10, 425, 75) + box("t-kd2", 60, 825, 300, 885)
      + "".join(patch(f"t-p{i}", x1, y1, x2, y2, v, 36) for i, (_, x1, y1, x2, y2, v) in enumerate(POT))
      + box("t-ft", 50, 885, 205, 1035) + '<div id="t-flash" class="lay" style="position:absolute;inset:0;background:#fff"></div>' + tool("t"))
scenes["terima"] = (s3, d3, scene("terima", d3, PHONE_CSS, bg(TOSKA) + f"""
  <div id="t-hd" class="head f lay"><img src="assets/logo.svg">Laundry Beres</div>
  {phone("t", ["terima-a", "terima-nota", "terima-foto-a", "terima-foto-b"], ov)}
  <div id="t-c1" class="chip f lay">Kode nota <b>A-0201</b></div>
  <div id="t-c2" class="chip f lay">Jumlah potong <b>9</b></div>
  <div id="t-c3" class="chip f lay">Foto cucian <b>tersimpan</b></div>
""", HAND_JS + f"""
  up('#t-hd', 0.02, 30);
  tl.fromTo('#t-ph', {{y:1800}}, {{y:0, duration:0.45, ease:'power3.out'}}, 0.05);
  zoom('#t-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#t-h', 388, 338, {TN - 0.5:.2f}); press('#t-h', '#t-r', 388, 338, {TN:.2f});
  tl.set('#t-nm', {{autoAlpha:1}}, {TN + 0.05:.2f}); typeIn('#t-nm-', 6, {TN + 0.1:.2f}, 0.06);
  // kode
  handOut('#t-h', {TK - 0.35:.2f}); tl.set('#t-nm', {{autoAlpha:0}}, {TK - 0.15:.2f});
  swap('#t-terima-nota', {TK - 0.15:.2f}); hl('#t-kd', {TK:.2f}); hl('#t-kd2', {TK + 0.1:.2f}); chip('#t-c1', {TK + 0.05:.2f});
  // jumlah potong (layar form, bagian bawah)
  tl.to(['#t-kd','#t-kd2','#t-c1'], {{autoAlpha:0, duration:0.15}}, {TP - 0.3:.2f});
  tl.set('#t-terima-nota', {{autoAlpha:0}}, {TP - 0.2:.2f});
  zoom('#t-zz', 1.15, 390, 954, {TP - 0.25:.2f}, 0.35);
  var PP={json.dumps([[(x1 + x2) // 2, (y1 + y2) // 2] for (_, x1, y1, x2, y2, _v) in POT])};
  handIn('#t-h', PP[0][0], PP[0][1], {TP - 0.2:.2f});
  for (var i=0;i<3;i++) {{ var tt={TP + 0.25:.2f} + i*0.27; if (i>0) tl.to('#t-h', {{x:PP[i][0]-{TIPX}, y:PP[i][1]-{TIPY}, duration:0.2}}, tt-0.2);
    press('#t-h', '#t-r', PP[i][0], PP[i][1], tt); tl.set('#t-p'+i, {{autoAlpha:1}}, tt); typeIn('#t-p'+i+'-', 1, tt+0.05); }}
  chip('#t-c2', {TP + 0.45:.2f});
  // foto
  tl.to(['.pt','#t-c2'], {{autoAlpha:0, duration:0.1}}, {TF - 0.2:.2f});
  swap('#t-terima-foto-a', {TF - 0.25:.2f}); zoom('#t-zz', 1.15, 390, 900, {TF - 0.25:.2f}, 0.01);
  tl.to('#t-h', {{x:180-{TIPX}, y:841-{TIPY}, duration:0.2}}, {TF - 0.25:.2f});
  press('#t-h', '#t-r', 180, 841, {TF - 0.03:.2f});
  tl.fromTo('#t-flash', {{autoAlpha:0.9}}, {{autoAlpha:0, duration:0.35, immediateRender:false}}, {TF + 0.1:.2f});
  swap('#t-terima-foto-b', {TF + 0.1:.2f}); handOut('#t-h', {TF + 0.2:.2f}); hl('#t-ft', {TF + 0.3:.2f}); chip('#t-c3', {TF + 0.3:.2f});
  outAll({d3 - 0.15:.2f});
"""))
sfx += [("klik", s3 + TN, 0.6), ("ketik", s3 + TN + 0.1, 0.45), ("ting", s3 + TK, 0.45)]
sfx += [("klik", s3 + TP + 0.25 + i * 0.27, 0.5) for i in range(3)] + [("klik", s3 + TF - 0.03, 0.5), ("kamera", s3 + TF + 0.1, 0.6)]

# ===== 4. SERAH (ungu): hitung ulang, belum cocok -> cocok =====
s4, e4 = e3, t("Cucian", 14) - 0.1
d4 = e4 - s4
TD, TJ, TC = t("diambil,") - s4, t("jumlahnya") - s4, t("dicek") - s4
A, B, C, D, E, F = 0.3, 0.75, 1.05, t("dicek") - s4 - 0.15, t("dicek") - s4 + 0.25, t("dicek") - s4 + 0.5
ov = (patch("s-k1", 52, 364, 265, 450, "3", 36) + patch("s-c1", 512, 364, 723, 450, "2", 36) + patch("s-k2", 52, 364, 265, 450, "4", 36)
      + box("s-bl", 40, 935, 735, 1030) + box("s-ok", 242, 1435, 541, 1503) + tool("s"))
scenes["serah"] = (s4, d4, scene("serah", d4, PHONE_CSS + "#s-bl { border-color:#dc2626; }", bg(UNGU) + f"""
  <div id="s-hd" class="head f lay">Dicek ulang sebelum diserahkan</div>
  {phone("s", ["serah-a", "serah-b", "serah-c", "serah-d"], ov)}
  <div id="s-n1" class="chip f lay" style="color:#dc2626">Belum cocok!</div>
  <div id="s-n2" class="chip f lay">Cocok, <b>diserahkan</b> ✓</div>
""", HAND_JS + f"""
  up('#s-hd', 0.02, 30);
  tl.fromTo('#s-ph', {{x:900}}, {{x:0, duration:0.35, ease:'power3.out'}}, 0);
  zoom('#s-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#s-h', 217, 563, 0.0); press('#s-h', '#s-r', 217, 563, {A:.2f});
  swap('#s-serah-b', {A + 0.15:.2f});
  handTo('#s-h', 158, 407, {A + 0.1:.2f}); press('#s-h', '#s-r', 158, 407, {B:.2f}); tl.set('#s-k1', {{autoAlpha:1}}, {B:.2f}); typeIn('#s-k1-', 1, {B + 0.05:.2f});
  handTo('#s-h', 617, 407, {B + 0.02:.2f}); press('#s-h', '#s-r', 617, 407, {C:.2f}); tl.set('#s-c1', {{autoAlpha:1}}, {C:.2f}); typeIn('#s-c1-', 1, {C + 0.05:.2f});
  handTo('#s-h', 560, 1010, {C + 0.05:.2f}); press('#s-h', '#s-r', 560, 1010, {D:.2f});
  swap('#s-serah-c', {D + 0.1:.2f}); tl.set(['#s-k1','#s-c1'], {{autoAlpha:0}}, {D + 0.1:.2f}); hl('#s-bl', {D + 0.12:.2f}); chip('#s-n1', {D + 0.12:.2f});
  tl.to('#s-h', {{x:158-{TIPX}, y:407-{TIPY}, duration:0.25}}, {D + 0.15:.2f}); press('#s-h', '#s-r', 158, 407, {E:.2f}); tl.set('#s-k2', {{autoAlpha:1}}, {E:.2f}); typeIn('#s-k2-', 1, {E + 0.05:.2f});
  tl.to(['#s-bl','#s-n1'], {{autoAlpha:0, duration:0.12}}, {F + 0.05:.2f});
  tl.to('#s-h', {{x:560-{TIPX}, y:1095-{TIPY}, duration:0.2}}, {E + 0.03:.2f}); press('#s-h', '#s-r', 560, 1095, {F:.2f});
  swap('#s-serah-d', {F + 0.12:.2f}); tl.set('#s-k2', {{autoAlpha:0}}, {F + 0.12:.2f}); handOut('#s-h', {F + 0.15:.2f});
  hl('#s-ok', {F + 0.2:.2f}); chip('#s-n2', {F + 0.2:.2f});
  outAll({d4 - 0.15:.2f});
"""))
sfx += [("klik", s4 + A, 0.6), ("klik", s4 + B, 0.5), ("klik", s4 + C, 0.5), ("klik", s4 + D, 0.6),
        ("salah", s4 + D + 0.12, 0.35), ("klik", s4 + E, 0.5), ("klik", s4 + F, 0.6), ("ting", s4 + F + 0.2, 0.5)]

# ===== 5. SIAP + KABARI WA (kuning -> hijau) =====
s5, e5 = e4, t("Jalan") - 0.1
d5 = e5 - s5
TS, TKB, TSK = t("siap.") - s5, t("Kabari") - s5, t("ketuk.") - s5
WA = f"""<div id="k-wa" class="lay" style="position:absolute;left:0;top:0;width:780px;height:1688px;background:#efeae2">
  <div style="height:170px;background:#075e54;color:#fff;font:600 44px Inter;padding:90px 0 0 40px">Bu Ani</div>
  <div id="k-msg" class="lay" style="position:absolute;right:40px;top:300px;width:600px;background:#d9fdd3;border-radius:28px;padding:28px 34px;font:400 36px/1.35 Inter;color:#111;box-shadow:0 3px 6px rgba(0,0,0,.15)">
  Halo Bu Ani, cucian nota <b>A-0201</b> sudah <b>siap diambil</b> 🙏<br>Total Rp24.500<br><span style="color:#555">— Laundry Bersih Wangi</span></div></div>"""
ov = box("k-bd", 170, 175, 345, 225) + box("k-btn", 403, 512, 723, 616) + WA + tool("k")
scenes["kabari"] = (s5, d5, scene("kabari", d5, PHONE_CSS, bg(KNG) + bg(HIJAU, "bg2", True) + f"""
  <div id="k-hd" class="head f lay">Cucian siap diambil</div>
  <div id="k-hd2" class="head f lay">Kabari lewat WhatsApp</div>
  {phone("k", ["kabari-a", "kabari-b"], ov)}
  <div id="k-c1" class="chip f lay">Status: <b>Siap diambil</b></div>
  <div id="k-c2" class="chip f lay">Sekali ketuk, <b>terkirim</b></div>
""", HAND_JS + f"""
  up('#k-hd', 0.02, 30);
  tl.fromTo('#k-ph', {{x:900}}, {{x:0, duration:0.35, ease:'power3.out'}}, 0);
  zoom('#k-zz', 1.15, 390, 734, 0, 0.01);
  handIn('#k-h', 389, 550, 0.25); press('#k-h', '#k-r', 389, 550, {TS - 0.25:.2f});
  swap('#k-kabari-b', {TS - 0.1:.2f}); hl('#k-bd', {TS:.2f}); chip('#k-c1', {TS:.2f});
  tl.to(['#k-bd','#k-c1','#k-hd'], {{autoAlpha:0, duration:0.15}}, {TKB - 0.2:.2f});
  tl.fromTo('#bg2', {{autoAlpha:0}}, {{autoAlpha:1, duration:0.3}}, {TKB - 0.2:.2f}); up('#k-hd2', {TKB:.2f}, 30);
  handTo('#k-h', 563, 564, {TKB - 0.1:.2f}); hl('#k-btn', {TKB + 0.3:.2f});
  press('#k-h', '#k-r', 563, 564, {TSK - 0.6:.2f});
  tl.fromTo('#k-wa', {{autoAlpha:0, y:300}}, {{autoAlpha:1, y:0, duration:0.35, ease:'power3.out'}}, {TSK - 0.45:.2f}); handOut('#k-h', {TSK - 0.45:.2f});
  tl.fromTo('#k-msg', {{autoAlpha:0, scale:0.6, transformOrigin:'100% 0%'}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(2)'}}, {TSK - 0.05:.2f});
  chip('#k-c2', {TSK:.2f});
  outAll({d5 - 0.15:.2f});
"""))
sfx += [("klik", s5 + TS - 0.25, 0.6), ("pop", s5 + TS, 0.35), ("klik", s5 + TSK - 0.6, 0.6), ("ting", s5 + TSK, 0.5)]

# ===== 6. PENUTUP (biru tua): jalan di HP tanpa internet, sekali bayar =====
s6 = e5
d6 = DUR - s6
TT, TSB, TBY = t("tanpa") - s6, t("sekali", 22) - s6, t("bayar.") - s6
scenes["tutup"] = (s6, d6, scene("tutup", d6, TUTUP_CSS + f"""
  #c-off {{ position:absolute; left:0; right:0; margin:auto; top:240px; width:300px; height:260px; }}
  #c-xl {{ position:absolute; left:40px; top:120px; width:220px; height:16px; border-radius:8px; background:#ef4444; rotate:-35deg; transform-origin:0 50%; }}
  #c-ot {{ position:absolute; left:0; right:0; top:520px; text-align:center; color:#fff; font-size:72px; }}
""", bg(("#1e1b4b", "#4f46e5")) + f"""
  <div id="c-off" class="lay"><svg viewBox="0 0 30 26" width="300" height="260"><rect x="9" y="1" width="12" height="22" rx="2.5" fill="#fff"/><rect x="10.5" y="3.5" width="9" height="15" fill="#4f46e5"/>
     <path d="M2 9a14 14 0 0 1 4-3M28 9a14 14 0 0 0-4-3M4 12a9 9 0 0 1 2.5-2M26 12a9 9 0 0 0-2.5-2" stroke="{KUNING}" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg><div id="c-xl"></div></div>
  <div id="c-ot" class="f lay">Tanpa internet</div>
""" + tutup_body().replace('id="c-logo"', 'id="c-logo" style="display:none"').replace('id="c-nm"', 'id="c-nm" style="display:none"'), f"""
  pop('#c-off', 0.02, 0.5);
  tl.fromTo('#c-xl', {{scaleX:0}}, {{scaleX:1, duration:0.2}}, {TT:.2f}); up('#c-ot', {TT:.2f}, 30);
  tl.to(['#c-off','#c-ot'], {{autoAlpha:0, y:-80, duration:0.25}}, {TSB - 0.35:.2f});
""" + tutup_js(d6, TSB - 0.05, TBY, TBY + 0.4, TBY + 0.8, TBY + 1.0).replace("pop('#c-logo', 0.02, 0.3); up('#c-nm', 0.15, 40);", "")))
sfx += [("pop", s6 + 0.02, 0.35), ("salah", s6 + TT, 0.2), ("kasir", s6 + TBY + 0.15, 0.6), ("ting", s6 + TBY + 1.0, 0.3)]

# ===== takarir =====
cw = [w for w in words if e2 - 0.1 <= w["start"] < s6 - 0.1]
cap, ng = captions(cw, DUR, hl=KUNING, fg="#ffffff", bg="rgba(15,23,42,.88)", top=1610)
scenes["caps"] = (0, DUR, cap)
tulis(P, scenes, sfx, DUR, VOD)
print("L2 dur", DUR, "caps", ng, "sfx", len(sfx))
