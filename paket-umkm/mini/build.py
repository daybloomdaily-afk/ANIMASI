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

# ---- demo Kasir Simpel untuk /promo: dist/demo-kasir.html (publik, dibuka dalam iframe) ----
# Kode fitur versi lengkap DIHAPUS dari file demo (bukan disembunyikan). Tanpa localStorage & service worker,
# karena satu domain dengan aplikasi member. Tidak masuk sw.js / ZIP reseller (tidak ada di daftar `apps`).
def hapus_prop(js, nama):
    """Hapus SEMUA properti metode `[async ]nama(...){...},` (pencocokan kurung kurawal)."""
    pola = re.compile(r'(?m)^[ \t]*(async )?' + re.escape(nama) + r'\(')
    m = pola.search(js)
    assert m, nama
    while m:
        lv, j = 0, js.index('{', js.index(')', m.end()))
        while True:
            lv += {'{': 1, '}': -1}.get(js[j], 0)
            if lv == 0: break
            j += 1
        j += 1
        if js[j:j + 1] == ',': j += 1
        if js[j:j + 1] == '\n': j += 1
        js = js[:m.start()] + js[j:]
        m = pola.search(js)
    return js

def potong(s, awal, akhir, ganti=''):
    a = s.index(awal); b = s.index(akhir, a)
    return s[:a] + ganti + s[b:]

def ganti1(s, lama, baru=''):
    assert s.count(lama) == 1, lama
    return s.replace(lama, baru)

