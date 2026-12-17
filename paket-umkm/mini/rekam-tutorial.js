// Rekam bahan video tutorial tiap app: ikuti langkah "bantu", sorot tombol yang disebut (<b>…</b>), ambil gambar layar.
// Aksi khusus per app/langkah ada di tutorial-aksi.js (kalau tidak ada → tebak dari teks tebal).
// Hasil: ../video-iklan/public/tutorial/<slug>/NN.png + data.json  (dipakai Remotion)
// Pakai: node rekam-tutorial.js [slug...]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const DIST=path.join(__dirname,'dist'),OUT=path.join(__dirname,'../video-iklan/public/tutorial');
const AKSI=require('./tutorial-aksi.js');
const urut=process.argv.slice(2).length?process.argv.slice(2):JSON.parse(fs.readFileSync(path.join(__dirname,'src/urutan.json')));
const polos=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const tebal=s=>[...s.matchAll(/<b>(.*?)<\/b>/g)].map(m=>polos(m[1]));

(async()=>{const b=await chromium.launch({args:['--lang=id-ID'],env:{...process.env,LANG:'id_ID.UTF-8',LANGUAGE:'id'}});
for(const slug of urut){
  const dir=path.join(OUT,slug);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
  const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:'light',locale:'id-ID'});
  const err=[];p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>d.accept());
  await p.addInitScript(()=>{window.open=()=>{};Object.defineProperty(navigator,'share',{value:undefined})});
  const tmp=path.join(DIST,'_rekam.html');
  fs.writeFileSync(tmp,fs.readFileSync(path.join(DIST,slug+'.html'),'utf8').replace(/\/\*MEREK\*\/[\s\S]*?\/\*\/MEREK\*\//,()=>"/*MEREK*/const MEREK={nama:'Toko Contoh',warna:'#0f766e',wa:'',logo:'',kaki:'',beranda:'index.html'};/*/MEREK*/"));
  await p.goto('file://'+tmp);await p.waitForTimeout(300);fs.unlinkSync(tmp);
  const info=await p.evaluate(()=>({judul:APP.judul,ringkas:APP.ringkas,ikon:APP.ikon,bantu:APP.bantu,warna:WARNA,
    ubin:(document.querySelector('.ubin')||{}).outerHTML||''}));
  const tunggu=ms=>p.waitForTimeout(ms);
  let n=0,langkah=0;const frames=[];
  // foto: kotak sorot diukur tepat sebelum gambar diambil
  const foto=async jenis=>{await p.evaluate(j=>{document.querySelectorAll('.banner,.foot').forEach(e=>e.remove());
      if(j!=='hasil'){const t=document.querySelector('#toast');if(t)t.classList.remove('on')}},jenis);await tunggu(350);
    const kotak=await p.evaluate(()=>{const e=document.querySelector('[data-sorot]');if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}});
    const f=String(++n).padStart(2,'0')+'.png';await p.screenshot({path:path.join(dir,f)});
    frames.push({img:f,langkah,kotak:jenis==='ketuk'||jenis==='sorot'?kotak:null,jenis})};
  const lepas=()=>p.evaluate(()=>document.querySelectorAll('[data-sorot]').forEach(e=>e.removeAttribute('data-sorot')));
  // tandai: "css:<selektor>" atau teks tombol/label. Hasil {bisaKetuk} atau null.
  const tandai=async(target,dalamSheet)=>p.evaluate(([target,dalamSheet])=>{
    document.querySelectorAll('[data-sorot]').forEach(e=>e.removeAttribute('data-sorot'));
    const lihat=e=>e&&e.offsetParent!==null;let el,bisaKetuk=true;
    if(target.startsWith('css:')){const sh=document.querySelector('.sheet');el=[...document.querySelectorAll(target.slice(4))].find(e=>lihat(e)&&(!sh||sh.contains(e)))}
    else{const norm=s=>s.replace(/\s+/g,' ').trim().toLowerCase().replace(/^[+−\-⬇⬆📄📤💬]\s*/,'');const k=norm(target);
      const akar=dalamSheet?document.querySelector('.sheet'):document.querySelector('main')||document.body;if(!akar)return null;
      const klik=[...akar.querySelectorAll('button,a,select,label,.item,[data-act]')].concat(dalamSheet?[]:[...document.querySelectorAll('#tabs button,#top button')]);
      const cocok=e=>{const t=norm(e.innerText||e.getAttribute('aria-label')||'');return t&&(t===k||t.startsWith(k)||(k.length>3&&t.includes(k)))};
      el=klik.find(e=>lihat(e)&&cocok(e)&&norm(e.innerText||'').length<k.length+25);
      if(!el){bisaKetuk=false;el=[...akar.querySelectorAll('h2,b,small,label,th,td,div,span,p')].find(e=>lihat(e)&&e.children.length<4&&cocok(e)&&(e.innerText||'').length<120)}}
    if(!el)return null;el.scrollIntoView({block:'center',behavior:'instant'});el.setAttribute('data-sorot','1');
    if(el.tagName==='SELECT'||el.tagName==='LABEL'||el.tagName==='OPTION')bisaKetuk=false;return {bisaKetuk}},[target,!!dalamSheet]);
  const isiForm=async(nilai={},akar='.sheet form')=>p.evaluate(([nilai,akar])=>{document.querySelectorAll(akar+' input, '+akar+' textarea, '+akar+' select').forEach(e=>{
      if(e.name in nilai){e.value=nilai[e.name];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return}
      if(e.tagName==='SELECT'||['hidden','file','checkbox','radio'].includes(e.type)||e.value)return;
      const lb=((e.closest('label')||{}).innerText||e.name||'').toLowerCase();
      if(e.type==='date')e.value=new Date().toISOString().slice(0,10);else if(e.type==='time')e.value='10:00';
      else if(e.dataset.rp!==undefined)e.value=/diskon|potong/.test(lb)?'0':/ongkir|kirim/.test(lb)?'10.000':/dp|dibayar|bayar/.test(lb)?'10.000':/modal|beli/.test(lb)?'15.000':'25.000';
      else if(e.type==='number')e.value=/min/.test(lb)?'5':/persen|%|untung/.test(lb)?'30':'2';else if(e.type==='tel')e.value='0812 3456 7890';
      else if(e.placeholder&&!/^0?8x+$/.test(e.placeholder))e.value=e.placeholder.replace(/^(contoh|misal|mis\.)[:,]?\s*/i,'');
      else e.value=/pelanggan|pembeli|pemesan|penyewa|penghuni|kepada|pembayar|berutang|nama$/.test(lb)?'Bu Rina':/alamat/.test(lb)?'Jl. Melati No. 5':/barang|produk|jasa|menu/.test(lb)?'Kopi Susu Aren':/kendaraan|merk/.test(lb)?'Honda Beat DN 1234 AB':/keluhan|catatan|keterangan/.test(lb)?'Ambil sore':/kamar/.test(lb)?'Kamar C1':'';e.dispatchEvent(new Event('input',{bubbles:true}))})},[nilai,akar]);
  const adaSheet=async()=>!!(await p.$('.sheet'));
  const tutupSheet=async()=>{if(!await adaSheet())return;const sim=await p.$('.sheet form button.main:not([type=button])');
    if(sim)await sim.click();else await p.click('.sheet [data-act=_tutup]');await tunggu(700);
    if(await adaSheet()){await p.click('.sheet [data-act=_tutup]');await tunggu(700)}};
  // ketuk target: foto "ketuk" (opsional), klik, isi formulir kalau muncul, foto "hasil" (opsional)
  const ketuk=async(target,{foto:f1=true,hasil=true,isi}={})=>{
    let r=null;if(await adaSheet())r=await tandai(target,true);
    if(!r){await tutupSheet();r=await tandai(target,false)}
    if(!r)return false;
    if(!r.bisaKetuk){await foto('sorot');await lepas();return true}
    if(f1)await foto('ketuk');
    await p.click('[data-sorot]',{timeout:3000}).catch(()=>{});await lepas();await tunggu(500);
    if(await p.$('.sheet form'))await isiForm(isi);
    if(!await adaSheet())await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    if(hasil)await foto('hasil');return true};
  const sorot=async target=>{let r=null;if(await adaSheet())r=await tandai(target,true);if(!r){await tutupSheet();r=await tandai(target,false)}
    if(!r)return false;await foto('sorot');await lepas();return true};
  // isi kolom tertentu (di lembar atau halaman), tanpa mengisi kolom lain
  const isi=async(nilai)=>p.evaluate(nilai=>{for(const [k,v] of Object.entries(nilai)){const e=[...document.querySelectorAll(`.sheet [name="${k}"]`)].concat([...document.querySelectorAll(`main [name="${k}"]`)]).find(x=>x.offsetParent!==null);if(!e)continue;
      if(e.type==='checkbox')e.checked=!!v;else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}},nilai);
  const kolom=async name=>sorot(`css:label:has([name="${name}"])`);
  const gulir=async(target,jenis='layar')=>{const r=await tandai(target,await adaSheet());if(!r)return false;await foto(jenis);await lepas();return true};
  const api={p,foto,ketuk,sorot,tandai,lepas,isiForm,isi,kolom,gulir,tutupSheet,tunggu,adaSheet,
    tab:async id=>{await tutupSheet();await p.click(`#tabs [data-t="${id}"]`);await tunggu(300);await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))}};
  const khusus=AKSI[slug]||{};
  if(khusus.awal)await khusus.awal(api);
  for(langkah=0;langkah<info.bantu.length;langkah++){
    if(khusus[langkah+1]){await khusus[langkah+1](api);continue}
    let dapat=false;
    for(const k of tebal(info.bantu[langkah]))if(await ketuk(k)){dapat=true;break}
    if(!dapat)await foto('layar')}
  if(!frames.length||err.length)console.log('⚠️ ',slug,err.slice(0,3).join(' | '));
  fs.writeFileSync(path.join(dir,'data.json'),JSON.stringify({slug,...info,bantu:info.bantu.map(s=>polos(s.replace(/<\/?b>/g,'**'))),frames},null,1));
  console.log('🎬',slug.padEnd(14),frames.map(f=>f.langkah+1+f.jenis[0]).join(' '));await p.close()}
await b.close()})();
