const APP={slug:'label-harga',judul:'Label Harga & Barcode',ikon:'barcode',kategori:'Jualan Harian',
ringkas:'Cetak label harga rapi untuk rak atau produk, lengkap dengan barcode. Jadi PDF A4 siap print atau dibawa ke tempat fotokopi.',
bantu:['Ketuk <b>+ Produk</b>, isi nama, harga, dan kode barang (opsional, untuk barcode).',
  'Isi <b>jumlah label</b> yang mau dicetak untuk tiap produk.',
  'Pilih ukuran label (kecil 4 kolom / sedang 3 kolom / besar 2 kolom).',
  'Ketuk <b>Buat PDF label</b>, lalu print di kertas A4 atau kertas stiker A4 dan gunting.'],
awal:()=>({pr:[],ukuran:3}),
contoh:()=>({ukuran:3,pr:[{id:'a',nama:'Minyak Goreng 1 L',harga:18500,coret:20000,kode:'MG001',qty:6},{id:'b',nama:'Gula Pasir 1 kg',harga:17000,coret:'',kode:'GP001',qty:6},{id:'c',nama:'Kopi Sachet (renceng)',harga:13000,coret:'',kode:'KS010',qty:3},{id:'d',nama:'Sabun Cuci Piring 780 ml',harga:15500,coret:17500,kode:'',qty:3}]}),
W:'212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232',
// Code 128B: lebar garis & spasi bergantian (mulai garis), sudah dicocokkan dengan pustaka barcode standar
c128(s){s=String(s).replace(/[^\x20-\x7e]/g,'');const v=[104,...[...s].map(c=>c.charCodeAt(0)-32)];let cs=104;v.slice(1).forEach((x,i)=>cs+=x*(i+1));v.push(cs%103);
  return v.map(x=>APP.W.substr(x*6,6)).join('')+'2331112'},
view(){const tot=jml(D.pr,p=>p.qty);
  return `<form class="card" data-form="atur">${F.pilih('ukuran','Ukuran label',[[4,'Kecil (4 kolom)'],[3,'Sedang (3 kolom)'],[2,'Besar (2 kolom)']],D.ukuran)}<button class="btn sm main">Simpan ukuran</button></form>
  <div class="kpi"><div><small>Produk</small><b>${D.pr.length}</b></div><div><small>Total label</small><b>${angka(tot)}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Produk</button>${tot?'<button class="btn" data-act="pdf">📄 Buat PDF label</button>':''}</div>
  ${D.pr.length?`<div class="list">${D.pr.map(p=>`<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${p.kode?'Kode '+esc(p.kode):'Tanpa barcode'}${p.coret?' · coret '+rp(p.coret):''}</small></div><div class="r">${rp(p.harga)}<br><small>${angka(p.qty)} label</small></div></button>`).join('')}</div>`:kosong('','Belum ada produk.')}`},
form_(p){return `<form data-form="simpan">${F.sembunyi('id',p.id)}${F.teks('nama','Nama produk',p.nama,{req:1})}<div class="g2">${F.uang('harga','Harga',p.harga,{req:1})}${F.uang('coret','Harga coret (opsional)',p.coret)}</div>
  <div class="g2">${F.teks('kode','Kode barang (huruf/angka)',p.kode,{ph:'MG001'})}${F.angka('qty','Jumlah label',p.qty)}</div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
act:{
  baru(){buka('Produk baru',APP.form_({qty:1}));return false},
  ubah(el){buka('Ubah produk',APP.form_(D.pr.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){D.pr=D.pr.filter(x=>x.id!==el.dataset.id);tutup()},
  pdf(){buatPDF(APP.pdf);return false}
},
form:{simpan(o){o.qty=Math.max(0,Math.round(+o.qty||0));if(!o.id){o.id=uid();D.pr.push(o)}else D.pr[D.pr.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')},atur(o){D.ukuran=+o.ukuran||3;toast('Ukuran disimpan')}},
pdf(){const doc=pdfDoc('Label Harga'),k=+D.ukuran||3,M=doc.M,lw=doc.isi/k,lh=k===4?80:k===3?98:122,besar=k===4?14:k===3?17:22,kecil=k===4?7.5:9;
  const L=[];D.pr.forEach(p=>{for(let i=0;i<(+p.qty||0);i++)L.push(p)});
  L.forEach((p,i)=>{const c=i%k;if(c===0){if(i>0)doc.gap(lh);doc.need(lh)}const x=M+c*lw,y=doc.y();
    doc.line(x,y,x+lw,'0.82 0.82 0.82',.4);doc.line(x,y+lh,x+lw,'0.82 0.82 0.82',.4);
    doc.text(namaUsaha(),x+6,y+11,{size:6.5,color:'0.45 0.45 0.45'});
    doc.wrap(p.nama,lw-12,kecil,1).slice(0,2).forEach((t,j)=>doc.text(t,x+6,y+24+j*(kecil+2),{size:kecil,bold:1}));
    const yh=y+(k===4?54:64);
    if(p.coret){const s=rp(p.coret),w=pdfW(pdfTxt(s),7.5);doc.text(s,x+lw-6,y+11,{size:7.5,align:'r',color:'0.55 0.55 0.55'});doc.line(x+lw-6-w,y+8.5,x+lw-6,'0.55 0.55 0.55',.6)}
    doc.text(rp(p.harga),x+6,yh,{size:besar,bold:1,color:doc.brand});
    if(p.kode){const w=APP.c128(p.kode),mod=[...w].reduce((a,b)=>a+ +b,0),bh=k===4?13:17,unit=Math.min(1.1,(lw-24)/mod);let bx=x+12;
      [...w].forEach((d,j)=>{const ww=+d*unit;if(j%2===0)doc.rect(bx,yh+4,ww,bh,'0 0 0');bx+=ww});doc.text(p.kode,x+12,yh+bh+11,{size:6})}});
  doc.gap(lh);return [doc,'label-harga']}
};
