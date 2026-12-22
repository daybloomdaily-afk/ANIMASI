// ===== Kerangka bersama Mini Apps UMKM =====
// Tiap aplikasi mendefinisikan objek APP (lihat src/apps/*.js). File ini memberi:
// penyimpanan, formulir, lembar (sheet), PDF, WA, pengaturan usaha, bantuan, cadangan.
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{if(typeof v==='number')return isFinite(v)?v:0;let s=String(v??'').trim();if(!s)return 0;s=s.replace(/[^\d,.\-]/g,'');
  if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)||/,\d+$/.test(s))s=s.replace(/\./g,'').replace(',','.');return parseFloat(s)||0};
const rp=n=>{n=Math.round(+n||0);return (n<0?'-Rp':'Rp')+Math.abs(n).toLocaleString('id-ID')};
const angka=(n,d=2)=>(+n||0).toLocaleString('id-ID',{maximumFractionDigits:d});
const persen=n=>angka(n,1)+'%';
const bulat=(n,ke=500)=>Math.ceil((+n||0)/ke)*ke;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const jml=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
// tanggal (format YYYY-MM-DD, waktu lokal)
const isoTgl=d=>{d=new Date(d);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const hariIni=()=>isoTgl(new Date());
const keTgl=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const tambahHari=(s,n)=>{const d=keTgl(s);d.setDate(d.getDate()+n);return isoTgl(d)};
const selisihHari=(a,b)=>Math.round((keTgl(b)-keTgl(a))/864e5); // b - a
const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const BLN_P=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const tglID=s=>{if(!s)return '-';const d=keTgl(s);return d.getDate()+' '+BLN[d.getMonth()]+' '+d.getFullYear()};
const tglPanjang=s=>{if(!s)return '-';const d=keTgl(s);return d.getDate()+' '+BLN_P[d.getMonth()]+' '+d.getFullYear()};
const bulanIni=()=>hariIni().slice(0,7);
const namaBulan=ym=>{const [y,m]=ym.split('-').map(Number);return BLN_P[m-1]+' '+y};
const jamKini=()=>new Date().toTimeString().slice(0,5);
const kapan=s=>{const n=selisihHari(hariIni(),s);return n===0?'hari ini':n===1?'besok':n===-1?'kemarin':n>0?n+' hari lagi':(-n)+' hari lalu'};

// ===== penyimpanan =====
const KUNCI='mini:'+APP.slug;
let D,U;
function muat(){
  try{D=JSON.parse(localStorage.getItem(KUNCI))}catch(e){D=null}
  if(!D||typeof D!=='object'){D=APP.contoh?{...APP.contoh(),_contoh:true}:APP.awal()}
  D={...APP.awal(),...D};
  try{U=JSON.parse(localStorage.getItem('mini:usaha'))||{}}catch(e){U={}}
}
function simpan(){try{localStorage.setItem(KUNCI,JSON.stringify(D))}catch(e){toast('Memori HP penuh. Hapus foto/data lama.')}}
function simpanUsaha(){try{localStorage.setItem('mini:usaha',JSON.stringify(U))}catch(e){toast('Gagal menyimpan (memori penuh)')}}
const namaUsaha=()=>U.nama||MEREK.nama;
const WARNA=(APP_WARNA[APP.slug]||[MEREK.warna])[0]; // warna khas aplikasi ini

// ===== tampilan =====
let TAB=null,SHEET=false;
const tabs=()=>APP.tabs||[['utama',APP.judul]];
const JUDUL_KHUSUS={_atur:'Pengaturan',_bantu:'Cara pakai',_ai:'Asisten AI'};
const adaAI=()=>typeof AI_TUGAS!=='undefined'&&AI_TUGAS.length>0;
function terapTema(){const r=document.documentElement;r.classList.remove('gelap','terang');if(U.tema==='gelap'||U.tema==='terang')r.classList.add(U.tema)}
function render(){
  const t=TAB||tabs()[0][0],khusus=!!JUDUL_KHUSUS[t];
  document.documentElement.style.setProperty('--b',WARNA);terapTema();
  $('#top').innerHTML=(khusus?`<button class="ib" data-act="_tab" data-t="${esc(tabs()[0][0])}" aria-label="Kembali">${ik('back')}</button>`:(MEREK.beranda?`<a class="ib" href="${esc(MEREK.beranda)}" aria-label="Semua aplikasi">${ik('grid')}</a>`:''))+
    ubin(t==='_ai'?'sparkles':APP.ikon,t==='_ai'?'Promosi':APP.slug)+
    `<div class="ttl"><b>${esc(khusus?JUDUL_KHUSUS[t]:APP.judul)}</b><small>${esc(U.nama?U.nama:MEREK.nama)}</small></div>`+
    (adaAI()&&t!=='_ai'?`<button class="ib ai" data-act="_tab" data-t="_ai" aria-label="Asisten AI">${ik('sparkles')}<span>AI</span></button>`:'')+
    (t!=='_bantu'?`<button class="ib" data-act="_tab" data-t="_bantu" aria-label="Cara pakai">${ik('help')}</button>`:'')+(t!=='_atur'?`<button class="ib" data-act="_tab" data-t="_atur" aria-label="Pengaturan">${ik('sliders')}</button>`:'');
  const nav=$('#tabs');
  if(khusus||tabs().length<2){nav.hidden=true}else{nav.hidden=false;nav.innerHTML=tabs().map(([id,l])=>`<button class="${id===t?'on':''}" data-act="_tab" data-t="${id}">${esc(l)}</button>`).join('')}
  let h='';
  if(D._contoh&&!khusus)h+=`<div class="banner"><span>${ik('eye')} Ini <b>data contoh</b> supaya kelihatan cara kerjanya.</span><button class="btn sm main" data-act="_mulai">Mulai pakai</button></div>`;
  h+=t==='_atur'?viewAtur():t==='_bantu'?viewBantu():t==='_ai'?viewAI():APP.view(t);
  h+=`<div class="foot">${esc(MEREK.kaki)}</div>`;
  $('#isi').innerHTML=h;hiasIkon($('#isi'));
  $$('form[data-live]',$('#isi')).forEach(hitungLive);
}
function keTab(t){TAB=t;history.replaceState(history.state,'','#'+t);render();scrollTo(0,0)}

// ===== lembar (sheet) =====
function buka(judul,html){
  let ov=$('#ov');
  if(!ov){ov=document.createElement('div');ov.id='ov';ov.className='ov';document.body.appendChild(ov);
    ov.addEventListener('click',e=>{if(e.target===ov)tutup()})}
  ov.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><div class="sh"><b>${esc(judul)}</b><button class="ib" data-act="_tutup" aria-label="Tutup">${ik('close')}</button></div>${html}</div>`;
  if(!SHEET){SHEET=true;history.pushState({sheet:1},'')}
  document.body.style.overflow='hidden';
  hiasIkon(ov);$$('form[data-live]',ov).forEach(hitungLive);
}
function tutupDom(){const ov=$('#ov');if(ov)ov.remove();document.body.style.overflow=''}
function tutup(){if(!SHEET)return;SHEET=false;tutupDom();if(history.state&&history.state.sheet)history.back()}
addEventListener('popstate',()=>{if(SHEET){SHEET=false;tutupDom()}});

// ===== formulir =====
const F={
  teks:(n,l,v='',o={})=>`<label class="f"><span>${l}</span><input name="${n}" value="${esc(v)}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.req?' required':''}${o.type?` type="${o.type}"`:''}${o.im?` inputmode="${o.im}"`:''}${o.list?` list="${o.list}"`:''}></label>`,
  uang:(n,l,v='',o={})=>`<label class="f"><span>${l}</span><input name="${n}" data-rp inputmode="numeric" value="${v===''||v==null?'':esc((+v||0).toLocaleString('id-ID'))}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.req?' required':''}></label>`,
  angka:(n,l,v='',o={})=>`<label class="f"><span>${l}</span><input name="${n}" type="number" step="any" inputmode="decimal" value="${esc(v)}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.req?' required':''}${o.min!=null?` min="${o.min}"`:''}></label>`,
  tgl:(n,l,v='',o={})=>`<label class="f"><span>${l}</span><input name="${n}" type="date" value="${esc(v)}"${o.req?' required':''}></label>`,
  jam:(n,l,v='')=>`<label class="f"><span>${l}</span><input name="${n}" type="time" value="${esc(v)}"></label>`,
  wa:(n,l,v='')=>`<label class="f"><span>${l}</span><input name="${n}" type="tel" inputmode="tel" value="${esc(v)}" placeholder="08xxxxxxxxxx"></label>`,
  pilih:(n,l,opsi,v='')=>`<label class="f"><span>${l}</span><select name="${n}">${opsi.map(o=>{const [val,lab]=Array.isArray(o)?o:[o,o];return `<option value="${esc(val)}"${String(val)===String(v)?' selected':''}>${esc(lab)}</option>`}).join('')}</select></label>`,
  area:(n,l,v='',o={})=>`<label class="f"><span>${l}</span><textarea name="${n}"${o.ph?` placeholder="${esc(o.ph)}"`:''}>${esc(v)}</textarea></label>`,
  cek:(n,l,v)=>`<label class="f" style="display:flex;gap:10px;align-items:center"><input type="checkbox" name="${n}"${v?' checked':''}><span style="margin:0;color:var(--ink);font-weight:500">${l}</span></label>`,
  sembunyi:(n,v)=>`<input type="hidden" name="${n}" value="${esc(v??'')}">`,
  // daftar baris dinamis. kolom: [{n,l,t:'teks'|'uang'|'angka', w:'2fr'}]
  baris:(nama,kolom,data=[],label='+ Tambah baris')=>{
    // kolom dengan span:true memakai 1 baris penuh (taruh paling depan), sisanya berjajar di bawahnya
    const cols=kolom.filter(k=>!k.span).map(k=>k.w||'1fr').join(' ')+' 40px',adaSpan=kolom.some(k=>k.span);
    const satu=(r={})=>`<div class="baris" style="grid-template-columns:${cols}">${kolom.map(k=>{const h=(F[k.t||'teks'])(nama+'.'+k.n,k.l,r[k.n]??'',k);return k.span?`<div style="grid-column:1/-2">${h}</div>`:h}).join('')}<button type="button" class="x" data-act="_hapusBaris" aria-label="Hapus baris"${adaSpan?' style="grid-column:-2/-1;grid-row:1"':''}>✕</button></div>`;
    const isi=(data.length?data:[{}]).map(satu).join('');
    return `<div data-rows="${nama}">${isi}</div><template data-tpl="${nama}">${satu()}</template><button type="button" class="btn add sm" data-act="_baris" data-for="${nama}">${label}</button>`;
  }
};
function nilai(el){if(el.type==='checkbox')return el.checked;if(el.dataset.rp!==undefined||el.type==='number')return el.value.trim()===''?'':num(el.value);return el.value.trim()}
function bacaForm(form){
  const o={},grup=new Map();
  for(const el of form.elements){if(!el.name)continue;const v=nilai(el);
    const br=el.closest('.baris');
    if(br&&el.name.includes('.')){const [g,k]=el.name.split('.');if(!grup.has(br))grup.set(br,{g,r:{}});grup.get(br).r[k]=v}
    else o[el.name]=v}
  $$('[data-rows]',form).forEach(w=>{o[w.dataset.rows]=[]});
  for(const {g,r} of grup.values()){if(Object.values(r).some(v=>v!==''&&v!==0&&v!==false))o[g].push(r)}
  return o;
}
function hitungLive(form){const fn=APP.live&&APP.live[form.dataset.live];if(!fn)return;const box=$('[data-hasil]',form)||$('#hasil-'+form.dataset.live);if(box)box.innerHTML=fn(bacaForm(form),form)}

// ===== bantuan umum =====
let tt;function toast(m){const el=$('#toast');el.textContent=m;el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2800)}
async function salin(t){try{await navigator.clipboard.writeText(t);return true}catch(e){const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}ta.remove();return ok}}
const noWA=s=>{let d=String(s||'').replace(/\D/g,'');if(d.startsWith('0'))d='62'+d.slice(1);else if(d.startsWith('8'))d='62'+d;return d};
function kirimWA(no,teks){const u='https://wa.me/'+noWA(no)+'?text='+encodeURIComponent(teks);window.__waTerakhir=u;window.open(u,'_blank')}
async function bagikanTeks(teks,judul){if(navigator.share){try{await navigator.share({text:teks,title:judul||APP.judul});return}catch(e){if(e.name==='AbortError')return}}
  toast(await salin(teks)?'Teks disalin. Tinggal tempel.':'Tidak bisa menyalin otomatis')}
