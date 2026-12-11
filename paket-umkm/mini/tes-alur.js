// Tes alur: tiap app → tombol PDF/WA/bagikan di halaman & lembar, lalu buat data baru lewat tombol "baru".
// Pakai: OUT=/folder/pdf node tes-alur.js [slug...]
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const {execFileSync}=require('child_process');
const DIST=path.join(__dirname,'dist');const OUT=process.env.OUT||path.join(__dirname,'.tes-pdf');fs.mkdirSync(OUT,{recursive:true});
const EKSPOR=['kirim','kirimSatu','kirimHarga','minta','pesan','pdf','pdfSemua','pdfRekap','wa','teks','gambar','belanja','slipWA','slipPDF','kwitansi','ingat','sapa','salin','tagih','label','buka'];
(async()=>{const b=await chromium.launch();let gagal=0;const urut=process.argv.slice(2).length?process.argv.slice(2):JSON.parse(fs.readFileSync(path.join(__dirname,'src/urutan.json')));
for(const slug of urut){
  const ctx=await b.newContext({viewport:{width:360,height:740},permissions:['clipboard-read','clipboard-write']});const p=await ctx.newPage();const err=[];let nPdf=0,nWa=0,nBaru=0;
  p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error')err.push(m.text())});p.on('dialog',d=>d.accept());
  await p.addInitScript(()=>{window.open=u=>{window.__dibuka=u};Object.defineProperty(navigator,'share',{value:undefined});Object.defineProperty(navigator,'canShare',{value:undefined})});
  await p.goto('file://'+DIST+'/'+slug+'.html');await p.waitForTimeout(100);
  const ambil=async()=>{const r=await p.evaluate(async()=>{const o={wa:window.__dibuka||null,pdf:null};if(window.__pdfTerakhir){o.pdf=Array.from(new Uint8Array(await window.__pdfTerakhir.arrayBuffer()));o.nama=window.__pdfTerakhir.name}window.__dibuka=null;window.__pdfTerakhir=null;return o});
    if(r.wa){nWa++;if(!/^https:\/\/wa\.me\/\d*\?text=./.test(r.wa)&&!/^https:\/\/(chatgpt|gemini)/.test(r.wa))err.push('link WA aneh: '+r.wa.slice(0,60))}
    if(r.pdf){nPdf++;const f=path.join(OUT,slug+'-'+nPdf+'.pdf');fs.writeFileSync(f,Buffer.from(r.pdf));try{execFileSync('pdfinfo',[f],{stdio:'pipe'})}catch(e){err.push('PDF rusak: '+r.nama)}}};
  const klikEkspor=async scope=>{for(const a of EKSPOR){const bs=await p.$$(`${scope} [data-act="${a}"]`);for(const bt of bs.slice(0,2)){if(!await bt.isVisible())continue;await bt.click();await p.waitForTimeout(350);await ambil();
      if(scope==='main'&&await p.$('.sheet'))await p.click('.sheet [data-act=_tutup]')}}};
  const tabs=await p.$$eval('nav.tabs button',bs=>bs.map(b=>b.dataset.t));
  for(const t of (tabs.length?tabs:[null])){
    if(t)await p.click(`nav.tabs [data-t="${t}"]`);
    await klikEkspor('main');
    const n=await p.$$eval('main .item[data-act]',x=>x.length);
    for(let i=0;i<Math.min(n,2);i++){const its=await p.$$('main .item[data-act]');await its[i].click();await p.waitForTimeout(100);if(await p.$('.sheet')){await klikEkspor('.sheet');if(await p.$('.sheet'))await p.click('.sheet [data-act=_tutup]')}}
    const baru=await p.$('main [data-act^="baru"]');
    if(baru){const sebelum=await p.evaluate(s=>localStorage.getItem('mini:'+s),slug);await baru.click();await p.waitForTimeout(100);
      if(await p.$('.sheet form')){await p.$$eval('.sheet form input, .sheet form textarea',els=>els.forEach(e=>{if(e.type==='hidden'||e.type==='file'||e.type==='checkbox'||e.type==='radio')return;if(e.value)return;
          if(e.type==='date')e.value=new Date().toISOString().slice(0,10);else if(e.type==='time')e.value='10:00';else if(e.type==='number'||e.dataset.rp!==undefined)e.value='12000';else if(e.type==='tel')e.value='081234567890';else e.value='Tes '+e.name}));
        await p.click('.sheet form button.main:not([type=button])');await p.waitForTimeout(150);
        const sesudah=await p.evaluate(s=>localStorage.getItem('mini:'+s),slug);if(sesudah!==sebelum)nBaru++;else err.push('data baru tidak tersimpan di tab '+t);
        if(await p.$('.sheet'))await p.click('.sheet [data-act=_tutup]')}}
  }
  await p.click('header [data-t=_atur]');await p.fill('input[name=nama]','Warung Tes');await p.click('form[data-form=_usaha] button.main');await p.waitForTimeout(100);
  if(!(await p.textContent('header')).includes('Warung Tes'))err.push('data usaha tidak tampil di header');
  await p.click('[data-act=_mulai]');await p.waitForTimeout(100);
  const w=await p.evaluate(()=>document.documentElement.scrollWidth);if(w>361)err.push('geser samping '+w);
  console.log((err.length?'❌':'✅')+' '+slug.padEnd(13)+` pdf:${nPdf} wa/link:${nWa} baru:${nBaru}`+(err.length?'\n   '+[...new Set(err)].slice(0,6).join('\n   '):''));if(err.length)gagal++;await ctx.close()}
await b.close();process.exit(gagal?1:0)})();
