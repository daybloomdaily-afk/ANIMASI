#!/usr/bin/env python3
"""Iklan v3 M1 "Masih buku tulis" (45 Mini Apps, VO pria). HyperFrames 1080x1920, pola M3 (../v3_umum.py + ../m12_umum.py).
Jalankan: python3 ../vo_waktu.py M1 && python3 gen.py && npx --yes hyperframes@0.10.39 render -o out/M1.mp4"""
import json, os, sys
P = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(P))
from m12_umum import *  # noqa: F401,F403

ikon = siapkan_m(P)
ico = ico_f(ikon)
SL = list(ikon)
words = json.load(open(os.path.join(P, "assets/words.json")))
t = Kata(words).t
VOD = vo_dur(P)
DUR = round(VOD + 2.6, 2)
scenes, sfx = {}, []

# ===== 1. WARUNG, LAUNDRY, KOS (biru) =====
e1 = t("Banyak") - 0.1
ttl, ids = title("a-t", 250, 104, [[("Coba", 0), ("perhatikan", 1)]])
KART = [("kasir", "Warung", "warung,"), ("laundry", "Laundry", "laundry,"), ("kos", "Kos", "kos")]
kart = "".join(f'<div id="a-k{i}" class="kt lay" style="left:{140 + i * 280}px">{ico(s, 170)}<div class="f">{nm}</div></div>' for i, (s, nm, _) in enumerate(KART))
RUMAH = ('<svg viewBox="0 0 24 24" style="width:64px;height:64px;vertical-align:middle;margin-right:14px"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" '
         f'fill="{ORANYE}"/></svg>')
scenes["kenal"] = (0, e1, scene("kenal", e1, TITLE_CSS + ICO_CSS + f"""
  .kt {{ position:absolute; top:560px; width:240px; height:330px; border-radius:40px; background:rgba(255,255,255,.16); display:flex; flex-direction:column;
     align-items:center; justify-content:center; gap:26px; color:#fff; font-size:54px; }}
  #a-p {{ position:absolute; left:0; right:0; margin:auto; top:1000px; width:max-content; background:#fff; color:{INK}; font-size:60px; padding:14px 44px 22px; border-radius:999px; }}
""", bg(BIRU) + ttl + kart + f'<div id="a-p" class="f lay">{RUMAH}dekat rumahmu</div>', HAND_JS + title_js(ids, [t("Coba"), t("perhatikan")]) + "\n" + "\n".join(
    f"  pop('#a-k{i}', {t(w) - 0.05:.2f}, 0.4);" for i, (_, _, w) in enumerate(KART)) + f"""
  pop('#a-p', {t("dekat") - 0.05:.2f}, 0.6);
  outAll({e1 - 0.15:.2f});
"""))
sfx += [("pop", t(w) - 0.05, 0.35) for _, _, w in KART] + [("ting", t("dekat"), 0.3)]

# ===== 2. BUKU TULIS PENUH CORETAN (kuning) =====
s2, e2 = e1, t("Padahal") - 0.1
d2 = e2 - s2
T = lambda w, a=0: t(w, a) - s2
TB, TU, TS, TK, TH = T("mencatat"), T("Utang"), T("stok"), T("kas"), T("harian")
CORET = '<svg class="cr" viewBox="0 0 600 80" preserveAspectRatio="none" id="{id}" style="left:{x}px;top:{y}px;width:{w}px"><path d="M0 50 Q 40 10 80 45 T 160 45 T 240 45 T 320 45 T 400 45 T 480 45 T 560 45 L600 40" /></svg>'
TULIS = [("b-h", 60, "Catatan usaha", TB), ("b-1", 250, "Utang Bu Ani 300rb", TU), ("b-2", 420, "Stok gas: 5? 3? 2?", TS), ("b-3", 590, "Kas hari ini 1.250.000?", TK)]
buku = "".join(f'<div id="{i}" class="hw bl" style="top:{y}px">{x}</div>' for i, y, x, _ in TULIS)
buku += (CORET.format(id="b-c1", x=130, y=255, w=520) + CORET.format(id="b-c2", x=330, y=425, w=300) + CORET.format(id="b-c3", x=440, y=595, w=270)
         + '<div id="b-q" class="hw lay" style="position:absolute;left:470px;top:700px;color:#dc2626;font-size:120px;transform:rotate(-8deg)">???</div>')