function unduh(nama,isi,tipe){const f=isi instanceof Blob?isi:new Blob([isi],{type:tipe||'application/octet-stream'});const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nama;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function kecilkanGambar(file,maks=480,q=.82){const img=new Image();img.src=URL.createObjectURL(file);await img.decode();
  const s=Math.min(1,maks/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*s)),h=Math.max(1,Math.round(img.height*s));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,w,h);c.drawImage(img,0,0,w,h);URL.revokeObjectURL(img.src);return cv.toDataURL('image/jpeg',q)}
const kosong=(ikon,teks,tombol='')=>`<div class="card kosong">${ubin(APP.ikon,APP.slug)}${teks}${tombol?`<div class="acts" style="justify-content:center">${tombol}</div>`:''}</div>`;
const row=(l,v,cls='')=>`<div class="row"><span>${l}</span><span class="${cls}">${v}</span></div>`;
const tanya=t=>confirm(t);
const salam=()=>{const h=new Date().getHours();return h<11?'pagi':h<15?'siang':h<18?'sore':'malam'};

// ===== PDF (penulis PDF mini, tanpa pustaka, jalan offline) =====
const PDFW={r:'278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584',
  b:'278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584'};
for(const k in PDFW)PDFW[k]=PDFW[k].split(',').map(Number);
const PDF_MAP={'−':'-','–':'\x96','—':'\x97','•':'\x95','×':'\xd7','’':"'",'‘':"'",'“':'"','”':'"',' ':' ',' ':' ',' ':' ','…':'...','→':'->','›':'>','≤':'<=','≥':'>='};
const pdfTxt=s=>String(s??'').replace(/[−–—•×‘’“”   …→›≤≥]/g,c=>PDF_MAP[c]).replace(/[^\x20-\x7e\x95-\x97\xa0-\xff]/gu,'').replace(/\s+$/,'');
const pdfW=(s,sz,bold)=>{const t=PDFW[bold?'b':'r'];let w=0;for(const ch of s){const c=ch.charCodeAt(0);w+=c>=32&&c<=126?t[c-32]:c===0xd7?584:c===0x97?1000:c===0x95?350:556}return w*sz/1000};
const pdfEsc=s=>s.replace(/[\\()]/g,'\\$&');
const hexRgb=h=>{h=/^#[0-9a-f]{6}$/i.test(h||'')?h:'#0f766e';return [1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255).toFixed(3)).join(' ')};
async function pdfLogo(){if(!U.logo)return null;
  try{const img=new Image();img.src=U.logo;await img.decode();
    const s=Math.min(1,240/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*s)),h=Math.max(1,Math.round(img.height*s));
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,w,h);c.drawImage(img,0,0,w,h);
    return {w,h,data:atob(cv.toDataURL('image/jpeg',.88).split(',')[1])}}catch(e){return null}}
