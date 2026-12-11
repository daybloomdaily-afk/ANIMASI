const APP={slug:'hpp',judul:'Hitung HPP & Harga Jual',ikon:'calc',kategori:'Harga & Modal',
ringkas:'Hitung modal asli per produk dari resep/bahan, lalu dapat saran harga jual yang tetap untung.',
bantu:['Ketuk <b>+ Tambah produk</b>. Isi nama produk dan jumlah hasil jadi (misal 1 adonan jadi 40 pcs).',
  'Isi bahan: <b>harga beli</b>, <b>isi kemasan yang dibeli</b> (misal 1000 gram), dan <b>yang dipakai</b> untuk 1 adonan (misal 250 gram).',
  'Tambahkan biaya lain (gas, listrik, tenaga) per adonan dan biaya kemasan per pcs.',
  'Atur <b>untung yang diinginkan</b>. Aplikasi menghitung modal per pcs dan saran harga jual (dibulatkan).',
  'Ketuk <b>PDF</b> untuk menyimpan atau mengirim rincian HPP.'],
awal:()=>({produk:[]}),
contoh:()=>({produk:[
  {id:'p1',nama:'Risoles Mayo',hasil:40,satuan:'pcs',kemasan:300,margin:40,bulat:500,
   bahan:[{nama:'Tepung terigu (gram)',harga:14000,beli:1000,pakai:500},{nama:'Telur (butir)',harga:30000,beli:16,pakai:4},{nama:'Susu cair (ml)',harga:21000,beli:1000,pakai:600},{nama:'Smoked beef (lembar)',harga:42000,beli:40,pakai:20},{nama:'Mayones (gram)',harga:38000,beli:1000,pakai:400},{nama:'Tepung roti (gram)',harga:12000,beli:500,pakai:300},{nama:'Minyak goreng (ml)',harga:19000,beli:1000,pakai:700}],
   lain:[{nama:'Gas',biaya:5000},{nama:'Tenaga',biaya:20000}]},
  {id:'p2',nama:'Es Kopi Susu Gula Aren',hasil:1,satuan:'gelas',kemasan:1500,margin:55,bulat:1000,
   bahan:[{nama:'Kopi bubuk (gram)',harga:120000,beli:1000,pakai:18},{nama:'Susu UHT (ml)',harga:19000,beli:1000,pakai:150},{nama:'Gula aren cair (ml)',harga:35000,beli:1000,pakai:30},{nama:'Es batu (kantong)',harga:5000,beli:10,pakai:1}],
   lain:[]}]}),
hitung(p){
  const bahan=jml(p.bahan||[],b=>b.beli?b.harga/b.beli*b.pakai:0),lain=jml(p.lain||[],x=>x.biaya),hasil=Math.max(1,+p.hasil||1);
  const modal=(bahan+lain)/hasil+(+p.kemasan||0),m=Math.min(95,Math.max(0,+p.margin||0));
  const saran=bulat(modal/(1-m/100),+p.bulat||500),jual=+p.hargaJual||saran;
  return {bahan,lain,hasil,modal,saran,jual,untung:jual-modal,pct:jual?(jual-modal)/jual*100:0}
},
view(){
  if(!D.produk.length)return kosong('🧮','Belum ada produk. Tambahkan produk pertamamu.','<button class="btn main" data-act="baru">+ Tambah produk</button>');
  return `<div class="list">${D.produk.map(p=>{const h=APP.hitung(p);return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>Modal ${rp(h.modal)}/${esc(p.satuan||'pcs')} · Untung ${rp(h.untung)} (${persen(h.pct)})</small></div><div class="r">${rp(h.jual)}<small>harga jual</small></div></button>`}).join('')}</div>
  <div class="acts"><button class="btn main" data-act="baru">+ Tambah produk</button><button class="btn" data-act="pdfSemua">📄 PDF daftar harga</button></div>`;
},
form_(p){
  return `<form data-form="simpan" data-live="hpp">${F.sembunyi('id',p.id)}
  ${F.teks('nama','Nama produk',p.nama,{req:1,ph:'Contoh: Risoles Mayo'})}
  <div class="g2">${F.angka('hasil','1 adonan jadi berapa?',p.hasil??1,{min:1})}${F.teks('satuan','Satuan hasil',p.satuan||'pcs')}</div>
  <h3>Bahan (untuk 1 adonan)</h3><p class="hint">Tulis satuan di nama bahan, misal "Terigu (gram)".</p>
  ${F.baris('bahan',[{n:'nama',l:'Nama bahan',span:1},{n:'harga',l:'Harga beli',t:'uang',w:'1.3fr'},{n:'beli',l:'Isi beli',t:'angka'},{n:'pakai',l:'Dipakai',t:'angka'}],p.bahan,'+ Tambah bahan')}
  <h3>Biaya lain per adonan</h3>
  ${F.baris('lain',[{n:'nama',l:'Biaya',w:'1.4fr'},{n:'biaya',l:'Jumlah',t:'uang'}],p.lain,'+ Tambah biaya')}
  <div class="g2">${F.uang('kemasan','Kemasan per '+esc(p.satuan||'pcs'),p.kemasan??0)}${F.angka('margin','Untung diinginkan (%)',p.margin??40)}</div>
  <div class="g2">${F.pilih('bulat','Bulatkan harga ke',[[100,'Rp100'],[500,'Rp500'],[1000,'Rp1.000']],p.bulat||500)}${F.uang('hargaJual','Harga jual sendiri (opsional)',p.hargaJual||'')}</div>
  <div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn" data-act="pdf" data-id="${p.id}">📄 PDF</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`;
},
live:{hpp(o){const h=APP.hitung(o);
  return `<div class="hasil"><small>Modal (HPP) per ${esc(o.satuan||'pcs')}</small><div class="besar">${rp(h.modal)}</div>
  ${row('Total bahan per adonan',rp(h.bahan))}${row('Biaya lain per adonan',rp(h.lain))}${row('Saran harga jual',rp(h.saran))}
  ${row('Harga jual dipakai',rp(h.jual))}${row('Untung per '+esc(o.satuan||'pcs'),rp(h.untung)+' ('+persen(h.pct)+')',h.untung<0?'bad':h.pct<20?'warn':'ok')}
  ${row('Untung per adonan',rp(h.untung*h.hasil))}</div>`}},
