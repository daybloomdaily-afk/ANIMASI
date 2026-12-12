#!/usr/bin/env python3
"""Generate the V5 HyperFrames project files (index.html + compositions/*.html)."""
import json, os

P = "/home/user/ANIMASI/paket-umkm/iklan-hf-v5"
W, H, DUR = 1080, 1920, 47.1
LIME, INK, RED, WHITE = "#c9ed3a", "#090a08", "#ff4d4f", "#ffffff"

# clip trims: (media in, duration, global start)
CLIPS = [("01", 0.00, 9.85, 0.00), ("02", 0.30, 9.15, 9.85), ("03", 0.40, 9.55, 19.00),
         ("04", 0.50, 9.05, 28.55), ("05", 0.50, 9.50, 37.60)]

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
  .disp {{ font-family:'Archivo Black', sans-serif; line-height:.92; letter-spacing:-.01em; }}
  .t9 {{ font-family:Inter, sans-serif; font-weight:900; text-transform:uppercase; letter-spacing:.01em; }}
  .t7 {{ font-family:Inter, sans-serif; font-weight:700; }}
  .blk {{ position:absolute; border-radius:10px; }}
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
  function pop(sel, t, s){{ show(sel, t); tl.fromTo(sel, {{scale:s||0.6}}, {{scale:1, duration:0.32, ease:'back.out(2.2)'}}, t); }}
  function slam(sel, t){{ show(sel, t); tl.fromTo(sel, {{scale:1.9}}, {{scale:1, duration:0.2, ease:'power4.in'}}, t); }}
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

# ---------------- HOOK 0 - 3.5 ----------------
h0 = 0.0
scenes["hook"] = (h0, 3.5, scene("hook", 3.5, f"""
  #hk-head {{ position:absolute; left:0; right:0; top:930px; text-align:center; }}
  .hk-l {{ display:inline-block; padding:14px 30px 18px; border-radius:12px; }}
  #hk-l1 {{ background:{INK}; color:{WHITE}; font-size:84px; transform-origin:50% 100%; }}
  #hk-l2 {{ background:{LIME}; color:{INK}; font-size:150px; margin-top:12px; transform-origin:50% 0%; }}
  #hk-panel {{ position:absolute; left:0; right:0; top:800px; bottom:0; background:{INK};
     border-top:10px solid {LIME}; }}
  #hk-q {{ position:absolute; left:130px; top:70px; color:{LIME}; font-size:124px; }}
  #hk-q2 {{ position:absolute; left:136px; top:330px; color:{WHITE}; font-size:44px; opacity:.85; }}
""", f"""
  <div id="hk-head"><div><div id="hk-l1" class="hk-l disp">MASIH JUALAN</div></div><div><div id="hk-l2" class="hk-l disp">EBOOK?</div></div></div>
  <div id="hk-panel" class="lay"><div id="hk-q" class="disp">COBA<br>JUJUR…</div><div id="hk-q2" class="t9">1 pertanyaan aja</div></div>
""", f"""
  tl.fromTo('#hk-l1', {{scale:1}}, {{scale:1.06, duration:0.12, yoyo:true, repeat:1}}, {wt('jualan'):.2f});
  tl.fromTo('#hk-l2', {{scale:1, rotation:0}}, {{scale:1.1, rotation:-3, duration:0.14, ease:'power2.out'}}, {wt('ebook'):.2f});
  tl.to('#hk-head', {{y:180, opacity:0, duration:0.2, ease:'power2.in'}}, 1.62);
  show('#hk-panel', 1.70);
  tl.fromTo('#hk-panel', {{yPercent:100}}, {{yPercent:0, duration:0.22, ease:'power3.out'}}, 1.70);
  tl.fromTo('#hk-q', {{scale:0.7}}, {{scale:1, duration:0.3, ease:'back.out(2)'}}, 1.82);
  tl.to('#hk-panel', {{yPercent:100, duration:0.22, ease:'power3.in'}}, 3.18);
  hide('#hk-panel', 3.42);
"""))

