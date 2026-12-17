const APP={slug:'kasir',judul:'Kasir Simpel',ikon:'receipt',kategori:'Jualan Harian',
ringkas:'Tap produk, langsung keluar total dan kembalian. Struk rapi dengan logo usahamu: cetak ke printer struk, kirim gambar/teks ke WA, atau PDF. Ada rekap omzet harian.',
bantu:['Masuk tab <b>Produk</b>, tambahkan produk dan harganya.',
  'Di tab <b>Kasir</b>, ketuk produk yang dibeli. Ketuk lagi untuk menambah jumlah, atau pakai tombol − / +.',
  'Isi uang yang dibayar pembeli, kembalian muncul otomatis. Ketuk <b>Bayar & simpan</b>.',
  'Cetak struk ke printer struk (58/80 mm), atau kirim gambar/teks struk ke WA pembeli. Logo & nama usaha diatur di ⚙ <b>Data usaha</b>, ukuran kertas & tulisan bawah struk di <b>Atur struk</b>.',
  'Semua transaksi masuk tab <b>Riwayat</b> lengkap dengan omzet harian.'],
tabs:[['kasir','Kasir'],['riwayat','Riwayat'],['produk','Produk']],
awal:()=>({produk:[],trx:[],nomor:0}),
contoh(){const P=[['Nasi Goreng',15000,'Makanan'],['Mie Goreng',14000,'Makanan'],['Ayam Geprek',17000,'Makanan'],['Es Teh',4000,'Minuman'],['Es Jeruk',6000,'Minuman'],['Kopi Hitam',5000,'Minuman'],['Kerupuk',2000,'Lainnya']].map((p,i)=>({id:'k'+i,nama:p[0],harga:p[1],kat:p[2]}));
  const trx=[];let no=0;for(let d=6;d>=0;d--){const n=3+((d*7)%5);for(let i=0;i<n;i++){const a=P[(d+i)%3],b=P[3+(i%3)],items=[{n:a.nama,h:a.harga,q:1+(i%2)},{n:b.nama,h:b.harga,q:1+(i%2)}],total=jml(items,x=>x.h*x.q);
    trx.push({id:'t'+d+i,no:++no,tgl:tambahHari(hariIni(),-d),jam:String(9+i).padStart(2,'0')+':1'+i,items,total,bayar:bulat(total,5000),metode:i%3?'Tunai':'QRIS'})}}
  return {produk:P,trx,nomor:no}},
K:{},periode:'hari',
view(t){
  if(t==='produk'){return (D.produk.length?`<div class="list">${D.produk.map(p=>`<button class="item" data-act="ubahP" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${esc(p.kat||'')}</small></div><div class="r">${rp(p.harga)}</div></button>`).join('')}</div>`:kosong('🍽️','Belum ada produk.'))+
    `<div class="acts"><button class="btn main" data-act="baruP">+ Tambah produk</button></div>`}
  if(t==='riwayat'){const dari=APP.periode==='hari'?hariIni():APP.periode==='7'?tambahHari(hariIni(),-6):bulanIni()+'-01';
    const L=D.trx.filter(x=>x.tgl>=dari).sort((a,b)=>(b.tgl+b.jam).localeCompare(a.tgl+a.jam)),om=jml(L,x=>x.total);
    const perHari={};L.forEach(x=>perHari[x.tgl]=(perHari[x.tgl]||0)+x.total);
    return `<div class="chips">${[['hari','Hari ini'],['7','7 hari'],['bulan','Bulan ini']].map(([k,l])=>`<button class="${APP.periode===k?'on':''}" data-act="periode" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="kpi"><div class="full"><small>Omzet</small><b>${rp(om)}</b></div><div><small>Transaksi</small><b>${L.length}</b></div><div><small>Rata-rata / transaksi</small><b>${rp(L.length?om/L.length:0)}</b></div></div>
    ${APP.periode!=='hari'&&Object.keys(perHari).length>1?`<div class="card"><h2>Omzet per hari</h2>${Object.entries(perHari).sort().reverse().map(([d,v])=>row(tglID(d),rp(v))).join('')}</div>`:''}
    ${L.length?`<div class="list">${L.map(x=>`<button class="item" data-act="lihat" data-id="${x.id}"><div class="mid"><b>#${String(x.no).padStart(4,'0')} · ${esc(x.items.map(i=>i.q+'× '+i.n).join(', '))}</b><small>${tglID(x.tgl)} ${x.jam} · ${esc(x.metode)}</small></div><div class="r">${rp(x.total)}</div></button>`).join('')}</div>`:kosong('🧾','Belum ada transaksi di periode ini.')}
    <div class="acts"><button class="btn" data-act="pdfRekap">📄 PDF rekap</button></div>`}
  if(!D.produk.length)return kosong('🍽️','Tambahkan produk dulu di tab Produk.','<button class="btn main" data-act="_tab" data-t="produk">Ke tab Produk</button>');
  const isi=Object.entries(APP.K).filter(([,q])=>q>0),total=jml(isi,([id,q])=>(D.produk.find(p=>p.id===id)?.harga||0)*q);
  return `<input class="cari" type="search" data-cari placeholder="Cari produk…" aria-label="Cari produk">
  <div class="prod">${D.produk.map(p=>`<button data-act="tambah" data-id="${p.id}" data-nama="${esc(p.nama.toLowerCase())}">${APP.K[p.id]?`<i>${APP.K[p.id]}</i>`:''}<b>${esc(p.nama)}</b><small>${rp(p.harga)}</small></button>`).join('')}</div>
  <div class="card" style="margin-top:12px"><h2>Pesanan</h2>${isi.length?isi.map(([id,q])=>{const p=D.produk.find(x=>x.id===id);return p?`<div class="row"><span>${esc(p.nama)}<br><small class="mute">${rp(p.harga)}</small></span><span class="qty"><button data-act="kurang" data-id="${id}" aria-label="Kurangi">−</button><b>${q}</b><button data-act="tambah" data-id="${id}" aria-label="Tambah">+</button></span></div>`:''}).join(''):'<p class="hint">Ketuk produk di atas untuk menambah.</p>'}
  ${isi.length?`<form data-form="bayar" data-live="bayar">${F.sembunyi('total',total)}<div class="g2">${F.uang('bayar','Uang dibayar','')}${F.pilih('metode','Cara bayar',['Tunai','QRIS','Transfer','E-wallet'])}</div>
  <div class="chips">${[total,bulat(total,5000),bulat(total,10000),bulat(total,50000),100000].filter((v,i,a)=>v>=total&&a.indexOf(v)===i).slice(0,4).map(v=>`<button type="button" data-act="pas" data-v="${v}">${v===total?'Uang pas':rp(v)}</button>`).join('')}</div>
  <div data-hasil></div><div class="acts"><button class="btn main">Bayar & simpan</button><button type="button" class="btn" data-act="kosongkan">Kosongkan</button></div></form>`:''}</div>`;
},
cari(q){q=q.toLowerCase();$$('.prod button').forEach(b=>b.hidden=q&&!b.dataset.nama.includes(q))},
live:{bayar(o){const k=(+o.bayar||0)-o.total;return `<div class="hasil"><small>Total</small><div class="besar">${rp(o.total)}</div>${o.bayar?row('Kembalian',rp(k),k<0?'bad':'ok'):''}</div>`}},
struk(x){return `*${namaUsaha()}*${U.alamat?'\n'+U.alamat:''}\nNota #${String(x.no).padStart(4,'0')} · ${tglID(x.tgl)} ${x.jam}\n------------------------\n`+
  x.items.map(i=>`${i.q}× ${i.n}\n   ${rp(i.h*i.q)}`).join('\n')+`\n------------------------\n*Total: ${rp(x.total)}*\nBayar (${x.metode}): ${rp(x.bayar)}\nKembali: ${rp(x.bayar-x.total)}\n\nTerima kasih 🙏`},
lembarStruk(x,baru){buka(baru?'Transaksi tersimpan ✅':'Nota #'+String(x.no).padStart(4,'0'),`<div data-pratinjau style="text-align:center;background:var(--bg2,#0001);padding:12px;border-radius:12px"><small class="mute">Menyiapkan struk…</small></div>
  <div class="acts"><button type="button" class="btn main" data-act="cetak" data-id="${x.id}">🖨️ Cetak struk</button><button type="button" class="btn" data-act="gambar" data-id="${x.id}">🖼️ Kirim gambar struk</button><button type="button" class="btn" data-act="aturStruk">⚙ Atur struk</button></div>
  <form data-form="kirim" style="margin-top:10px">${F.sembunyi('id',x.id)}${F.wa('wa','No. WA pembeli (opsional)','')}
  <div class="acts"><button class="btn">💬 Kirim teks ke WA</button><button type="button" class="btn" data-act="pdf" data-id="${x.id}">📄 PDF</button>${baru?'':`<button type="button" class="btn bad" data-act="batal" data-id="${x.id}">Batalkan</button>`}</div></form>`);
  APP.kanvasStruk(x).then(c=>{const el=$('[data-pratinjau]');if(!el)return;const img=new Image();img.src=c.toDataURL();img.alt='Pratinjau struk';img.style.cssText='width:100%;max-width:300px;box-shadow:0 2px 14px #0003;border-radius:3px;background:#fff';el.replaceChildren(img)})},
// Struk gaya kasir toko: digambar di kanvas → sama persis untuk pratinjau, gambar WA, dan cetak
W:'212222222122222221121223121322131222122213122312132212221213221312231212112232122132122231113222123122123221223211221132221231213212223112312131311222321122321221312212322112322211212123212321232121111323131123131321112313132113132311211313231113231311112133112331132131113123113321133121313121211331231131213113213311213131311123311321331121312113312311332111314111221411431111111224111422121124121421141122141221112214112412122114122411142112142211241211221114413111241112134111111242121142121241114212124112124211411212421112421211212141214121412121111143111341131141114113114311411113411311113141114131311141411131211412211214211232',
c128(s){s=String(s).replace(/[^\x20-\x7e]/g,'');const v=[104,...[...s].map(c=>c.charCodeAt(0)-32)];let cs=104;v.slice(1).forEach((x,i)=>cs+=x*(i+1));v.push(cs%103);
  return v.map(x=>APP.W.substr(x*6,6)).join('')+'2331112'},
async kanvasStruk(x){const S=D.struk||{},W=S.kertas==='80'?576:384,k=2,pad=W>400?22:14,b80=W>400;
  const c=document.createElement('canvas');c.width=W*k;c.height=6000*k;const g=c.getContext('2d');g.scale(k,k);g.fillStyle='#fff';g.fillRect(0,0,W,6000);g.fillStyle='#000';g.textBaseline='top';
  let y=pad+4;const fon=(z,b)=>g.font=`${b?700:400} ${z}px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif`;
  const bungkus=(t,mw)=>{const out=[];String(t).split('\n').forEach(par=>{let l='';par.split(' ').forEach(w=>{const c2=l?l+' '+w:w;if(g.measureText(c2).width>mw&&l){out.push(l);l=w}else l=c2});out.push(l)});return out};
  const tengah=(t,z,b)=>{fon(z,b);g.textAlign='center';bungkus(t,W-2*pad).forEach(l=>{g.fillText(l,W/2,y);y+=z*1.3})};
  const kk=(a,bb,z,b)=>{fon(z,b);g.textAlign='right';const wb=g.measureText(bb).width;g.fillText(bb,W-pad,y);g.textAlign='left';const L=bungkus(a,W-2*pad-wb-12);L.forEach((l,i)=>{g.fillText(l,pad,y);y+=z*1.32});};
  const garis=(putus=1,tebal=1.4)=>{y+=3;g.save();g.lineWidth=tebal;if(putus)g.setLineDash([5,4]);g.beginPath();g.moveTo(pad,y);g.lineTo(W-pad,y);g.stroke();g.restore();y+=9};
  if(S.logo!==false&&U.logo){try{const im=new Image();im.src=U.logo;await im.decode();const s=Math.min(84/im.height,(W*.5)/im.width),w=im.width*s,h=im.height*s;g.filter='grayscale(1) contrast(1.15)';g.drawImage(im,(W-w)/2,y,w,h);g.filter='none';y+=h+10}catch(e){}}
  tengah(namaUsaha().toUpperCase(),b80?28:23,1);y+=2;
  if(U.alamat)tengah(U.alamat,b80?16:14);if(U.telp)tengah('Telp/WA '+U.telp,b80?16:14);
  garis();const z=b80?17:15;
  kk('No. Nota','#'+String(x.no).padStart(4,'0'),z);kk('Tanggal',tglID(x.tgl)+' '+x.jam,z);
  garis();
  x.items.forEach(i=>{fon(z,1);g.textAlign='left';bungkus(i.n,W-2*pad).forEach(l=>{g.fillText(l,pad,y);y+=z*1.3});kk('   '+i.q+' x '+rp(i.h),rp(i.h*i.q),z);y+=2});
  garis();const qty=jml(x.items,i=>i.q);
  kk('Subtotal ('+qty+' item)',rp(x.total),z);
  garis(0,2);kk('TOTAL',rp(x.total),b80?28:24,1);y+=2;
  kk('Bayar ('+x.metode+')',rp(x.bayar),z);kk('Kembali',rp(Math.max(0,x.bayar-x.total)),z);
  garis();y+=4;tengah('TERIMA KASIH',b80?20:17,1);
  tengah(S.kaki||'Simpan struk ini sebagai bukti pembayaran yang sah.',b80?15:13);
  if(S.barcode!==false){y+=10;const kode=String(x.no).padStart(6,'0')+x.tgl.replace(/-/g,'').slice(2),pola=APP.c128(kode),mod=[...pola].reduce((a,b)=>a+ +b,0),u=Math.max(1,Math.min(2.2,(W*.72)/mod));let bx=(W-mod*u)/2;
    [...pola].forEach((m,i)=>{if(i%2===0)g.fillRect(bx,y,m*u,b80?56:48);bx+=m*u});y+=(b80?56:48)+4;tengah(kode,b80?14:12)}
  y+=pad+6;const o=document.createElement('canvas');o.width=W*k;o.height=Math.ceil(y*k);o.getContext('2d').drawImage(c,0,0);return o},
async cetak(x){toast('Menyiapkan cetak…');const c=await APP.kanvasStruk(x),mm=(D.struk||{}).kertas==='80'?72:48;
  const box=document.createElement('div');box.id='cetakStruk';box.innerHTML=`<style>#cetakStruk{display:none}@media print{html,body{background:#fff!important}body>*:not(#cetakStruk){display:none!important}#cetakStruk{display:block}@page{margin:0}#cetakStruk img{width:${mm}mm;display:block;margin:0 auto}}</style><img src="${c.toDataURL()}" alt="">`;
  document.body.append(box);await box.querySelector('img').decode();const hapus=()=>{box.remove();removeEventListener('afterprint',hapus)};addEventListener('afterprint',hapus);setTimeout(()=>window.print(),50)},
async gambar(x){const c=await APP.kanvasStruk(x),b=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([b],'struk-'+String(x.no).padStart(4,'0')+'.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Struk #'+x.no});return}catch(e){if(e.name==='AbortError')return}}
  unduh(f.name,f);toast('Gambar struk tersimpan di Download.')},
