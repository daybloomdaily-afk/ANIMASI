#!/usr/bin/env python3
"""Kirim dist/landing.html ke Scalev sebagai HTML Checkout Page (buat baru, atau versi baru kalau PAGE_ID diisi)."""
import json, pathlib, sys, urllib.request
ROOT = pathlib.Path(__file__).parent
API, H = 'https://api.scalev.com/v3', {'Authorization': 'Bearer proxy-injected', 'Content-Type': 'application/json'}
STORE, VARIAN = 107725, [682374, 682375, 682373]  # Pakai Sendiri, Resell, Satuan
html = (ROOT / 'dist/landing.html').read_text()
kosong = {k: [] for k in ('fb_pixel_ids', 'tiktok_pixel_ids', 'kwai_client_pixel_ids', 'kwai_server_pixel_ids',
                          'onload_fb_events', 'onload_tiktok_events', 'onload_kwai_client_events', 'onload_kwai_server_events')}
kosong.update({k: {} for k in ('fb_events_onload_parameters', 'tiktok_events_onload_parameters',
                               'kwai_client_events_onload_parameters', 'kwai_server_events_onload_parameters')})
display = {'render_mode': 'html_mode', 'html_document': html, 'csp_policy': {}, 'gtm_id': None,
           'meta': {'lang': 'id', 'title': '45 Aplikasi Usaha di HP · Sekali Bayar · Promo Akhir Tahun',
                    'description': 'Kasir, stok, nota, utang, HPP, gaji karyawan, dan 39 aplikasi usaha lain di HP. Sekali bayar, tanpa biaya bulanan.'},
           **kosong,
           'form_display': {'store_id': STORE, 'variant_ids': VARIAN, 'bundle_price_option_ids': [], 'after_submit_event': 'success_page',
                            'onsubmit_fb_events': [], 'onsubmit_tiktok_events': [], 'onsubmit_kwai_client_events': [], 'onsubmit_kwai_server_events': [],
                            'fb_events_onsubmit_parameters': {}, 'tiktok_events_onsubmit_parameters': {},
                            'kwai_client_events_onsubmit_parameters': {}, 'kwai_server_events_onsubmit_parameters': {}}}
def kirim(metode, url, isi):
    r = urllib.request.Request(API + url, json.dumps(isi).encode(), H, method=metode)
    try:
        with urllib.request.urlopen(r) as x: return json.load(x)
    except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read().decode()[:2000]}')
page_id = sys.argv[1] if len(sys.argv) > 1 else None
if page_id:  # versi baru lalu terbitkan
    d = kirim('POST', f'/pages/{page_id}/displays', display); d = d.get('data', d)
    p = kirim('PATCH', f'/pages/{page_id}', {'current_page_display_id': d['id'], 'is_published': True})
else:
    p = kirim('POST', '/pages', {'name': 'Mini Apps UMKM - Promo Akhir Tahun', 'slug': 'promo', 'is_published': True, 'page_display': display})
p = p.get('data', p)
print(json.dumps({k: p.get(k) for k in ('id', 'unique_id', 'slug', 'is_published', 'url', 'full_url', 'page_url')}, ensure_ascii=False))