# ---------------- EBOOK 9.85 - 18.95 ----------------
h = 9.85
tDibaca, tDisimpan = wt("dibaca"), wt("disimpan")
tBesok, tCari, tBikin, tMulai, tNol = wt("besoknya"), wt("cari"), wt("bikin"), wt("mulai"), wt("nol")
scenes["ebook"] = (h - 0.24, 0.24 + 9.1, scene("ebook", 9.1, f"""
  #eb-card {{ background:{LIME}; }}
  #eb-book {{ position:absolute; left:340px; top:470px; width:400px; height:540px; border-radius:8px 18px 18px 8px;
     background:{INK}; box-shadow:18px 22px 0 rgba(9,10,8,.28); }}
  #eb-book .spine {{ position:absolute; left:0; top:0; bottom:0; width:34px; background:#2b2f22; border-radius:8px 0 0 8px; }}
  #eb-book .ttl {{ position:absolute; left:70px; top:70px; color:{WHITE}; font-size:76px; }}
  #eb-book .bar {{ position:absolute; left:70px; height:16px; border-radius:8px; background:#3a3f2e; }}
  #eb-label {{ position:absolute; left:0; right:0; top:300px; text-align:center; color:{INK}; font-size:120px; }}
  #eb-stamp {{ position:absolute; left:190px; top:690px; padding:14px 28px; border:9px solid {RED}; color:{RED};
     font-size:74px; border-radius:16px; background:rgba(201,237,58,.85); transform-origin:50% 50%; }}
  #eb-chips {{ position:absolute; left:130px; top:720px; width:760px; }}
  #eb-besok {{ position:absolute; left:0; top:0; background:{WHITE}; color:{INK}; font-size:36px; padding:8px 18px; }}
  .chip {{ position:absolute; left:0; background:{INK}; color:{LIME}; font-size:44px; padding:12px 24px; white-space:nowrap; }}
  #eb-ulang {{ position:absolute; left:520px; top:180px; width:150px; height:150px; border-radius:75px; background:{RED};
     display:flex; align-items:center; justify-content:center; }}
""", f"""
  <div id="eb-card" class="card lay">
    <div id="eb-label" class="disp lay">DIBACA 1×</div>
    <div id="eb-book"><div class="spine"></div><div class="ttl disp">EBOOK</div>
      <div class="bar" style="top:190px;width:250px"></div><div class="bar" style="top:226px;width:210px"></div>
      <div class="bar" style="top:262px;width:240px"></div><div class="bar" style="top:298px;width:150px"></div></div>
    <div id="eb-stamp" class="disp lay">DISIMPAN</div>
  </div>
  <div id="eb-chips">
    <div id="eb-besok" class="blk t9 lay">Besoknya:</div>
    <div id="eb-c1" class="chip blk t9 lay" style="top:66px">Cari pembeli baru</div>
    <div id="eb-c2" class="chip blk t9 lay" style="top:158px">Bikin konten lagi</div>
    <div id="eb-c3" class="chip blk t9 lay" style="top:250px">Mulai dari 0</div>
    <div id="eb-ulang" class="lay"><svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg></div>
  </div>
""", f"""
  wipeIn('#eb-card', 0);
  tl.fromTo('#eb-book', {{y:260, rotation:-6}}, {{y:0, rotation:-3, duration:0.4, ease:'power3.out'}}, 0.05);
  slam('#eb-label', {L(tDibaca,h):.2f});
  tl.to('#eb-book', {{rotation:4, y:30, duration:0.5, ease:'power2.inOut'}}, {L(tDisimpan,h)-0.3:.2f});
  show('#eb-stamp', {L(tDisimpan,h):.2f});
  tl.fromTo('#eb-stamp', {{scale:2.2, rotation:-16}}, {{scale:1, rotation:-9, duration:0.22, ease:'power4.in'}}, {L(tDisimpan,h):.2f});
  wipeOut('#eb-card', 2.60);
  tl.fromTo('#eb-besok', {{autoAlpha:0, x:-40}}, {{autoAlpha:1, x:0, duration:0.25, ease:'power3.out'}}, {L(tBesok,h):.2f});
  pop('#eb-c1', {L(tCari,h):.2f}); pop('#eb-c2', {L(tBikin,h):.2f}); pop('#eb-c3', {L(tMulai,h):.2f});
  pop('#eb-ulang', {L(tNol,h):.2f}, 0.2);
  tl.fromTo('#eb-ulang svg', {{rotation:0}}, {{rotation:-360, duration:0.6, ease:'power2.inOut'}}, {L(tNol,h):.2f});
  tl.fromTo(['#eb-c1','#eb-c2','#eb-c3'], {{x:0}}, {{x:10, duration:0.05, yoyo:true, repeat:5}}, {L(tNol,h):.2f});
  hide(['#eb-besok','#eb-c1','#eb-c2','#eb-c3','#eb-ulang'], 8.9, 0.15);
""", pre=0.24))

