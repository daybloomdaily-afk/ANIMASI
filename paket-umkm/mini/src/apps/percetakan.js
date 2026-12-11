const APP={slug:'percetakan',judul:'Nota Percetakan & Sablon',ikon:'print',kategori:'Khusus Usaha',
ringkas:'Untuk digital printing, sablon, dan fotokopi: hitung harga banner per meter, stiker, kartu nama, lalu catat pesanan, DP, dan status.',
bantu:['Simpan <b>daftar harga</b> sekali saja: per m² (banner, stiker), per lembar, atau per box.',
  'Ketuk <b>+ Pesanan</b>, pilih produk, isi ukuran (meter) atau jumlah. Harga dihitung otomatis.',
  'Isi DP dan tanggal jadi. Ubah status: Desain → Cetak → Selesai → Diambil.',
  'Kirim nota ke WA atau buat PDF.'],
tabs:[['pesanan','Pesanan'],['harga','Daftar harga']],
ST:['Desain','Cetak','Finishing','Selesai','Diambil'],
awal:()=>({hg:[],ps:[],nomor:0}),
contoh:()=>({nomor:3,hg:[{nama:'Banner flexi 280g',cara:'m2',harga:25000},{nama:'Stiker vinyl',cara:'m2',harga:85000},{nama:'Kartu nama 1 box',cara:'pcs',harga:35000},{nama:'Print A4 warna',cara:'pcs',harga:2000},{nama:'Sablon kaos 1 warna',cara:'pcs',harga:30000}],ps:[
  {id:'a',no:1,nama:'Warung Mie Aceh',wa:'081233445566',tgl:hariIni(),jadi:tambahHari(hariIni(),1),status:'Cetak',dp:100000,items:[{nama:'Banner flexi 280g',p:3,l:1,qty:2,harga:25000},{nama:'Stiker vinyl',p:1,l:0.5,qty:1,harga:85000}],ket:'File desain dari pelanggan'},
  {id:'b',no:2,nama:'Kak Laras',wa:'081277665544',tgl:tambahHari(hariIni(),-1),jadi:hariIni(),status:'Selesai',dp:0,items:[{nama:'Kartu nama 1 box',p:'',l:'',qty:2,harga:35000}],ket:''},
  {id:'c',no:3,nama:'Karang Taruna RW 5',wa:'',tgl:tambahHari(hariIni(),-3),jadi:tambahHari(hariIni(),4),status:'Desain',dp:500000,items:[{nama:'Sablon kaos 1 warna',p:'',l:'',qty:40,harga:30000}],ket:'Logo depan, tulisan belakang'}]}),
sub:i=>{const luas=(+i.p||0)*(+i.l||0);return (luas>0?luas:1)*(+i.qty||0)*(+i.harga||0)},
tot:s=>jml(s.items||[],APP.sub),
item(s){const t=APP.tot(s);return `<button class="item" data-act="ubah" data-id="${s.id}"><div class="mid"><b>${esc(s.nama)}</b><small>#${s.no} · ${s.items.map(i=>i.nama).join(', ')}</small></div><div class="r">${rp(t)}<br><span class="tag ${s.status==='Selesai'||s.status==='Diambil'?'ok':'warn'}">${esc(s.status)}</span></div></button>`},
view(t){
  if(t==='harga')return `<form class="card" data-form="harga"><h2>Daftar harga</h2>${F.baris('hg',[{n:'nama',l:'Produk',span:1},{n:'cara',l:'Hitung per',ph:'m2 / pcs'},{n:'harga',l:'Harga',t:'uang'}],D.hg,'+ Tambah produk')}<p class="hint">"Hitung per" isi <b>m2</b> untuk harga per meter persegi, atau <b>pcs</b> untuk per lembar/buah.</p><button class="btn main wide">Simpan daftar harga</button></form>
    <div class="acts"><button class="btn" data-act="kirimHarga">💬 Kirim daftar harga</button></div>`;
  const L=D.ps.filter(s=>s.status!=='Diambil').sort((a,b)=>(a.jadi||'').localeCompare(b.jadi||'')),h=D.ps.filter(s=>s.tgl===hariIni());
  return `<div class="kpi"><div><small>Pesanan berjalan</small><b>${L.length}</b></div><div><small>Order hari ini</small><b>${rp(jml(h,APP.tot))}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Pesanan</button></div>${L.length?`<div class="list">${L.map(APP.item).join('')}</div>`:kosong('','Tidak ada pesanan berjalan.')}
  ${D.ps.length>L.length?`<h3 style="margin-top:14px">Sudah diambil</h3><div class="list">${D.ps.filter(s=>s.status==='Diambil').slice(-15).reverse().map(APP.item).join('')}</div>`:''}`},
form_(s){return `<form data-form="simpan" data-live="pc">${F.sembunyi('id',s.id)}${F.sembunyi('no',s.no)}<datalist id="dlP">${D.hg.map(h=>`<option value="${esc(h.nama)}">`).join('')}</datalist>
  <div class="g2">${F.teks('nama','Pemesan',s.nama,{req:1})}${F.wa('wa','No. WA',s.wa)}</div>
  <h3>Item cetak</h3><p class="hint">Isi panjang × lebar (meter) untuk banner/stiker. Kosongkan untuk barang per pcs.</p>
  ${F.baris('items',[{n:'nama',l:'Produk',span:1,list:'dlP'},{n:'p',l:'P (m)',t:'angka'},{n:'l',l:'L (m)',t:'angka'},{n:'qty',l:'Jumlah',t:'angka'},{n:'harga',l:'Harga',t:'uang',w:'1.4fr'}],s.items||[],'+ Tambah item')}
  <div class="g3">${F.uang('dp','DP',s.dp)}${F.tgl('jadi','Tanggal jadi',s.jadi)}${F.pilih('status','Status',APP.ST,s.status||'Desain')}</div>${F.teks('ket','Catatan',s.ket)}${F.sembunyi('tgl',s.tgl)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${s.id?`<button type="button" class="btn" data-act="wa" data-id="${s.id}">💬 Nota ke WA</button><button type="button" class="btn" data-act="pdf" data-id="${s.id}">📄 PDF</button><button type="button" class="btn bad" data-act="hapus" data-id="${s.id}">Hapus</button>`:''}</div></form>`},
live:{pc(o,form){$$('[data-rows=items] .baris',form).forEach(b=>{const n=$('input[name="items.nama"]',b),h=$('input[name="items.harga"]',b);const x=D.hg.find(y=>y.nama===n.value);if(x&&!h.value)h.value=(+x.harga).toLocaleString('id-ID')});
  const o2=bacaForm(form),t=APP.tot(o2);return `<div class="hasil">${o2.items.map(i=>row(esc(i.nama||'-')+((+i.p)*(+i.l)>0?` (${angka(i.p)}×${angka(i.l)} m)`:''),rp(APP.sub(i)))).join('')}${row('Total',rp(t))}${row('Sisa bayar',rp(t-(+o2.dp||0)),t-(+o2.dp||0)>0?'bad':'ok')}</div>`}},
teks(s){const t=APP.tot(s);return `*Nota #${s.no}* — ${namaUsaha()}\n${s.nama} · ${tglID(s.tgl)}\n\n`+s.items.map(i=>`• ${i.nama}${(+i.p)*(+i.l)>0?` ${angka(i.p)}×${angka(i.l)} m`:''} × ${angka(i.qty)} = ${rp(APP.sub(i))}`).join('\n')+`\n\n*Total: ${rp(t)}*\nDP: ${rp(s.dp)}\nSisa: ${rp(t-(+s.dp||0))}\nJadi: ${tglPanjang(s.jadi)}\n\nTerima kasih 🙏`},
act:{
  baru(){buka('Pesanan baru',APP.form_({tgl:hariIni(),jadi:tambahHari(hariIni(),2),status:'Desain',items:[]}));return false},
  ubah(el){const s=D.ps.find(x=>x.id===el.dataset.id);buka('Pesanan #'+s.no,APP.form_(s));return false},
  hapus(el){if(!tanya('Hapus pesanan ini?'))return false;D.ps=D.ps.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const s=D.ps.find(x=>x.id===el.dataset.id);kirimWA(s.wa,APP.teks(s));return false},
  pdf(el){buatPDF(APP.pdf,D.ps.find(x=>x.id===el.dataset.id));return false},
  kirimHarga(){kirimWA('',`*Daftar harga ${namaUsaha()}* 🖨️\n\n`+D.hg.map(h=>`• ${h.nama}: ${rp(h.harga)}/${h.cara==='m2'?'m²':'pcs'}`).join('\n'));return false}
},
form:{harga(o){D.hg=o.hg.map(h=>({...h,cara:/m/i.test(h.cara)?'m2':'pcs'}));toast('Disimpan')},
  simpan(o){o.dp=+o.dp||0;if(!o.id){o.id=uid();o.no=++D.nomor;o.tgl=o.tgl||hariIni();D.ps.push(o)}else{o.no=+o.no;D.ps[D.ps.findIndex(x=>x.id===o.id)]=o}toast('Disimpan')}},
pdf(logo,s){const t=APP.tot(s),sisa=t-(+s.dp||0),doc=pdfDoc('Nota');doc.kop(logo,['No. #'+s.no,tglPanjang(s.tgl)]);
  doc.kv([['Pemesan',s.nama+(s.wa?' ('+s.wa+')':'')],['Tanggal jadi',tglPanjang(s.jadi)]].concat(s.ket?[['Catatan',s.ket]]:[]));doc.gap(4);
  doc.table([{t:'Item',w:3.4},{t:'Ukuran',w:1.4,a:'c'},{t:'Jumlah',w:1,a:'r'},{t:'Harga',w:1.4,a:'r'},{t:'Subtotal',w:1.6,a:'r'}],s.items.map(i=>[i.nama,(+i.p)*(+i.l)>0?angka(i.p)+' x '+angka(i.l)+' m':'-',angka(i.qty),rp(i.harga),rp(APP.sub(i))]));
  doc.kv([['Total',rp(t),{bold:1,size:12}],['DP',rp(s.dp)],['Sisa',rp(Math.max(0,sisa)),{bold:1}]],{x:doc.W/2,w:doc.W/2-doc.M});doc.gap(4);
  doc.stempel(sisa>0?'BELUM LUNAS':'LUNAS',sisa>0?'0.77 0.17 0.17':'0.04 0.48 0.31',1);doc.gap(44);return [doc,'nota-'+s.no]}
};
