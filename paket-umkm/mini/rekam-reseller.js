// Bahan 3 video tutorial reseller: ganti-merek, online (Cloudflare/Netlify Drop), pasang-hp.
// Hasil: ../video-iklan/public/tutorial/<slug>/NN.png + data.json (format sama dengan rekam-tutorial.js)
// Pakai: node rekam-reseller.js
const {chromium}=require('playwright');const path=require('path'),http=require('http'),fs=require('fs'),{execFileSync}=require('child_process');
const DIST=path.join(__dirname,'dist'),OUT=path.join(__dirname,'../video-iklan/public/tutorial'),PANDUAN=path.join(__dirname,'src/panduan');
const IKON=eval(fs.readFileSync(path.join(__dirname,'src/ikon.js'),'utf8').replace(/^[\s\S]*?const IKON=/,'(').replace(/};[\s\S]*$/,'})'));
const ubin=(ik,u1,u2)=>`<span class="ubin" style="--u1:${u1};--u2:${u2}"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[ik]}</svg></span>`;
const layani=dir=>http.createServer((q,s)=>{let f=path.join(dir,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';
  fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':f.endsWith('.png')?'image/png':f.endsWith('.jpg')?'image/jpeg':'application/octet-stream'});s.end(d)})}).listen(0);
const siapkan=slug=>{const dir=path.join(OUT,slug);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});return dir};
const simpan=(dir,data)=>{fs.writeFileSync(path.join(dir,'data.json'),JSON.stringify(data,null,1));console.log('🎬',data.slug,data.frames.map(f=>f.langkah+1+f.jenis[0]).join(' '))};

(async()=>{const b=await chromium.launch({args:['--lang=id-ID'],env:{...process.env,LANG:'id_ID.UTF-8',LANGUAGE:'id'}});

// ===== 1. Ganti Merek (rekaman alat asli) =====
{const dir=siapkan('ganti-merek'),srv=layani(DIST),frames=[];let n=0;
  const logo=path.join(dir,'logo-kasir-juragan.png');
  execFileSync('python3',['-c',`from PIL import Image,ImageDraw;im=Image.new('RGB',(512,512),'#0e7490');d=ImageDraw.Draw(im);d.rounded_rectangle((40,40,472,472),90,fill='#0891b2');d.text((256,262),'KJ',fill='white',font_size=230,anchor='mm');im.save(${JSON.stringify(logo)})`]);
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:'light',locale:'id-ID'});
  await p.goto(`http://localhost:${srv.address().port}/m/${require("./src/member.json").resell}/ganti-merek.html`);await p.waitForTimeout(600);
  const foto=async(langkah,jenis,sel)=>{let kotak=null;if(sel){kotak=await p.evaluate(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}},sel)}
    await p.waitForTimeout(400);const f=String(++n).padStart(2,'0')+'.png';await p.screenshot({path:path.join(dir,f)});frames.push({img:f,langkah,kotak,jenis})};
  const label=n=>`label:has([name="${n}"])`;
  await p.fill('[name=nama]','Kasir Juragan');await p.dispatchEvent('[name=nama]','input');await foto(0,'sorot',label('nama'));
  await p.fill('[name=wa]','0812 3456 7890');await p.dispatchEvent('[name=wa]','input');await foto(1,'sorot',label('wa'));
  await p.setInputFiles('[name=logo]',logo);await p.waitForTimeout(800);await foto(1,'sorot',label('logo'));
  await foto(2,'sorot','iframe');
  await p.click('[data-f="kasir.html"]');await p.waitForTimeout(1200);await foto(2,'sorot','iframe');
  await foto(3,'ketuk','#unduh');
  srv.close();await p.close();fs.unlinkSync(logo);
  simpan(dir,{slug:'ganti-merek',judul:'Ganti Merek',ringkas:'Ubah nama, logo, dan nomor WA di semua aplikasi jadi merek kamu sendiri, lalu unduh sebagai file ZIP.',
    warna:'#0e7490',ubin:ubin('edit','#0e7490','#22d3ee'),bantu:[
      'Buka alat **Ganti Merek** dari halaman member. Ketik **nama merek** kamu.',
      'Isi nomor **WhatsApp** untuk tombol tanya admin, lalu pilih **logo** (opsional).',
      'Cek **Pratinjau**: halaman depan dan contoh aplikasi langsung memakai merek baru.',
      'Ketuk **Unduh ZIP**. File ZIP inilah yang nanti diunggah ke hosting. Jangan diekstrak.'],frames,penutup:'Lanjut: **online-kan** file ZIP-nya ke hosting gratis.'})}

