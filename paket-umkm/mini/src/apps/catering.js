const APP={slug:'catering',judul:'Hitung Paket Catering & Hampers',ikon:'bag',kategori:'Harga & Modal',
ringkas:'Hitung harga per box nasi kotak, snack box, atau hampers: isi, kemasan, tenaga, ongkir, dan untung. Langsung jadi penawaran PDF.',
bantu:['Ketuk <b>+ Paket baru</b>. Isi komponen per box (nasi, lauk, kue, kemasan) dengan modal per box.',
  'Isi jumlah box pesanan dan biaya sekali jalan (ongkir, tenaga tambahan, sewa alat).',
  'Pilih untung yang diinginkan (%). Harga per box dan total pesanan muncul otomatis.',
  'Buat <b>PDF penawaran</b> atau kirim rinciannya ke WA pemesan.'],
awal:()=>({pk:[]}),
contoh:()=>({pk:[
  {id:'a',nama:'Nasi kotak ayam bakar',box:100,untung:30,bulat:1000,isi:[{nama:'Nasi putih',biaya:2500},{nama:'Ayam bakar',biaya:9000},{nama:'Sayur + sambal + lalapan',biaya:2500},{nama:'Kerupuk + buah',biaya:1500},{nama:'Kotak + sendok + tisu',biaya:1800}],sekali:[{nama:'Ongkir',biaya:75000},{nama:'Tenaga bantu 2 orang',biaya:200000}],pemesan:'Kantor Camat',tgl:tambahHari(hariIni(),5)},
  {id:'b',nama:'Snack box 3 kue',box:50,untung:35,bulat:500,isi:[{nama:'Risoles',biaya:1700},{nama:'Kue lumpur',biaya:1500},{nama:'Pastel',biaya:1600},{nama:'Air mineral gelas',biaya:700},{nama:'Dus snack',biaya:900}],sekali:[{nama:'Ongkir',biaya:30000}],pemesan:'',tgl:''}]}),
hit(p){const isi=jml(p.isi||[],x=>x.biaya),box=+p.box||1,sekali=jml(p.sekali||[],x=>x.biaya),modal=isi+sekali/box,
  harga=bulat(modal*(1+(+p.untung||0)/100),+p.bulat||500);return {isi,sekali,modal,harga,total:harga*box,untung:(harga-modal)*box}},
view(){return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Paket baru</button></div>
  ${D.pk.length?`<div class="list">${D.pk.map(p=>{const h=APP.hit(p);return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${angka(p.box)} box${p.pemesan?' · '+esc(p.pemesan):''}</small></div><div class="r">${rp(h.harga)}<br><small>/box</small></div></button>`}).join('')}</div>`:kosong('','Belum ada paket.')}`},
form_(p){return `<form data-form="simpan" data-live="ct">${F.sembunyi('id',p.id)}${F.teks('nama','Nama paket',p.nama,{req:1})}<div class="g2">${F.teks('pemesan','Pemesan (opsional)',p.pemesan)}${F.tgl('tgl','Tanggal acara',p.tgl)}</div>
  <h3>Isi per box (modal)</h3>${F.baris('isi',[{n:'nama',l:'Komponen',w:'1.6fr'},{n:'biaya',l:'Modal/box',t:'uang'}],p.isi||[],'+ Tambah komponen')}
  <h3>Biaya sekali jalan</h3>${F.baris('sekali',[{n:'nama',l:'Biaya',w:'1.6fr'},{n:'biaya',l:'Jumlah',t:'uang'}],p.sekali||[],'+ Tambah biaya')}
  <div class="g3">${F.angka('box','Jumlah box',p.box)}${F.angka('untung','Untung %',p.untung)}${F.pilih('bulat','Bulatkan ke',[[100,'Rp100'],[500,'Rp500'],[1000,'Rp1.000']],p.bulat||500)}</div><div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn" data-act="pdf" data-id="${p.id}">📄 PDF penawaran</button><button type="button" class="btn" data-act="wa" data-id="${p.id}">💬 Kirim ke WA</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
live:{ct(o){const h=APP.hit(o);return `<div class="hasil"><small>Harga jual per box</small><div class="besar">${rp(h.harga)}</div>${row('Modal isi per box',rp(h.isi))}${row('Biaya sekali jalan dibagi per box',rp(h.sekali/(+o.box||1)))}${row('Modal total per box',rp(h.modal))}${row('Total tagihan ('+angka(+o.box||0)+' box)',rp(h.total))}${row('Perkiraan untung',rp(h.untung),'ok')}</div>`}},
teks(p){const h=APP.hit(p);return `*Penawaran ${p.nama}*\n${namaUsaha()}\n\nIsi per box:\n`+p.isi.filter(x=>!/kotak|dus|sendok|tisu|kemasan/i.test(x.nama)).map(x=>'• '+x.nama).join('\n')+`\n\nHarga: *${rp(h.harga)}/box*\nJumlah: ${angka(p.box)} box\n*Total: ${rp(h.total)}*${p.tgl?'\nTanggal acara: '+tglPanjang(p.tgl):''}${U.bayar?'\n\nPembayaran:\n'+U.bayar:''}\n\nTerima kasih 🙏`},
act:{
  baru(){buka('Paket baru',APP.form_({box:50,untung:30,bulat:500,isi:[],sekali:[]}));return false},
  ubah(el){buka('Ubah paket',APP.form_(D.pk.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus paket ini?'))return false;D.pk=D.pk.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){kirimWA('',APP.teks(D.pk.find(x=>x.id===el.dataset.id)));return false},
  pdf(el){buatPDF(APP.pdf,D.pk.find(x=>x.id===el.dataset.id));return false}
},
form:{simpan(o){if(!o.id){o.id=uid();D.pk.push(o)}else D.pk[D.pk.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}},
pdf(logo,p){const h=APP.hit(p),doc=pdfDoc('Penawaran Harga');doc.kop(logo,[tglPanjang(hariIni()),p.pemesan?'Untuk: '+p.pemesan:''].filter(Boolean));
  doc.big(p.nama,rp(h.harga)+' / box',{kanan:angka(p.box)+' box = '+rp(h.total)});
  doc.h('Isi paket');doc.table([{t:'Isi',w:5}],p.isi.filter(x=>!/kotak|dus|sendok|tisu|kemasan/i.test(x.nama)).map(x=>[x.nama]));
  doc.kv([['Harga per box',rp(h.harga)],['Jumlah',angka(p.box)+' box'],['Total',rp(h.total),{bold:1,line:1}]].concat(p.tgl?[['Tanggal acara',tglPanjang(p.tgl)]]:[]));
  if(U.bayar){doc.h('Pembayaran');doc.p(U.bayar)}doc.p('Harga dapat berubah jika jumlah box atau isi paket berubah.',{size:8.5,color:'0.4 0.4 0.4'});
  return [doc,'penawaran-'+p.nama]}
};
