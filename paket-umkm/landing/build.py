#!/usr/bin/env python3
"""Landing page Scalev: src.html + gambar app (webp inline) + daftar 45 app -> dist/landing.html

Pakai: python3 build.py   (lalu kirim ke Scalev: python3 kirim.py)
"""
import base64, io, json, pathlib, re
from PIL import Image

ROOT = pathlib.Path(__file__).parent
# 16 Des: halaman live = versi pemilik (src-bos.html, gambar & daftar app sudah di dalamnya). Build = salin saja.
# Versi lama (src.html + gambar inline) hanya dengan: python3 build.py --lama
import sys
if '--lama' not in sys.argv:
    (ROOT / 'dist').mkdir(exist_ok=True)
    # 19 Des: foto LP (foto/*.jpg) disisipkan sebagai webp inline di tempat /*FOTO:nama*/
    def foto(m, lebar=640, mutu=70):
        im = Image.open(ROOT / 'foto' / f'{m.group(1)}.jpg').convert('RGB')
        im = im.resize((lebar, round(im.height * lebar / im.width)), Image.LANCZOS)
        b = io.BytesIO(); im.save(b, 'WEBP', quality=mutu)
        return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    html = re.sub(r'/\*FOTO:([\w-]+)\*/', foto, (ROOT / 'src-bos.html').read_text())
    # 23 Des: demo Kasir Simpel ditanam (satu sumber: mini/dist/demo-kasir.html). JSON, lalu semua '<' jadi \u003c:
    # tidak ada '</script' atau '<!--' mentah di dalam <script>.
    demo = (ROOT.parent / 'mini/dist/demo-kasir.html').read_text()
    js_demo = json.dumps(demo, ensure_ascii=False).replace('<', '\\u003c').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
    assert html.count('/*DEMO_KASIR*/""') == 1
    html = html.replace('/*DEMO_KASIR*/""', js_demo)
    (ROOT / 'dist/landing.html').write_text(html)
    print('dist/landing.html <- src-bos.html', len(html) // 1024, 'KB'); sys.exit()
MINI = ROOT.parent / 'mini'
VARIAN = {'satuan': 'variant_rzJ89tRWfQOQW1cBZdGll_Pv', 'pakai': 'variant_j9p4HIkG-YwicWZCHWywA5r4',
          'resell': 'variant_wvTx2Ik_UVChw8snXxut1MY9'}

def meta(js, k):
    m = re.search(k + r"\s*:\s*'([^']*)'", js)
    return m.group(1) if m else ''

apps = []
for s in json.loads((MINI / 'src/urutan.json').read_text()):
    js = (MINI / 'src/apps' / f'{s}.js').read_text()
    apps.append({k: meta(js, k).replace("\\'", "'") for k in ('judul', 'ringkas', 'kategori')})

def gambar(slug, lebar=280, mutu=72):
    im = Image.open(MINI / 'dist/img' / f'{slug}.jpg').convert('RGB')
    im = im.resize((lebar, round(im.height * lebar / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=mutu)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

html = (ROOT / 'src.html').read_text()
html = html.replace('/*APPS*/[]', json.dumps(apps, ensure_ascii=False).replace('</', '<\\/'))
# galeri berjalan: semua 45 app dibagi 2 baris (gambar kecil supaya halaman tetap ringan)
slugs = json.loads((MINI / 'src/urutan.json').read_text())
fig = lambda s, a: f'<figure><img src="{gambar(s, 180, 50)}" alt="{a["judul"]}" loading="lazy"><figcaption>{a["judul"]}</figcaption></figure>'
baris = [''.join(fig(s, a) for i, (s, a) in enumerate(zip(slugs, apps)) if i % 2 == n) for n in (0, 1)]
html = re.sub(r'/\*GAL:(\d)\*/', lambda m: baris[int(m.group(1))], html)
html = re.sub(r'/\*IMG:([\w-]+)\*/', lambda m: gambar(m.group(1)), html)
html = re.sub(r'/\*V:(\w+)\*/', lambda m: VARIAN[m.group(1)], html)
(ROOT / 'dist').mkdir(exist_ok=True)
(ROOT / 'dist/landing.html').write_text(html)
print('dist/landing.html', len(html) // 1024, 'KB')