# ---------------- APLIKASI (sosmed) 19.0 - 28.5 ----------------
h = 19.0
tAp1, tDipakai, tKonten = wt("aplikasi", 19), wt("dipakai", 21), wt("konten", 23)
tPosting, tSatu, tBisa, tOrang = wt("posting", 23), wt("satu", 26), wt("bisa", 27), wt("orang", 27.5)
PERSON = ('<svg width="44" height="44" viewBox="0 0 24 24" fill="{c}"><circle cx="12" cy="8" r="4.2"/>'
          '<path d="M3.8 21c.6-4.6 4-7.2 8.2-7.2s7.6 2.6 8.2 7.2z"/></svg>')
buyer_pos = [(640, 760), (800, 720), (940, 790), (660, 920), (820, 880), (950, 960)]
buyers_html = "".join(f'<div id="ks-b{i}" class="byr lay" style="left:{x}px;top:{y}px">{PERSON.format(c=INK)}</div>'
                      for i, (x, y) in enumerate(buyer_pos))
scenes["kasir"] = (h - 0.24, 0.24 + 9.5, scene("kasir", 9.5, f"""
  #ks-card {{ background:{INK}; overflow:hidden; }}
  #ks-stripe {{ position:absolute; left:-200px; top:760px; width:1500px; height:260px; background:{LIME}; transform:rotate(-12deg); }}
  #ks-lbl {{ position:absolute; left:0; right:0; top:296px; text-align:center; color:{LIME}; font-size:84px; }}
  #ks-phone {{ position:absolute; left:300px; top:400px; width:480px; height:690px; border-radius:58px; background:#1b1d18;
     border:14px solid #2a2d24; overflow:hidden; box-shadow:0 30px 60px rgba(0,0,0,.5); }}
  #ks-phone img {{ width:100%; height:100%; object-fit:cover; object-position:top; }}
  #ks-pdf {{ left:130px; top:960px; background:{WHITE}; color:{INK}; font-size:46px; padding:10px 22px; }}
  #ks-pdf s {{ text-decoration:none; position:relative; }}
  #ks-pdf s::after {{ content:''; position:absolute; left:-6px; right:-6px; top:50%; height:7px; background:{RED}; border-radius:4px; transform:rotate(-8deg); }}
  #ks-c1 {{ left:125px; top:800px; background:{LIME}; color:{INK}; font-size:54px; padding:12px 26px; }}
  #ks-c2 {{ left:125px; top:910px; background:{INK}; color:{WHITE}; font-size:54px; padding:12px 26px; display:flex; align-items:center; gap:16px; }}
  #ks-c2 i {{ width:46px; height:46px; border-radius:23px; background:{RED}; display:flex; align-items:center; justify-content:center; }}
  #ks-post {{ position:absolute; left:70px; top:740px; width:380px; height:350px; border-radius:26px; background:{WHITE};
     box-shadow:0 24px 50px rgba(0,0,0,.35); overflow:hidden; }}
  #ks-ph {{ display:flex; align-items:center; gap:12px; padding:14px 18px; }}
  #ks-av {{ width:48px; height:48px; border-radius:24px; background:{LIME}; color:{INK}; font-size:26px; display:flex; align-items:center; justify-content:center; }}
  #ks-nm {{ color:{INK}; font-size:26px; }}
  #ks-fl {{ margin-left:auto; color:{WHITE}; background:{INK}; font-size:20px; padding:5px 12px; border-radius:8px; }}
  #ks-media {{ position:relative; height:196px; background:#e9ebe4; overflow:hidden; }}
  #ks-media img {{ width:100%; position:absolute; top:-150px; }}
  #ks-play {{ position:absolute; left:150px; top:58px; width:80px; height:80px; border-radius:40px; background:rgba(9,10,8,.72);
     display:flex; align-items:center; justify-content:center; }}
  #ks-bio {{ margin:14px auto 0; width:fit-content; background:{LIME}; color:{INK}; font-size:30px; padding:8px 20px; border-radius:10px; }}
  .byr {{ position:absolute; width:100px; height:100px; border-radius:50px; background:{LIME}; border:6px solid {INK};
     display:flex; align-items:center; justify-content:center; box-shadow:0 10px 24px rgba(0,0,0,.35); }}
""", f"""
  <div id="ks-card" class="card lay">
    <div id="ks-stripe"></div>
    <div id="ks-lbl" class="disp">JUAL APLIKASI</div>
    <div id="ks-phone"><img id="ks-img" src="assets/app/hari-kasir.png" alt=""></div>
    <div id="ks-pdf" class="blk t9 lay">bukan <s>PDF</s></div>
  </div>
  <div id="ks-c1" class="blk t9 lay">Dipakai tiap hari</div>
  <div id="ks-c2" class="blk t9 lay"><i><svg width="22" height="22" viewBox="0 0 24 24" fill="{WHITE}"><path d="M7 4.5v15l12-7.5z"/></svg></i>Jadi konten</div>
  <div id="ks-post" class="lay">
    <div id="ks-ph"><div id="ks-av" class="disp">M</div><div id="ks-nm" class="t7">merekkamu</div><div id="ks-fl" class="t9">Ikuti</div></div>
    <div id="ks-media"><img src="assets/app/hari-kasir.png" alt="">
      <div id="ks-play"><svg width="38" height="38" viewBox="0 0 24 24" fill="{WHITE}"><path d="M7 4.5v15l12-7.5z"/></svg></div></div>
    <div id="ks-bio" class="t9">🔗 link di bio</div>
  </div>
  {buyers_html}
""", f"""
  wipeIn('#ks-card', 0);
  tl.fromTo('#ks-phone', {{y:220, rotation:6}}, {{y:0, rotation:0, duration:0.45, ease:'power3.out'}}, 0.05);
  tl.fromTo('#ks-img', {{scale:1}}, {{scale:1.08, duration:2.9, ease:'none'}}, 0);
  pop('#ks-pdf', {L(tAp1,h):.2f});
  wipeOut('#ks-card', 2.9);
  tl.fromTo('#ks-c1', {{autoAlpha:0, x:-90}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.8)'}}, 3.0);
  tl.fromTo('#ks-c2', {{autoAlpha:0, x:-90}}, {{autoAlpha:1, x:0, duration:0.3, ease:'back.out(1.8)'}}, {L(tKonten,h)-0.1:.2f});
  tl.fromTo('#ks-c2 i', {{scale:0.4}}, {{scale:1, duration:0.35, ease:'back.out(2.6)'}}, {L(tKonten,h):.2f});
  hide(['#ks-c1','#ks-c2'], 5.8, 0.15);
  tl.fromTo('#ks-post', {{autoAlpha:0, y:120, rotation:-4}}, {{autoAlpha:1, y:0, rotation:0, duration:0.4, ease:'power3.out'}}, {L(tPosting,h):.2f});
  tl.fromTo('#ks-bio', {{scale:0.5}}, {{scale:1, duration:0.32, ease:'back.out(2.2)'}}, {L(tPosting,h)+0.5:.2f});
  tl.fromTo('#ks-post', {{scale:1}}, {{scale:1.06, duration:0.14, yoyo:true, repeat:1}}, {L(tSatu,h):.2f});
  ['#ks-b0','#ks-b1','#ks-b2','#ks-b3','#ks-b4','#ks-b5'].forEach(function(s,i){{
    var t={L(tBisa,h):.2f} + i*0.09, dx=-300-(i%3)*80;
    show(s, t);
    tl.fromTo(s, {{x:dx, scale:0.2}}, {{x:0, scale:1, duration:0.38, ease:'back.out(1.7)'}}, t);
  }});
  hide(['#ks-post','#ks-b0','#ks-b1','#ks-b2','#ks-b3','#ks-b4','#ks-b5'], 9.3, 0.15);
""", pre=0.24))

