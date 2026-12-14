"""Bagian bersama generator iklan HyperFrames V7/V8 (motion graphic penuh + VO + subtitle karaoke)."""
import json, os

W, H = 1080, 1920


def load_words(path):
    """words json: [{text,start,end}] (waktu di audio VO yang sudah dipadatkan)."""
    return json.load(open(path))


class Kata:
    def __init__(self, words):
        self.w = words

    def t(self, text, after=0.0, end=False):
        """waktu kata pertama yang cocok (tanpa tanda baca, huruf kecil) setelah `after`."""
        k = text.strip(",.?!:…").lower()
        for x in self.w:
            if x["start"] >= after - 1e-6 and x["text"].strip(",.?!:…").lower() == k:
                return x["end"] if end else x["start"]
        raise KeyError(f"{text} setelah {after}")


def css_umum(font="Poppins"):
    return f"""
  #root {{ position:absolute; inset:0; overflow:hidden; }}
  .lay {{ position:absolute; opacity:0; visibility:hidden; }}
  .f {{ font-family:{font}, sans-serif; font-weight:700; letter-spacing:-.01em; line-height:1.05; }}
  .fm {{ font-family:{font}, sans-serif; font-weight:600; }}
  .c {{ left:0; right:0; text-align:center; }}
  .shot {{ position:absolute; border-radius:44px; overflow:hidden; box-shadow:0 30px 80px rgba(0,0,0,.35); background:#fff; }}
  .shot img {{ position:absolute; left:0; top:0; width:100%; }}
"""


def scene(sid, dur, css, body, js, font="Poppins"):
    """Satu scene = satu sub-komposisi. Di js tersedia tl (paused) + helper."""
    return f"""<template>
<style>
{css_umum(font)}
{css}
</style>
<div id="root" data-composition-id="{sid}" data-width="{W}" data-height="{H}" data-duration="{round(dur, 3)}">
{body}
</div>
<script>
(function(){{
  var tl = gsap.timeline({{ paused: true }});
  function show(s, t, d){{ tl.fromTo(s, {{autoAlpha:0}}, {{autoAlpha:1, duration:d||0.01}}, t); }}
  function hide(s, t, d){{ tl.to(s, {{autoAlpha:0, duration:d||0.01}}, t); }}
  function up(s, t, y){{ tl.fromTo(s, {{autoAlpha:0, y:y||60}}, {{autoAlpha:1, y:0, duration:0.3, ease:'power3.out'}}, t); }}
  function pop(s, t, sc){{ tl.fromTo(s, {{autoAlpha:0, scale:sc||0.6}}, {{autoAlpha:1, scale:1, duration:0.32, ease:'back.out(1.7)'}}, t); }}
  function slam(s, t){{ tl.fromTo(s, {{autoAlpha:0, scale:1.5}}, {{autoAlpha:1, scale:1, duration:0.22, ease:'power4.in'}}, t); }}
  function out(s, t){{ tl.to(s, {{autoAlpha:0, y:-40, duration:0.18, ease:'power2.in'}}, t); }}
  function tap(s, t){{ tl.fromTo(s, {{autoAlpha:0, scale:1.6}}, {{autoAlpha:1, scale:1, duration:0.18, ease:'power2.out'}}, t);
                      tl.to(s, {{scale:0.85, duration:0.1, yoyo:true, repeat:1}}, t+0.2); tl.to(s, {{autoAlpha:0, duration:0.15}}, t+0.55); }}
{js}
  window.__timelines["{sid}"] = tl;
}})();
</script>
</template>
"""


