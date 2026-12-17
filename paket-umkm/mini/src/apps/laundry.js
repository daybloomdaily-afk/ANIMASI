const APP={slug:'laundry',judul:'Nota Laundry',ikon:'shirt',kategori:'Khusus Usaha',
ringkas:'Nota laundry kiloan & satuan, estimasi selesai otomatis, status cucian, dan kabari pelanggan "cucian siap" lewat WA.',
bantu:['Atur daftar layanan & harga di tab <b>Layanan</b> (kiloan, satuan, express).',
  'Ketuk <b>+ Cucian masuk</b>, isi nama & WA pelanggan, pilih layanan, berat/jumlah. Total dan estimasi selesai muncul otomatis.',
  'Ubah status: Diterima → Dicuci → Siap diambil → Diambil. Saat siap, ketuk <b>Kabari siap</b> untuk kirim WA.',
  'Kirim nota ke WA pelanggan saat cucian masuk, atau buat PDF.'],
tabs:[['proses','Cucian'],['selesai','Sudah diambil'],['layanan','Layanan']],
awal:()=>({layanan:APP.layAwal(),order:[],nomor:0}),
layAwal:()=>[{id:'l1',nama:'Cuci + setrika (kiloan)',harga:7000,satuan:'kg',hari:2},{id:'l2',nama:'Cuci kering lipat (kiloan)',harga:5000,satuan:'kg',hari:2},{id:'l3',nama:'Express 1 hari (kiloan)',harga:12000,satuan:'kg',hari:1},{id:'l4',nama:'Bed cover',harga:25000,satuan:'pcs',hari:3},{id:'l5',nama:'Jas / blazer',harga:20000,satuan:'pcs',hari:3},{id:'l6',nama:'Setrika saja (kiloan)',harga:4000,satuan:'kg',hari:1}],
contoh(){const L=APP.layAwal(),o=(no,nama,wa,d,items,st,bayar)=>{const total=jml(items,i=>i.q*L.find(l=>l.id===i.l).harga),hari=Math.max(...items.map(i=>L.find(l=>l.id===i.l).hari));
  return {id:'o'+no,no,nama,wa,tgl:tambahHari(hariIni(),-d),selesai:tambahHari(hariIni(),hari-d),items:items.map(i=>{const l=L.find(x=>x.id===i.l);return {l:l.id,nama:l.nama,harga:l.harga,satuan:l.satuan,q:i.q}}),total,bayar,status:st,ket:''}};
  return {layanan:L,nomor:5,order:[o(1,'Bu Lina','081234500001',3,[{l:'l1',q:4.5}],'Diambil',31500),o(2,'Mas Fikri','081234500002',2,[{l:'l1',q:3},{l:'l4',q:1}],'Siap diambil',0),o(3,'Kak Nisa','081234500003',1,[{l:'l2',q:6.2}],'Dicuci',31000),o(4,'Pak Bayu','081234500004',0,[{l:'l3',q:2.5}],'Diterima',0),o(5,'Bu Tari','',0,[{l:'l1',q:5},{l:'l5',q:2}],'Diterima',20000)]}},
ST:['Diterima','Dicuci','Siap diambil','Diambil'],
view(t){
  if(t==='layanan')return `<form class="card" data-form="layanan"><h2>Daftar layanan</h2>${F.baris('lay',[{n:'nama',l:'Nama layanan',span:1},{n:'harga',l:'Harga',t:'uang',w:'1.4fr'},{n:'satuan',l:'Per (kg/pcs)'},{n:'hari',l:'Lama (hari)',t:'angka'}],D.layanan,'+ Tambah layanan')}<button class="btn main wide">Simpan layanan</button></form>`;
  const sel=t==='selesai',L=D.order.filter(o=>(o.status==='Diambil')===sel).sort((a,b)=>sel?b.tgl.localeCompare(a.tgl):a.selesai.localeCompare(b.selesai));
  const hari=D.order.filter(o=>o.tgl===hariIni());
  return `${sel?'':`<div class="kpi"><div><small>Masuk hari ini</small><b>${hari.length} nota</b></div><div><small>Omzet hari ini</small><b>${rp(jml(hari,o=>o.total))}</b></div><div><small>Dalam proses</small><b>${L.filter(o=>o.status!=='Siap diambil').length}</b></div><div><small>Siap diambil</small><b class="ok">${L.filter(o=>o.status==='Siap diambil').length}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Cucian masuk</button></div>`}
  ${L.length?`<div class="list">${L.map(o=>{const tl=!sel&&o.status!=='Siap diambil'&&o.selesai<hariIni(),bl=o.total-(o.bayar||0);
    return `<button class="item" data-act="ubah" data-id="${o.id}"><div class="mid"><b>#${o.no} ${esc(o.nama)}</b><small>${esc(o.items.map(i=>angka(i.q)+' '+i.satuan+' '+i.nama).join(', '))}</small><small>Selesai ${tglID(o.selesai)}${sel?'':' ('+kapan(o.selesai)+')'}</small></div><div class="r">${rp(o.total)}<br><span class="tag ${o.status==='Siap diambil'||o.status==='Diambil'?'ok':tl?'bad':'warn'}">${esc(o.status)}</span>${bl>0?'<br><small class="bad">belum bayar</small>':''}</div></button>`}).join('')}</div>`:kosong('👕',sel?'Belum ada.':'Tidak ada cucian dalam proses.')}`},
form_(o){const opsi=D.layanan.map(l=>[l.id,`${l.nama} (${rp(l.harga)}/${l.satuan})`]);
  return `<form data-form="simpan" data-live="ln">${F.sembunyi('id',o.id)}${F.sembunyi('no',o.no)}<div class="g2">${F.teks('nama','Nama pelanggan',o.nama,{req:1})}${F.wa('wa','No. WA',o.wa)}</div>
  <h3>Cucian</h3><div data-rows="items">${(o.items&&o.items.length?o.items:[{}]).map(i=>APP.barisL(opsi,i)).join('')}</div><template data-tpl="items">${APP.barisL(opsi,{})}</template><button type="button" class="btn add sm" data-act="_baris" data-for="items">+ Tambah layanan</button>
  <div class="g2">${F.tgl('tgl','Tanggal masuk',o.tgl)}${F.pilih('status','Status',APP.ST,o.status||'Diterima')}</div>
  <div class="g2">${F.uang('bayar','Sudah dibayar',o.bayar||'')}${F.tgl('selesai','Estimasi selesai (kosongkan = otomatis)',o.id?o.selesai:'')}</div>${F.teks('ket','Catatan (parfum, noda, jumlah potong)',o.ket)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${o.id?`<button type="button" class="btn" data-act="wa" data-id="${o.id}" data-j="nota">💬 Nota ke WA</button><button type="button" class="btn" data-act="wa" data-id="${o.id}" data-j="siap">📣 Kabari siap</button><button type="button" class="btn" data-act="pdf" data-id="${o.id}">📄 PDF</button><button type="button" class="btn bad" data-act="hapus" data-id="${o.id}">Hapus</button>`:''}</div></form>`},
barisL:(opsi,i)=>`<div class="baris" style="grid-template-columns:1fr 40px"><div>${F.pilih('items.l','Layanan',opsi,i.l)}${F.angka('items.q','Berat (kg) / jumlah (pcs)',i.q??'')}</div><button type="button" class="x" data-act="_hapusBaris" aria-label="Hapus">✕</button></div>`,
isi(o){return o.items.filter(i=>i.q).map(i=>{const l=D.layanan.find(x=>x.id===i.l)||{};return {l:i.l,nama:l.nama,harga:+l.harga||0,satuan:l.satuan,hari:+l.hari||1,q:+i.q}})},
live:{ln(o){const it=APP.isi(o),t=jml(it,i=>i.q*i.harga),h=it.length?Math.max(...it.map(i=>i.hari)):0;
  return `<div class="hasil"><small>Total</small><div class="besar">${rp(t)}</div>${it.length?row('Estimasi selesai',tglID(o.selesai||tambahHari(o.tgl||hariIni(),h))):''}${row('Sisa bayar',rp(t-(+o.bayar||0)),t-(+o.bayar||0)>0?'bad':'ok')}</div>`}},
teks(o,j){const bl=o.total-(o.bayar||0);
  return j==='siap'?`Halo kak ${o.nama} 😊\nCucian kakak di *${namaUsaha()}* (nota #${o.no}) sudah *SIAP DIAMBIL* ✅\n\nTotal: ${rp(o.total)}${bl>0?'\nBelum dibayar: *'+rp(bl)+'*':'\nSudah lunas 🙏'}${U.alamat?'\n\n📍 '+U.alamat:''}\n\nTerima kasih!`
  :`*NOTA LAUNDRY #${o.no}*\n${namaUsaha()}\n\nNama: ${o.nama}\nMasuk: ${tglID(o.tgl)}\nSelesai: ${tglID(o.selesai)}\n\n`+o.items.map(i=>`• ${i.nama}: ${angka(i.q)} ${i.satuan} × ${rp(i.harga)} = ${rp(i.q*i.harga)}`).join('\n')+`\n\n*Total: ${rp(o.total)}*\nDibayar: ${rp(o.bayar)}${bl>0?'\nSisa: '+rp(bl):'\nLUNAS ✅'}${o.ket?'\nCatatan: '+o.ket:''}\n\nTerima kasih 🙏`},
act:{
  baru(){buka('Cucian masuk',APP.form_({tgl:hariIni(),items:[]}));return false},
  ubah(el){const o=D.order.find(x=>x.id===el.dataset.id);buka('Nota #'+o.no,APP.form_(o));return false},
  hapus(el){if(!tanya('Hapus nota ini?'))return false;D.order=D.order.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const o=D.order.find(x=>x.id===el.dataset.id);if(el.dataset.j==='siap'&&o.status!=='Siap diambil'&&o.status!=='Diambil'){o.status='Siap diambil';simpan();render()}kirimWA(o.wa,APP.teks(o,el.dataset.j));return false},
  pdf(el){buatPDF(APP.pdf,D.order.find(x=>x.id===el.dataset.id));return false}
},
form:{
  simpan(o){const it=APP.isi(o);if(!it.length){toast('Isi berat/jumlah cucian');return false}
    const x={...o,items:it.map(({hari,...r})=>r),total:jml(it,i=>i.q*i.harga),bayar:+o.bayar||0,tgl:o.tgl||hariIni()};x.selesai=o.selesai||tambahHari(x.tgl,Math.max(...it.map(i=>i.hari)));
    if(!x.id){x.id=uid();x.no=++D.nomor;D.order.push(x)}else{x.no=+x.no;D.order[D.order.findIndex(y=>y.id===x.id)]=x}toast('Nota disimpan')},
  layanan(o){if(!o.lay.length)return false;D.layanan=o.lay.map((l,i)=>({...l,id:(D.layanan[i]&&D.layanan[i].id)||uid()}));toast('Layanan disimpan')}
},
pdf(logo,o){const bl=o.total-(o.bayar||0),doc=pdfDoc('Nota Laundry');doc.kop(logo,['No. #'+o.no,'Masuk '+tglPanjang(o.tgl),'Selesai '+tglPanjang(o.selesai)]);
  doc.kv([['Pelanggan',o.nama+(o.wa?' ('+o.wa+')':'')]]);doc.gap(4);
  doc.table([{t:'Layanan',w:4},{t:'Jumlah',w:1.2,a:'r'},{t:'Harga',w:1.4,a:'r'},{t:'Subtotal',w:1.5,a:'r'}],o.items.map(i=>[i.nama,angka(i.q)+' '+i.satuan,rp(i.harga),rp(i.q*i.harga)]));
  doc.kv([['Total',rp(o.total),{bold:1,size:12}],['Dibayar',rp(o.bayar)],['Sisa',rp(Math.max(0,bl)),{bold:1}]],{x:doc.W/2,w:doc.W/2-doc.M});
  doc.gap(4);doc.stempel(bl>0?'BELUM LUNAS':'LUNAS',bl>0?'0.77 0.17 0.17':'0.04 0.48 0.31',1);doc.gap(44);
  if(o.ket){doc.h('Catatan');doc.p(o.ket)}doc.p('Harap bawa nota ini saat mengambil cucian. Cucian yang tidak diambil lebih dari 30 hari di luar tanggung jawab kami.',{size:8.5,color:'0.4 0.4 0.4'});
  return [doc,'nota-laundry-'+o.no]}
};