# ---------------- PAKET 28.55 - 37.55 ----------------
h = 28.55
tEmpat, tAplik = wt("empat"), wt("aplikasi", 30)
swaps = [("kasir", wt("kasir", 31), "Kasir"), ("stok", wt("stok"), "Stok"), ("nota", wt("nota"), "Nota"),
         ("utang", wt("utang"), "Utang"), ("kas", wt("buku", 33), "Buku kas")]
tLogo, tMerek = wt("logo"), wt("merekmu")
grid = "".join(f'<div class="gi" style="left:{(i%9)*77}px;top:{(i//9)*77}px;background:linear-gradient(140deg,{d["u1"]},{d["u2"]})"><img src="assets/ikon/{d["slug"]}.svg" alt=""></div>'
               for i, d in enumerate(ikon.values()))
screens = "".join(f'<img id="pk-s{i}" class="scr lay" src="assets/app/hari-{s}.png" alt="">' for i, (s, _, _) in enumerate(swaps))
names = "".join(f'<div id="pk-n{i}" class="pkn blk disp lay">{n}</div>' for i, (_, _, n) in enumerate(swaps))
swap_js = ""
for i, (_, t, _) in enumerate(swaps):
    lt = L(t, h) - 0.04
    swap_js += f"  show('#pk-s{i}', {lt:.2f}); show('#pk-n{i}', {lt:.2f});\n"
    swap_js += f"  tl.fromTo('#pk-s{i}', {{scale:1.12}}, {{scale:1, duration:0.25, ease:'power3.out'}}, {lt:.2f});\n"
    swap_js += f"  tl.fromTo('#pk-n{i}', {{x:-60, rotation:-8}}, {{x:0, rotation:-4, duration:0.2, ease:'back.out(2)'}}, {lt:.2f});\n"
    if i > 0:
        swap_js += f"  hide('#pk-n{i-1}', {lt:.2f});\n"