act:{
  baru(){buka('Produk baru',APP.form_({bahan:[],lain:[]}));return false},
  ubah(el){const p=D.produk.find(x=>x.id===el.dataset.id);buka('Ubah produk',APP.form_(p));return false},
  hapus(el){if(!tanya('Hapus produk ini?'))return false;D.produk=D.produk.filter(x=>x.id!==el.dataset.id);tutup()},
  pdf(el){const p=D.produk.find(x=>x.id===el.dataset.id);buatPDF(APP.pdf1,p);return false},
  pdfSemua(){buatPDF(APP.pdfAll);return false}
},
form:{simpan(o){const p={...o,hargaJual:o.hargaJual||0};if(!p.id){p.id=uid();D.produk.push(p)}else{const i=D.produk.findIndex(x=>x.id===p.id);D.produk[i]=p}toast('Produk disimpan')}},
pdf1(logo,p){const h=APP.hitung(p),doc=pdfDoc('Rincian HPP');doc.kop(logo,[tglPanjang(hariIni())]);
  doc.h(p.nama+' (1 adonan = '+angka(h.hasil)+' '+(p.satuan||'pcs')+')');
  doc.table([{t:'Bahan',w:3},{t:'Harga beli',w:1.4,a:'r'},{t:'Isi beli',w:1,a:'r'},{t:'Dipakai',w:1,a:'r'},{t:'Biaya',w:1.4,a:'r'}],
    (p.bahan||[]).map(b=>[b.nama,rp(b.harga),angka(b.beli),angka(b.pakai),rp(b.beli?b.harga/b.beli*b.pakai:0)]));
  if((p.lain||[]).length)doc.table([{t:'Biaya lain',w:4},{t:'Jumlah',w:1.4,a:'r'}],p.lain.map(x=>[x.nama,rp(x.biaya)]));
  doc.kv([['Total bahan',rp(h.bahan)],['Biaya lain',rp(h.lain)],['Kemasan per '+(p.satuan||'pcs'),rp(p.kemasan)],['Modal (HPP) per '+(p.satuan||'pcs'),rp(h.modal),{bold:1,line:1}],['Harga jual',rp(h.jual),{bold:1}],['Untung per '+(p.satuan||'pcs'),rp(h.untung)+' ('+persen(h.pct)+')',{bold:1}]]);
  return [doc,'hpp-'+p.nama]},
pdfAll(logo){const doc=pdfDoc('Daftar HPP & Harga');doc.kop(logo,[tglPanjang(hariIni())]);
  doc.table([{t:'Produk',w:3},{t:'Modal',w:1.3,a:'r'},{t:'Harga jual',w:1.3,a:'r'},{t:'Untung',w:1.3,a:'r'},{t:'%',w:.8,a:'r'}],
    D.produk.map(p=>{const h=APP.hitung(p);return [p.nama+' /'+(p.satuan||'pcs'),rp(h.modal),rp(h.jual),rp(h.untung),persen(h.pct)]}));
  return [doc,'daftar-hpp']}
};
