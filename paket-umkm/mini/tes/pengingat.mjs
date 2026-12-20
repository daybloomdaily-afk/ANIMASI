// Tes jadwal pengingat bayar (ingatkanPembeli) tanpa Cloudflare: Scalev, KV dan pengirim email ditiru.
// Jalankan: node tes/pengingat.mjs
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import url from 'node:url';
const DIR = path.dirname(url.fileURLToPath(import.meta.url)), SRC = path.join(DIR, '../src');
const w = fs.readFileSync(path.join(DIR, '../cf/worker.js'), 'utf8')
  .replace("import manifestJSON from '__STATIC_CONTENT_MANIFEST';", "const manifestJSON='{}';")
  .replace(/'\.\.\/src\/(\w+)\.json'/g, (_, n) => `'${url.pathToFileURL(path.join(SRC, n + '.json')).href}' with { type: 'json' }`) + '\nexport { ingatkanPembeli };';
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tes-pengingat-')), 'w.mjs'); fs.writeFileSync(tmp, w);
const { ingatkanPembeli } = await import(url.pathToFileURL(tmp).href);
const J=3600e3, now=Date.now();
const o=(id,m,jam,extra={})=>({order_id:id,status:'pending',payment_method:m,payment_url:'https://x/o/'+id,gross_revenue:'99000',created_at:new Date(now-jam*J).toISOString(),customer:{name:'Budi',email:id.toLowerCase()+'@a.com'},...extra});
const kv={}, env={NOTIF_EMAIL:'bos@a.com',EMAIL_URL:'x',AKTIVASI:{get:async k=>kv[k]??null,put:async(k,v)=>{kv[k]=v}}};
const kirim=[]; globalThis.fetch=async(u,i)=>{const b=JSON.parse(i.body);kirim.push([b.to,b.subject]);return new Response('ok')};
const daftar=[o('Q2','qris',2),o('Q25','qris',25),o('Q47','qris',47),o('V21','va_bca',21),o('V23','va_bri',23.6),o('D20','dana',20.5),o('D5','dana',5),
 o('L1','qris',3,{status:'completed'}), o('L2','qris',3,{customer:{name:'Budi',email:'l1@a.com'}})];
daftar[7].customer.email='l1@a.com';
kv['ig:Q25']='1'; kv['ig:D5']='1|2026-12-20T00:00:00Z';
const logs=[], logAsli=console.log; console.log=(...a)=>logs.push(a.join(' '));
await ingatkanPembeli(env,daftar);
console.log=logAsli;
const ke=id=>kirim.filter(x=>x[0]===id.toLowerCase()+'@a.com').map(x=>x[1].slice(0,30));
let g=0; const cek=(n,ok,info)=>{console.log(ok?'✓':'✗',n,ok?'':JSON.stringify(info));if(!ok)g++};
cek('QRIS 2 jam -> pengingat 1', ke('Q2').length===1 && kv['ig:Q2'].startsWith('1|'), [ke('Q2'),kv['ig:Q2']]);
cek('QRIS 25 jam (sudah 1) -> pengingat 2', ke('Q25').length===1 && kv['ig:Q25'].startsWith('2|'), kv['ig:Q25']);
cek('QRIS 47 jam -> tidak dikirim', !ke('Q47').length);
cek('VA 21 jam -> pengingat 2 (sebelum hangus 24 jam)', kv['ig:V21']?.startsWith('2|') && ke('V21')[0].startsWith('Pengingat terakhir'), ke('V21'));
cek('VA 23,6 jam -> tidak dikirim (hampir hangus)', !ke('V23').length);
cek('DANA 20,5 jam -> pengingat 2', kv['ig:D20']?.startsWith('2|'));
cek('DANA 5 jam, tanda lama "1|…" -> tidak dikirim ulang', !ke('D5').length);
cek('pembeli yang sudah lunas tidak diingatkan', !ke('L1').length);
const sal=kirim.filter(x=>x[0]==='bos@a.com');
cek('salinan ke pemilik = jumlah pengingat', sal.length===kirim.length/2 && sal.every(x=>x[1].startsWith('📨 Salinan pengingat')), kirim);
const lp=logs.filter(x=>x.includes('"log":"pengingat"')).map(x=>JSON.parse(x));
cek('log: 1 baris per pengingat, berhasil', lp.length===kirim.length/2 && lp.every(x=>x.hasil==='berhasil' && [1,2].includes(x.tahap) && x.pesanan), logs);
cek('log tanpa email/nama', !logs.some(x=>/@|Budi/.test(x)), logs);
// gagal kirim: log "gagal" + alasan tanpa email, perilaku lama tetap (error dilempar, KV tidak ditulis)
logs.length=0; console.log=(...a)=>logs.push(a.join(' '));
globalThis.fetch=async(u,i)=>new Response('Invalid email: '+JSON.parse(i.body).to+' / 0812 3456 7890');
let err=null; try{await ingatkanPembeli(env,[o('G2','qris',2)])}catch(e){err=e}
console.log=logAsli;
const lg=logs.map(x=>JSON.parse(x))[0]||{};
cek('log gagal + alasan, error tetap dilempar, KV tidak ditulis', err && lg.hasil==='gagal' && lg.pesanan==='G2' && lg.tahap===1 && !kv['ig:G2'], [logs,String(err)]);
cek('alasan gagal tanpa email/nomor WA', !/@|0812/.test(logs.join(' ')+err.message), [logs,err.message]);
console.log(g?g+' gagal':'semua lulus'); process.exit(g?1:0);