scenes["paket"] = (h - 0.24, 0.24 + 9.0, scene("paket", 9.0, f"""
  #pk-45 {{ background:{LIME}; }}
  #pk-num {{ position:absolute; left:0; right:0; top:318px; text-align:center; color:{INK}; font-size:300px; }}
  #pk-sub {{ position:absolute; left:0; right:0; top:612px; text-align:center; color:{INK}; font-size:58px; }}
  #pk-grid {{ position:absolute; left:198px; top:706px; width:684px; height:376px; }}
  .gi {{ position:absolute; width:68px; height:68px; border-radius:18px; display:flex; align-items:center; justify-content:center; }}
  .gi img {{ width:40px; height:40px; }}
  #pk-mon {{ background:{INK}; overflow:hidden; }}
  #pk-ph {{ position:absolute; left:290px; top:320px; width:500px; height:756px; border-radius:60px; background:#1b1d18;
     border:14px solid #2a2d24; overflow:hidden; }}
  .scr {{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:top; }}
  .pkn {{ left:140px; top:330px; background:{LIME}; color:{INK}; font-size:76px; padding:10px 26px 14px; }}
  #pk-gm {{ position:absolute; left:0; right:0; top:730px; text-align:center; }}
  #pk-gml {{ display:inline-block; background:{INK}; color:{LIME}; font-size:44px; padding:8px 22px; border-radius:10px; }}
  .th {{ position:absolute; top:810px; width:180px; height:272px; border-radius:18px; overflow:hidden; background:#fff;
     border:6px solid {WHITE}; box-shadow:0 14px 30px rgba(0,0,0,.4); }}
  .th img {{ width:100%; height:100%; object-fit:cover; object-position:top; }}
  .thl {{ position:absolute; left:0; right:0; bottom:0; text-align:center; background:{INK}; color:{WHITE}; font-size:28px; padding:4px; }}
  #pk-arw {{ position:absolute; left:420px; top:900px; width:120px; height:90px; }}
  #pk-ok {{ position:absolute; left:690px; top:990px; width:120px; height:120px; border-radius:60px; background:{LIME};
     display:flex; align-items:center; justify-content:center; box-shadow:0 10px 24px rgba(0,0,0,.4); }}
""", f"""
  <div id="pk-45" class="card lay">
    <div id="pk-num" class="disp">0</div>
    <div id="pk-sub" class="t9">aplikasi siap jual</div>
    <div id="pk-grid">{grid}</div>
  </div>
  <div id="pk-mon" class="card lay">
    <div id="pk-ph">{screens}</div>
    {names}
  </div>
  <div id="pk-gm" class="lay"><div id="pk-gml" class="t9">Ganti nama &amp; logo 1×</div></div>
  <div id="pk-th1" class="th lay" style="left:200px"><img src="assets/app/sebelum.png" alt=""><div class="thl t9">sebelum</div></div>
  <svg id="pk-arw" class="lay" viewBox="0 0 120 90"><path d="M10 45h84M70 18l28 27-28 27" fill="none" stroke="{LIME}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div id="pk-th2" class="th lay" style="left:580px;border-color:{LIME}"><img src="assets/app/sesudah-app.png" alt=""><div class="thl t9" style="background:{LIME};color:{INK}">merekmu</div></div>
  <div id="pk-ok" class="lay"><svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></div>
""", f"""
  wipeIn('#pk-45', 0);
  tl.fromTo('#pk-grid .gi', {{scale:0, rotation:-30}}, {{scale:1, rotation:0, duration:0.3, ease:'back.out(2)', stagger:{{each:0.018, from:'center', grid:[5,9]}}}}, 0.15);
  var cnt = {{v:0}};
  tl.fromTo(cnt, {{v:0}}, {{v:45, duration:{L(tAplik,h)-0.2:.2f}, ease:'power1.inOut', onUpdate:function(){{
    var e=document.getElementById('pk-num'); if(e) e.textContent=Math.round(cnt.v); }} }}, 0.2);
  tl.fromTo('#pk-num', {{scale:1}}, {{scale:1.12, duration:0.14, yoyo:true, repeat:1}}, {L(tAplik,h):.2f});
  show('#pk-mon', 3.15);
  tl.fromTo('#pk-mon', {{clipPath:'inset(0% 0% 0% 100%)'}}, {{clipPath:'inset(0% 0% 0% 0%)', duration:0.22, ease:'power3.out'}}, 3.15);
  hide('#pk-45', 3.40);
{swap_js}
  wipeOut('#pk-mon', 5.15);
  tl.fromTo('#pk-gm', {{autoAlpha:0, y:-30}}, {{autoAlpha:1, y:0, duration:0.25, ease:'power3.out'}}, 5.45);
  tl.fromTo('#pk-th1', {{autoAlpha:0, y:80, rotation:-8}}, {{autoAlpha:1, y:0, rotation:-4, duration:0.35, ease:'back.out(1.6)'}}, 5.55);
  tl.fromTo('#pk-arw', {{autoAlpha:0, x:-30}}, {{autoAlpha:1, x:0, duration:0.25}}, {L(tLogo,h)-0.25:.2f});
  tl.fromTo('#pk-th2', {{autoAlpha:0, scale:0.4, rotation:10}}, {{autoAlpha:1, scale:1, rotation:4, duration:0.4, ease:'back.out(2)'}}, {L(tLogo,h):.2f});
  pop('#pk-ok', {L(tMerek,h):.2f}, 0.2);
  hide(['#pk-gm','#pk-th1','#pk-arw','#pk-th2','#pk-ok'], 8.82, 0.15);
""", pre=0.24))