def captions(words, dur, hl, fg="#ffffff", bg="rgba(0,0,0,.82)", top=1500, maxw=17, mulai=0.0):
    """Subtitle karaoke: grup ≤3 kata / ≤maxw huruf, kata yang sedang dibaca berwarna hl."""
    cw = [w for w in words if w["start"] >= mulai]
    groups, cur = [], []
    for i, w in enumerate(cw):
        cur.append(w)
        nx = cw[i + 1] if i + 1 < len(cw) else None
        if (len(cur) >= 3 or w["text"][-1] in ",.?!:" or nx is None or nx["start"] - w["end"] >= 0.25
                or len(" ".join(x["text"] for x in cur + [nx])) > maxw):
            groups.append(cur); cur = []
    html, js = [], []
    for gi, g in enumerate(groups):
        gs = round(g[0]["start"] - 0.05, 3)
        nxt = groups[gi + 1][0]["start"] - 0.05 if gi + 1 < len(groups) else dur - 0.05
        ge = round(min(nxt, g[-1]["end"] + 0.4), 3)
        chars = sum(len(x["text"]) for x in g) + len(g) - 1
        fs = int(min(66, 700 / (chars * 0.62)))
        spans = " ".join(f'<span id="cw{gi}_{j}">{x["text"]}</span>' for j, x in enumerate(g))
        html.append(f'<div id="cg{gi}" class="cg"><span class="cgb" style="font-size:{fs}px">{spans}</span></div>')
        js.append(f"  grp('#cg{gi}', {gs:.3f}, {ge:.3f});")
        for j, x in enumerate(g):
            js.append(f"  tl.set('#cw{gi}_{j}', {{color:'{hl}'}}, {max(gs, x['start'] - 0.03):.3f});")
            if j < len(g) - 1:
                js.append(f"  tl.set('#cw{gi}_{j}', {{color:'{fg}'}}, {g[j + 1]['start'] - 0.03:.3f});")
    return f"""<template>
<style>
  #root {{ position:absolute; inset:0; overflow:visible; pointer-events:none; }}
  .cg {{ position:absolute; left:130px; width:740px; top:{top}px; height:120px; display:flex; align-items:center; justify-content:center;
     text-align:center; opacity:0; visibility:hidden; }}
  .cgb {{ display:inline-block; background:{bg}; border-radius:26px; padding:10px 28px 16px;
     font-family:Poppins, sans-serif; font-weight:700; color:{fg}; line-height:1.1; white-space:nowrap; }}
</style>
<div id="root" data-composition-id="caps" data-width="{W}" data-height="{H}" data-duration="{dur}">
{chr(10).join(html)}
</div>
<script>
(function(){{
  var tl = gsap.timeline({{ paused: true }});
  function grp(s, a, b){{
    tl.fromTo(s, {{opacity:0, y:14, visibility:'visible'}}, {{opacity:1, y:0, duration:0.08, ease:'power2.out'}}, a);
    tl.to(s, {{opacity:0, duration:0.06}}, b - 0.06);
    tl.set(s, {{visibility:'hidden'}}, b);
  }}
{chr(10).join(js)}
  window.__timelines["caps"] = tl;
}})();
</script>
</template>
""", len(groups)


# durasi & offset (detik sebelum titik pukul) SFX dari pack bos
SD = {"W1": (0.50, 0.12), "W10": (1.10, 0.18), "W4": (0.64, 0.09), "P6": (0.58, 0.03), "P4": (0.76, 0.01),
      "P2": (0.30, 0.0), "P8": (1.35, 0.0), "K1": (0.31, 0.0), "K2": (0.79, 0.08), "K5": (0.72, 0.02),
      # V9/V10: bunyi benda di layar (klik/ting/kardus dari pack bos, kasir/ketik/spidol disintesis)
      "klik": (0.34, 0.03), "ting": (1.20, 0.08), "kardus": (0.50, 0.02), "kasir": (1.15, 0.16), "ketik": (0.78, 0.0), "spidol": (0.50, 0.03)}


def tulis(P, scenes, dur, bg, sfx, vo="assets/vo.wav", musik_vol=0.10, vo_dur=None):
    """scenes: {sid: (start, dur, html)}; 'caps' jadi track captions. sfx: [(nama, t_pukul, volume)]."""
    hosts = "\n".join(
        f'      <div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{st:.3f}" '
        f'data-duration="{du:.3f}" data-track-index="{3 if sid == "caps" else 2}" data-track-kind="{"captions" if sid == "caps" else "graphics"}" '
        f'data-width="{W}" data-height="{H}" style="z-index:{20 if sid == "caps" else 10}"></div>'
        for sid, (st, du, _) in scenes.items())
    rows = []
    for i, (n, t, v) in enumerate(sorted(sfx, key=lambda x: x[1])):
        d, off = SD[n]
        rows.append(f'      <audio id="sfx{i}" class="clip" src="assets/sfx-pack/{n}.mp3" data-start="{max(0.0, t - off):.3f}" '
                    f'data-duration="{d}" data-volume="{v}" data-track-index="{6 + i % 2}"></audio>')
    index = f"""<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {{ margin:0; padding:0; box-sizing:border-box; }}
      html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:{bg}; }}
      #root {{ position:relative; width:{W}px; height:{H}px; overflow:hidden; background:{bg}; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{dur}" data-width="{W}" data-height="{H}">
{hosts}
      <audio id="vo" class="clip" src="{vo}" data-start="0" data-duration="{vo_dur or dur}" data-volume="1" data-track-index="4"></audio>
      <audio id="musik" class="clip" src="assets/musik.mp3" data-start="0" data-duration="{dur}" data-volume="{musik_vol}" data-fade-in="0.3" data-fade-out="1.0" data-track-index="5"></audio>
{chr(10).join(rows)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      window.__timelines["main"] = gsap.timeline({{ paused: true }});
    </script>
  </body>
</html>
"""
    os.makedirs(os.path.join(P, "compositions"), exist_ok=True)
    open(os.path.join(P, "index.html"), "w").write(index)
    for sid, (_, _, html) in scenes.items():
        open(os.path.join(P, f"compositions/{sid}.html"), "w").write(html)