def demo_kasir():
    js = (SRC / 'apps/kasir.js').read_text()
    KUNCI = ['struk', 'lembarStruk', 'cetak', 'gambar', 'formP', 'pdfNota', 'pdfRekap',
             'batal', 'pdf', 'aturStruk', 'baruP', 'ubahP', 'hapusP', 'produk', 'kirim']
    for n in KUNCI:
        js = hapus_prop(js, n)
    t = inti
    t = potong(t, "const KUNCI='mini:'", "const WARNA=", 'let D,U;\n')            # penyimpanan → memori (demo-kasir.js)
    t = potong(t, '// ===== PDF', '// ===== halaman bawaan')                         # penulis PDF
    t = potong(t, 'function viewAtur(){', 'function dataAI(){')                      # pengaturan, cadangan, logo tersimpan
    t = potong(t, "  _cadang:", "  _aiBuka:")                                        # cadangan, pulihkan, logo & tema tersimpan
    t = potong(t, "  _tanyaAdmin:", "};\nconst FORM_INTI", '')
    t = potong(t, "  _usaha:", "};\n\n// ===== mulai")
    t = potong(t, "function kirimWA(", "async function kecilkanGambar(")            # WA, bagikan, unduh
    t = ganti1(t, "_atur:'Pengaturan',")
    t = ganti1(t, "t==='_atur'?viewAtur():")
    t = ganti1(t, "+(t!=='_atur'?`<button class=\"ib\" data-act=\"_tab\" data-t=\"_atur\" aria-label=\"Pengaturan\">${ik('sliders')}</button>`:'')")
    t = ganti1(t, "esc(U.nama?U.nama:MEREK.nama)", "esc(namaUsaha())")
    t = ganti1(t, "  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});\n")
    t = ganti1(t, "  muat();\n", "  muat();kartuDemo();\n")
    glue = (SRC / 'demo-kasir.js').read_text()
    gaya = ('#demoKartu{max-width:680px;margin:0 auto;padding:12px 14px 0}#demoKartu .card{margin:0;border:2px solid var(--b)}'
            '.demo-logo{display:flex;gap:10px;align-items:center;margin:4px 0 0}.demo-logo img{width:48px;height:48px;object-fit:contain;border-radius:10px;background:#fff;border:1px solid var(--line)}'
            '.demo-logo small{font-size:13px;line-height:1.35}.demo-galat{color:var(--bad,#dc2626);font-weight:600;font-size:14px;margin:8px 0 0}'
            '.demo-struk{text-align:center;background:var(--bg2,#0001);padding:12px;border-radius:12px}'
            '.demo-struk img{width:100%;max-width:340px;box-shadow:0 2px 14px #0003;border-radius:3px;background:#fff}')
    merek_demo = merek.replace('Untung Bersih', 'Usaha Digital')  # demo di /promo memakai merek penjual: Usaha Digital
    out = f"""<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0f766e"><meta name="robots" content="noindex">
<title>Demo Kasir Simpel</title>
<style>{css}{gaya}</style></head>
<body><header class="top" id="top"></header><div id="demoKartu"></div><nav class="tabs" id="tabs" hidden></nav><main id="isi"></main><div id="toast" role="status"></div>
<script>
{merek_demo}
MEREK.wa='';MEREK.beranda='';
{ikon}
const AI_TUGAS=[];
{js}
{t}
{glue}
mulai();
</script></body></html>
"""
    for kata in ('localStorage', 'serviceWorker', 'kirimWA', 'buatPDF', 'window.print', 'navigator.share', 'pdfDoc'):
        assert kata not in out, 'demo masih memuat ' + kata
    (DIST / 'demo-kasir.html').write_text(out)
    print('demo-kasir.html', len(out) // 1024, 'KB')
demo_kasir()

# halaman daftar aplikasi (juga dipakai sebagai halaman demo)
hub = (SRC / 'hub.html').read_text()
hub = hub.replace('/*CSS*/', css).replace('/*MEREK*/', merek + '\n' + ikon).replace('/*APPS*/', json.dumps(apps, ensure_ascii=False))
(DIST / 'index.html').write_text(hub)

# service worker: simpan semua halaman supaya jalan tanpa internet
berkas = ['./', 'index.html'] + [f"{a['slug']}.html" for a in apps]
versi = hashlib.sha1(''.join((DIST / b).read_text() for b in berkas[1:]).encode()).hexdigest()[:10]
sw = (SRC / 'sw.js').read_text().replace('/*VERSI*/', versi).replace('/*BERKAS*/', json.dumps(berkas))
(DIST / 'sw.js').write_text(sw)

# ---- halaman member (link rahasia dari Scalev): dist/m/<kode>/ ----
import shutil
KODE = json.loads((SRC / 'member.json').read_text())
M = DIST / 'm'
shutil.rmtree(M, ignore_errors=True)
for lama in ('ganti-merek.html', 'panduan-online.html', 'panduan'):  # dulu terbuka di akar, sekarang hanya untuk resell
    q = DIST / lama
    shutil.rmtree(q) if q.is_dir() else q.unlink(missing_ok=True)

# video tutorial: mp4 dari ../video-iklan/out/tutorial (tidak di-commit, terlalu besar), poster dari galeri
VSRC, PSRC = ROOT.parent / 'video-iklan/out/tutorial', ROOT.parent / 'video-iklan/galeri/poster'
vdir = M / KODE['video']; vdir.mkdir(parents=True)
JUDUL_RES = {'ganti-merek': 'Ganti Merek', 'online': 'Online-kan aplikasi', 'pasang-hp': 'Pasang di layar HP',
             'mulai': 'Video 0: Mulai dari sini', 'nawarin': 'Cara nawarin ke UMKM'}
VID, judul = {}, {a['slug']: a['judul'] for a in apps}
for pos in sorted(PSRC.glob('*.jpg')):
    no, slug = pos.stem.split('-', 1)
    shutil.copy(pos, vdir / pos.name)
    mp4 = VSRC / (pos.stem + '.mp4')
    if mp4.exists(): shutil.copy(mp4, vdir / mp4.name)
    else: print('  !! video belum ada:', mp4.name)
    dur = 0
    try: dur = round(float(__import__('subprocess').check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp4)])))
    except Exception: pass
    VID[slug] = {'file': f"../{KODE['video']}/{pos.stem}.mp4", 'poster': f"../{KODE['video']}/{pos.name}", 'dur': dur,
                 'judul': JUDUL_RES.get(slug) or 'Cara pakai ' + judul[slug]}

def bantu(slug):
    js = (SRC / 'apps' / f'{slug}.js').read_text()
    m = re.search(r"bantu:\[(.*?)\]\s*,\s*\n?\s*\w+:", js, re.S)
    return [x.replace("\\'", "'") for x in re.findall(r"'((?:[^'\\]|\\.)*)'", m.group(1))]
apps_m = [dict(a, bantu=bantu(a['slug'])) for a in apps]
# Panduan PDF (dibuat oleh panduan-pdf/buat.js): versi umum di folder video, versi lengkap reseller di folder resell
PDF = ROOT / 'panduan-pdf'
PAKET = {'satuan': {'nama': 'Paket Satuan', 'satuan': True, 'pdf': f"../{KODE['video']}/panduan.pdf"},
         'pakai': {'nama': 'Paket Pakai Sendiri', 'pdf': f"../{KODE['video']}/panduan.pdf"},
         'resell': {'nama': 'Paket Resell', 'resell': True, 'pdf': 'panduan-lengkap.pdf'}}