# ---------------- HARGA 37.6 - 47.1 ----------------
h = 37.6
tSemb, tSekali, tTgl, tNaik, tSeratus, tKlik = wt("sembilan", 37.9), wt("sekali", 39), wt("tanggal"), wt("naik"), wt("seratus"), wt("klik")
scenes["harga"] = (h - 0.24, 0.24 + 9.5, scene("harga", 9.5, f"""
  #hg-card {{ background:{LIME}; }}
  #hg-k {{ position:absolute; left:0; right:0; top:430px; text-align:center; color:{INK}; font-size:54px; }}
  #hg-p {{ position:absolute; left:0; right:0; top:520px; text-align:center; color:{INK}; font-size:176px; }}
  #hg-sb {{ position:absolute; left:0; right:0; top:820px; text-align:center; }}
  #hg-sbi {{ display:inline-block; background:{INK}; color:{LIME}; font-size:62px; padding:12px 30px; border-radius:12px; transform:rotate(-3deg); }}
  #hg-naik {{ position:absolute; left:120px; top:760px; width:660px; height:320px; background:{RED}; border-radius:18px;
     box-shadow:0 18px 40px rgba(0,0,0,.35); text-align:center; }}
  #hg-tgl {{ position:absolute; left:0; right:0; top:26px; color:{WHITE}; font-size:62px; }}
  #hg-nj {{ position:absolute; left:0; right:0; top:118px; color:{WHITE}; font-size:40px; }}
  #hg-new {{ position:absolute; left:0; right:0; top:170px; color:{WHITE}; font-size:120px; }}
  #hg-cta {{ position:absolute; left:120px; top:740px; width:660px; height:350px; background:rgba(9,10,8,.92); border-radius:18px; text-align:center; }}
  #hg-cold {{ position:absolute; left:0; right:0; top:28px; color:#9a9f8c; font-size:52px; }}
  #hg-strike {{ position:absolute; left:180px; top:56px; width:300px; height:9px; background:{RED}; border-radius:5px; transform-origin:0% 50%; }}
  #hg-cnew {{ position:absolute; left:0; right:0; top:96px; color:{LIME}; font-size:116px; }}
  #hg-btn {{ position:absolute; left:34px; right:34px; top:226px; height:100px; border-radius:16px; background:{LIME}; color:{INK};
     font-size:50px; display:flex; align-items:center; justify-content:center; gap:16px; }}
""", f"""
  <div id="hg-card" class="card lay">
    <div id="hg-k" class="t9 lay">Harganya cuma</div>
    <div id="hg-p" class="disp lay">Rp99rb</div>
    <div id="hg-sb" class="lay"><div id="hg-sbi" class="t9">sekali bayar</div></div>
  </div>
  <div id="hg-naik" class="lay">
    <div id="hg-tgl" class="disp">1 JANUARI 2027</div>
    <div id="hg-nj" class="t9">harga naik jadi</div>
    <div id="hg-new" class="disp lay">Rp199rb</div>
  </div>
  <div id="hg-cta" class="lay">
    <div id="hg-cold" class="disp">Rp199rb</div><div id="hg-strike"></div>
    <div id="hg-cnew" class="disp">Rp99rb</div>
    <div id="hg-btn" class="t9">Pesan sekarang
      <svg id="hg-down" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M5 12l7 7 7-7"/></svg></div>
  </div>
""", f"""
  wipeIn('#hg-card', 0);
  tl.fromTo('#hg-k', {{autoAlpha:0, y:30}}, {{autoAlpha:1, y:0, duration:0.25, ease:'power3.out'}}, 0.1);
  slam('#hg-p', {L(tSemb,h):.2f});
  tl.fromTo('#hg-card', {{x:0}}, {{x:12, duration:0.04, yoyo:true, repeat:5}}, {L(tSemb,h)+0.2:.2f});
  pop('#hg-sb', {L(tSekali,h):.2f});
  wipeOut('#hg-card', 2.65);
  tl.fromTo('#hg-naik', {{autoAlpha:0, y:80, rotation:3}}, {{autoAlpha:1, y:0, rotation:0, duration:0.35, ease:'back.out(1.6)'}}, {L(tTgl,h)-0.05:.2f});
  slam('#hg-new', {L(tSeratus,h):.2f});
  tl.fromTo('#hg-naik', {{x:0}}, {{x:10, duration:0.04, yoyo:true, repeat:5}}, {L(tSeratus,h)+0.2:.2f});
  hide('#hg-naik', 6.42, 0.12);
  tl.fromTo('#hg-cta', {{autoAlpha:0, y:80}}, {{autoAlpha:1, y:0, duration:0.3, ease:'power3.out'}}, 6.5);
  tl.fromTo('#hg-strike', {{scaleX:0}}, {{scaleX:1, duration:0.25, ease:'power2.out'}}, 6.85);
  tl.fromTo('#hg-cnew', {{scale:1.6, autoAlpha:0}}, {{scale:1, autoAlpha:1, duration:0.25, ease:'power4.in'}}, 7.05);
  tl.fromTo('#hg-btn', {{scale:1}}, {{scale:1.05, duration:0.35, yoyo:true, repeat:5, ease:'sine.inOut'}}, 7.35);
  tl.fromTo('#hg-down', {{y:-6}}, {{y:8, duration:0.3, yoyo:true, repeat:6, ease:'sine.inOut'}}, 7.3);
""", pre=0.24))

