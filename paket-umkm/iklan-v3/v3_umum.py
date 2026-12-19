"""Bagian bersama iklan v3 (L2, L3, M3; pola dari L1/gen.py): bingkai HP berisi layar asli 780x1688, kursor tangan,
sorotan, teks terketik, penulis index.html (SFX + rekaman layar asli di atas layar HP)."""
import json, os, sys, shutil, subprocess
U = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(U))
from hf_umum import W, H, Kata, scene, captions  # noqa: F401

INK, KUNING, ORANYE = "#0f172a", "#fde047", "#f97316"
BIRU, TOSKA, KNG, UNGU, PINK = ("#1e3a8a", "#3b82f6"), ("#115e59", "#14b8a6"), ("#d97706", "#fbbf24"), ("#4c1d95", "#8b5cf6"), ("#9d174d", "#ec4899")
HIJAU, BMUDA, MERAH = ("#14532d", "#22c55e"), ("#0369a1", "#38bdf8"), ("#7f1d1d", "#ef4444")
KLIP = os.path.join(U, "../iklan/video-19des/klip")

# ukuran & posisi HP: bawaan 540,300; M1/M2 pakai V3_HP=480,270 supaya takarir di atas area tombol Reels
SW, PY = (int(x) for x in os.environ.get("V3_HP", "540,300").split(","))
SH = round(SW * 1688 / 780)
K = SW / 780
PX = (W - SW) // 2
PHONE_CSS = f"""
  .ph {{ position:absolute; left:{PX - 16}px; top:{PY - 16}px; width:{SW + 32}px; height:{SH + 32}px; border-radius:62px; background:#0b1220;
     box-shadow:0 40px 90px rgba(0,0,0,.45); }}
  .scr {{ position:absolute; left:16px; top:16px; width:{SW}px; height:{SH}px; border-radius:46px; overflow:hidden; background:#fff; }}
  .z {{ position:absolute; left:0; top:0; width:780px; height:1688px; transform-origin:0 0; transform:scale({K:.5f}); }}
  .zz {{ position:absolute; inset:0; transform-origin:0 0; }}
  .zz img {{ position:absolute; left:0; top:0; width:780px; height:1688px; }}
  .box {{ position:absolute; border:9px solid {ORANYE}; border-radius:22px; }}
  .typ {{ position:absolute; font:500 31px Inter, sans-serif; color:#111; display:flex; white-space:pre; }}
  .typ span {{ opacity:0; }}
  .pt {{ position:absolute; background:#fff; border:3px solid {ORANYE}; border-radius:14px; }}
  .hand {{ position:absolute; left:0; top:0; width:150px; height:175px; z-index:9; filter:drop-shadow(0 8px 10px rgba(0,0,0,.35)); }}
  .rip {{ position:absolute; width:120px; height:120px; margin:-60px 0 0 -60px; border-radius:50%; border:8px solid {ORANYE}; z-index:8; }}
  .chip {{ position:absolute; left:0; right:0; margin:auto; width:max-content; background:#fff; color:{INK}; font-size:52px; padding:14px 40px 20px;
     border-radius:999px; box-shadow:0 18px 40px rgba(0,0,0,.3); z-index:12; top:{PY + SH - 40}px; }}
  .chip b {{ color:{ORANYE}; }}
  .tag {{ position:absolute; right:{PX - 40}px; top:{PY + 40}px; background:{INK}; color:#fff; font:600 30px Poppins; padding:6px 18px 9px; border-radius:14px; z-index:12; }}
  .head {{ position:absolute; left:0; right:0; top:140px; text-align:center; color:#fff; font-size:60px; text-shadow:0 6px 20px rgba(0,0,0,.25); }}
  .head img {{ width:86px; height:86px; vertical-align:middle; margin-right:18px; }}
"""
HAND = ('<svg viewBox="0 0 24 28" class="hand lay" id="{id}"><path d="M9 2.5a1.8 1.8 0 0 1 3.6 0V12l5.4 1.2c1.6.4 2.5 1.9 2.1 3.5L18.4 24c-.3 1.1-1.3 1.9-2.5 '
        '1.9H10c-.8 0-1.6-.4-2.1-1L3 18.6a1.9 1.9 0 0 1 2.7-2.6L9 18.6z" fill="#fff" stroke="#0f172a" stroke-width="1.1"/></svg>')