scenes["buku"] = (s2, d2, scene("buku", d2, FONT_CSS + PHONE_CSS + f"""
  #b-bk {{ position:absolute; left:170px; top:330px; width:740px; height:900px; border-radius:18px; background:#fffdf5; transform:rotate(-2deg);
     background-image:repeating-linear-gradient(#fffdf5 0 88px, #93c5fd 88px 91px); background-position:0 40px; box-shadow:0 30px 70px rgba(0,0,0,.35); overflow:hidden; }}
  #b-bk:before {{ content:''; position:absolute; left:100px; top:0; bottom:0; width:4px; background:#f87171; }}
  .bl {{ position:absolute; left:130px; color:#1e3a8a; font-size:72px; white-space:nowrap; clip-path:inset(0 100% 0 0); }}
  .cr {{ position:absolute; height:70px; overflow:visible; }} .cr path {{ fill:none; stroke:#dc2626; stroke-width:9; stroke-linecap:round; stroke-dasharray:1400; stroke-dashoffset:1400; }}
  #b-pen {{ position:absolute; left:0; top:0; width:90px; height:90px; z-index:5; }}
  #b-tag {{ position:absolute; left:660px; top:290px; background:{INK}; color:#fff; font:600 30px Poppins; padding:6px 18px 9px; border-radius:14px; z-index:6; }}
""", bg(KNG) + f"""
  <div id="b-bk" class="lay">{buku}<svg id="b-pen" class="lay" viewBox="0 0 24 24"><path d="M3 21l3.5-1 11-11-2.5-2.5-11 11zM16 5.5l2.5 2.5 1.8-1.8a1 1 0 0 0 0-1.4l-1.1-1.1a1 1 0 0 0-1.4 0z" fill="{INK}"/></svg></div>
  <div id="b-tag" class="lay">Angka contoh</div>
  <div id="b-ch" class="chip f lay" style="top:1270px">Masih di <b>buku tulis</b></div>
""", HAND_JS + f"""
  tl.fromTo('#b-bk', {{autoAlpha:0, y:900, rotation:-8}}, {{autoAlpha:1, y:0, rotation:-2, duration:0.45, ease:'power3.out'}}, 0.02);
  show('#b-tag', 0.4);
  function tulis(s, t, d, y, w){{ tl.to(s, {{clipPath:'inset(0 0% 0 0)', duration:d, ease:'none'}}, t);
     tl.fromTo('#b-pen', {{autoAlpha:1, x:130, y:y-30}}, {{x:130+w, duration:d, ease:'none'}}, t); }}
  function coret(s, t){{ tl.to(s+' path', {{strokeDashoffset:0, duration:0.35, ease:'power1.in'}}, t); }}
  tulis('#b-h', {TB:.2f}, 0.5, 60, 420);
  chip('#b-ch', {T("buku"):.2f});
  tulis('#b-1', {TU - 0.05:.2f}, 0.4, 250, 520); coret('#b-c1', {TU + 0.35:.2f});
  tulis('#b-2', {TS - 0.05:.2f}, 0.4, 420, 500); coret('#b-c2', {TS + 0.35:.2f});
  tulis('#b-3', {TK - 0.05:.2f}, 0.45, 590, 580); coret('#b-c3', {TH + 0.1:.2f});
  tl.to('#b-pen', {{autoAlpha:0, duration:0.15}}, {TH + 0.2:.2f});
  pop('#b-q', {TH + 0.3:.2f}, 0.4);
  tl.to('#b-bk', {{x:-8, duration:0.06, yoyo:true, repeat:5}}, {TH + 0.3:.2f});
  outAll({d2 - 0.12:.2f});
"""))
sfx += [("spidol", s2 + TB, 0.5), ("pop", s2 + T("buku"), 0.3), ("spidol", s2 + TU, 0.5), ("spidol", s2 + TS, 0.5), ("spidol", s2 + TK, 0.5),
        ("salah", s2 + TH + 0.3, 0.35)]

# ===== 3. PADAHAL SEMUA PEGANG HP: buku jadi HP (ungu) =====
s3, e3 = e2, t("Satu") - 0.1
d3 = e3 - s3
ttl, ids = title("p-t", 140, 70, [[("Padahal", 0), ("semua", 0), ("sudah", 0)], [("pegang", 1), ("HP", 1)]])
TP = t("pegang") - s3
mini = "".join(f'<div id="p-i{i}" class="lay" style="position:absolute;left:{34 + (i % 4) * 92}px;top:{120 + (i // 4) * 104}px">{ico(s, 74)}</div>'
               for i, s in enumerate(SL[:24]))