// ===== 2. Online-kan (gambar panduan 420×855 → kanvas 390×844 @2x) =====
{const dir=siapkan('online'),frames=[];let n=0;const s=390/420;
  const pasang=(src,langkah,jenis,k)=>{const f=String(++n).padStart(2,'0')+'.png';
    execFileSync('python3',['-c',`from PIL import Image;im=Image.open(${JSON.stringify(path.join(PANDUAN,src))}).convert('RGB');im=im.resize((780,round(855*780/420)),Image.LANCZOS);c=Image.new('RGB',(780,1688),im.getpixel((5,im.height-5)));c.paste(im,(0,0));c.save(${JSON.stringify(path.join(dir,f))})`]);
    frames.push({img:f,langkah,jenis,kotak:k?{x:k[0]*s,y:k[1]*s,w:(k[2]-k[0])*s,h:(k[3]-k[1])*s}:null})};
  pasang('cf-hp-1.jpg',0,'ketuk',[222,496,336,538]);
  pasang('cf-hp-2.jpg',1,'ketuk',[351,487,421,526]);
  pasang('cf-hp-3.jpg',2,'layar');
  pasang('cf-hp-4.jpg',3,'sorot',[44,572,378,624]);
  pasang('cf-hp-4.jpg',4,'ketuk',[48,398,178,441]);
  pasang('nf-hp-1.jpg',5,'ketuk',[188,564,240,590]);
  pasang('nf-hp-2.jpg',5,'ketuk',[57,410,362,451]);
  simpan(dir,{slug:'online',judul:'Online-kan Aplikasi',ringkas:'Unggah file ZIP ke hosting gratis supaya semua aplikasi punya link sendiri dan bisa dibuka pembeli dari HP mana saja.',
    warna:'#ea580c',ubin:ubin('upload','#ea580c','#fb923c'),bantu:[
      'Buka **cloudflare.com/drop** di HP. Ketuk **Browse files**, lalu pilih file ZIP dari folder Download.',
      'Muncul kotak Terms of Service. Ketuk **Accept**.',
      'Tunggu sebentar, semua file sedang diunggah.',
      'Muncul **Your site is ready**. Salin link situsmu di kotak bawah.',
      'Langsung ketuk **Claim** (batas 60 menit) dan daftar akun Cloudflare gratis supaya situsnya jadi milikmu selamanya.',
      'Cadangan: **app.netlify.com/drop**. Ketuk **file**, pilih ZIP, lalu ketuk **Claim this site** dan daftar gratis.'],frames,penutup:'Bagikan link situsmu ke pembeli, lalu ajari cara **pasang di layar HP**.'})}

