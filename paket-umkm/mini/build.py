#!/usr/bin/env python3
"""Menyusun Mini Apps UMKM: tiap aplikasi jadi 1 file HTML mandiri di folder dist/.

Pakai: python3 build.py
Sumber: src/inti.css, src/inti.js, src/merek.js, src/apps/*.js
Hasil : dist/<slug>.html, dist/index.html (daftar aplikasi / demo), dist/sw.js (offline)
"""
import json, pathlib, re, hashlib

ROOT = pathlib.Path(__file__).parent
SRC, DIST = ROOT / 'src', ROOT / 'dist'
DIST.mkdir(exist_ok=True)

css = (SRC / 'inti.css').read_text()
inti = (SRC / 'inti.js').read_text()
merek = (SRC / 'merek.js').read_text().strip()
ikon = (SRC / 'ikon.js').read_text()
AI = json.loads((SRC / 'ai.json').read_text())

# warna tiap aplikasi (berurutan, supaya yang bersebelahan beda warna)
PALET = [['#4338ca','#6366f1'],['#047857','#10b981'],['#c2410c','#fb923c'],['#be185d','#ec4899'],['#0369a1','#38bdf8'],
         ['#6d28d9','#a78bfa'],['#0f766e','#2dd4bf'],['#b91c1c','#f87171'],['#b45309','#fbbf24'],['#1d4ed8','#60a5fa'],
         ['#a21caf','#e879f9'],['#15803d','#4ade80'],['#be123c','#fb7185'],['#0e7490','#22d3ee'],['#7e22ce','#c084fc'],['#4d7c0f','#a3e635']]

def meta(js, key):
    m = re.search(key + r"\s*:\s*'([^']*)'", js)
    return m.group(1) if m else ''

HALAMAN = """<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0f766e">
<title>{judul}</title>
<meta name="description" content="{ringkas}">
<script>try{{var t=JSON.parse(localStorage.getItem('mini:usaha')||'{{}}').tema;if(t==='gelap'||t==='terang')document.documentElement.className=t}}catch(e){{}}</script>
<style>{css}</style></head>
<body><header class="top" id="top"></header><nav class="tabs" id="tabs" hidden></nav><main id="isi"></main><div id="toast" role="status"></div>
<script>
{merek}
{ikon}
const AI_TUGAS={ai};
{app}
{inti}
mulai();
</script></body></html>
"""

apps = []
urut = json.loads((SRC / 'urutan.json').read_text())
WARNA = {slug: PALET[i % len(PALET)] for i, slug in enumerate(urut)}
ikon = 'const APP_WARNA=' + json.dumps(WARNA) + ';\n' + ikon
for slug in urut:
    js = (SRC / 'apps' / f'{slug}.js').read_text()
    info = {k: meta(js, k) for k in ('slug', 'judul', 'ikon', 'ringkas', 'kategori')}
    assert info['slug'] == slug, slug
    html = HALAMAN.format(judul=info['judul'], ringkas=info['ringkas'].replace('"', '&quot;'), css=css, merek=merek, ikon=ikon, ai=json.dumps(AI.get(slug, []), ensure_ascii=False), app=js, inti=inti)
    (DIST / f'{slug}.html').write_text(html)
    apps.append(info)

# halaman daftar aplikasi (juga dipakai sebagai halaman demo)
hub = (SRC / 'hub.html').read_text()
hub = hub.replace('/*CSS*/', css).replace('/*MEREK*/', merek + '\n' + ikon).replace('/*APPS*/', json.dumps(apps, ensure_ascii=False))
(DIST / 'index.html').write_text(hub)

# service worker: simpan semua halaman supaya jalan tanpa internet
berkas = ['./', 'index.html'] + [f"{a['slug']}.html" for a in apps]
versi = hashlib.sha1(''.join((DIST / b).read_text() for b in berkas[1:]).encode()).hexdigest()[:10]
sw = (SRC / 'sw.js').read_text().replace('/*VERSI*/', versi).replace('/*BERKAS*/', json.dumps(berkas))
(DIST / 'sw.js').write_text(sw)

# alat Ganti Merek (khusus pembeli paket resell, tidak ikut masuk ZIP)
isi_zip = berkas[1:] + ['sw.js'] + sorted(f'img/{f.name}' for f in (DIST / 'img').glob('*.jpg'))
gm = (SRC / 'ganti-merek.html').read_text()
gm = gm.replace('/*CSS*/', css).replace('/*IKON*/', ikon).replace('/*BERKAS*/', json.dumps(isi_zip))
(DIST / 'ganti-merek.html').write_text(gm)

# panduan online-kan (khusus pembeli paket resell) + gambarnya
import shutil
pd = (SRC / 'panduan-online.html').read_text().replace('/*CSS*/', css).replace('/*IKON*/', ikon)
(DIST / 'panduan-online.html').write_text(pd)
shutil.copytree(SRC / 'panduan', DIST / 'panduan', dirs_exist_ok=True)
print(f'{len(apps)} aplikasi -> dist/ (versi {versi})')
for a in apps:
    print(f"  {a['slug']:<14} {(DIST / (a['slug'] + '.html')).stat().st_size // 1024} KB  {a['judul']}")