scenes["hp"] = (s3, d3, scene("hp", d3, TITLE_CSS + ICO_CSS + f"""
  #p-bk {{ position:absolute; left:290px; top:470px; width:500px; height:640px; border-radius:16px; background:#fffdf5;
     background-image:repeating-linear-gradient(#fffdf5 0 62px, #93c5fd 62px 65px); box-shadow:0 30px 70px rgba(0,0,0,.35); }}
  #p-bk:before {{ content:''; position:absolute; left:70px; top:0; bottom:0; width:4px; background:#f87171; }}
  #p-ph {{ position:absolute; left:330px; top:400px; width:420px; height:860px; border-radius:60px; background:#0b1220; padding:14px; box-shadow:0 40px 90px rgba(0,0,0,.45); }}
  #p-sc {{ position:relative; width:100%; height:100%; border-radius:48px; background:linear-gradient(180deg,#f8fafc,#e2e8f0); overflow:hidden; }}
""", bg(UNGU) + ttl + f"""
  <div id="p-bk" class="lay"></div>
  <div id="p-ph" class="lay"><div id="p-sc">{mini}</div></div>
""", HAND_JS + title_js(ids, [t(w) - s3 for w in ("Padahal", "semuanya", "sudah", "pegang", "HP")]) + f"""
  tl.fromTo('#p-bk', {{autoAlpha:0, scale:1.3, rotation:-2}}, {{autoAlpha:1, scale:1, rotation:0, duration:0.3}}, 0.0);
  tl.to('#p-bk', {{rotation:4, duration:0.12, yoyo:true, repeat:3}}, {t("semuanya") - s3:.2f});
  tl.to('#p-bk', {{scaleX:0, duration:0.18, ease:'power2.in'}}, {TP - 0.1:.2f});
  tl.fromTo('#p-ph', {{autoAlpha:1, scaleX:0}}, {{scaleX:1, duration:0.22, ease:'back.out(1.6)'}}, {TP + 0.08:.2f});
  for (var i=0;i<24;i++) tl.fromTo('#p-i'+i, {{autoAlpha:0, scale:0.3}}, {{autoAlpha:1, scale:1, duration:0.2, ease:'back.out(2)'}}, {TP + 0.15:.2f} + i*0.015);
  outAll({d3 - 0.12:.2f});
"""))
sfx += [("whoosh", s3 + TP - 0.1, 0.45), ("pop", s3 + TP + 0.15, 0.3)]

# ===== 4. SATU PAKET, 45 APLIKASI (toska) =====
s4, e4 = e3, t("Simpel") - 0.1
d4 = e4 - s4
TL5 = t("lima") - s4
scenes["grid"] = (s4, d4, scene("grid", d4, GRID_CSS + f"""
  #g-t {{ position:absolute; left:0; right:0; top:230px; text-align:center; color:#fff; font-size:84px; line-height:1.15; }}
  #g-t b {{ color:{KUNING}; font-size:120px; }}
""", bg(TOSKA) + f'<div id="g-t" class="f lay">1 paket<br><b id="g-n">0</b> aplikasi usaha</div>' + grid(ico, SL, "g", top=640), HAND_JS + f"""
  up('#g-t', 0.0, 30);
  {grid_js("g", round(t("paket") - s4, 2), 0.02)}
  var o={{v:0}}; tl.to(o, {{v:45, duration:{max(0.4, TL5 - (t("paket") - s4)):.2f}, ease:'power1.out', onUpdate:function(){{ document.getElementById('g-n').textContent=Math.round(o.v); }}}}, {t("paket") - s4:.2f});
  tl.fromTo('#g-n', {{scale:1}}, {{scale:1.3, duration:0.15, yoyo:true, repeat:1}}, {TL5:.2f});
  outAll({d4 - 0.12:.2f});
"""))
sfx += [("whoosh", t("paket"), 0.4), ("ting", t("lima"), 0.45)]

# ===== 5. LAYAR ASLI: KASIR -> CATATAN UTANG (biru muda) =====
s5, e5 = e4, t("Pakai") - 0.1
d5 = e5 - s5
TSp, TJ, TT = t("Simpel") - s5, t("jalan") - s5, t("tanpa") - s5
TK = min(max(0.42, TSp - 0.1), TJ - 0.4)  # ketuk Nasi Goreng tepat di "Simpel", sorotan Pesanan sempat tampil sebelum "jalan"
ov = box("k-ps", 30, 1293, 750, 1640) + box("k-ani", 28, 996, 752, 1194) + tool("k")
scenes["kasir"] = (s5, d5, scene("kasir", d5, ICO_CSS + PHONE_CSS, bg(BMUDA) + f"""
  <div id="k-h1" class="head f lay">{ico("kasir", 86, "display:inline-flex;vertical-align:middle;margin-right:18px")}<span style="vertical-align:middle">Kasir</span></div>
  <div id="k-h2" class="head f lay">{ico("utang", 86, "display:inline-flex;vertical-align:middle;margin-right:18px")}<span style="vertical-align:middle">Catatan Utang</span></div>
  {phone("k", ["kasir-a", "kasir-b", "utang"], ov)}
  <div class="tag lay" id="k-tag">Angka contoh</div>
  <div id="k-c1" class="chip f lay">Utang <b>tercatat</b> rapi</div>
  <div id="k-c2" class="chip f lay">Tanpa bayar <b>bulanan</b></div>
""", HAND_JS + f"""
  up('#k-h1', 0.02, 30); show('#k-tag', 0.3);
  tl.fromTo('#k-ph', {{y:1800}}, {{y:0, duration:0.4, ease:'power3.out'}}, 0.02);
  handIn('#k-h', 204, 650, 0.05); press('#k-h', '#k-r', 204, 650, {TK:.2f});
  swap('#k-kasir-b', {TK + 0.08:.2f}); hl('#k-ps', {TK + 0.12:.2f}); handOut('#k-h', {TK + 0.25:.2f});
  tl.to(['#k-ps','#k-h1'], {{autoAlpha:0, duration:0.08}}, {max(TJ - 0.12, TK + 0.45):.2f});
  swap('#k-utang', {TJ:.2f}); up('#k-h2', {TJ:.2f}, 30); hl('#k-ani', {TJ + 0.15:.2f}); chip('#k-c1', {TJ + 0.15:.2f});
  tl.to('#k-c1', {{autoAlpha:0, duration:0.12}}, {TT - 0.12:.2f}); chip('#k-c2', {TT:.2f});
  outAll({d5 - 0.12:.2f});
"""))
sfx += [("klik", s5 + TK, 0.6), ("kasir", s5 + TK + 0.12, 0.5), ("ting", s5 + TJ + 0.15, 0.4), ("pop", s5 + TT, 0.35)]

