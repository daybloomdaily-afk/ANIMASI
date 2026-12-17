#!/usr/bin/env python3
"""Generate the V5 HyperFrames project files (index.html + compositions/*.html)."""
import json, os

P = "/home/user/ANIMASI/paket-umkm/iklan-hf-v6"
W, H, DUR = 1080, 1920, 46.5
LIME, INK, RED, WHITE = "#f6b3c4", "#3d1834", "#c43d5a", "#fff4ea"  # V6: pink dusty, plum, coral, krem

# clip trims: (media in, duration, global start)
CLIPS = [("01", 0.55, 9.30, 0.00), ("02", 1.05, 8.80, 9.30), ("03", 0.30, 9.65, 18.10),
         ("04", 0.40, 9.55, 27.75), ("05", 0.40, 9.20, 37.30)]

words = json.load(open(os.path.join(P, "assets/words-naskah.json")))
ikon = {d["slug"]: d for d in json.load(open(os.path.join(P, "assets/ikon/ikon.json")))}
GW = []  # global words
for k, mi, d, g in CLIPS:
    for w in words[k]:
        GW.append({"text": w["text"], "start": round(g + w["start"] - mi, 3), "end": round(g + w["end"] - mi, 3)})

def wt(text, after=0.0):
    """global start time of first word matching text (case-insens, punctuation stripped) after time."""
    for w in GW:
        if w["start"] >= after and w["text"].strip(",.?:").lower() == text.lower():
            return w["start"]
    raise KeyError(text)

COMMON_CSS = f"""
  #root {{ position:absolute; inset:0; overflow:visible; }}
  .card {{ position:absolute; inset:0; }}
  .disp {{ font-family:Poppins, sans-serif; font-weight:700; line-height:1.0; letter-spacing:-.01em; }}
  .t9 {{ font-family:Poppins, sans-serif; font-weight:700; letter-spacing:0; }}
  .t7 {{ font-family:Poppins, sans-serif; font-weight:600; }}
  .blk {{ position:absolute; border-radius:22px; }}
  .lay {{ position:absolute; opacity:0; visibility:hidden; }}
"""

def scene(sid, dur, css, body, js, pre=0.0):
    return f"""<template>
<style>
{COMMON_CSS}
{css}
</style>
<div id="root" data-composition-id="{sid}" data-width="{W}" data-height="{H}" data-duration="{round(dur+pre,3)}">
{body}
</div>
<script>
(function(){{
  var root = gsap.timeline({{ paused: true }}); var tl = gsap.timeline(); root.add(tl, {pre});
  function show(sel, t, d){{ tl.fromTo(sel, {{autoAlpha:0}}, {{autoAlpha:1, duration:d||0.01}}, t); }}
  function hide(sel, t, d){{ tl.to(sel, {{autoAlpha:0, duration:d||0.01}}, t); }}
  function wipeIn(sel, t){{ var T=t+{pre}-{pre}*(t===0?1:0); root.fromTo(sel, {{autoAlpha:0}}, {{autoAlpha:1, duration:0.01}}, T); root.fromTo(sel, {{clipPath:'inset(100% 0% 0% 0%)'}}, {{clipPath:'inset(0% 0% 0% 0%)', duration:0.24, ease:'power2.out'}}, T); }}
  function wipeOut(sel, t){{ tl.to(sel, {{clipPath:'inset(0% 0% 100% 0%)', duration:0.22, ease:'power3.in'}}, t); hide(sel, t+0.22); }}
  function pop(sel, t, s){{ show(sel, t); tl.fromTo(sel, {{scale:s||0.6}}, {{scale:1, duration:0.32, ease:'back.out(1.5)'}}, t); }}
  function slam(sel, t){{ show(sel, t); tl.fromTo(sel, {{scale:0.7, y:30}}, {{scale:1, y:0, duration:0.45, ease:'back.out(1.6)'}}, t); }}
{js}
  window.__timelines["{sid}"] = root;
}})();
</script>
</template>
"""

def L(g, host):
    return round(g - host, 3)

def tile(slug, label, cls="tile"):
    d = ikon[slug]
    return (f'<div class="{cls}"><div class="tico" style="background:linear-gradient(140deg,{d["u1"]},{d["u2"]})">'
            f'<img src="assets/ikon/{slug}.svg" alt=""></div><div class="tlab t9">{label}</div></div>')