function pdfDoc(judul,sub){
  const W=595.28,H=841.89,M=40,brand=hexRgb(WARNA);
  const pages=[];let cur,y;
  const doc={judul,W,M,isi:W-2*M,brand};
  const newPage=()=>{cur=[];pages.push(cur);y=M};
  const op=s=>cur.push(s);
  const col=(rgb,stroke)=>op(rgb+(stroke?' RG':' rg'));
  doc.text=(s,x,yy,o={})=>{s=pdfTxt(s);if(!s)return;const sz=o.size||10,w=pdfW(s,sz,o.bold);
    if(o.align==='r')x-=w;else if(o.align==='c')x-=w/2;
    col(o.color||'0.11 0.11 0.11');op(`BT /${o.bold?'F2':'F1'} ${sz} Tf ${x.toFixed(2)} ${(H-yy).toFixed(2)} Td (${pdfEsc(s)}) Tj ET`)};
  doc.rect=(x,yy,w,h,rgb)=>{col(rgb);op(`${x.toFixed(2)} ${(H-yy-h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`)};
  doc.line=(x1,yy,x2,rgb='0.85 0.85 0.83',lw=.7)=>{col(rgb,1);op(`${lw} w ${x1.toFixed(2)} ${(H-yy).toFixed(2)} m ${x2.toFixed(2)} ${(H-yy).toFixed(2)} l S`)};
  doc.wrap=(s,w,sz,bold)=>{const out=[];for(const para of String(s??'').split('\n').map(pdfTxt)){let line='';
    for(const word of para.split(' ')){const t=line?line+' '+word:word;if(pdfW(t,sz,bold)<=w||!line)line=t;else{out.push(line);line=word}}
    out.push(line)}return out};
  doc.need=h=>{if(y+h>H-M-18){newPage();return true}return false};
  doc.gap=n=>{y+=n};
  doc.y=()=>y;
  doc.kop=(logo,info=[])=>{
    let x=M;
    if(logo){const s=Math.min(46/logo.h,90/logo.w),w=logo.w*s,h=logo.h*s;doc.img={...logo};op(`q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${M} ${(H-M-h).toFixed(2)} cm /Im1 Do Q`);x=M+w+10}
    doc.text(namaUsaha(),x,y+15,{size:15,bold:1});let yy=y+29;
    [U.alamat,U.telp?'Telp/WA '+U.telp:''].filter(Boolean).forEach(t=>{doc.text(t,x,yy,{size:8.5,color:'0.4 0.4 0.4'});yy+=11});
    doc.text(judul.toUpperCase(),W-M,y+15,{size:13,bold:1,align:'r',color:brand});let ry=y+29;
    info.forEach(t=>{doc.text(t,W-M,ry,{size:8.5,align:'r',color:'0.4 0.4 0.4'});ry+=11});
    y=Math.max(yy,ry,y+50)+6;doc.rect(M,y,doc.isi,2,brand);y+=16;
    if(sub){doc.text(sub,M,y,{size:9.5,color:'0.4 0.4 0.4'});y+=14}
  };
  doc.h=s=>{doc.need(40);y+=6;doc.text(s,M,y+10,{size:11.5,bold:1});y+=18};
  doc.p=(s,o={})=>{const sz=o.size||9.5;doc.wrap(s,doc.isi,sz,o.bold).forEach(l=>{doc.need(sz*1.45);doc.text(l,M,y+sz,{...o,size:sz});y+=sz*1.45});y+=3};
  doc.kv=(rows,o={})=>{const w=o.w||doc.isi,x0=o.x||M;rows.forEach(r=>{if(!r)return;const [l,v,f={}]=r;const sz=f.size||10;doc.need(sz+10);
    if(f.bg)doc.rect(x0,y-2,w,sz+9,f.bg);
    doc.text(l,x0+(f.ind?12:4),y+sz+1,{size:sz,bold:f.bold});doc.text(v,x0+w-4,y+sz+1,{size:sz,bold:f.bold,align:'r',color:f.color});
    y+=sz+8;if(f.line)doc.line(x0,y-3,x0+w)})};
  doc.big=(l,v,o={})=>{doc.need(52);doc.rect(M,y,doc.isi,44,'0.96 0.96 0.95');doc.text(l,M+12,y+17,{size:9,color:'0.4 0.4 0.4'});
    doc.text(v,M+12,y+36,{size:17,bold:1,color:o.color});if(o.kanan)doc.text(o.kanan,W-M-12,y+28,{size:9.5,align:'r',color:'0.4 0.4 0.4'});y+=54};
  doc.table=(cols,rows,o={})=>{
    const tw=cols.reduce((a,c)=>a+c.w,0),ws=cols.map(c=>c.w/tw*doc.isi),sz=o.size||9;
    const hdr=()=>{doc.rect(M,y,doc.isi,sz+10,brand);let x=M;cols.forEach((c,i)=>{const tx=c.a==='r'?x+ws[i]-5:c.a==='c'?x+ws[i]/2:x+5;
      doc.text(c.t,tx,y+sz+3.5,{size:sz-.5,bold:1,color:'1 1 1',align:c.a});x+=ws[i]});y+=sz+10};
    doc.need(sz*3+20);hdr();
    rows.forEach((r,ri)=>{const f=r.f||{},cells=r.c||r,lines=cells.map((v,i)=>cols[i].a==='l'||!cols[i].a?doc.wrap(String(v??''),ws[i]-10,sz,f.bold):[pdfTxt(String(v??''))]);
      const h=Math.max(...lines.map(l=>l.length))*(sz*1.3)+7;
      if(doc.need(h))hdr();
      if(f.bg||(!o.polos&&ri%2))doc.rect(M,y,doc.isi,h,f.bg||'0.975 0.975 0.97');
      let x=M;lines.forEach((ls,i)=>{const c=cols[i];ls.forEach((l,j)=>{const tx=c.a==='r'?x+ws[i]-5:c.a==='c'?x+ws[i]/2:x+5;
        doc.text(l,tx,y+4+sz+j*sz*1.3,{size:sz,bold:f.bold,align:c.a,color:f.color})});x+=ws[i]});
      y+=h;doc.line(M,y,M+doc.isi)});
    y+=8};
  doc.stempel=(s,rgb,kiri)=>{op('q');col(rgb,1);const w=pdfW(s,22,1)+24;const x=kiri?M+4:W-M-w,yy=y;op(`1.6 w ${x.toFixed(2)} ${(H-yy-34).toFixed(2)} ${w.toFixed(2)} 34 re S`);op('Q');
    doc.text(s,x+w/2,yy+24,{size:22,bold:1,align:'c',color:rgb})};
  doc.ttd=(kiri,kanan)=>{doc.need(90);y+=14;const cw=doc.isi/2;[[kiri,M],[kanan,M+cw]].forEach(([t,x])=>{if(!t)return;
    doc.text(t[0],x+cw/2,y,{size:9.5,align:'c'});doc.line(x+cw/2-70,y+62,x+cw/2+70,'0.3 0.3 0.3');doc.text(t[1],x+cw/2,y+76,{size:9.5,bold:1,align:'c'})});y+=86};
  doc.bytes=()=>{
    const n=pages.length,dibuat='Dibuat '+new Date().toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' dengan '+MEREK.nama;
    pages.forEach((pg,i)=>{cur=pg;doc.line(M,H-M+2,W-M);doc.text(dibuat,M,H-M+14,{size:7.5,color:'0.5 0.5 0.5'});doc.text(`Hal. ${i+1} dari ${n}`,W-M,H-M+14,{size:7.5,align:'r',color:'0.5 0.5 0.5'})});
    const obj=[];const add=s=>{obj.push(s);return obj.length};
    const cat=add(''),pgs=add(''),f1=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),f2=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const im=doc.img?add(`<< /Type /XObject /Subtype /Image /Width ${doc.img.w} /Height ${doc.img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${doc.img.data.length} >>\nstream\n${doc.img.data}\nendstream`):0;
    const kids=pages.map(pg=>{const s=pg.join('\n');const c=add(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`);
      return add(`<< /Type /Page /Parent ${pgs} 0 R /MediaBox [0 0 ${W} ${H}] /Contents ${c} 0 R /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >>${im?` /XObject << /Im1 ${im} 0 R >>`:''} >> >>`)});
    obj[cat-1]=`<< /Type /Catalog /Pages ${pgs} 0 R >>`;obj[pgs-1]=`<< /Type /Pages /Kids [${kids.map(k=>k+' 0 R').join(' ')}] /Count ${n} >>`;
    const info=add(`<< /Title (${pdfEsc(pdfTxt(judul+' - '+namaUsaha()))}) /Producer (${pdfEsc(pdfTxt(MEREK.nama))}) >>`);
    let out='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';const off=[];
    obj.forEach((o,i)=>{off.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`});
    const xr=out.length;out+=`xref\n0 ${obj.length+1}\n0000000000 65535 f \n`+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('');
    out+=`trailer\n<< /Size ${obj.length+1} /Root ${cat} 0 R /Info ${info} 0 R >>\nstartxref\n${xr}\n%%EOF`;
    const u=new Uint8Array(out.length);for(let i=0;i<out.length;i++)u[i]=out.charCodeAt(i)&255;return u};
  newPage();return doc;
}
const namaFile=s=>String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'dokumen';
async function kirimPDF(doc,nama){
  const f=new File([doc.bytes()],`${namaFile(nama)}-${hariIni().replace(/-/g,'')}.pdf`,{type:'application/pdf'});
  window.__pdfTerakhir=f;
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:doc.judul});return}catch(e){if(e.name==='AbortError')return}}
  unduh(f.name,f);toast('PDF tersimpan di Download. Buka atau kirim ke WA dari sana.');
}
async function buatPDF(fn,...arg){toast('Membuat PDF...');try{const logo=await pdfLogo();const r=fn(logo,...arg);if(r)await kirimPDF(r[0],r[1])}catch(e){console.error(e);toast('Gagal membuat PDF')}}

