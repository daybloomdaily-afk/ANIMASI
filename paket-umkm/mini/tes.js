// Tes asap semua mini app: node tes.js [slug...]
// Buka tiap app di layar HP 360px, klik semua tab, buka & simpan item pertama, coba tombol PDF/WA, cek error & geser samping.
const {chromium}=require('playwright');const path=require('path');const http=require('http');const fs=require('fs');
const DIST=path.join(__dirname,'dist');
const srv=http.createServer((q,s)=>{let f=path.join(DIST,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'application/octet-stream'});s.end(d)})}).listen(0);
(async()=>{
  const port=srv.address().port,b=await chromium.launch();
  const urut=process.argv.slice(2).length?process.argv.slice(2):JSON.parse(fs.readFileSync(path.join(__dirname,'src/urutan.json')));
  let gagal=0;
  for(const slug of ['index',...urut]){
    const ctx=await b.newContext({viewport:{width:360,height:740},acceptDownloads:true});const p=await ctx.newPage();const err=[];
    p.on('pageerror',e=>err.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error')err.push('console: '+m.text())});
    p.on('dialog',d=>d.accept());
    await p.addInitScript(()=>{window.open=u=>{window.__dibuka=u}});
    await p.goto(`http://localhost:${port}/${slug}.html`);await p.waitForTimeout(150);
    const cek=async lbl=>{const w=await p.evaluate(()=>document.documentElement.scrollWidth);if(w>361)err.push(`geser samping ${w}px di ${lbl}`)};
    await cek('awal');
    const info={tab:0,sheet:0,pdf:0,wa:0};
    if(slug!=='index'){
      const tabs=await p.$$eval('nav.tabs button',bs=>bs.map(b=>b.dataset.t));
      for(const t of (tabs.length?tabs:[null])){
        if(t){await p.click(`nav.tabs button[data-t="${t}"]`);info.tab++}
        await cek('tab '+t);
        // buka item pertama (lembar ubah) lalu simpan
        const it=await p.$('main .item[data-act]');
        if(it){await it.click();await p.waitForTimeout(80);if(await p.$('.sheet')){info.sheet++;await cek('lembar '+t);
          const sv=await p.$('.sheet form[data-form] button.main:not([type=button])');if(sv){await sv.click();await p.waitForTimeout(80)}
          if(await p.$('.sheet'))await p.click('.sheet [data-act=_tutup]')}}
        for(const tx of ['PDF','WA','Kirim','Tagih','Sapa','Salin']){
          const bt=await p.$(`main button:has-text("${tx}")`);
          if(bt){await p.evaluate(()=>{window.__pdfTerakhir=null;window.__dibuka=null});await bt.click().catch(()=>{});await p.waitForTimeout(250);
            const r=await p.evaluate(()=>({pdf:!!window.__pdfTerakhir,wa:!!window.__dibuka}));if(r.pdf)info.pdf++;if(r.wa)info.wa++;
            if(await p.$('.sheet'))await p.click('.sheet [data-act=_tutup]').catch(()=>{})}
        }
      }
      for(const t of ['_bantu','_atur']){await p.click(`header [data-t="${t}"]`);await cek(t)}
    }
    console.log((err.length?'❌':'✅')+' '+slug.padEnd(14)+JSON.stringify(info)+(err.length?'\n   '+err.slice(0,5).join('\n   '):''));
    if(err.length)gagal++;await ctx.close();
  }
  await b.close();srv.close();process.exit(gagal?1:0);
})();
