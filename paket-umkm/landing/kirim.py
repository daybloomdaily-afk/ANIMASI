#!/usr/bin/env python3
"""Kirim dist/landing.html ke Scalev sebagai HTML Checkout Page (buat baru, atau versi baru kalau PAGE_ID diisi)."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).parent
API, H = 'https://api.scalev.com/v3', {'Authorization': 'Bearer proxy-injected', 'Content-Type': 'application/json'}
STORE, VARIAN = 107725, [682375]  # Resell (Satuan & Pakai Sendiri ditunda)
html = (ROOT / 'dist/landing.html').read_text()
kosong = {k: [] for k in ('fb_pixel_ids', 'tiktok_pixel_ids', 'kwai_client_pixel_ids', 'kwai_server_pixel_ids',
                          'onload_fb_events', 'onload_tiktok_events', 'onload_kwai_client_events', 'onload_kwai_server_events')}
kosong.update({k: {} for k in ('fb_events_onload_parameters', 'tiktok_events_onload_parameters',
                               'kwai_client_events_onload_parameters', 'kwai_server_events_onload_parameters')})
display = {'render_mode': 'html_mode', 'html_document': html, 'csp_policy': {}, 'gtm_id': None,
           'meta': {'lang': 'id', 'title': '45 Aplikasi Siap Jual Atas Namamu · Promo Akhir Tahun',
                    'description': '45 aplikasi usaha UMKM siap dijual lagi dengan merek kamu. Tanpa coding, hosting gratis, materi promosi siap pakai.'},
           **kosong,
           'form_display': {'store_id': STORE, 'variant_ids': VARIAN, 'bundle_price_option_ids': [], 'after_submit_event': 'success_page',
                            'onsubmit_fb_events': [], 'onsubmit_tiktok_events': [], 'onsubmit_kwai_client_events': [], 'onsubmit_kwai_server_events': [],
                            'fb_events_onsubmit_parameters': {}, 'tiktok_events_onsubmit_parameters': {},
                            'kwai_client_events_onsubmit_parameters': {}, 'kwai_server_events_onsubmit_parameters': {}}}
def kirim(metode, url, isi):
    # pakai curl: urllib ditolak Cloudflare Scalev (error 1010)
    import subprocess, tempfile
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f: json.dump(isi, f)
    r = subprocess.run(['curl', '-s', '-w', '\\n%{http_code}', '-X', metode, API + url, '--data-binary', '@' + f.name,
                        *sum((['-H', f'{k}: {v}'] for k, v in H.items()), [])], capture_output=True, text=True)
    badan, kode = r.stdout.rsplit('\n', 1)
    if not kode.startswith('2'): sys.exit(f'{kode} {badan[:2000]}')
    return json.loads(badan)
page_id = sys.argv[1] if len(sys.argv) > 1 else None
if page_id:  # versi baru lalu terbitkan
    d = kirim('POST', f'/pages/{page_id}/page-displays', display); d = d.get('data', d)
    p = kirim('PATCH', f'/pages/{page_id}', {'current_page_display_id': d['id'], 'is_published': True})
else:
    p = kirim('POST', '/pages', {'name': '45 Aplikasi Siap Jual - Promo Akhir Tahun', 'slug': 'promo', 'is_published': True, 'page_display': display})
p = p.get('data', p)
print(json.dumps({k: p.get(k) for k in ('id', 'unique_id', 'slug', 'is_published', 'url', 'full_url', 'page_url')}, ensure_ascii=False))