// ===== halaman bawaan: pengaturan & bantuan =====
function viewAtur(){
  const tm=U.tema||'auto';
  return `<div class="card"><h2>Tampilan</h2><p class="hint">Pilih tema terang atau gelap. "Otomatis" mengikuti pengaturan HP.</p>
  <div class="seg">${[['terang','sun','Terang'],['gelap','moon','Gelap'],['auto','auto','Otomatis']].map(([v,i,l])=>`<button type="button" class="${tm===v?'on':''}" data-act="_tema" data-v="${v}">${ik(i)}${l}</button>`).join('')}</div></div>
  <div class="card"><h2>Data usaha</h2><p class="hint">Dipakai di nota, PDF, dan pesan WA. Cukup isi sekali, berlaku untuk semua aplikasi di HP ini.</p>
  <form data-form="_usaha">${F.teks('nama','Nama usaha',U.nama||'',{ph:'Contoh: Warung Bu Sri'})}${F.teks('alamat','Alamat',U.alamat||'')}${F.wa('telp','No. WA / telepon usaha',U.telp||'')}
  ${F.area('bayar','Info pembayaran (rekening / QRIS / e-wallet)',U.bayar||'',{ph:'BCA 1234567890 a.n. Sri'})}
  <label class="f"><span>Logo usaha (opsional)</span><input type="file" accept="image/*" name="_logo"></label>
  ${U.logo?`<p class="hint"><img src="${U.logo}" alt="" style="height:44px;vertical-align:middle;border-radius:8px"> <button type="button" class="btn sm" data-act="_hapusLogo">Hapus logo</button></p>`:''}
  <button class="btn main wide">Simpan data usaha</button></form></div>
  <div class="card"><h2>Data aplikasi ini</h2><p class="hint">Data tersimpan di HP ini saja, tidak dikirim ke mana pun. Buat cadangan rutin supaya aman kalau ganti HP.</p>
  <div class="acts">${D._contoh?'<button class="btn main" data-act="_mulai">Hapus contoh, mulai pakai</button>':''}<button class="btn" data-act="_cadang">⬇ Unduh cadangan</button><button class="btn" data-act="_pulih">⬆ Pulihkan dari file</button>
  ${D._contoh?'':'<button class="btn" data-act="_lihatContoh">Lihat data contoh lagi</button>'}<button class="btn bad" data-act="_hapusSemua">Hapus semua data</button></div></div>
  <div class="card"><h2>Tentang</h2><p class="hint" style="margin:0">${esc(APP.judul)} · ${esc(MEREK.nama)}<br>Jalan tanpa internet setelah dibuka sekali. Tanpa langganan.</p></div>`;
}
function dataAI(){
  const bersih=v=>{if(Array.isArray(v))return v.slice(-40).map(bersih);
    if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v)){if(k[0]==='_'||k==='id'||k==='foto'||k==='logo'||x===''||x==null)continue;if(typeof x==='string'&&x.startsWith('data:'))continue;o[k]=bersih(x)}return o}return v};
  let s=JSON.stringify(bersih(D));if(s.length>7000)s=s.slice(0,7000)+' …(dipotong)';return s}