scenes = {}

# ---------------- V6 SCENES (Nisa "Usaha tanpa stok") ----------------
BAND = 850  # top of the chest band (face ends ~820)

# ---- HOOK + MASALAH 0 - 9.0 ----
tStok, tOngkir, tRetur, tKalau = wt("stok"), wt("ongkir"), wt("retur"), wt("kalau")
def xchip(i, text, top):
    return (f'<div id="hk-c{i}" class="xc lay" style="top:{top}px"><span class="xi">'
            f'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
            f'</span><span class="xt t9">{text}</span></div>')
scenes["hook"] = (0.0, 9.0, scene("hook", 9.0, f"""
  #hk-head {{ position:absolute; left:0; right:0; top:900px; text-align:center; }}
  .hk-l {{ display:inline-block; padding:14px 30px 18px; border-radius:26px; }}
  #hk-l1 {{ background:{INK}; color:{WHITE}; font-size:96px; }}
  #hk-l2 {{ background:{LIME}; color:{INK}; font-size:86px; margin-top:12px; }}
  .xc {{ position:absolute; left:130px; height:66px; display:flex; align-items:center; gap:14px; }}
  .xi {{ width:58px; height:58px; border-radius:29px; background:{RED}; display:flex; align-items:center; justify-content:center; flex:none; }}
  .xt {{ background:{INK}; color:{WHITE}; font-size:42px; padding:6px 18px; border-radius:22px; white-space:nowrap; }}
""", f"""
  <div id="hk-head"><div><div id="hk-l1" class="hk-l disp">CAPEK</div></div><div><div id="hk-l2" class="hk-l disp">JUALAN ONLINE?</div></div></div>
  {xchip(0, "Stok numpuk", BAND)}{xchip(1, "Ongkir naik", BAND+80)}{xchip(2, "Retur", BAND+160)}
""", f"""
  tl.fromTo('#hk-l1', {{scale:1}}, {{scale:1.08, duration:0.12, yoyo:true, repeat:1}}, {wt('capek'):.2f});
  tl.fromTo('#hk-l2', {{scale:1, rotation:0}}, {{scale:1.06, rotation:-2, duration:0.14, ease:'power2.out'}}, {wt('online'):.2f});
  tl.to('#hk-head', {{y:160, opacity:0, duration:0.2, ease:'power2.in'}}, {tStok-0.25:.2f});
  ['#hk-c0','#hk-c1','#hk-c2'].forEach(function(s,i){{
    var t=[{tStok:.2f},{tOngkir:.2f},{tRetur:.2f}][i];
    tl.fromTo(s, {{autoAlpha:0, x:-60}}, {{autoAlpha:1, x:0, duration:0.28, ease:'back.out(1.8)'}}, t);
  }});
  tl.fromTo(['#hk-c0','#hk-c1','#hk-c2'], {{x:0}}, {{x:8, duration:0.05, yoyo:true, repeat:5}}, {tRetur+0.3:.2f});
  hide(['#hk-c0','#hk-c1','#hk-c2'], {tKalau+0.9:.2f}, 0.15);
"""))

# ---- USAHA (boundary 9.30) ----
h = 9.30
tNggak1, tKirim, tAdaR, tBarang, tBerkali = wt("nggak", 10.5), wt("nggak", 11.8), wt("nggak", 13.6), wt("barangnya"), wt("berkali-kali")
def okrow(i, text, top):
    return (f'<div id="us-r{i}" class="ok lay" style="top:{top}px"><span class="oi">'
            f'<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>'
            f'</span><span class="ot t9">{text}</span></div>')