BANTU = json.loads((SRC / 'bantuan.json').read_text())
tpl = (SRC / 'member.html').read_text().replace('/*CSS*/', css).replace('/*IKON*/', ikon)
for k, pk in PAKET.items():
    d = M / KODE[k]; d.mkdir(parents=True)
    vid = {s: v for s, v in VID.items() if pk.get('resell') or s not in ('ganti-merek', 'online', 'nawarin')}
    j = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/')
    (d / 'index.html').write_text(tpl.replace('/*NAMA*/', pk['nama']).replace('/*PAKET*/{}', j(pk))
                                  .replace('/*APPS*/[]', j(apps_m)).replace('/*VID*/{}', j(vid)).replace('/*BANTU*/{}', j(BANTU)))

# alat Ganti Merek + panduan online-kan: hanya di folder member resell (tidak ikut masuk ZIP)
R = M / KODE['resell']
isi_zip = berkas[1:] + ['sw.js'] + sorted(f'img/{f.name}' for f in (DIST / 'img').glob('*.jpg'))
gm = (SRC / 'ganti-merek.html').read_text()
gm = gm.replace('/*CSS*/', css).replace('/*IKON*/', ikon).replace('/*BERKAS*/', json.dumps(isi_zip)).replace("/*AKAR*/''", "'../../'")
(R / 'ganti-merek.html').write_text(gm)
pd = (SRC / 'panduan-online.html').read_text().replace('/*CSS*/', css).replace('/*IKON*/', ikon)
(R / 'panduan-online.html').write_text(pd)
pr = (SRC / 'promosi.html').read_text().replace('/*CSS*/', css).replace('/*IKON*/', ikon)
pr = pr.replace('/*APPS*/[]', json.dumps([{k: a[k] for k in ('slug', 'judul', 'ringkas', 'kategori')} for a in apps], ensure_ascii=False).replace('</', '<\\/'))
(R / 'promosi.html').write_text(pr)
shutil.copytree(SRC / 'panduan', R / 'panduan')
for nama, ke in (('panduan.pdf', vdir / 'panduan.pdf'), ('panduan-lengkap.pdf', R / 'panduan-lengkap.pdf')):
    if (PDF / nama).exists(): shutil.copy(PDF / nama, ke)
    else: print('  !! PDF belum ada:', nama)
# bonus testimoni (dibuat oleh panduan-pdf/bonus.js), dikunci Worker per pesanan
BON = DIST / 'bonus'; shutil.rmtree(BON, ignore_errors=True); BON.mkdir()
for nama in ('caption', 'skrip-wa', 'checklist'):
    f = PDF / f'bonus-{nama}.pdf'
    if f.exists(): shutil.copy(f, BON / f'{nama}.pdf')
    else: print('  !! bonus belum ada:', f.name)
# halaman aktivasi (Worker menampilkannya kalau perangkat belum aktif)
akt = (SRC / 'aktivasi.html').read_text().replace('/*CSS*/', css).replace('/*IKON*/', ikon)
akt = akt.replace('/*APPS*/[]', json.dumps([{'slug': a['slug'], 'judul': a['judul']} for a in apps], ensure_ascii=False).replace('</', '<\\/'))
(DIST / 'aktivasi.html').write_text(akt)
(DIST / 'robots.txt').write_text('User-agent: *\nDisallow: /m/\n')
# Laundry Beres (produk terpisah): ../laundry → dist/laundry, dikunci Worker untuk paket laundry. Folder tes/ tidak ikut.
LB = DIST / 'laundry'; shutil.rmtree(LB, ignore_errors=True)
shutil.copytree(ROOT.parent / 'laundry', LB, ignore=shutil.ignore_patterns('tes', '*.md'))
# 2 PDF panduan (dibuat oleh panduan-pdf/laundry.js) ikut terkunci di dalam aplikasi: menu Lainnya → Panduan PDF
(LB / 'panduan').mkdir(exist_ok=True)
for n in (1, 2):
    f = PDF / f'laundry-beres-{n}.pdf'
    if f.exists(): shutil.copy(f, LB / 'panduan' / f.name)
    else: print('  !! PDF Laundry belum ada:', f.name)
print('member:', ', '.join(f'{k}=/m/{v}/' for k, v in KODE.items()))
print(f'{len(apps)} aplikasi -> dist/ (versi {versi})')
for a in apps:
    print(f"  {a['slug']:<14} {(DIST / (a['slug'] + '.html')).stat().st_size // 1024} KB  {a['judul']}")