function promptAI(i,tambah){
  const tg=i<0?null:AI_TUGAS[i];
  return `Kamu adalah konsultan bisnis berpengalaman untuk usaha kecil (UMKM) di Indonesia.\n\nUsahaku: ${U.nama||"(nama usaha belum diisi)"}${U.alamat?' ('+U.alamat+')':''}.\nAku memakai aplikasi "${APP.judul}": ${APP.ringkas}\nTanggal hari ini: ${tglPanjang(hariIni())}.\n\nBerikut data dari aplikasi itu (format JSON, tanggal YYYY-MM-DD, uang dalam Rupiah)${D._contoh?' — catatan: ini masih data contoh':''}:\n${dataAI()}\n\n`+
    (tg?`Tugas: ${tg[1]}${tambah?'\nPermintaan tambahan: '+tambah:''}`:`Pertanyaanku: ${tambah||'(tulis pertanyaanmu di sini)'}`)+
    `\n\nAturan jawaban: bahasa Indonesia sehari-hari yang mudah dipahami, langsung ke poin, pakai angka dari data di atas (jangan mengarang data yang tidak ada), dan tutup dengan 3 langkah yang bisa langsung kulakukan minggu ini.`}
APP.live=APP.live||{};APP.live._ai=o=>`<div class="pre" id="promptAI">${esc(promptAI(+o.i,o.tanya))}</div>`;
function viewAI(){
  return `<div class="card aihero"><h2>${ik('sparkles')} Asisten AI usahamu</h2><p class="hint" style="margin:0">Pilih tugas di bawah. Prompt otomatis terisi data dari aplikasi ini, tinggal salin ke <b>ChatGPT</b> atau <b>Gemini</b> gratis. Tanpa API key, tanpa biaya.</p></div>
  <div class="list">${AI_TUGAS.map((t,i)=>`<button class="item" data-act="_aiBuka" data-i="${i}" style="align-items:center"><span class="ai-ub">${ik('sparkles')}</span><div class="mid"><b>${esc(t[0])}</b><small>${esc(t[1].length>92?t[1].slice(0,90)+'…':t[1])}</small></div>${ik('arrow')}</button>`).join('')}
  <button class="item" data-act="_aiBuka" data-i="-1" style="align-items:center"><span class="ai-ub" style="background:linear-gradient(135deg,#0f766e,#06b6d4)">${ik('chat')}</span><div class="mid"><b>Tanya bebas</b><small>Tulis pertanyaanmu sendiri, data aplikasi ikut terlampir otomatis.</small></div>${ik('arrow')}</button></div>`;
}
function viewBantu(){
  return `<div class="card"><h2 style="display:flex;gap:12px;align-items:center">${ubin(APP.ikon,APP.slug)}${esc(APP.judul)}</h2><p class="hint">${esc(APP.ringkas)}</p><ol class="langkah">${APP.bantu.map(s=>`<li>${s}</li>`).join('')}</ol></div>
  <div class="card"><h2>Tips</h2><ul style="margin:0;padding-left:20px">
  <li>Pasang di layar utama HP: buka menu browser (⋮) → <b>Tambahkan ke layar utama</b>.</li>
  <li>Setelah dibuka sekali, aplikasi tetap jalan tanpa internet.</li>
  <li>Isi <b>Data usaha</b> di ⚙ supaya nama usahamu muncul di nota dan PDF.</li>
  <li>Data tersimpan di HP ini. Unduh cadangan dari ⚙ secara rutin.</li></ul></div>
  ${MEREK.wa?`<div class="card"><h2>Masih bingung?</h2><p class="hint">Tanya langsung ke admin lewat WhatsApp.</p><button class="btn main wide" data-act="_tanyaAdmin">${ik('chat')}Chat admin di WhatsApp</button></div>`:''}`;
}
const AKSI_INTI={
  _tab:el=>{keTab(el.dataset.t);return false},
  _tutup:()=>{tutup();return false},
  _baris:el=>{const f=el.closest('form'),tpl=$(`template[data-tpl="${el.dataset.for}"]`,f),w=$(`[data-rows="${el.dataset.for}"]`,f);w.insertAdjacentHTML('beforeend',tpl.innerHTML);const ins=$$('input,select',w.lastElementChild);if(ins[0])ins[0].focus();if(f.dataset.live)hitungLive(f);return false},
  _hapusBaris:el=>{const f=el.closest('form'),w=el.closest('[data-rows]');if(w.children.length>1)el.closest('.baris').remove();else $$('input',el.closest('.baris')).forEach(i=>i.value='');if(f.dataset.live)hitungLive(f);return false},
  _mulai:()=>{if(!tanya('Hapus semua data contoh dan mulai dengan data kosong?'))return false;D=APP.awal();simpan();toast('Siap! Silakan isi data usahamu.');keTab(tabs()[0][0]);return false},
  _lihatContoh:()=>{if(!tanya('Data kamu akan DIGANTI dengan data contoh. Sudah unduh cadangan?'))return false;D={...APP.awal(),...APP.contoh(),_contoh:true};simpan();keTab(tabs()[0][0]);return false},
  _hapusSemua:()=>{if(!tanya('Hapus SEMUA data aplikasi ini? Tidak bisa dibatalkan.'))return false;D=APP.awal();simpan();toast('Data dihapus');keTab(tabs()[0][0]);return false},
  _cadang:()=>{unduh(`cadangan-${APP.slug}-${hariIni()}.json`,JSON.stringify({app:APP.slug,tgl:new Date().toISOString(),data:D,usaha:U}),'application/json');toast('Cadangan diunduh. Simpan di Drive/WA supaya aman.');return false},
  _pulih:()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const j=JSON.parse(await i.files[0].text());
      if(j.app!==APP.slug||!j.data)throw 0;if(!tanya('Pulihkan cadangan tanggal '+tglID(isoTgl(j.tgl))+'? Data sekarang akan diganti.'))return;
      D={...APP.awal(),...j.data};simpan();if(j.usaha&&!U.nama){U=j.usaha;simpanUsaha()}toast('Data berhasil dipulihkan');keTab(tabs()[0][0])}catch(e){toast('File cadangan tidak cocok untuk aplikasi ini')}};i.click();return false},
  _hapusLogo:()=>{delete U.logo;simpanUsaha();return true},
  _tema:el=>{U.tema=el.dataset.v;simpanUsaha();terapTema();return true},
  _aiBuka:el=>{const i=+el.dataset.i,tg=i<0?['Tanya bebas','']:AI_TUGAS[i];
    buka(tg[0],`<form data-form="_aiF" data-live="_ai"><input type="hidden" name="i" value="${i}">${i<0?F.area('tanya','Pertanyaanmu ke AI','',{ph:'Contoh: kenapa omzet minggu ini turun? apa yang harus kulakukan?'}):`<p class="hint">${esc(tg[1])}</p>`}
    ${i<0?'':F.teks('tanya','Tambahan permintaan (opsional)','',{ph:'Contoh: jawab singkat saja / buat dalam tabel'})}<h3>Prompt siap tempel</h3><div data-hasil></div>
    <div class="acts"><button type="button" class="btn main wide" data-act="_aiSalin">${ik('copy')}Salin prompt</button><button type="button" class="btn" data-act="_aiBukaWeb" data-u="https://chatgpt.com/">${ik('external')}ChatGPT</button><button type="button" class="btn" data-act="_aiBukaWeb" data-u="https://gemini.google.com/app">${ik('external')}Gemini</button></div>
    <p class="hint" style="margin-top:12px">Gratis: cukup akun ChatGPT / Gemini biasa. Data hanya terkirim kalau kamu sendiri yang menempelkannya.</p></form>`);return false},
  _aiSalin:async()=>{const ok=await salin($('#promptAI').textContent);toast(ok?'Prompt disalin! Tempel di ChatGPT / Gemini.':'Tekan lama teks prompt lalu salin');return false},
  _aiBukaWeb:async el=>{await salin($('#promptAI').textContent);toast('Prompt disalin. Tempel di kolom chat.');window.open(el.dataset.u,'_blank');return false},
  _tanyaAdmin:()=>{kirimWA(MEREK.wa,`Halo admin ${MEREK.nama}, saya pengguna aplikasi ${APP.judul}, mau tanya: `);return false}
};
const FORM_INTI={
  _aiF:()=>false,
  _usaha:async(o,form)=>{const file=form._logo.files[0];delete o._logo;Object.assign(U,o);if(file){try{U.logo=await kecilkanGambar(file,300,.9)}catch(e){toast('Gambar logo tidak bisa dibaca')}}simpanUsaha();toast('Data usaha disimpan');render()}
};