scenes["usaha"] = (h - 0.24, 0.24 + 8.6, scene("usaha", 8.6, f"""
  #us-card {{ background:{LIME}; }}
  #us-k {{ position:absolute; left:0; right:0; top:560px; text-align:center; color:{INK}; font-size:60px; }}
  #us-t {{ position:absolute; left:0; right:0; top:650px; text-align:center; color:{INK}; font-size:128px; }}
  .ok {{ position:absolute; left:130px; height:66px; display:flex; align-items:center; gap:14px; }}
  .oi {{ width:58px; height:58px; border-radius:29px; background:{LIME}; display:flex; align-items:center; justify-content:center; flex:none; }}
  .ot {{ background:{INK}; color:{WHITE}; font-size:42px; padding:6px 18px; border-radius:22px; white-space:nowrap; }}
  #us-inf {{ position:absolute; left:130px; top:{BAND+20}px; height:140px; display:flex; align-items:center; gap:18px;
     background:{INK}; border-radius:32px; padding:0 30px 0 22px; }}
  #us-inf .il {{ color:{WHITE}; font-size:40px; line-height:1.1; }}
  #us-inf .il b {{ color:{LIME}; font-weight:900; }}
""", f"""
  <div id="us-card" class="card lay">
    <div id="us-k" class="t9">ada usaha</div>
    <div id="us-t" class="disp">TANPA<br>STOK</div>
  </div>
  {okrow(0, "Tanpa gudang", BAND)}{okrow(1, "Tanpa kirim paket", BAND+80)}{okrow(2, "Tanpa retur", BAND+160)}
  <div id="us-inf" class="lay">
    <svg id="us-infs" width="120" height="70" viewBox="0 0 120 70"><path d="M60 35c-12-16-22-24-34-24a24 24 0 0 0 0 48c12 0 22-8 34-24s22-24 34-24a24 24 0 0 1 0 48c-12 0-22-8-34-24z" fill="none" stroke="{LIME}" stroke-width="11" stroke-linecap="round"/></svg>
    <div class="il t9">nggak pernah habis<br><b>dijual berkali-kali</b></div>
  </div>
""", f"""
  wipeIn('#us-card', 0);
  tl.fromTo('#us-t', {{scale:1.4, autoAlpha:0}}, {{scale:1, autoAlpha:1, duration:0.25, ease:'power4.in'}}, 0.12);
  wipeOut('#us-card', 1.30);
  ['#us-r0','#us-r1','#us-r2'].forEach(function(s,i){{
    var t=[{L(tNggak1,h):.2f},{L(tKirim,h):.2f},{L(tAdaR,h):.2f}][i];
    tl.fromTo(s, {{autoAlpha:0, x:-60}}, {{autoAlpha:1, x:0, duration:0.28, ease:'back.out(1.8)'}}, t);
  }});
  hide(['#us-r0','#us-r1','#us-r2'], {L(tBarang,h)-0.2:.2f}, 0.15);
  tl.fromTo('#us-inf', {{autoAlpha:0, scale:0.6}}, {{autoAlpha:1, scale:1, duration:0.35, ease:'back.out(1.8)'}}, {L(tBarang,h):.2f});
  tl.fromTo('#us-infs', {{scale:1}}, {{scale:1.18, duration:0.18, yoyo:true, repeat:1, ease:'sine.inOut'}}, {L(tBerkali,h):.2f});
  hide('#us-inf', 8.45, 0.12);
"""))

# ---- APLIKASI (boundary 18.10) ----
h = 18.10
tJualan = wt("jualan", 18)
apps = [("kasir", "Kasir", wt("kasir", 20)), ("stok", "Stok", wt("stok", 21)), ("nota", "Nota", wt("nota")),
        ("utang", "Utang", wt("catatan")), ("buku-kas", "Kas", wt("buku"))]
apptiles = "".join(
    f'<div id="ap-t{i}" class="tile lay" style="left:{122 + i*134}px;top:{BAND+10}px">'
    f'<div class="tico" style="background:linear-gradient(140deg,{ikon[s]["u1"]},{ikon[s]["u2"]})"><img src="assets/ikon/{s}.svg" alt=""></div>'
    f'<div class="tlab t9">{n}</div></div>' for i, (s, n, _) in enumerate(apps))