TIPX, TIPY = 67, 5
HAND_JS = f"""
  function handIn(h, x, y, t){{ tl.fromTo(h, {{autoAlpha:0, x:x-{TIPX}+260, y:y-{TIPY}+300}}, {{autoAlpha:1, x:x-{TIPX}, y:y-{TIPY}, duration:0.45, ease:'power2.out'}}, t); }}
  function handTo(h, x, y, t){{ tl.to(h, {{x:x-{TIPX}, y:y-{TIPY}, duration:0.42, ease:'power2.inOut'}}, t); }}
  function handOut(h, t){{ tl.to(h, {{autoAlpha:0, duration:0.2}}, t); }}
  function press(h, r, x, y, t){{ tl.to(h, {{scale:0.86, duration:0.08, yoyo:true, repeat:1, transformOrigin:'45% 5%'}}, t);
     tl.set(r, {{left:x, top:y}}, t-0.01);
     tl.fromTo(r, {{autoAlpha:1, scale:0.3}}, {{autoAlpha:0, scale:1.5, duration:0.5, ease:'power2.out'}}, t); }}
  function typeIn(pre, n, t, gap){{ for (var i=0;i<n;i++) tl.set(pre+i, {{opacity:1}}, t + i*(gap||0.07)); }}
  function hl(s, t){{ tl.fromTo(s, {{autoAlpha:0, scale:1.25}}, {{autoAlpha:1, scale:1, duration:0.3, ease:'back.out(2)'}}, t); }}
  function chip(s, t){{ tl.fromTo(s, {{autoAlpha:0, y:40, scale:0.7}}, {{autoAlpha:1, y:0, scale:1, duration:0.3, ease:'back.out(2)'}}, t); }}
  function swap(s, t){{ tl.set(s, {{autoAlpha:1}}, t); }}
  function zoom(z, s, fx, fy, t, d){{ tl.to(z, {{transformOrigin:'0px 0px', scale:s, x:{SW / 2 / K:.1f} - fx*s, y:{SH / 2 / K:.1f} - fy*s, duration:d||0.6, ease:'power2.inOut'}}, t); }}
  function outAll(t){{ tl.to('#root > *:not(.bgx)', {{autoAlpha:0, duration:0.15}}, t); }}
"""
TITLE_CSS = f"""
  .ttl {{ position:absolute; left:100px; right:100px; text-align:center; color:#fff; }}
  .ttl span {{ display:inline-block; opacity:0; margin:0 10px; }}
  .y {{ color:{KUNING}; }}
  .ic {{ position:absolute; }} .ic svg {{ width:100%; height:100%; }}
"""


def bg(c, id_="bg", lay=False):
    return (f'<div id="{id_}" class="bgx{" lay" if lay else ""}" style="position:absolute;inset:0;'
            f'background:radial-gradient(ellipse 90% 70% at 50% 38%, {c[1]} 0%, {c[0]} 80%)"></div>')


def phone(sid, imgs, extra=""):
    im = "".join(f'<img id="{sid}-{n}" src="assets/app/{n}.png"{"" if i == 0 else " class=lay"}>' for i, n in enumerate(imgs))
    return f'<div id="{sid}-ph" class="ph"><div class="scr"><div class="z"><div id="{sid}-zz" class="zz">{im}{extra}</div></div></div></div>'


def tool(sid):
    return f'<div id="{sid}-r" class="rip lay"></div>' + HAND.format(id=f"{sid}-h")


def typ(id_, x, y, txt, fs=31):
    return (f'<div class="typ" style="left:{x}px;top:{y}px;font-size:{fs}px">'
            + "".join(f'<span id="{id_}{i}">{c}</span>' for i, c in enumerate(txt)) + "</div>")


def patch(id_, x1, y1, x2, y2, txt, fs=31):
    """kolom dikosongkan (kotak putih) lalu teks terketik di dalamnya."""
    return (f'<div id="{id_}" class="pt lay" style="left:{x1}px;top:{y1}px;width:{x2 - x1}px;height:{y2 - y1}px">'
            + typ(id_ + "-", 22, (y2 - y1 - fs * 1.25) / 2, txt, fs) + "</div>")


def box(id_, x1, y1, x2, y2):
    return f'<div id="{id_}" class="box lay" style="left:{x1 - 8}px;top:{y1 - 8}px;width:{x2 - x1 + 16}px;height:{y2 - y1 + 16}px"></div>'