act:{
  tambah(el){const id=el.dataset.id;APP.K[id]=(APP.K[id]||0)+1;return true},
  kurang(el){const id=el.dataset.id;APP.K[id]=Math.max(0,(APP.K[id]||0)-1);return true},
  kosongkan(){APP.K={}},
  pas(el){const i=el.closest('form').bayar;i.value=(+el.dataset.v).toLocaleString('id-ID');hitungLive(el.closest('form'));return false},
  periode(el){APP.periode=el.dataset.p},
  lihat(el){APP.lembarStruk(D.trx.find(x=>x.id===el.dataset.id));return false},
  batal(el){if(!tanya('Batalkan & hapus transaksi ini?'))return false;D.trx=D.trx.filter(x=>x.id!==el.dataset.id);tutup();toast('Transaksi dibatalkan')},
  pdf(el){buatPDF(APP.pdfNota,D.trx.find(x=>x.id===el.dataset.id));return false},
  cetak(el){APP.cetak(D.trx.find(x=>x.id===el.dataset.id));return false},
  gambar(el){APP.gambar(D.trx.find(x=>x.id===el.dataset.id));return false},
  aturStruk(){const S=D.struk||{};buka('Atur struk',`<form data-form="aturStruk">${F.pilih('kertas','Ukuran kertas printer',[['58','58 mm (printer kecil / Bluetooth)'],['80','80 mm (printer kasir besar)']],S.kertas||'58')}
    ${F.area('kaki','Tulisan di bawah struk',S.kaki||'',{ph:'Contoh: Barang yang sudah dibeli tidak dapat ditukar. IG @warungbusri · WiFi: busri123'})}
    ${F.cek('logo','Tampilkan logo usaha',S.logo!==false)}${F.cek('barcode','Tampilkan barcode nomor nota',S.barcode!==false)}
    <p class="hint">Logo, nama, alamat & no. WA usaha diatur di ⚙ <b>Data usaha</b> (pojok kanan atas).<br>Cetak lewat HP Android + printer Bluetooth: pasang aplikasi <b>RawBT</b> dari Play Store, lalu pilih RawBT saat mencetak atau saat membagikan gambar struk.</p>
    <div class="acts"><button class="btn main">Simpan</button></div></form>`);return false},
  pdfRekap(){buatPDF(APP.pdfRekap);return false},
  baruP(){buka('Produk baru',APP.formP({}));return false},
  ubahP(el){buka('Ubah produk',APP.formP(D.produk.find(p=>p.id===el.dataset.id)));return false},
  hapusP(el){if(!tanya('Hapus produk ini?'))return false;D.produk=D.produk.filter(p=>p.id!==el.dataset.id);tutup()}
},
formP(p){return `<form data-form="produk">${F.sembunyi('id',p.id)}${F.teks('nama','Nama produk',p.nama,{req:1})}<div class="g2">${F.uang('harga','Harga jual',p.harga,{req:1})}${F.teks('kat','Kategori',p.kat,{ph:'Makanan'})}</div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn bad" data-act="hapusP" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
form:{
  produk(o){if(!o.id){o.id=uid();D.produk.push(o)}else D.produk[D.produk.findIndex(p=>p.id===o.id)]=o;toast('Produk disimpan')},
  bayar(o){const items=Object.entries(APP.K).filter(([,q])=>q>0).map(([id,q])=>{const p=D.produk.find(x=>x.id===id);return {n:p.nama,h:p.harga,q}});
    const total=jml(items,i=>i.h*i.q),bayar=o.bayar||total;if(bayar<total&&!tanya('Uang dibayar kurang dari total. Tetap simpan?'))return false;
    const x={id:uid(),no:++D.nomor,tgl:hariIni(),jam:jamKini(),items,total,bayar,metode:o.metode};D.trx.push(x);APP.K={};simpan();render();APP.lembarStruk(x,true);return false},
  kirim(o){const x=D.trx.find(t=>t.id===o.id);kirimWA(o.wa,APP.struk(x));return false},
  aturStruk(o){D.struk=o;toast('Pengaturan struk disimpan')}
},
pdfNota(logo,x){const doc=pdfDoc('Nota');doc.kop(logo,['No. #'+String(x.no).padStart(4,'0'),tglPanjang(x.tgl)+' '+x.jam]);
  doc.table([{t:'Produk',w:4},{t:'Jml',w:.8,a:'r'},{t:'Harga',w:1.5,a:'r'},{t:'Subtotal',w:1.6,a:'r'}],x.items.map(i=>[i.n,i.q,rp(i.h),rp(i.h*i.q)]));
  doc.kv([['Total',rp(x.total),{bold:1,size:12}],['Dibayar ('+x.metode+')',rp(x.bayar)],['Kembalian',rp(x.bayar-x.total)]],{x:doc.W/2,w:doc.W/2-doc.M});doc.gap(10);doc.p('Terima kasih atas kunjungan Anda.',{color:'0.4 0.4 0.4'});
  return [doc,'nota-'+x.no]},
pdfRekap(logo){const dari=APP.periode==='hari'?hariIni():APP.periode==='7'?tambahHari(hariIni(),-6):bulanIni()+'-01',L=D.trx.filter(x=>x.tgl>=dari).sort((a,b)=>(a.tgl+a.jam).localeCompare(b.tgl+b.jam));
  const doc=pdfDoc('Rekap Penjualan');doc.kop(logo,[tglID(dari)+' s/d '+tglID(hariIni())]);doc.big('Total omzet',rp(jml(L,x=>x.total)),{kanan:L.length+' transaksi'});
  const per={};L.forEach(x=>x.items.forEach(i=>{per[i.n]=per[i.n]||{q:0,v:0};per[i.n].q+=i.q;per[i.n].v+=i.h*i.q}));
  doc.h('Produk terjual');doc.table([{t:'Produk',w:4},{t:'Terjual',w:1,a:'r'},{t:'Omzet',w:1.6,a:'r'}],Object.entries(per).sort((a,b)=>b[1].v-a[1].v).map(([n,v])=>[n,v.q,rp(v.v)]));
  doc.h('Daftar transaksi');doc.table([{t:'No',w:.8},{t:'Waktu',w:1.8},{t:'Isi',w:4},{t:'Bayar',w:1.1},{t:'Total',w:1.4,a:'r'}],L.map(x=>['#'+x.no,tglID(x.tgl)+' '+x.jam,x.items.map(i=>i.q+'x '+i.n).join(', '),x.metode,rp(x.total)]),{size:8.5});
  return [doc,'rekap-penjualan']}
};