scenes["aplikasi"] = (h - 0.24, 0.24 + 5.85, scene("aplikasi", 5.85, f"""
  #ap-card {{ background:{INK}; overflow:hidden; }}
  #ap-k {{ position:absolute; left:0; right:0; top:310px; text-align:center; color:{WHITE}; font-size:46px; }}
  #ap-t {{ position:absolute; left:0; right:0; top:380px; text-align:center; color:{LIME}; font-size:92px; }}
  #ap-ph {{ position:absolute; left:385px; top:690px; width:310px; height:400px; border-radius:44px; background:#2b1226;
     border:12px solid #57304d; overflow:hidden; }}
  #ap-ph img {{ width:100%; height:100%; object-fit:cover; object-position:top; }}
  .tile {{ position:absolute; width:120px; height:150px; text-align:center; }}
  .tico {{ width:92px; height:92px; margin:0 auto; border-radius:24px; display:flex; align-items:center; justify-content:center;
     box-shadow:0 8px 18px rgba(0,0,0,.35); }}
  .tico img {{ width:54px; height:54px; }}
  .tlab {{ margin-top:8px; display:inline-block; background:{INK}; color:{WHITE}; font-size:28px; padding:2px 10px; border-radius:28px; }}
""", f"""
  <div id="ap-card" class="card lay">
    <div id="ap-k" class="t9">namanya</div>
    <div id="ap-t" class="disp">JUALAN<br>APLIKASI<br>UMKM</div>
    <div id="ap-ph"><img src="assets/app/hari-kasir.png" alt=""></div>
  </div>
  {apptiles}
""", f"""
  wipeIn('#ap-card', 0);
  tl.fromTo('#ap-t', {{autoAlpha:0, y:40}}, {{autoAlpha:1, y:0, duration:0.3, ease:'power3.out'}}, {L(tJualan,h):.2f});
  tl.fromTo('#ap-ph', {{y:300, rotation:8}}, {{y:0, rotation:-3, duration:0.45, ease:'power3.out'}}, 0.1);
  wipeOut('#ap-card', 2.60);
{"".join(f"  pop('#ap-t{i}', {L(t,h):.2f});" + chr(10) for i, (_, _, t) in enumerate(apps))}
  hide(['#ap-t0','#ap-t1','#ap-t2','#ap-t3','#ap-t4'], 5.70, 0.12);
"""))

# ---- PAKET 45 + MONTASE 24.0 - 28.3 ----
h = 24.0
tLima = wt("lima")
tTinggal = wt("tinggal")
grid = "".join(f'<div class="gi" style="left:{(i%9)*77}px;top:{(i//9)*77}px;background:linear-gradient(140deg,{d["u1"]},{d["u2"]})"><img src="assets/ikon/{d["slug"]}.svg" alt=""></div>'
               for i, d in enumerate(ikon.values()))
mon = ["kasir", "stok", "nota", "utang", "kas"]
screens = "".join(f'<img id="pk-s{i}" class="scr lay" src="assets/app/hari-{s}.png" alt="">' for i, s in enumerate(mon))
mon_js = ""
for i in range(len(mon)):
    lt = 1.95 + i * 0.42
    mon_js += f"  show('#pk-s{i}', {lt:.2f}); tl.fromTo('#pk-s{i}', {{scale:1.1}}, {{scale:1, duration:0.25, ease:'power3.out'}}, {lt:.2f});\n"
scenes["paket"] = (h, 4.3, scene("paket", 4.3, f"""
  #pk-45 {{ background:{LIME}; }}
  #pk-num {{ position:absolute; left:0; right:0; top:318px; text-align:center; color:{INK}; font-size:300px; }}
  #pk-sub {{ position:absolute; left:0; right:0; top:612px; text-align:center; color:{INK}; font-size:58px; }}
  #pk-grid {{ position:absolute; left:198px; top:706px; width:684px; height:376px; }}
  .gi {{ position:absolute; width:68px; height:68px; border-radius:32px; display:flex; align-items:center; justify-content:center; }}
  .gi img {{ width:40px; height:40px; }}
  #pk-mon {{ background:{INK}; overflow:hidden; }}
  #pk-ph {{ position:absolute; left:290px; top:300px; width:500px; height:700px; border-radius:60px; background:#2b1226;
     border:14px solid #57304d; overflow:hidden; }}
  .scr {{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:top; }}
  #pk-jadi {{ position:absolute; left:0; right:0; top:1020px; text-align:center; }}
  #pk-jadi span {{ display:inline-block; background:{LIME}; color:{INK}; font-size:52px; padding:8px 24px 10px; border-radius:22px; }}
""", f"""
  <div id="pk-45" class="card lay">
    <div id="pk-num" class="disp">0</div>
    <div id="pk-sub" class="t9">aplikasi siap jual</div>
    <div id="pk-grid">{grid}</div>
  </div>
  <div id="pk-mon" class="card lay">
    <div id="pk-ph">{screens}</div>
    <div id="pk-jadi" class="lay"><span class="t9">sudah jadi</span></div>
  </div>
""", f"""
  wipeIn('#pk-45', 0);
  tl.fromTo('#pk-grid .gi', {{scale:0, rotation:-30}}, {{scale:1, rotation:0, duration:0.3, ease:'back.out(2)', stagger:{{each:0.016, from:'center', grid:[5,9]}}}}, 0.1);
  var cnt = {{v:0}};
  tl.fromTo(cnt, {{v:0}}, {{v:45, duration:{L(tLima,h)-0.15:.2f}, ease:'power1.inOut', onUpdate:function(){{
    var e=document.getElementById('pk-num'); if(e) e.textContent=Math.round(cnt.v); }} }}, 0.15);
  tl.fromTo('#pk-num', {{scale:1}}, {{scale:1.12, duration:0.14, yoyo:true, repeat:1}}, {L(tLima,h)+0.05:.2f});
  show('#pk-mon', 1.95);
  tl.fromTo('#pk-mon', {{clipPath:'inset(0% 0% 0% 100%)'}}, {{clipPath:'inset(0% 0% 0% 0%)', duration:0.22, ease:'power3.out'}}, 1.95);
  hide('#pk-45', 2.20);
{mon_js}
  pop('#pk-jadi', {L(wt("jadi", 26),h):.2f});
  wipeOut('#pk-mon', 4.05);
"""))