# ===== 6. PAKAI SENDIRI (biru) / HAK JUAL ULANG (pink): ganti merek =====
s6, e6 = e5, t("Cek") - 0.1
d6 = e6 - s6
TU, TA, TN = t("usahamu") - s6, t("atau", t("Pakai")) - s6, t("namamu") - s6
NM = "Rina Apps"
assert TA + 0.9 + len(NM) * 0.08 < TN - 0.45 + 0.3, "ketikan nama tidak selesai sebelum 'namamu'"
nspans, ov = merek_body(NM)
scenes["merek"] = (s6, d6, scene("merek", d6, PHONE_CSS + MEREK_CSS, bg(BIRU) + bg(PINK, "bg2", True) + f"""
  <div id="m-hd" class="head f lay" style="top:100px;font-size:62px">Pakai sendiri<br>untuk usahamu</div>
  <div id="m-lb" class="fm lay">Hak jual ulang: ganti merek</div>
  <div id="m-in" class="lay"><div id="m-q" class="f">{nspans}<i id="m-cur"></i></div></div>
  {phone("m", ["merek-a", "merek-b"], ov)}
  <div id="m-c1" class="chip f lay">Jual lagi <b>atas namamu</b></div>
""", HAND_JS + f"""
  up('#m-hd', 0.02, 30);
  tl.fromTo('#m-ph', {{y:1800}}, {{y:0, duration:0.4, ease:'power3.out'}}, 0.02);
  hl('#m-hb', {max(0.45, TU - 0.3):.2f});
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
sfx += [("pop", s6 + max(0.45, TU - 0.3), 0.3), ("klik", s6 + TA + 0.55, 0.6), ("ketik", s6 + TA + 0.9, 0.5), ("ting", s6 + TN - 0.4, 0.5)]

# ===== 7. PENUTUP (ungu): Mulai Rp99.000, sekali bayar =====
s7 = e6
d7 = DUR - s7
TC = t("Cek") - s7
logo = "".join(ico(s, 100, "display:inline-flex;margin:8px") for s in ["kasir", "utang", "stok", "laundry"])
body = tutup_body(nama="45 Mini Apps", sb="Mulai", harga="Rp99.000", p1="Sekali bayar · tanpa langganan", p2="Pakai sendiri atau jual lagi", ck="Cek di link")
body = body.replace('<img id="c-logo" class="lay" src="assets/logo.svg">', f'<div id="c-logo" class="lay">{logo}</div>')
scenes["tutup"] = (s7, d7, scene("tutup", d7, ICO_CSS + TUTUP_CSS + "#c-logo { width:480px !important; height:auto !important; top:200px !important; text-align:center; }"
                                 " #c-hg { font-size:136px; } #c-p1 { font-size:40px; }",
                                 bg(UNGU) + body, tutup_js(d7, 0.25, 0.45, 1.0, 1.35, max(0.1, TC))))
sfx += [("pop", s7 + 0.02, 0.35), ("kasir", s7 + 0.6, 0.6), ("ting", s7 + max(0.1, TC), 0.3)]

cw = [w for w in words if w["start"] < s7 - 0.1]
cap, ng = captions(cw, DUR, hl=KUNING, fg="#ffffff", bg="rgba(15,23,42,.88)", top=CAP_TOP)
scenes["caps"] = (0, DUR, cap)
tulis(P, scenes, sfx, DUR, VOD)
print("M1 dur", DUR, "caps", ng, "sfx", len(sfx))
