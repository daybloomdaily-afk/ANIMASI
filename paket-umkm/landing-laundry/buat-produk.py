#!/usr/bin/env python3
"""Buat produk digital "Laundry Beres" di Scalev (Rp99.000, pengiriman = link aplikasi yang dikunci aktivasi).
Pakai: python3 buat-produk.py          → hanya tampilkan isi yang akan dikirim
       python3 buat-produk.py --kirim  → buat produk (HANYA dengan izin pemilik), cetak id produk + id/unique_id varian
Sesudahnya pemilik menambahkan produk ke toko "Apps's Store" lewat dashboard (tidak ada API-nya).
"""
import json, subprocess, sys, tempfile
LINK = 'https://usaha-digital-app.pages.dev/laundry/'  # 22 Des: alamat Pages (workers.dev diblokir sebagian WiFi). Pembeli lama tetap di alamat lama.
KET = ('Aplikasi kasir laundry di HP: anti tertukar, nota WA, tagih, karyawan, laporan laba. Mode 1 HP offline atau tim 2 HP. '
       '+ Fitur Pro, 5 alat, 2 PDF. Akses: buka link produk, isi email + nomor WA saat beli. '
       'Halaman tidak terbuka? Ganti WiFi ke data seluler atau sebaliknya. Masih gagal? WA 085166662517.')
isi = {'name': 'Laundry Beres', 'public_name': 'Laundry Beres - Aplikasi Kasir Laundry', 'item_type': 'digital',
       'slug': 'laundry-beres', 'description': KET,
       'variants': [{'price': 99000, 'weight': 0, 'is_checked': True, 'is_file_enabled': True,
                     'self_file_urls': [LINK], 'description': KET}]}
print(json.dumps(isi, ensure_ascii=False, indent=1))
if '--kirim' not in sys.argv: sys.exit('\n(belum dikirim; tambahkan --kirim setelah pemilik setuju)')
with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f: json.dump(isi, f)
r = subprocess.run(['curl', '-s', '-w', '\\n%{http_code}', '-X', 'POST', 'https://api.scalev.com/v3/products', '--data-binary', '@' + f.name,
                    '-H', 'Authorization: Bearer proxy-injected', '-H', 'Content-Type: application/json'], capture_output=True, text=True)
badan, kode = r.stdout.rsplit('\n', 1)
if not kode.startswith('2'): sys.exit(f'{kode} {badan[:2000]}')
d = json.loads(badan); d = d.get('data', d)
print(json.dumps({'produk': d['id'], 'varian': [{'id': v['id'], 'unique_id': v['unique_id'], 'harga': v['price'], 'link': v.get('self_file_urls')} for v in d['variants']]}, ensure_ascii=False))