def title(id_, top, fs, lines):
    """lines: [[(kata, kuning?)...], ...] -> html + daftar id span berurutan."""
    out, ids, k = [], [], 0
    for ln in lines:
        sp = []
        for w, y in ln:
            sp.append(f'<span id="{id_}{k}"{" class=y" if y else ""}>{w}</span>'); ids.append(f"#{id_}{k}"); k += 1
        out.append("".join(sp))
    return f'<div class="ttl f" style="top:{top}px;font-size:{fs}px">{"<br>".join(out)}</div>', ids


def title_js(ids, times):
    return "\n".join(f"  tl.fromTo('{i}', {{opacity:0, y:50, scale:0.7}}, {{opacity:1, y:0, scale:1, duration:0.28, ease:'back.out(2)'}}, {max(0, tt - 0.05):.2f});"
                     for i, tt in zip(ids, times))


def siapkan(P, klip=(), app=(), sfx_extra=()):
    """salin aset bersama dari L1; app: [(nama klip, detik, nama png)]."""
    L1 = os.path.join(U, "L1/assets")
    for d in ["sfx", "vendor", "app", "klip"]:
        os.makedirs(os.path.join(P, "assets", d), exist_ok=True)
    for f in os.listdir(os.path.join(L1, "sfx")):
        shutil.copy(os.path.join(L1, "sfx", f), os.path.join(P, "assets/sfx", f))
    for s, n in sfx_extra:
        shutil.copy(s, os.path.join(P, "assets/sfx", n + ".mp3"))
    shutil.copy(os.path.join(L1, "vendor/gsap.min.js"), os.path.join(P, "assets/vendor"))
    for f in ["musik.mp3", "logo.svg"]:
        shutil.copy(os.path.join(L1, f), os.path.join(P, "assets", f))
    for f in ["hyperframes.json"]:
        shutil.copy(os.path.join(U, "L1", f), P)
    nm = os.path.basename(P)
    json.dump({"name": f"iklan-v3-{nm}", "private": True, "type": "module", "scripts": {"render": "npx --yes hyperframes@0.10.39 render"}},
              open(os.path.join(P, "package.json"), "w"), indent=2)
    open(os.path.join(P, ".gitignore"), "w").write(".hyperframes/\nnode_modules/\n")
    for k in klip:
        shutil.copy(os.path.join(KLIP, k + ".mp4"), os.path.join(P, "assets/klip"))
    for k, tt, n in app:
        out = os.path.join(P, "assets/app", n + ".png")
        if not os.path.exists(out):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(tt), "-i", os.path.join(KLIP, k + ".mp4"), "-frames:v", "1", out], check=True)


def vo_dur(P):
    return round(float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                                os.path.join(P, "assets/vo.wav")])) - 0.01, 2)


SD = {"klik": (0.34, 0.035), "ketik": (0.78, 0.11), "ting": (1.20, 0.07), "kasir": (1.15, 0.07), "pop": (1.18, 0.29), "whoosh": (1.27, 0.16),
      "kamera": (0.6, 0.02), "salah": (0.9, 0.02)}