# ---------------- CAPTIONS ----------------
CAP_FROM = 3.5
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
    spans = "".join(f'<span id="cw{gi}_{j}" class="cwd">{x["text"].upper()}</span>' + (" " if j < len(g) - 1 else "")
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
  .cgb {{ display:inline-block; background:rgba(9,10,8,.86); border-radius:14px; padding:10px 26px 14px;
     font-family:Inter, sans-serif; font-weight:900; color:{WHITE}; line-height:1.05; letter-spacing:.01em; white-space:nowrap; }}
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

# ---------------- SFX ----------------
# SFX dari pack bos (aset-umum/sfx), dipilih yang lembut: assets/sfx-pack/*.mp3
SD = {"W1": (0.50, 0.12), "W10": (1.10, 0.18), "W4": (0.64, 0.09), "P6": (0.58, 0.03), "P4": (0.76, 0.01),
      "P2": (0.30, 0.0), "P8": (1.35, 0.0), "K1": (0.31, 0.0), "K2": (0.79, 0.08), "K5": (0.72, 0.02)}  # (durasi, attack)
WH = ["W1", "W10", "W4"]
sfx = []
def add(n, t, v, lane):
    sfx.append((n, max(0.0, t - SD[n][1]), SD[n][0], v, lane))
for i, t in enumerate([1.70, 3.18, 9.61, 12.45, 18.76, 21.9, 28.31, 31.70, 33.70, 37.36, 40.25]):
    add(WH[i % 3], t + 0.08, 0.45, 5)
for i, t in enumerate([tCari, tBikin, tMulai, tNol, 22.0, tKonten, tPosting + 0.5, tBisa, tAp1, wt("logo"), tTgl, tSeratus]):
    add("P6" if i % 2 == 0 else "P4", t, 0.5, 6)
for (_, t, _) in swaps:
    add("P2", t - 0.04, 0.3, 6)
add("P8", tDisimpan, 0.45, 6)
add("K1", tSemb, 0.6, 7); add("K2", tSekali, 0.45, 7)
add("K5", tMerek, 0.5, 7); add("K5", 45.15, 0.45, 7)
sfx.sort(key=lambda x: x[1])

# ---------------- INDEX ----------------
vids = "\n".join(
    f'        <video id="v{k}" class="clip" src="assets/klip/V5-{k}.mp4" data-start="{g}" data-duration="{d}" data-media-start="{mi}" '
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
punch = [(wt("nah") - 0.02, 1.14), (9.85, 1.0), (12.45, 1.06), (wt("lagi", 15.5) - 0.02, 1.12), (19.0, 1.0),
         (21.9, 1.05), (tPosting - 0.02, 1.0), (33.70, 1.08), (37.6, 1.0), (40.25, 1.06), (wt("naik") - 0.02, 1.13), (44.1, 1.0)]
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
      #cam {{ position:absolute; left:0; top:0; width:{W}px; height:{H}px; transform-origin:50% 25%; }}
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