# ---- LANGKAH 28.3 - 37.0 ----
h = 28.3
tS1, tS2, tS3, tMerek, tBio = wt("satu", 29), wt("dua"), wt("tiga", 33), wt("merekmu"), wt("bio")
def step(i, num, text, top):
    return (f'<div id="lk-r{i}" class="st lay" style="top:{top}px"><span class="sn disp">{num}</span>'
            f'<span class="sx t9">{text}</span></div>')
scenes["langkah"] = (h, 8.75, scene("langkah", 8.75, f"""
  .st {{ position:absolute; left:124px; height:70px; display:flex; align-items:center; gap:14px; }}
  .sn {{ width:66px; height:66px; border-radius:33px; background:{LIME}; color:{INK}; font-size:40px; display:flex;
     align-items:center; justify-content:center; flex:none; }}
  .sx {{ background:{INK}; color:{WHITE}; font-size:40px; padding:7px 18px; border-radius:22px; white-space:nowrap; }}
  #lk-ok {{ position:absolute; left:690px; top:{BAND+68}px; width:66px; height:66px; border-radius:33px; background:{LIME};
     display:flex; align-items:center; justify-content:center; }}
  #lk-sub {{ position:absolute; left:204px; top:{BAND+228}px; color:{LIME}; font-size:34px; background:rgba(61,24,52,.85); padding:2px 12px; border-radius:16px; }}
""", f"""
  {step(0, "1", "Ambil paketnya", BAND - 10)}{step(1, "2", "Ganti nama &amp; logo", BAND + 70)}{step(2, "3", "Posting di sosmed", BAND + 150)}
  <div id="lk-sub" class="t9 lay">🔗 link di bio</div>
  <div id="lk-ok" class="lay"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></div>
""", f"""
  ['#lk-r0','#lk-r1','#lk-r2'].forEach(function(s,i){{
    var t=[{L(tS1,h):.2f},{L(tS2,h):.2f},{L(tS3,h):.2f}][i];
    tl.fromTo(s, {{autoAlpha:0, x:-70}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.8)'}}, t);
    tl.fromTo(s+' .sn', {{scale:0.3}}, {{scale:1, duration:0.35, ease:'back.out(1.6)'}}, t);
  }});
  pop('#lk-ok', {L(tMerek,h):.2f}, 0.2);
  pop('#lk-sub', {L(tS3,h)+0.9:.2f});
  hide(['#lk-r0','#lk-r1','#lk-r2','#lk-ok','#lk-sub'], 8.6, 0.12);
"""))

