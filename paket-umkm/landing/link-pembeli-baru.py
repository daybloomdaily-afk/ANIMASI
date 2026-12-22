#!/usr/bin/env python3
"""Link akses PEMBELI BARU ke alamat Pages (usaha-digital-app.pages.dev). Pembeli lama tetap di alamat lama:
link di email lunas mereka tidak berubah, dan data di HP mereka terikat ke alamat lama.

Yang diubah per produk digital Scalev: link file varian (self_file_urls) dan deskripsi (+ kalimat bantuan).
Harga, nama, varian lain, dan alur bayar TIDAK diubah.

Pakai: python3 link-pembeli-baru.py          → hanya tampilkan rencana (default, aman)
       python3 link-pembeli-baru.py --kirim  → kirim ke Scalev (HANYA dengan izin pemilik)
Catatan: endpoint bulk untuk self_file_urls belum pernah dicoba. Kalau ditolak, ganti manual di dashboard Scalev
(Produk → varian → File/Link) memakai daftar yang dicetak skrip ini.
"""
import json, subprocess, sys, tempfile
LAMA, BARU = 'https://mini-apps.untungbersih.workers.dev', 'https://usaha-digital-app.pages.dev'
BANTU = 'Halaman tidak terbuka? Ganti WiFi ke data seluler atau sebaliknya. Masih gagal? WA 085166662517.'
PRODUK = [526581, 526582, 526583, 533755]  # Satuan, Pakai Sendiri, Resell, Laundry Beres
API, H = 'https://api.scalev.com/v3', ['-H', 'Authorization: Bearer proxy-injected', '-H', 'Content-Type: application/json',
                                       '-H', 'user-agent: mini-apps-aktivasi/1.0']

def kirim(metode, url, isi=None):
    a = []
    if isi is not None:
        f = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False); json.dump(isi, f); f.close(); a = ['--data-binary', '@' + f.name]
    r = subprocess.run(['curl', '-s', '-w', '\\n%{http_code}', '-X', metode, API + url, *a, *H], capture_output=True, text=True)
    badan, kode = r.stdout.rsplit('\n', 1)
    if not kode.startswith('2'): sys.exit(f'{metode} {url}: {kode} {badan[:800]}')
    d = json.loads(badan); return d.get('data', d)

KIRIM = '--kirim' in sys.argv
for pid in PRODUK:
    p = kirim('GET', f'/products/{pid}')
    for v in p['variants']:
        lama = v.get('self_file_urls') or []
        baru = [u.replace(LAMA, BARU) for u in lama]
        print(f"{pid} {p['name']} | varian {v['id']} | harga {v['price']} (tetap)\n   link: {lama} -> {baru}")
        if KIRIM and baru != lama:
            kirim('PATCH', f'/products/{pid}/variants/bulk', {'field': 'self_file_urls', 'value': baru})
    desk = p.get('description') or ''
    desk2 = desk if BANTU in desk else (desk.replace('Gagal di WiFi? Pakai data seluler.', '').rstrip() + ' ' + BANTU).strip()
    print(f'   deskripsi: ...{desk[-80:]!r}\n           -> ...{desk2[-120:]!r}')
    if KIRIM and desk2 != desk: kirim('PATCH', f'/products/{pid}', {'description': desk2})
print('\n(rencana saja; belum dikirim)' if not KIRIM else '\nterkirim')
