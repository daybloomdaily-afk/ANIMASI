const APP={slug:'nota',judul:'Nota & Invoice',ikon:'file',kategori:'Jualan Harian',
ringkas:'Buat nota atau invoice rapi dengan logo usaha, nomor otomatis, DP & sisa bayar. Kirim PDF atau teks ke WA.',
bantu:['Isi <b>Data usaha</b> di ⚙ (nama, alamat, logo, info rekening) supaya muncul di invoice.',
  'Ketuk <b>+ Nota baru</b>. Nomor dan tanggal terisi otomatis.',
  'Isi nama pembeli, daftar barang/jasa, diskon, ongkir, dan uang yang sudah dibayar (DP).',
  'Ketuk <b>PDF</b> untuk invoice resmi (ada stempel LUNAS / BELUM LUNAS), atau <b>WA</b> untuk kirim teks tagihan.',
  'Kalau pembeli sudah melunasi, ketuk <b>Tandai lunas</b>.'],
awal:()=>({nota:[],nomor:0,awalan:'INV'}),
contoh:()=>({awalan:'INV',nomor:3,nota:[
  {id:'n1',no:1,tgl:tambahHari(hariIni(),-12),tempo:tambahHari(hariIni(),-5),kepada:'Bu Rina',wa:'081234567890',alamat:'Jl. Melati 12',items:[{nama:'Nasi kotak ayam bakar',qty:50,harga:25000},{nama:'Air mineral gelas',qty:50,harga:1000}],diskon:50000,ongkir:0,dibayar:1250000,catatan:'Acara arisan'},
  {id:'n2',no:2,tgl:tambahHari(hariIni(),-3),tempo:tambahHari(hariIni(),4),kepada:'CV Maju Jaya',wa:'081298765432',alamat:'Ruko Sentosa B3',items:[{nama:'Snack box isi 3',qty:120,harga:12000},{nama:'Kopi + teh (termos)',qty:4,harga:75000}],diskon:0,ongkir:30000,dibayar:500000,catatan:'Rapat kantor, kirim jam 08.00'},
  {id:'n3',no:3,tgl:hariIni(),tempo:tambahHari(hariIni(),7),kepada:'Pak Doni',wa:'',alamat:'',items:[{nama:'Kue ulang tahun 22 cm',qty:1,harga:285000}],diskon:0,ongkir:15000,dibayar:150000,catatan:''}]}),
f:'semua',
hit(n){const sub=jml(n.items||[],i=>(+i.qty||0)*(+i.harga||0)),total=sub-(+n.diskon||0)+(+n.ongkir||0),sisa=total-(+n.dibayar||0);return {sub,total,sisa,lunas:sisa<=0}},
noTeks:n=>`${D.awalan||'INV'}-${String(n.no).padStart(4,'0')}`,
view(){
  const L=D.nota.slice().sort((a,b)=>b.no-a.no).filter(n=>APP.f==='semua'||(APP.f==='belum')===!APP.hit(n).lunas);
  const piutang=jml(D.nota,n=>Math.max(0,APP.hit(n).sisa)),bulan=D.nota.filter(n=>n.tgl.startsWith(bulanIni()));
  return `<div class="kpi"><div><small>Belum dibayar</small><b class="${piutang?'bad':''}">${rp(piutang)}</b></div><div><small>Nilai nota bulan ini</small><b>${rp(jml(bulan,n=>APP.hit(n).total))}</b></div></div>
  <div class="chips">${[['semua','Semua'],['belum','Belum lunas'],['lunas','Lunas']].map(([k,l])=>`<button class="${APP.f===k?'on':''}" data-act="filter" data-f="${k}">${l}</button>`).join('')}</div>
  ${L.length?`<div class="list">${L.map(n=>{const h=APP.hit(n),telat=!h.lunas&&n.tempo&&n.tempo<hariIni();return `<button class="item" data-act="ubah" data-id="${n.id}"><div class="mid"><b>${esc(n.kepada||'Tanpa nama')}</b><small>${APP.noTeks(n)} · ${tglID(n.tgl)}${!h.lunas&&n.tempo?' · jatuh tempo '+kapan(n.tempo):''}</small></div><div class="r">${rp(h.total)}<br><span class="tag ${h.lunas?'ok':telat?'bad':'warn'}">${h.lunas?'Lunas':'Sisa '+rp(h.sisa)}</span></div></button>`}).join('')}</div>`:kosong('📄','Belum ada nota.')}
  <div class="acts"><button class="btn main" data-act="baru">+ Nota baru</button></div>`;
},
form_(n){return `<form data-form="simpan" data-live="nota">${F.sembunyi('id',n.id)}${F.sembunyi('no',n.no)}
  <div class="g2">${F.tgl('tgl','Tanggal',n.tgl,{req:1})}${F.tgl('tempo','Jatuh tempo',n.tempo)}</div>
  ${F.teks('kepada','Kepada (nama pembeli)',n.kepada,{req:1})}<div class="g2">${F.wa('wa','No. WA',n.wa)}${F.teks('alamat','Alamat',n.alamat)}</div>
  <h3>Barang / jasa</h3>${F.baris('items',[{n:'nama',l:'Nama barang/jasa',span:1},{n:'qty',l:'Jumlah',t:'angka'},{n:'harga',l:'Harga satuan',t:'uang',w:'1.6fr'}],n.items,'+ Tambah barang')}
  <div class="g3">${F.uang('diskon','Diskon',n.diskon||'')}${F.uang('ongkir','Ongkir',n.ongkir||'')}${F.uang('dibayar','Sudah dibayar / DP',n.dibayar||'')}</div>
  ${F.area('catatan','Catatan',n.catatan)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${n.id?`<button type="button" class="btn" data-act="pdf" data-id="${n.id}">📄 PDF</button><button type="button" class="btn" data-act="wa" data-id="${n.id}">💬 WA</button>
  ${APP.hit(n).lunas?'':`<button type="button" class="btn" data-act="lunas" data-id="${n.id}">✅ Tandai lunas</button>`}<button type="button" class="btn" data-act="salinNota" data-id="${n.id}">Duplikat</button><button type="button" class="btn bad" data-act="hapus" data-id="${n.id}">Hapus</button>`:''}</div></form>`},
live:{nota(o){const h=APP.hit(o);return `<div class="hasil">${row('Subtotal',rp(h.sub))}${o.diskon?row('Diskon','-'+rp(o.diskon)):''}${o.ongkir?row('Ongkir',rp(o.ongkir)):''}${row('<b>Total</b>','<b>'+rp(h.total)+'</b>')}${row('Sudah dibayar',rp(o.dibayar))}${row(h.lunas?'Status':'Sisa tagihan',h.lunas?'LUNAS':rp(h.sisa),h.lunas?'ok':'bad')}</div>`}},
teks(n){const h=APP.hit(n);return `*${h.lunas?'NOTA':'INVOICE'} ${APP.noTeks(n)}*\n${namaUsaha()}\nTanggal: ${tglID(n.tgl)}\nKepada: ${n.kepada}\n\n`+n.items.map(i=>`• ${i.nama} (${angka(i.qty)} × ${rp(i.harga)}) = ${rp(i.qty*i.harga)}`).join('\n')+
  `\n\nSubtotal: ${rp(h.sub)}${n.diskon?'\nDiskon: -'+rp(n.diskon):''}${n.ongkir?'\nOngkir: '+rp(n.ongkir):''}\n*Total: ${rp(h.total)}*\nSudah dibayar: ${rp(n.dibayar)}\n`+(h.lunas?'*LUNAS* ✅':`*Sisa: ${rp(h.sisa)}*${n.tempo?'\nJatuh tempo: '+tglID(n.tempo):''}${U.bayar?'\n\nPembayaran ke:\n'+U.bayar:''}`)+'\n\nTerima kasih 🙏'},
act:{
  filter(el){APP.f=el.dataset.f},
  baru(){buka('Nota baru',APP.form_({tgl:hariIni(),tempo:tambahHari(hariIni(),7),items:[]}));return false},
  ubah(el){const n=D.nota.find(x=>x.id===el.dataset.id);buka(APP.noTeks(n),APP.form_(n));return false},
  hapus(el){if(!tanya('Hapus nota ini?'))return false;D.nota=D.nota.filter(x=>x.id!==el.dataset.id);tutup()},
  lunas(el){const n=D.nota.find(x=>x.id===el.dataset.id);n.dibayar=(+n.dibayar||0)+APP.hit(n).sisa;tutup();toast('Ditandai lunas')},
  salinNota(el){const n=D.nota.find(x=>x.id===el.dataset.id);buka('Nota baru (salinan)',APP.form_({...n,id:'',no:'',tgl:hariIni(),tempo:tambahHari(hariIni(),7),dibayar:0}));return false},
  pdf(el){buatPDF(APP.pdf,D.nota.find(x=>x.id===el.dataset.id));return false},
  wa(el){const n=D.nota.find(x=>x.id===el.dataset.id);kirimWA(n.wa,APP.teks(n));return false}
},
form:{simpan(o){if(!o.items.length){toast('Isi minimal 1 barang');return false}
  if(!o.id){o.id=uid();o.no=++D.nomor;D.nota.push(o)}else{o.no=+o.no;D.nota[D.nota.findIndex(x=>x.id===o.id)]=o}toast('Nota disimpan')}},
pdf(logo,n){const h=APP.hit(n),doc=pdfDoc(h.lunas?'Nota':'Invoice');doc.kop(logo,['No. '+APP.noTeks(n),'Tanggal '+tglPanjang(n.tgl),!h.lunas&&n.tempo?'Jatuh tempo '+tglPanjang(n.tempo):'']);
  doc.text('Kepada:',doc.M,doc.y()+10,{size:9,color:'0.4 0.4 0.4'});doc.text(n.kepada,doc.M,doc.y()+24,{size:11,bold:1});doc.gap(28);
  [n.alamat,n.wa?'WA '+n.wa:''].filter(Boolean).forEach(t=>{doc.text(t,doc.M,doc.y()+10,{size:9});doc.gap(13)});doc.gap(8);
  doc.table([{t:'Barang / jasa',w:4},{t:'Jumlah',w:1,a:'r'},{t:'Harga',w:1.5,a:'r'},{t:'Subtotal',w:1.6,a:'r'}],n.items.map(i=>[i.nama,angka(i.qty),rp(i.harga),rp(i.qty*i.harga)]));
  const y0=doc.y();doc.kv([['Subtotal',rp(h.sub)],n.diskon?['Diskon','-'+rp(n.diskon)]:null,n.ongkir?['Ongkir',rp(n.ongkir)]:null,['Total',rp(h.total),{bold:1,size:12,line:1}],['Sudah dibayar',rp(n.dibayar)],[h.lunas?'Sisa':'Sisa tagihan',rp(Math.max(0,h.sisa)),{bold:1}]],{x:doc.W/2,w:doc.W/2-doc.M});
  const y1=doc.y();doc.gap(y0-y1+6);doc.stempel(h.lunas?'LUNAS':'BELUM LUNAS',h.lunas?'0.04 0.48 0.31':'0.77 0.17 0.17',1);doc.gap(Math.max(0,y1-doc.y())+10);
  if(n.catatan){doc.h('Catatan');doc.p(n.catatan)}
  if(!h.lunas&&U.bayar){doc.h('Pembayaran');doc.p(U.bayar)}
  doc.ttd(null,['Hormat kami,',namaUsaha()]);
  return [doc,(h.lunas?'nota-':'invoice-')+APP.noTeks(n)]}
};
