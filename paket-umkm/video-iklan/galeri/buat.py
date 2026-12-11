# Buat halaman galeri video tutorial: python3 buat.py  -> galeri/index.html + galeri/poster/*.jpg
import json, subprocess, os, html
D = os.path.dirname(os.path.abspath(__file__))
VID = os.path.join(D, '../out/tutorial')
daftar = json.load(open('/tmp/claude-0/s/676952636330/scratchpad/daftar.json'))
RES = [('R1', 'ganti-merek', 'Ganti Merek', 'Ubah nama, logo, dan WA semua aplikasi jadi merek sendiri, lalu unduh ZIP.'),
       ('R2', 'online', 'Online-kan Aplikasi', 'Unggah ZIP ke Cloudflare Drop (atau Netlify Drop) supaya punya link sendiri.'),
       ('R3', 'pasang-hp', 'Pasang di Layar HP', 'Ajari pembeli memasang aplikasi di layar utama HP, bisa dipakai tanpa internet.')]
os.makedirs(os.path.join(D, 'poster'), exist_ok=True)

def info(no, slug):
    f = f'{no}-{slug}.mp4'
    p = os.path.join(VID, f)
    dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '6', '-i', p, '-frames:v', '1', '-vf', 'scale=360:-1', '-q:v', '5',
                    os.path.join(D, 'poster', f'{no}-{slug}.jpg')], check=True)
    return f, round(dur), round(os.path.getsize(p) / 1e6, 1)

item = []
for no, slug, judul, ringkas in RES:
    f, d, mb = info(no, slug)
    item.append(dict(no=no, slug=slug, judul=judul, ringkas=ringkas, kategori='Panduan reseller', file=f, dur=d, mb=mb))
for a in daftar:
    f, d, mb = info(a['no'], a['slug'])
    item.append(dict(a, file=f, dur=d, mb=mb))
data = json.dumps(item, ensure_ascii=False).replace('<', '\\u003c')
tpl = open(os.path.join(D, 'template.html'), encoding='utf8').read()
open(os.path.join(D, 'index.html'), 'w', encoding='utf8').write(tpl.replace('/*DATA*/[]', data))
print(len(item), 'video,', round(sum(i['mb'] for i in item)), 'MB')
