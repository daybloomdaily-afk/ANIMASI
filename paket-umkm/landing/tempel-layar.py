#!/usr/bin/env python3
"""Tempel layar aplikasi asli ke layar hijau di foto LP (foto/mentah -> foto/*.jpg).

Pakai: python3 paket-umkm/landing/tempel-layar.py   (dari root repo)
Layar laptop/tablet: landing/foto/layar/*.jpg (toko = index mini apps merek 'Rina Apps', video = cuplikan tutorial, kode = editor penuh error).
"""
import pathlib, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

R = pathlib.Path(__file__).resolve().parents[1]
APP = R / 'iklan-v3'; MINI = R / 'mini/dist/img'; LY = R / 'landing/foto/layar'
FONT = '/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'

def hijau(img):
    b, g, r = [img[:, :, i].astype(int) for i in range(3)]
    return ((g > 120) & (g > r + 50) & (g > b + 50)).astype(np.uint8) * 255

def layar(img, minarea):
    m = cv2.morphologyEx(hijau(img), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    n, lab, st, cen = cv2.connectedComponentsWithStats(m)
    out = []
    for i in range(1, n):
        if st[i, 4] < minarea: continue
        cs, _ = cv2.findContours((lab == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        hull = cv2.convexHull(max(cs, key=cv2.contourArea)); peri = cv2.arcLength(hull, True); q = None
        for e in np.linspace(0.01, 0.1, 40):
            a = cv2.approxPolyDP(hull, e * peri, True)
            if len(a) == 4: q = a.reshape(4, 2).astype(np.float32); break
        if q is None: q = cv2.boxPoints(cv2.minAreaRect(hull)).astype(np.float32)
        s, d = q.sum(1), np.diff(q, axis=1).ravel()
        q = np.array([q[s.argmin()], q[d.argmin()], q[s.argmax()], q[d.argmax()]])
        out.append((cen[i][0], q, (lab == i).astype(np.uint8) * 255))
    return [(q, mk) for _, q, mk in sorted(out, key=lambda t: t[0])]

def sumber(nama, w, h):
    if nama == 'gelap':
        g = np.linspace(28, 12, int(h))[:, None, None] * np.ones((int(h), int(w), 3))
        return g.astype(np.uint8)
    im = cv2.imread(str(nama)); sh, sw = im.shape[:2]
    if sw / sh > w / h:  # terlalu lebar: potong tengah
        nw = int(sh * w / h); im = im[:, (sw - nw) // 2:(sw - nw) // 2 + nw]
    else:                # terlalu tinggi: ambil bagian atas (layar HP)
        im = im[:int(sw * h / w)]
    return im

def tempel(img, q, mk, nama, terang):
    w = (np.linalg.norm(q[1] - q[0]) + np.linalg.norm(q[2] - q[3])) / 2
    h = (np.linalg.norm(q[3] - q[0]) + np.linalg.norm(q[2] - q[1])) / 2
    src = sumber(nama, w * 2, h * 2); sh, sw = src.shape[:2]
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [sw, 0], [sw, sh], [0, sh]]), q)
    warp = cv2.warpPerspective(src, M, (img.shape[1], img.shape[0]), flags=cv2.INTER_AREA)
    a = cv2.dilate(mk, np.ones((5, 5), np.uint8))           # tutup pinggiran hijau
    a = cv2.GaussianBlur(a, (5, 5), 0).astype(np.float32)[:, :, None] / 255
    img[:] = (img * (1 - a) + warp * terang * a).clip(0, 255).astype(np.uint8)

def buang_sisa_hijau(img, masks):
    """Hanya di pita tipis sekeliling layar (tanaman & ubin hijau tidak disentuh)."""
    b, g, r = [img[:, :, i].astype(int) for i in range(3)]
    sisa = (g > np.maximum(r, b) + 25) & (g > 90)
    m = np.zeros(img.shape[:2], np.uint8)
    for mk in masks: m |= mk
    near = cv2.dilate(m, np.ones((9, 9), np.uint8)) > 0
    fix = sisa & near
    img[:, :, 1][fix] = np.maximum(r, b)[fix]

def hapus_pantulan(img, q):
    """Pantulan hijau di meja di bawah layar (dibuat AI) -> kilap terang bernuansa kayu."""
    h = q[:, 1].max() - q[:, 1].min()
    x0, x1 = max(0, int(q[:, 0].min()) - 60), int(q[:, 0].max()) + 60
    y0 = int(q[:, 1].max()) + 20; y1 = min(img.shape[0], y0 + int(h * 1.5))
    z = img[y0:y1, x0:x1].astype(np.float32); b, g, r = z[..., 0], z[..., 1], z[..., 2]
    keras = (g > r - 25) & (g > b + 5)
    m = cv2.GaussianBlur(cv2.dilate(keras.astype(np.float32), np.ones((9, 9), np.uint8)), (21, 21), 0)[..., None]
    lum = (r + g + b) / 3
    asli = z[~keras].mean(0); asli_l = asli.mean()            # warna kayu rata-rata di sekitar
    kayu = asli[None, None, :] * (lum / asli_l)[..., None] * .92
    img[y0:y1, x0:x1] = (z * (1 - m) + kayu * m).clip(0, 255).astype(np.uint8)

def label(pil, kotak, teks, warna):
    d = ImageDraw.Draw(pil); x0, y0, x1, y1 = kotak; size = int((y1 - y0) * .55)
    f = ImageFont.truetype(FONT, size)
    while d.textlength(teks, font=f) > (x1 - x0) * .85: size -= 2; f = ImageFont.truetype(FONT, size)
    d.text(((x0 + x1) / 2, (y0 + y1) / 2), teks, font=f, fill=warna, anchor='mm')

L1, L2, L3, M1 = [APP / k / 'assets/app' for k in ('L1', 'L2', 'L3', 'M1')]
FOTO = [  # (file mentah, luas minimal layar, [layar urut kiri->kanan], terang, label)
    ('landing-laundry/foto/mentah/1-hero.webp', 8000, [L3 / 'kasir-c.png'], .97, None),
    ('landing-laundry/foto/mentah/2-modal.webp', 8000, [], 1, None),
    ('landing-laundry/foto/mentah/3-malam.webp', 8000, ['gelap'], 1, None),
    ('landing-laundry/foto/mentah/4-sebelum-sesudah.webp', 8000, [L1 / 'cucian.png'], .95,
        [((80, 62, 525, 150), 'SEBELUM', '#b42318'), ((668, 62, 1112, 150), 'SESUDAH', '#0a7a3b')]),
    ('landing-laundry/foto/mentah/5-isi-paket.webp', 40000, [L3 / 'menu.png', LY / 'video-laundry.jpg'], .97, None),
    ('landing-laundry/foto/mentah/6-rapi.webp', 8000, [L2 / 'kabari-b.png'], .97, None),
    ('landing/foto/mentah/7-hero.webp', 8000, [M1 / 'merek-b.png', LY / 'toko.jpg'], .97, None),
    ('landing/foto/mentah/8-malam.webp', 8000, [], 1, None),
    ('landing/foto/mentah/9-sebelum-sesudah.webp', 8000, [LY / 'kode.jpg', M1 / 'kasir-a.png', LY / 'toko.jpg'], .95,
        [((70, 22, 757, 122), 'BIKIN SENDIRI', '#b42318'), ((915, 22, 1608, 122), 'PAKAI 45 APLIKASI', '#0a7a3b')]),
    ('landing/foto/mentah/10-pembeli.webp', 5000, [MINI / 'servis.jpg', MINI / 'kasir.jpg', MINI / 'pesanan.jpg', MINI / 'laundry.jpg'], .97, None),
    ('landing/foto/mentah/11-isi-paket.webp', 40000, [LY / 'toko.jpg', LY / 'video-45.jpg', M1 / 'merek-b.png'], .97, None),
    ('landing/foto/mentah/12-penutup.webp', 8000, [M1 / 'nota.png', LY / 'toko.jpg'], .97, None),
]

for f, minarea, daftar, terang, lab in FOTO:
    p = R / f; img = cv2.imread(str(p))
    ls = layar(img, minarea)
    assert len(ls) == len(daftar), (f, len(ls), len(daftar))
    for (q, mk), nama in zip(ls, daftar): tempel(img, q, mk, nama, terang)
    if daftar: buang_sisa_hijau(img, [mk for _, mk in ls])
    if '4-sebelum' in f: hapus_pantulan(img, ls[0][0])
    pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
    for kotak, teks, warna in lab or []: label(pil, kotak, teks, warna)
    lebar = 900; pil = pil.resize((lebar, round(pil.height * lebar / pil.width)), Image.LANCZOS)
    out = p.parent.parent / (p.stem + '.jpg'); pil.save(out, quality=80, optimize=True, progressive=True)
    print(out.relative_to(R), pil.size, out.stat().st_size // 1024, 'KB')