# ---- HARGA (boundary 37.30) ----
h = 37.30
tSemb, tSekali, tTanpa, tHarga, tTigaD, tKlik = wt("sembilan", 38), wt("sekali", 39.5), wt("tanpa", 40), wt("harga", 41), wt("tiga", 42.5), wt("klik")
scenes["harga"] = (h - 0.24, 0.24 + 9.2, scene("harga", 9.2, f"""
  #hg-card {{ background:{LIME}; }}
  #hg-k {{ position:absolute; left:0; right:0; top:440px; text-align:center; color:{INK}; font-size:54px; }}
  #hg-p {{ position:absolute; left:0; right:0; top:520px; text-align:center; color:{INK}; font-size:176px; }}
  .hc {{ position:absolute; left:0; right:0; text-align:center; }}
  .hc span {{ display:inline-block; background:{INK}; color:{LIME}; font-size:44px; padding:10px 26px; border-radius:26px; }}
  #hg-dl {{ position:absolute; left:120px; top:{BAND}px; width:660px; height:236px; background:{RED}; border-radius:32px;
     text-align:center; box-shadow:0 18px 40px rgba(0,0,0,.35); }}
  #hg-dk {{ position:absolute; left:0; right:0; top:20px; color:{WHITE}; font-size:34px; }}
  #hg-dd {{ position:absolute; left:0; right:0; top:74px; color:{WHITE}; font-size:74px; }}
  #hg-dn {{ position:absolute; left:0; right:0; top:178px; color:{WHITE}; font-size:30px; opacity:.92; }}
  #hg-cta {{ position:absolute; left:120px; top:{BAND}px; width:660px; height:236px; background:rgba(61,24,52,.92); border-radius:32px; }}
  #hg-cold {{ position:absolute; left:30px; top:44px; color:#9a9f8c; font-size:38px; }}
  #hg-strike {{ position:absolute; left:24px; top:64px; width:210px; height:8px; background:{RED}; border-radius:4px; transform-origin:0% 50%; }}
  #hg-cnew {{ position:absolute; right:30px; top:22px; color:{LIME}; font-size:78px; }}
  #hg-btn {{ position:absolute; left:30px; right:30px; top:132px; height:84px; border-radius:28px; background:{LIME}; color:{INK};
     font-size:44px; display:flex; align-items:center; justify-content:center; gap:14px; }}
""", f"""
  <div id="hg-card" class="card lay">
    <div id="hg-k" class="t9 lay">Semua itu cuma</div>
    <div id="hg-p" class="disp lay">Rp99rb</div>
    <div id="hg-c1" class="hc lay" style="top:790px"><span class="t9">sekali bayar</span></div>
    <div id="hg-c2" class="hc lay" style="top:890px"><span class="t9">tanpa biaya bulanan</span></div>
  </div>
  <div id="hg-dl" class="lay">
    <div id="hg-dk" class="t9">harga ini cuma sampai</div>
    <div id="hg-dd" class="disp lay">31 DESEMBER</div>
    <div id="hg-dn" class="t7">1 Januari naik jadi Rp199rb</div>
  </div>
  <div id="hg-cta" class="lay">
    <div id="hg-cold" class="disp">Rp199rb</div><div id="hg-strike"></div>
    <div id="hg-cnew" class="disp">Rp99rb</div>
    <div id="hg-btn" class="t9">Pesan sekarang
      <svg id="hg-down" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M5 12l7 7 7-7"/></svg></div>
  </div>
""", f"""
  wipeIn('#hg-card', 0);
  tl.fromTo('#hg-k', {{autoAlpha:0, y:30}}, {{autoAlpha:1, y:0, duration:0.25, ease:'power3.out'}}, 0.1);
  slam('#hg-p', {L(tSemb,h):.2f});
  pop('#hg-c1', {L(tSekali,h):.2f}); pop('#hg-c2', {L(tTanpa,h):.2f});
  wipeOut('#hg-card', {L(tHarga,h)-0.25:.2f});
  tl.fromTo('#hg-dl', {{autoAlpha:0, y:70}}, {{autoAlpha:1, y:0, duration:0.32, ease:'back.out(1.6)'}}, {L(tHarga,h):.2f});
  slam('#hg-dd', {L(tTigaD,h):.2f});
  tl.fromTo('#hg-dl', {{x:0}}, {{x:9, duration:0.04, yoyo:true, repeat:5}}, {L(tTigaD,h)+0.2:.2f});
  hide('#hg-dl', {L(tKlik,h)-0.2:.2f}, 0.12);
  tl.fromTo('#hg-cta', {{autoAlpha:0, y:70}}, {{autoAlpha:1, y:0, duration:0.3, ease:'power3.out'}}, {L(tKlik,h)-0.1:.2f});
  tl.fromTo('#hg-strike', {{scaleX:0}}, {{scaleX:1, duration:0.25, ease:'power2.out'}}, {L(tKlik,h)+0.25:.2f});
  tl.fromTo('#hg-btn', {{scale:1}}, {{scale:1.05, duration:0.35, yoyo:true, repeat:3, ease:'sine.inOut'}}, {L(tKlik,h)+0.5:.2f});
  tl.fromTo('#hg-down', {{y:-6}}, {{y:8, duration:0.3, yoyo:true, repeat:4, ease:'sine.inOut'}}, {L(tKlik,h)+0.4:.2f});
"""))