def tulis(P, scenes, sfx, dur, vod, videos=(), z_over=()):
    """videos: [(id, file, start, dur, media_start)] tampil di atas layar HP (z 15); scene di z_over tampil di atasnya (z 20)."""
    hosts = "\n".join(
        f'      <div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{st:.3f}" data-duration="{du:.3f}" '
        f'data-track-index="{3 if sid == "caps" else 2}" data-track-kind="{"captions" if sid == "caps" else "graphics"}" data-width="{W}" data-height="{H}" '
        f'style="z-index:{30 if sid == "caps" else 20 if sid in z_over else 10}"></div>' for sid, (st, du, _) in scenes.items())
    rows = []
    for i, (n, tt, v) in enumerate(sorted(sfx, key=lambda x: x[1])):
        d, off = SD[n]
        rows.append(f'      <audio id="sfx{i}" class="clip" src="assets/sfx/{n}.mp3" data-start="{max(0.0, tt - off):.3f}" data-duration="{d}" '
                    f'data-volume="{v}" data-track-index="{6 + i}"></audio>')
    vids = "\n".join(
        f'      <div style="position:absolute;left:{PX}px;top:{PY}px;width:{SW}px;height:{SH}px;border-radius:46px;overflow:hidden;z-index:15">'
        f'<video id="{vid}" class="clip" src="assets/klip/{f}.mp4" data-start="{st:.3f}" data-duration="{du:.3f}" data-media-start="{ms}" '
        f'data-track-index="{i}" data-has-audio="false" data-volume="0" muted playsinline style="width:{SW}px;height:{SH}px;display:block"></video></div>'
        for i, (vid, f, st, du, ms) in enumerate(videos))
    index = f"""<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={W}, height={H}" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {{ margin:0; padding:0; box-sizing:border-box; }}
      html, body {{ width:{W}px; height:{H}px; overflow:hidden; background:{INK}; }}
      #root {{ position:relative; width:{W}px; height:{H}px; overflow:hidden; background:{INK}; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{dur}" data-width="{W}" data-height="{H}">
{hosts}
{vids}
      <audio id="vo" class="clip" src="assets/vo.wav" data-start="0" data-duration="{vod}" data-volume="1" data-track-index="4"></audio>
      <audio id="musik" class="clip" src="assets/musik.mp3" data-start="0" data-duration="{dur}" data-volume="0.08" data-fade-in="0.3" data-fade-out="1.0" data-track-index="5"></audio>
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


TUTUP_CSS = f"""
  #c-logo {{ position:absolute; left:0; right:0; margin:auto; top:230px; width:220px; height:220px; }}
  #c-nm {{ position:absolute; left:0; right:0; top:480px; text-align:center; color:#fff; font-size:96px; }}
  #c-sb {{ position:absolute; left:0; right:0; top:640px; text-align:center; color:#fff; font-size:64px; }}
  #c-hg {{ position:absolute; left:0; right:0; margin:auto; top:750px; width:max-content; background:{KUNING}; color:{INK}; font-size:150px; padding:10px 60px 26px;
     border-radius:44px; box-shadow:0 26px 60px rgba(0,0,0,.4); }}
  .pl {{ position:absolute; left:0; right:0; margin:auto; width:max-content; background:#fff; color:{INK}; font-size:46px; padding:12px 36px 18px; border-radius:999px; }}
  #c-p1 {{ top:990px; }} #c-p2 {{ top:1090px; font-size:38px; background:rgba(255,255,255,.18); color:#fff; }}
  #c-ck {{ position:absolute; left:0; right:0; top:1270px; text-align:center; color:{KUNING}; font-size:84px; }}
  #c-ar {{ position:absolute; left:0; right:0; margin:auto; top:1390px; width:120px; height:120px; }}
"""


def tutup_body(nama="Laundry Beres", sb="Sekali bayar", harga="Rp99.000", p1="Tanpa langganan", p2="Harga perkenalan · 100 pembeli pertama", ck="Cek di link", logo="assets/logo.svg"):
    return (f'<img id="c-logo" class="lay" src="{logo}"><div id="c-nm" class="f lay">{nama}</div><div id="c-sb" class="fm lay">{sb}</div>'
            f'<div id="c-hg" class="f lay">{harga}</div><div id="c-p1" class="pl f lay">{p1}</div><div id="c-p2" class="pl fm lay">{p2}</div>'
            f'<div id="c-ck" class="f lay">{ck}</div><svg id="c-ar" class="lay" viewBox="0 0 24 24"><path d="M12 3v15M5 12l7 7 7-7" stroke="{KUNING}" '
            'stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def tutup_js(d, t_sb, t_hg, t_p1, t_p2, t_ck):
    n = max(1, int((d - t_ck - 0.6) / 0.7))
    return f"""
  pop('#c-logo', 0.02, 0.3); up('#c-nm', 0.15, 40);
  up('#c-sb', {t_sb:.2f}, 30);
  tl.fromTo('#c-hg', {{autoAlpha:0, scale:1.6}}, {{autoAlpha:1, scale:1, duration:0.25, ease:'power4.in'}}, {t_hg:.2f});
  pop('#c-p1', {t_p1:.2f}, 0.6); up('#c-p2', {t_p2:.2f}, 30);
  pop('#c-ck', {t_ck:.2f}, 0.6); pop('#c-ar', {t_ck + 0.2:.2f}, 0.5);
  tl.to('#c-ar', {{y:30, duration:0.35, yoyo:true, repeat:{n}, ease:'sine.inOut'}}, {t_ck + 0.55:.2f});
"""
