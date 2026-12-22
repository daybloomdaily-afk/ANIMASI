#!/usr/bin/env python3
"""Pendekkan deskripsi 4 produk Scalev supaya kalimat bantuan muat (Scalev: deskripsi produk maks 255 karakter).
Hanya kolom description yang diubah (PATCH /v3/products/{id} mewajibkan name + item_type: dikirim nilai lama).
Harga, varian, link, dan alur bayar tidak disentuh. Teks ASLI disimpan di bawah supaya bisa dikembalikan.

Pakai: python3 deskripsi-pendek.py            → tampilkan rencana
       python3 deskripsi-pendek.py --kirim    → kirim (izin pemilik 22 Des 2026)
       python3 deskripsi-pendek.py --kembalikan → kembalikan teks asli
"""
import json, subprocess, sys, tempfile
BANTU = 'Halaman tidak terbuka? Ganti WiFi ke data seluler atau sebaliknya. Masih gagal? WA 085166662517.'
PENDEK = {
    526581: '1 aplikasi pilihan dari 45 aplikasi UMKM. Jalan di HP & laptop, bisa offline. Akses: buka link produk, isi email + nomor WA saat beli, lalu pilih aplikasinya.',
    526582: '45 aplikasi usaha (kasir, nota, stok, HPP, dll), bisa offline, video & PDF, garansi berfungsi 7 hari. Akses: buka link produk, isi email + nomor WA saat beli.',
    526583: '45 aplikasi + hak jual ulang, Ganti Merek, promosi, video & PDF. Boleh untuk usaha sendiri. Garansi berfungsi 7 hari. Akses: link produk + email & WA.',  # 23 Des: satu paket Rp99rb
    533755: 'Aplikasi kasir laundry di HP: anti tertukar, nota WA, tagih, laporan laba. Mode 1 HP atau tim 2 HP. Akses: buka link produk, isi email + nomor WA saat beli.',
}
ASLI = {
    526581: '1 aplikasi pilihan dari 45 Mini Apps UMKM. Jalan di HP & laptop, bisa offline, tanpa biaya bulanan. Ada video, panduan PDF, Asisten AI, Garansi Berfungsi. Cara akses: buka link produk, isi email + nomor WA saat beli, lalu pilih aplikasinya.',
    526582: '45 aplikasi siap pakai untuk usaha sendiri: kasir, nota, stok, HPP, dll. Jalan di HP & laptop, bisa offline, tanpa biaya bulanan. Ada video, panduan PDF, Asisten AI, garansi berfungsi 7 hari. Cara akses: buka link produk, isi email + nomor WA saat beli.',
    526583: '45 aplikasi UMKM + hak jual ulang, alat Ganti Merek (nama, logo, nomor WA kamu), materi promosi, video tutorial + panduan PDF, Asisten AI, garansi berfungsi 7 hari. Cara akses: buka link produk, isi email + nomor WA saat beli.',
    533755: 'Aplikasi kasir laundry di HP: anti tertukar, nota WA, tagih, karyawan, laporan laba. Mode 1 HP offline atau tim 2 HP. + Fitur Pro, 5 alat, 2 PDF. Akses: buka link produk, isi email + nomor WA saat beli. Gagal di WiFi? Pakai data seluler.',
}
H = ['-H', 'Authorization: Bearer proxy-injected', '-H', 'Content-Type: application/json', '-H', 'user-agent: mini-apps-aktivasi/1.0']
def api(metode, url, isi=None):
    a = []
    if isi is not None:
        f = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False); json.dump(isi, f); f.close(); a = ['--data-binary', '@' + f.name]
    r = subprocess.run(['curl', '-s', '-w', '\n%{http_code}', '-X', metode, 'https://api.scalev.com/v3' + url, *a, *H], capture_output=True, text=True)
    badan, kode = r.stdout.rsplit('\n', 1)
    if not kode.startswith('2'): sys.exit(f'{metode} {url}: {kode} {badan[:500]}')
    d = json.loads(badan); return d.get('data', d)

KEMBALI, KIRIM = '--kembalikan' in sys.argv, '--kirim' in sys.argv
for pid in PENDEK:
    baru = ASLI[pid] if KEMBALI else PENDEK[pid] + ' ' + BANTU
    assert len(baru) <= 255, (pid, len(baru))
    p = api('GET', f'/products/{pid}')
    print(f"{pid} {p['name']}: {len(p.get('description') or '')} -> {len(baru)} karakter\n   {baru}")
    if (KIRIM or KEMBALI) and p.get('description') != baru:
        api('PATCH', f'/products/{pid}', {'name': p['name'], 'item_type': p['item_type'], 'description': baru})
print('\nterkirim' if (KIRIM or KEMBALI) else '\n(rencana saja)')