# ---------------- CAPTIONS ----------------
CAP_FROM = 1.95
cw = [w for w in GW if w["start"] >= CAP_FROM]
groups, cur = [], []
for i, w in enumerate(cw):
    cur.append(w)
    nxt = cw[i + 1] if i + 1 < len(cw) else None
    brk = (len(cur) >= 3 or w["text"][-1] in ",.?:" or nxt is None or nxt["start"] - w["end"] >= 0.15
           or (nxt is not None and len(" ".join(x["text"] for x in cur + [nxt])) > 15))
    if brk:
        groups.append(cur); cur = []
cap_html, cap_js = [], []
for gi, g in enumerate(groups):
    gs = round(g[0]["start"] - 0.06, 3)
    nxt_s = groups[gi + 1][0]["start"] - 0.06 if gi + 1 < len(groups) else DUR - 0.05
    ge = round(min(nxt_s, g[-1]["end"] + 0.35), 3)
    chars = sum(len(x["text"]) for x in g) + len(g) - 1
    fs = int(min(66, 600 / (chars * 0.72)))
    spans = "".join(f'<span id="cw{gi}_{j}" class="cwd">{x["text"]}</span>' + (" " if j < len(g) - 1 else "")
                    for j, x in enumerate(g))
    cap_html.append(f'<div id="cg{gi}" class="cg"><span class="cgb" style="font-size:{fs}px">{spans}</span></div>')
    cap_js.append(f"  grp('#cg{gi}', {gs:.3f}, {ge:.3f});")
    for j, x in enumerate(g):
        cap_js.append(f"  tl.set('#cw{gi}_{j}', {{color:'{LIME}'}}, {x['start']:.3f});")
        if j < len(g) - 1:
            cap_js.append(f"  tl.set('#cw{gi}_{j}', {{color:'{WHITE}'}}, {g[j+1]['start']:.3f});")
scenes["caps"] = (0.0, DUR, f"""<template>
<style>
  #root {{ position:absolute; inset:0; overflow:visible; pointer-events:none; }}
  .cg {{ position:absolute; left:120px; width:660px; top:1110px; height:130px; display:flex; align-items:center; justify-content:center;
     text-align:center; opacity:0; visibility:hidden; overflow:visible; }}
  .cgb {{ display:inline-block; background:rgba(61,24,52,.96); border-radius:28px; padding:10px 26px 14px;
     font-family:Poppins, sans-serif; font-weight:700; color:{WHITE}; line-height:1.1; letter-spacing:0; white-space:nowrap; }}
</style>
<div id="root" data-composition-id="caps" data-width="{W}" data-height="{H}" data-duration="{DUR}">
{chr(10).join(cap_html)}
</div>
<script>
(function(){{
  var tl = gsap.timeline({{ paused: true }});
  function grp(s, a, b){{
    tl.fromTo(s, {{opacity:0, y:16, visibility:'visible'}}, {{opacity:1, y:0, duration:0.1, ease:'power2.out'}}, a);
    tl.to(s, {{opacity:0, duration:0.08, ease:'power2.in'}}, b - 0.08);
    tl.set(s, {{opacity:0, visibility:'hidden'}}, b);
  }}
{chr(10).join(cap_js)}
  window.__timelines["caps"] = tl;
}})();
</script>
</template>
""")

