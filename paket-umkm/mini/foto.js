// Ambil tangkapan layar tiap aplikasi untuk gambar di halaman daftar: node foto.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const DIST=path.join(__dirname,'dist'),IMG=path.join(DIST,'img');fs.mkdirSync(IMG,{recursive:true});
const urut=JSON.parse(fs.readFileSync(path.join(__dirname,'src/urutan.json')));
(async()=>{const b=await chromium.launch();
  for(const slug of urut){const p=await b.newPage({viewport:{width:390,height:800},deviceScaleFactor:2,colorScheme:'light'});
    // merek netral supaya gambar cocok untuk merek siapa pun (paket resell)
    const tmp=path.join(DIST,'_foto.html');fs.writeFileSync(tmp,fs.readFileSync(path.join(DIST,slug+'.html'),'utf8').replace(/\/\*MEREK\*\/[\s\S]*?\/\*\/MEREK\*\//,()=>"/*MEREK*/const MEREK={nama:'Toko Contoh',warna:'#0f766e',wa:'',logo:'',kaki:'',beranda:'index.html'};/*/MEREK*/"));
    await p.goto('file://'+tmp);await p.waitForTimeout(250);fs.unlinkSync(tmp);
    await p.evaluate(()=>{const f=document.querySelector('.foot');if(f)f.remove()});
    await p.evaluate(()=>{const b=document.querySelector('.banner');if(b)b.remove()});
    const png=path.join(IMG,slug+'.png');await p.screenshot({path:png});await p.close();
    execFileSync('python3',['-c',`from PIL import Image;im=Image.open(${JSON.stringify(png)}).convert('RGB');im=im.resize((420,round(im.height*420/im.width)),Image.LANCZOS);im.save(${JSON.stringify(png.replace('.png','.jpg'))},quality=82,optimize=True,progressive=True)`]);
    fs.unlinkSync(png);console.log('📸',slug)}
  await b.close()})();
