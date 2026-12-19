#!/usr/bin/env python3
"""Kirim halaman jualan Laundry Beres ke Scalev (HTML Checkout Page, toko miniapps). Buat baru, atau versi baru kalau PAGE_ID diisi.
JANGAN jalankan sebelum produk "Laundry Beres" dibuat di Scalev (Tahap E) dan pemilik setuju.
Pakai: LAUNDRY_VARIAN_UID=variant_xxx python3 build.py && LAUNDRY_VARIAN_ID=<angka> python3 kirim.py [PAGE_ID]"""
import json, os, pathlib, sys
ROOT = pathlib.Path(__file__).parent
API, H = 'https://api.scalev.com/v3', {'Authorization': 'Bearer proxy-injected', 'Content-Type': 'application/json'}
STORE = 107725  # toko miniapps
VARIAN = [int(os.environ['LAUNDRY_VARIAN_ID'])] if os.environ.get('LAUNDRY_VARIAN_ID', '').isdigit() else sys.exit('Isi LAUNDRY_VARIAN_ID (ID angka varian Laundry Beres di Scalev).')
PIXEL = 64882  # id Scalev untuk pixel Meta 1486442350310288 "Mini Apps UMKM"
html = (ROOT / 'dist/landing.html').read_text()
if 'variant_BELUM_ADA' in html: sys.exit('dist/landing.html masih memakai varian penanda. Jalankan: LAUNDRY_VARIAN_UID=variant_xxx python3 build.py')
kosong = {k: [] for k in ('fb_pixel_ids', 'tiktok_pixel_ids', 'kwai_client_pixel_ids', 'kwai_server_pixel_ids',
                          'onload_fb_events', 'onload_tiktok_events', 'onload_kwai_client_events', 'onload_kwai_server_events')}
kosong.update({k: {} for k in ('fb_events_onload_parameters', 'tiktok_events_onload_parameters',
                               'kwai_client_events_onload_parameters', 'kwai_server_events_onload_parameters')})
display = {'render_mode': 'html_mode', 'html_document': html, 'csp_policy': {}, 'gtm_id': None,
           'meta': {'lang': 'id', 'title': 'Laundry Beres · Aplikasi Kasir Laundry di HP, Sekali Bayar',
                    'description': 'Cucian gak ketuker, pelanggan gak kabur, untung kelihatan, karyawan tercatat. Jalan tanpa internet. Rp99.000 sekali bayar, harga perkenalan.'},
           **kosong,
           'form_display': {'store_id': STORE, 'variant_ids': VARIAN, 'bundle_price_option_ids': [], 'after_submit_event': 'success_page',
                            'onsubmit_fb_events': [], 'onsubmit_tiktok_events': [], 'onsubmit_kwai_client_events': [], 'onsubmit_kwai_server_events': [],
                            'fb_events_onsubmit_parameters': {}, 'tiktok_events_onsubmit_parameters': {},
                            'kwai_client_events_onsubmit_parameters': {}, 'kwai_server_events_onsubmit_parameters': {}}}
def kirim(metode, url, isi):
    # pakai curl: urllib ditolak Cloudflare Scalev (error 1010)
    import subprocess, tempfile
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f: json.dump(isi, f)
    r = subprocess.run(['curl', '-s', '-w', '\\n%{http_code}', '-X', metode, API + url, *(['--data-binary', '@' + f.name] if isi is not None else []),
                        *sum((['-H', f'{k}: {v}'] for k, v in H.items()), [])], capture_output=True, text=True)
    badan, kode = r.stdout.rsplit('\n', 1)
    if not kode.startswith('2'): sys.exit(f'{kode} {badan[:2000]}')
    return json.loads(badan)
page_id = sys.argv[1] if len(sys.argv) > 1 else None
def pasang_pixel(page_id):
    # tracking baru Scalev: ambil config + revisi terbaru, pasang pixel Meta + event (Purchase diatur di toko)
    pd = kirim('GET', f'/pages/{page_id}', None); pd = pd.get('data', pd)['page_display']
    tc = pd['tracking_config']; tc['assets']['fb'] = [PIXEL]
    # form kita pakai Scalev.checkout.createOrder -> yang terbukti terpicu: form_submit.
    # InitiateCheckout HANYA di form_submit (jangan juga di checkout_start, supaya tidak dobel).
    mau = {'page_open': ['PageView', 'ViewContent'], 'form_submit': ['InitiateCheckout', 'AddPaymentInfo']}
    for t in tc['triggers']:
        if t['trigger'] == 'checkout_start':
            t['events'] = [e for e in t['events'] if not (e['provider'] == 'fb' and e['name'] == 'InitiateCheckout')]
        for n in mau.get(t['trigger'], []):
            if not any(e['provider'] == 'fb' and e['name'] == n for e in t['events']):
                t['events'].append({'provider': 'fb', 'name': n, 'channels': ['browser'], 'parameters': {}})
    return {'tracking_config': tc, 'tracking_config_revision': pd['tracking_config_revision'], 'tracking_config_write_version': 1}

if page_id:  # versi baru lalu terbitkan
    display = {k: v for k, v in display.items() if k not in kosong}
    display.update(pasang_pixel(page_id))
    d = kirim('POST', f'/pages/{page_id}/page-displays', display); d = d.get('data', d)
    p = kirim('PATCH', f'/pages/{page_id}', {'current_page_display_id': d['id'], 'is_published': True})
else:
    p = kirim('POST', '/pages', {'name': 'Laundry Beres', 'slug': 'laundry-beres', 'is_published': True, 'page_display': display})
p = p.get('data', p)
print(json.dumps({k: p.get(k) for k in ('id', 'unique_id', 'slug', 'is_published', 'url', 'full_url', 'page_url')}, ensure_ascii=False))
