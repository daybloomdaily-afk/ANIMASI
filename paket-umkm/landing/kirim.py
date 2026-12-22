#!/usr/bin/env python3
"""Kirim dist/landing.html ke Scalev sebagai HTML Checkout Page (buat baru, atau versi baru kalau PAGE_ID diisi)."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).parent
API, H = 'https://api.scalev.com/v3', {'Authorization': 'Bearer proxy-injected', 'Content-Type': 'application/json'}
STORE, VARIAN = 107725, [682375]  # satu paket: 45 Mini Apps + Hak Jual Ulang Rp99rb (23 Des). 682374 Pakai Sendiri disembunyikan dari halaman, tidak dihapus
PIXEL = 64882  # id Scalev untuk pixel Meta 1486442350310288 "Mini Apps UMKM"
html = (ROOT / 'dist/landing.html').read_text()
# izinkan halaman mengambil angka popup (kunjungan/checkout) dari Worker kita
SV = ['*.scalev.id', '*.scalev.com']
CSP = {k: SV[:] for k in ('connect_src', 'font_src', 'frame_src', 'img_src', 'manifest_src', 'media_src', 'script_src', 'style_src', 'worker_src')}
CSP['connect_src'].append('https://mini-apps.untungbersih.workers.dev')
CSP['connect_src'].append('https://usaha-digital-app.pages.dev')  # statistik /promo lewat alamat Pages (workers.dev diblokir sebagian WiFi)
CSP['frame_src'].append('https://mini-apps.untungbersih.workers.dev')  # demo Kasir Simpel (iframe)
kosong = {k: [] for k in ('fb_pixel_ids', 'tiktok_pixel_ids', 'kwai_client_pixel_ids', 'kwai_server_pixel_ids',
                          'onload_fb_events', 'onload_tiktok_events', 'onload_kwai_client_events', 'onload_kwai_server_events')}
kosong.update({k: {} for k in ('fb_events_onload_parameters', 'tiktok_events_onload_parameters',
                               'kwai_client_events_onload_parameters', 'kwai_server_events_onload_parameters')})
display = {'render_mode': 'html_mode', 'html_document': html, 'csp_policy': CSP, 'gtm_id': None,
           'meta': {'lang': 'id', 'title': 'Jual 45 Aplikasi Ini Pakai Merekmu · 45 Mini Apps + Hak Jual Ulang',
                    'description': '45 aplikasi usaha UMKM. Rp99.000 sudah termasuk hak jual ulang. Sekali bayar, garansi 7 hari.'},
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
    p = kirim('POST', '/pages', {'name': '45 Aplikasi Siap Jual - Promo Akhir Tahun', 'slug': 'promo', 'is_published': True, 'page_display': display})
p = p.get('data', p)
print(json.dumps({k: p.get(k) for k in ('id', 'unique_id', 'slug', 'is_published', 'url', 'full_url', 'page_url')}, ensure_ascii=False))
