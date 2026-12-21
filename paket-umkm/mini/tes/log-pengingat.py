# Baca log pengingat dari Cloudflare (Worker mini-apps) + catatan KV ig:<pesanan>.
# Jalankan: python3 paket-umkm/mini/tes/log-pengingat.py [menit=1440] [nomor pesanan ...]
# Token Cloudflare disuntik proxy sesi. Log hanya berisi nomor pesanan, tahap, hasil, alasan (tanpa data pembeli).
import json, subprocess, sys, time
A, KV = 'bd7048aeab1ded4355d47b75596e3488', '1949c654b8fe45f79d8fe6645e9cc468'
API = f'https://api.cloudflare.com/client/v4/accounts/{A}'
menit = int(sys.argv[1]) if len(sys.argv) > 1 else 1440
pesanan = sys.argv[2:]
curl = lambda *a: subprocess.run(['curl', '-s', *a], capture_output=True, text=True).stdout
now = int(time.time() * 1000)
body = {'queryId': 'pengingat', 'timeframe': {'from': now - menit * 60000, 'to': now}, 'view': 'events', 'limit': 500, 'parameters': {}}
d = json.loads(curl('-X', 'POST', API + '/workers/observability/telemetry/query', '-H', 'content-type: application/json', '-d', json.dumps(body)))
if not d.get('success'): sys.exit(json.dumps(d)[:800])
ev = d['result']['events'].get('events') or []
print(f'{len(ev)} baris log dalam {menit} menit terakhir:')
for e in sorted(ev, key=lambda e: e.get('timestamp', 0)):
    m = e.get('$metadata', {})
    t = time.strftime('%d/%m %H:%M', time.gmtime(e.get('timestamp', 0) / 1000 + 8 * 3600))
    print(' ', t, 'WITA', m.get('service', ''), json.dumps(e.get('source') or m.get('message'))[:300])
for p in pesanan:
    print(f'KV ig:{p} =', curl(f'{API}/storage/kv/namespaces/{KV}/values/ig:{p}'))