// ===== mulai =====
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const n=el.dataset.act,fn=AKSI_INTI[n]||(APP.act&&APP.act[n]);if(!fn)return;
  e.preventDefault();
  try{const r=await fn(el,e);if(r!==false){simpan();render()}}catch(err){console.error(err);toast('Terjadi kesalahan: '+err.message)}
});
document.addEventListener('submit',async e=>{
  const form=e.target.closest('form[data-form]');if(!form)return;e.preventDefault();
  const n=form.dataset.form,fn=FORM_INTI[n]||(APP.form&&APP.form[n]);if(!fn)return;
  try{const r=await fn(bacaForm(form),form);if(r!==false&&!n.startsWith('_')){simpan();tutup();render()}}catch(err){console.error(err);toast('Terjadi kesalahan: '+err.message)}
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset&&el.dataset.rp!==undefined){const d=el.value.replace(/\D/g,'');el.value=d?(+d).toLocaleString('id-ID'):''}
  const f=el.closest&&el.closest('form[data-live]');if(f)hitungLive(f);
  if(el.dataset&&el.dataset.cari!==undefined&&APP.cari){APP.cari(el.value,el)}
});
document.addEventListener('change',e=>{const f=e.target.closest&&e.target.closest('form[data-live]');if(f)hitungLive(f)});
function mulai(){
  document.title=APP.judul+' · '+MEREK.nama;
  const mt=$('meta[name=theme-color]');if(mt)mt.content=WARNA;
  if(MEREK.logo){const l=document.createElement('link');l.rel='icon';l.href=MEREK.logo;document.head.append(l)}
  muat();
  const h=location.hash.slice(1);TAB=(h&&((JUDUL_KHUSUS[h]&&(h!=='_ai'||adaAI()))||tabs().some(t=>t[0]===h)))?h:tabs()[0][0];
  render();
  if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
