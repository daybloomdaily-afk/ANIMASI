// Tes alat Ganti Merek: isi form + logo -> unduh ZIP -> ekstrak -> cek merek lama hilang, app jalan, offline jalan.
// Pakai: node tes-merek.js
const {chromium}=require('playwright');const path=require('path'),http=require('http'),fs=require('fs'),os=require('os'),{execFileSync}=require('child_process');
const DIST=path.join(__dirname,'dist');
const layani=dir=>http.createServer((q,s)=>{let f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';
  fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':f.endsWith('.png')?'image/png':f.endsWith('.jpg')?'image/jpeg':'application/octet-stream'});s.end(d)})}).listen(0);
const gagal=[];const cek=(ok,pesan)=>{console.log((ok?'✅ ':'❌ ')+pesan);if(!ok)gagal.push(pesan)};
(async()=>{
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'merek-')),logo=path.join(tmp,'logo-tes.png');
  execFileSync('python3',['-c',`from PIL import Image,ImageDraw;im=Image.new('RGB',(600,600),'#e11d48');ImageDraw.Draw(im).ellipse((100,100,500,500),fill='#fff');im.save(${JSON.stringify(logo)})`]);
  const s1=layani(DIST),b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:390,height:800},acceptDownloads:true}),p=await ctx.newPage(),err=[];
  p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text())});
  await p.goto(`http://localhost:${s1.address().port}/m/${JSON.parse(fs.readFileSync(path.join(__dirname,"src/member.json"))).resell}/ganti-merek.html`);
  await p.fill('input[name=nama]','Kasir Juragan');await p.fill('input[name=wa]','0812 3456 7890');
  await p.setInputFiles('input[name=logo]',logo);await p.waitForTimeout(800);
  const fr=p.frameLocator('#prev');
  cek((await fr.locator('#logo').innerText()).includes('Kasir Juragan'),'pratinjau halaman depan memakai nama baru');
  cek(await fr.locator('#logo img').evaluate(i=>i.naturalWidth===256),'pratinjau memakai logo (256px)');
  await p.click('#pilihPrev button[data-f="kasir.html"]');await p.waitForTimeout(800);
  cek((await fr.locator('.foot').innerText()).includes('Kasir Juragan'),'pratinjau aplikasi memakai kalimat kaki baru');
  const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#unduh')]);
  const zip=path.join(tmp,dl.suggestedFilename());await dl.saveAs(zip);
  cek(dl.suggestedFilename()==='kasir-juragan.zip','nama file ZIP: '+dl.suggestedFilename());
  cek(err.length===0,'alat tanpa error'+(err.length?': '+err.join(' | '):''));
  console.log('   status:',await p.textContent('#status'));
  // ekstrak pakai pustaka zip python (cek ZIP valid + CRC)
  const out=path.join(tmp,'x');execFileSync('python3',['-c',`import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;z.extractall(sys.argv[2])`,zip,out]);
  const dir=out,semua=[];
  (function jalan(d){for(const f of fs.readdirSync(d)){const x=path.join(d,f);fs.statSync(x).isDirectory()?jalan(x):semua.push(path.relative(dir,x))}})(dir);
  const html=semua.filter(f=>f.endsWith('.html'));
  cek(html.length===46&&semua.includes('sw.js')&&semua.includes('logo.png')&&semua.filter(f=>f.startsWith('img/')).length===45,`isi ZIP lengkap (${semua.length} file: ${html.length} html, sw.js, logo.png, ${semua.filter(f=>f.startsWith('img/')).length} gambar)`);
  cek(!semua.includes('ganti-merek.html'),'alat Ganti Merek tidak ikut di ZIP');
  const sisa=semua.filter(f=>/\.(html|js)$/.test(f)&&fs.readFileSync(path.join(dir,f),'utf8').includes('Untung Bersih'));
  cek(sisa.length===0,'tidak ada sisa "Untung Bersih"'+(sisa.length?': '+sisa.join(','):''));
  const sisaWA=semua.filter(f=>/\.(html|js)$/.test(f)&&fs.readFileSync(path.join(dir,f),'utf8').includes('6285166662517'));
  cek(sisaWA.length===0,'tidak ada sisa nomor WA lama');
  cek(html.every(f=>fs.readFileSync(path.join(dir,f),'utf8').includes("\"nama\":\"Kasir Juragan\"")),'semua html memakai merek baru');
  const sw=fs.readFileSync(path.join(dir,'sw.js'),'utf8');cek(sw.includes('"logo.png"')&&/const VERSI = 'mini-[a-z0-9]+-[a-z0-9]+'/.test(sw),'sw.js: versi baru + logo ikut disimpan offline');
  // buka hasil ekstrak
  const s2=layani(dir),port=s2.address().port,c2=await b.newContext({viewport:{width:360,height:740}}),q=await c2.newPage(),e2=[];
  q.on('pageerror',e=>e2.push(e.message));q.on('console',m=>{if(m.type()==='error')e2.push(m.text())});
  await q.goto(`http://localhost:${port}/index.html`);await q.waitForTimeout(300);
  cek((await q.title()).startsWith('Kasir Juragan'),'judul tab halaman depan: '+await q.title());
  cek(await q.$eval('#waAtas',a=>a.href).then(h=>h.startsWith('https://wa.me/6281234567890')),'tombol WA ke nomor baru');
  cek(await q.$eval('#logo img',i=>i.naturalWidth>0),'logo tampil di halaman depan');
  cek(await q.$eval('link[rel=icon]',l=>l.href.endsWith('logo.png')),'logo jadi ikon tab');
  cek(await q.$$eval('#daftar img',is=>is.length>=45),'kartu aplikasi + gambar tampil');
  for(const slug of ['kasir','nota','laundry','label-harga']){await q.goto(`http://localhost:${port}/${slug}.html`);await q.waitForTimeout(200);
    cek((await q.textContent('#top small'))==='Kasir Juragan'&&(await q.textContent('.foot')).includes('Kasir Juragan'),`${slug}: nama & kaki baru`)}
  // offline
  await q.goto(`http://localhost:${port}/index.html`);await q.evaluate(()=>navigator.serviceWorker.ready);await q.waitForTimeout(1500);
  await c2.setOffline(true);await q.goto(`http://localhost:${port}/stok.html`).catch(e=>e2.push('offline: '+e.message));await q.waitForTimeout(300);
  cek((await q.textContent('#top b').catch(()=>''))!=='','offline: aplikasi stok tetap terbuka');
  cek(e2.length===0,'hasil ZIP tanpa error'+(e2.length?': '+e2.join(' | '):''));
  await b.close();s1.close();s2.close();fs.rmSync(tmp,{recursive:true,force:true});
  console.log(gagal.length?`\n${gagal.length} GAGAL`:'\nSEMUA LULUS');process.exit(gagal.length?1:0)})();
