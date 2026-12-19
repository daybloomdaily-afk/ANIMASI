#!/usr/bin/env python3
"""Laporan iklan dari pesanan Scalev: jumlah pesanan & jumlah lunas per utm_content (angka saja, tanpa data pembeli).

Pakai:  python3 laporan-utm.py                 # semua pesanan
        python3 laporan-utm.py --sejak 2026-12-20
UTM diambil Scalev otomatis dari URL halaman (/promo, /laundry-beres) saat form dikirim -> metadata pesanan.
Lunas = payment_status 'settled' (atau status completed).
"""
import collections, json, subprocess, sys, time

API = 'https://api.scalev.com/v3'
sejak = sys.argv[sys.argv.index('--sejak') + 1] if '--sejak' in sys.argv else ''

def ambil(url):
    # pakai curl: urllib ditolak Cloudflare Scalev (error 1010)
    for coba in range(4):
        r = subprocess.run(['curl', '-s', API + url, '-H', 'Authorization: Bearer proxy-injected'], capture_output=True, text=True)
        try:
            d = json.loads(r.stdout)
            if 'data' in d or 'id' in d: return d  # daftar: {'data': [...]}, detail: pesanan langsung
        except ValueError: pass
        time.sleep(2 * (coba + 1))
    sys.exit('Gagal mengambil ' + url)

hitung = collections.defaultdict(lambda: [0, 0])  # (halaman, utm_campaign, utm_content) -> [pesanan, lunas]
cursor, habis = '', False
while not habis:
    d = ambil('/orders?page_size=50' + ('&cursor=' + cursor if cursor else ''))
    for o in d['data']:
        if sejak and o['created_at'][:10] < sejak: habis = True; break
        x = ambil(f"/orders/{o['id']}"); time.sleep(0.3)
        m = x.get('metadata') or {}
        kunci = ((x.get('page') or {}).get('slug') or '-', m.get('utm_campaign') or '-', m.get('utm_content') or '(tanpa utm)')
        hitung[kunci][0] += 1
        hitung[kunci][1] += x.get('payment_status') == 'settled' or x.get('status') == 'completed'
    cursor = d.get('next_cursor') or ''
    habis = habis or not d.get('has_next')

print(f"{'halaman':<15}{'utm_campaign':<22}{'utm_content':<22}{'pesanan':>8}{'lunas':>7}")
for (h, c, k), (n, l) in sorted(hitung.items(), key=lambda t: -t[1][0]):
    print(f'{h:<15}{c:<22}{k:<22}{n:>8}{l:>7}')
print(f"{'TOTAL':<59}{sum(v[0] for v in hitung.values()):>8}{sum(v[1] for v in hitung.values()):>7}")
