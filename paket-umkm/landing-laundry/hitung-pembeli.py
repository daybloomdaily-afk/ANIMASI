#!/usr/bin/env python3
"""Hitung pembeli Laundry Beres yang sudah lunas (untuk batas "100 pembeli pertama").
Pakai: python3 hitung-pembeli.py   (token Scalev disuntik proxy; di luar sesi Claude isi SCALEV_KEY)
Aturan hitung sama dengan Worker (lunasKah): payment_status paid/settled atau status completed.
Dilewati: nama pembeli diawali "Tes". Tidak mencetak data pembeli, hanya angka."""
import json, os, urllib.request
API, KEY = 'https://api.scalev.com/v3', os.environ.get('SCALEV_KEY', 'proxy-injected')
VARIAN = os.environ.get('LAUNDRY_VARIAN_ID', '696615')
def get(url):
    rq = urllib.request.Request(url, headers={'Authorization': f'Bearer {KEY}', 'User-Agent': 'hitung-pembeli/1.0'})
    return json.load(urllib.request.urlopen(rq, timeout=30))
lunas = pending = 0; cur = None
while True:
    d = get(f'{API}/orders?page_size=25' + (f'&cursor={cur}' if cur else ''))
    for o in d.get('data') or []:
        if str((o.get('customer') or {}).get('name', '')).lower().startswith('tes'): continue
        od = get(f"{API}/orders/{o['id']}"); od = od.get('data', od)
        if not any(str((l.get('variant') or {}).get('id') if isinstance(l.get('variant'), dict) else l.get('variant')) == VARIAN
                   or 'laundry beres' in (l.get('product_name') or '').lower() for l in od.get('orderlines') or []): continue
        if od.get('payment_status') in ('paid', 'settled') or od.get('status') == 'completed': lunas += 1
        else: pending += 1
    if not d.get('has_next'): break
    cur = d.get('next_cursor')
print(f'Laundry Beres: {lunas} lunas, {pending} belum bayar. Sisa kuota harga perkenalan: {max(0, 100 - lunas)}')