// ===== 3. Pasang di HP (ilustrasi browser di atas halaman depan asli) =====
{const dir=siapkan('pasang-hp'),srv=layani(DIST),frames=[];let n=0;
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:'light',locale:'id-ID'});
  const tmp=path.join(DIST,'_pasang.html');
  fs.writeFileSync(tmp,fs.readFileSync(path.join(DIST,'index.html'),'utf8').replace(/\/\*MEREK\*\/[\s\S]*?\/\*\/MEREK\*\//,()=>"/*MEREK*/const MEREK={nama:'Toko Contoh',warna:'#0f766e',wa:'',logo:'',kaki:'',beranda:'index.html'};/*/MEREK*/"));
  await p.goto(`http://localhost:${srv.address().port}/_pasang.html`);await p.waitForTimeout(800);fs.unlinkSync(tmp);
  // bilah alamat tiruan (ilustrasi Chrome)
  await p.evaluate(()=>{const st=document.createElement('style');st.textContent=`#bil{position:fixed;top:0;left:0;right:0;height:56px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 10px 0 14px;z-index:9999;box-shadow:0 1px 0 #ddd;font:15px Inter,sans-serif}
    #bil .u{flex:1;background:#eef1f5;border-radius:99px;padding:9px 14px;color:#333;white-space:nowrap;overflow:hidden}#bil .t{width:40px;height:40px;display:grid;place-items:center;font-size:24px;color:#333}
    #men{position:fixed;top:8px;right:8px;width:250px;background:#fff;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.3);z-index:10000;padding:8px 0;font:15.5px Inter,sans-serif;color:#222}
    #men div{padding:13px 18px}#men hr{border:0;border-top:1px solid #eee;margin:4px 0}
    #dlg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:10001;display:grid;place-items:center;font:16px Inter,sans-serif}
    #dlg .k{background:#fff;border-radius:22px;width:320px;padding:22px}#dlg .k b{font-size:19px}#dlg .r{display:flex;gap:12px;align-items:center;margin:18px 0}
    #dlg .a{display:flex;justify-content:flex-end;gap:22px;color:#0b57d0;font-weight:600}
    #home{position:fixed;inset:0;z-index:10002;background:linear-gradient(160deg,#1e3a5f,#4c1d95);display:grid;grid-template-columns:repeat(4,1fr);align-content:start;gap:26px 8px;padding:90px 18px;font:12.5px Inter,sans-serif;color:#fff;text-align:center}
    #home .ic{width:58px;height:58px;border-radius:16px;margin:0 auto 6px;background:rgba(255,255,255,.18)}`;document.head.append(st);
    document.body.style.paddingTop='56px';const d=document.createElement('div');d.id='bil';d.innerHTML='<span class="u">tokocontoh.workers.dev</span><span class="t" id="titik">⋮</span>';document.body.append(d)});
  const foto=async(langkah,jenis,sel)=>{let kotak=null;if(sel){kotak=await p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}},sel)}
    await p.waitForTimeout(300);const f=String(++n).padStart(2,'0')+'.png';await p.screenshot({path:path.join(dir,f)});frames.push({img:f,langkah,kotak,jenis})};
  await foto(0,'sorot','#bil .u');
  await foto(1,'ketuk','#titik');
  await p.evaluate(()=>{const m=document.createElement('div');m.id='men';m.innerHTML=['Tab baru','Tab samaran baru','Riwayat','Download','Bookmark','<hr>','Bagikan…','Cari di halaman','<span id="tls">Tambahkan ke layar utama</span>','Situs desktop','Setelan'].map(x=>x==='<hr>'?x:'<div>'+x+'</div>').join('');document.body.append(m);
    document.getElementById('tls').parentElement.id='tls2'});
  await foto(2,'ketuk','#tls2');
  await p.evaluate(()=>{document.getElementById('men').remove();const d=document.createElement('div');d.id='dlg';
    d.innerHTML='<div class="k"><b>Tambahkan ke layar utama</b><div class="r"><span style="width:44px;height:44px;border-radius:12px;background:#0f766e;display:inline-block"></span><span>Toko Contoh</span></div><div class="a"><span>Batal</span><span id="tbh">Tambahkan</span></div></div>';document.body.append(d)});
  await foto(2,'ketuk','#tbh');
  await p.evaluate(()=>{document.getElementById('dlg').remove();const h=document.createElement('div');h.id='home';
    h.innerHTML=['Telepon','Pesan','Kamera','Galeri','WhatsApp','Chrome','Setelan','Jam'].map(x=>`<div><div class="ic"></div>${x}</div>`).join('')+'<div id="baru"><div class="ic" style="background:#0f766e;box-shadow:0 0 0 3px #fff"></div>Toko Contoh</div>';document.body.append(h)});
  await foto(3,'sorot','#baru');
  // iPhone: bilah bawah Safari + lembar Bagikan
  await p.evaluate(()=>{document.getElementById('home').remove();document.getElementById('bil').remove();document.body.style.paddingTop='0';const s=document.createElement('div');s.id='dlg';s.style.alignItems='end';
    s.innerHTML='<div class="k" style="width:100%;border-radius:22px 22px 0 0;padding:18px 0 30px"><div style="padding:0 20px 12px;font-weight:700">tokocontoh.workers.dev</div>'+['Salin','Tambah ke Daftar Bacaan','Tambah Penanda','<span id="tlu">Tambah ke Layar Utama</span>','Cari di Halaman'].map(x=>`<div style="padding:15px 20px;border-top:1px solid #eee">${x}</div>`).join('')+'</div>';document.body.append(s);
    document.getElementById('tlu').parentElement.id='tlu2'});
  await foto(4,'ketuk','#tlu2');
  srv.close();await p.close();
  simpan(dir,{slug:'pasang-hp',judul:'Pasang di Layar HP',ringkas:'Ajari pembeli memasang aplikasi di layar utama HP supaya bisa dibuka seperti aplikasi biasa, juga tanpa internet. Tampilan menu bisa sedikit beda di tiap HP.',
    warna:'#7c3aed',ubin:ubin('phone','#7c3aed','#a78bfa'),bantu:[
      'Buka link aplikasi di **Chrome** (Android).',
      'Ketuk menu **⋮** di pojok kanan atas.',
      'Pilih **Tambahkan ke layar utama**, lalu ketuk **Tambahkan**.',
      'Ikon aplikasi muncul di layar utama HP. Setelah dibuka sekali, bisa dipakai **tanpa internet**.',
      'Di iPhone: buka link di **Safari**, ketuk tombol **Bagikan**, lalu pilih **Tambah ke Layar Utama**.'],frames,penutup:'Aplikasi siap dipakai setiap hari, **tanpa langganan**.'})}
await b.close()})();
