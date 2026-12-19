#!/usr/bin/env python3
"""Halaman jualan Laundry Beres (Scalev HTML Checkout Page): src.html + tangkapan layar (webp inline) -> dist/landing.html

Pakai: python3 build.py   (lalu, setelah produk Scalev ada & pemilik setuju: python3 kirim.py)
ID varian Scalev (uniqueId, "variant_...") diisi lewat env LAUNDRY_VARIAN_UID; sebelum produk dibuat (Tahap E) dipakai penanda.
"""
import base64, io, os, pathlib, re
from PIL import Image

ROOT = pathlib.Path(__file__).parent
LAYAR = ROOT.parents[1] / 'docs/produk-miniapps'
VARIAN = {'laundry': os.environ.get('LAUNDRY_VARIAN_UID', 'variant_BELUM_ADA')}

def gambar(nama, lebar=300, mutu=70):
    im = Image.open(LAYAR / f'{nama}.png').convert('RGB')
    im = im.resize((lebar, round(im.height * lebar / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=mutu)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()

html = (ROOT / 'src.html').read_text()
cache = {}
html = re.sub(r'/\*IMG:([\w-]+)\*/', lambda m: cache.setdefault(m.group(1), gambar(m.group(1))), html)
def foto(nama, lebar=640, mutu=70):
    im = Image.open(ROOT / 'foto' / f'{nama}.jpg').convert('RGB')
    im = im.resize((lebar, round(im.height * lebar / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=mutu)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
html = re.sub(r'/\*FOTO:([\w-]+)\*/', lambda m: foto(m.group(1)), html)
html = re.sub(r'/\*V:(\w+)\*/', lambda m: VARIAN[m.group(1)], html)
(ROOT / 'dist').mkdir(exist_ok=True)
(ROOT / 'dist/landing.html').write_text(html)
print('dist/landing.html', len(html) // 1024, 'KB', '| varian:', VARIAN['laundry'])