# ---------------- SFX (pack bos, dipilih yang lembut) ----------------
SD = {"W1": (0.50, 0.12), "W10": (1.10, 0.18), "W4": (0.64, 0.09), "P6": (0.58, 0.03), "P4": (0.76, 0.01),
      "P2": (0.30, 0.0), "P8": (1.35, 0.0), "K1": (0.31, 0.0), "K2": (0.79, 0.08), "K5": (0.72, 0.02)}
WH = ["W1", "W10", "W4"]
sfx = []
def add(n, t, v, lane):
    sfx.append((n, max(0.0, t - SD[n][1]), SD[n][0], v, lane))
for i, t in enumerate([9.06, 10.60, 17.86, 20.70, 24.0, 25.95, 28.35, 37.06, wt("harga", 41) - 0.25]):
    add(WH[i % 3], t + 0.08, 0.45, 5)
for i, t in enumerate([tStok, tOngkir, tRetur, tNggak1, tKirim, tAdaR, tBarang, tS1, tS2, tS3, tHarga, tTigaD]):
    add("P6" if i % 2 == 0 else "P4", t, 0.5, 6)
for (_, _, t) in apps:
    add("P2", t, 0.3, 6)
for i in range(5):
    add("P2", 24.0 + 1.95 + i * 0.42, 0.22, 6)
add("K1", tSemb, 0.6, 7); add("K2", tSekali, 0.45, 7); add("P4", tTanpa, 0.45, 6)
add("K5", tMerek, 0.5, 7); add("K5", tKlik + 0.5, 0.45, 7); add("K2", tLima + 0.05, 0.35, 7)
sfx.sort(key=lambda x: x[1])

# ---------------- INDEX ----------------
vids = "\n".join(
    f'        <video id="v{k}" class="clip" src="assets/klip/V6-{k}.mp4" data-start="{g}" data-duration="{d}" data-media-start="{mi}" '
    f'data-track-index="0" data-has-audio="true" data-volume="1" playsinline></video>'
    for k, mi, d, g in CLIPS)
hosts = "\n".join(
    f'      <div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{st}" '
    f'data-duration="{du}" data-track-index="{3 if sid=="caps" else 2}" data-track-kind="{"captions" if sid=="caps" else "graphics"}" '
    f'data-width="{W}" data-height="{H}" style="z-index:{20 if sid=="caps" else 10}"></div>'
    for sid, (st, du, _) in scenes.items())
auds = "\n".join(
    f'      <audio id="sfx{i}" class="clip" src="assets/sfx-pack/{n}.mp3" data-start="{t:.3f}" data-duration="{d}" data-volume="{v}" data-track-index="{ln}"></audio>'
    for i, (n, t, d, v, ln) in enumerate(sfx))

# camera punch-ins on the untimed wrapper (scale, origin at the face)
punch = [(tRetur - 0.02, 1.1), (9.06, 1.0), (tBarang - 0.02, 1.08), (17.86, 1.0), (tS3 - 0.02, 1.08),
         (37.06, 1.0), (tTigaD - 0.02, 1.1), (tKlik - 0.15, 1.0)]
pj = "\n".join(f"      tl.to('#cam', {{scale:{s}, duration:{0.01 if s==1.0 else 0.18}, ease:'power3.out'}}, {t:.2f});" for t, s in punch)

index = f"""<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {{ margin:0; padding:0; box-sizing:border-box; }}
      html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:{INK}; }}
      #root {{ position:relative; width:{W}px; height:{H}px; overflow:hidden; }}
      #bg {{ position:absolute; inset:0; background:{INK}; }}
      #cam {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; transform-origin:50% 33%; }}
      #cam video {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; object-fit:cover; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="{W}" data-height="{H}">
      <div id="bg"></div>
      <div id="cam">
{vids}
      </div>
{hosts}
      <audio id="musik" class="clip" src="assets/musik.mp3" data-start="0" data-duration="{DUR}" data-volume="0.12" data-fade-in="0.3" data-fade-out="1.2" data-track-index="4"></audio>
{auds}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      var tl = gsap.timeline({{ paused: true }});
      tl.set('#cam', {{scale:1}}, 0);
{pj}
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""

os.makedirs(os.path.join(P, "compositions"), exist_ok=True)
open(os.path.join(P, "index.html"), "w").write(index)
for sid, (_, _, html) in scenes.items():
    open(os.path.join(P, f"compositions/{sid}.html"), "w").write(html)
print("groups", len(groups), "sfx", len(sfx))
