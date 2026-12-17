const APP={slug:'reseller',judul:'Hitung Untung Reseller & Dropship',ikon:'truck',kategori:'Harga & Modal',
ringkas:'Jualan barang orang lain? Hitung untung bersih per produk setelah ongkir, admin marketplace, packing, dan iklan.',
bantu:['Ketuk <b>+ Produk</b>, isi harga beli dari supplier dan harga jualmu.',
  'Isi potongan: admin marketplace (%), ongkir yang kamu tanggung, packing, dan biaya iklan per penjualan.',
  'Untung bersih per produk dan margin (%) langsung muncul. Merah berarti rugi.',
  'Isi target untung bulanan untuk tahu berapa produk yang harus terjual.'],
awal:()=>({pr:[],target:''}),
contoh:()=>({target:3000000,pr:[
  {id:'a',nama:'Gamis rayon premium',beli:95000,jual:149000,admin:8,ongkir:0,pack:2000,iklan:12000,sup:'Grosir Tanah Abang'},
  {id:'b',nama:'Skincare paket glowing',beli:120000,jual:165000,admin:10,ongkir:5000,pack:3000,iklan:20000,sup:'Distributor resmi'},
  {id:'c',nama:'Kaos polos cotton combed',beli:38000,jual:55000,admin:8,ongkir:0,pack:1500,iklan:6000,sup:'Konveksi Bandung'}]}),
hit(p){const jual=+p.jual||0,admin=jual*(+p.admin||0)/100,biaya=admin+(+p.ongkir||0)+(+p.pack||0)+(+p.iklan||0),u=jual-(+p.beli||0)-biaya;return {admin,biaya,u,m:jual?u/jual*100:0}},
view(){const rata=D.pr.length?jml(D.pr,p=>APP.hit(p).u)/D.pr.length:0,butuh=rata>0&&D.target?Math.ceil(D.target/rata):0;
  return `<form class="card" data-form="target"><div class="g2">${F.uang('target','Target untung bulanan',D.target)}<div class="f"><span>Perlu terjual</span><input disabled value="${butuh?angka(butuh)+' produk/bln (±'+angka(Math.ceil(butuh/30))+'/hari)':'-'}"></div></div><button class="btn sm main">Simpan target</button></form>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Produk</button></div>
  ${D.pr.length?`<div class="list">${D.pr.map(p=>{const h=APP.hit(p);return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>Beli ${rp(p.beli)} · jual ${rp(p.jual)}${p.sup?' · '+esc(p.sup):''}</small></div><div class="r"><span class="${h.u<0?'bad':'ok'}">${rp(h.u)}</span><br><small>${persen(h.m)}</small></div></button>`}).join('')}</div>`:kosong('','Belum ada produk.')}`},
form_(p){return `<form data-form="simpan" data-live="rs">${F.sembunyi('id',p.id)}${F.teks('nama','Nama produk',p.nama,{req:1})}${F.teks('sup','Supplier',p.sup)}
  <div class="g2">${F.uang('beli','Harga beli (supplier)',p.beli)}${F.uang('jual','Harga jual',p.jual)}</div><div class="g2">${F.angka('admin','Admin marketplace %',p.admin)}${F.uang('ongkir','Ongkir ditanggung',p.ongkir)}</div>
  <div class="g2">${F.uang('pack','Packing',p.pack)}${F.uang('iklan','Iklan per penjualan',p.iklan)}</div><div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
live:{rs(o){const h=APP.hit(o);const minJ=(+o.beli||0)+(+o.ongkir||0)+(+o.pack||0)+(+o.iklan||0);const imp=(+o.admin||0)<100?minJ/(1-(+o.admin||0)/100):0;
  return `<div class="hasil"><small>Untung bersih per produk</small><div class="besar ${h.u<0?'bad':'ok'}">${rp(h.u)}</div>${row('Margin',persen(h.m))}${row('Potongan admin',rp(h.admin))}${row('Total biaya selain modal',rp(h.biaya))}${row('Harga jual minimal (impas)',rp(bulat(imp,100)))}</div>`}},
act:{
  baru(){buka('Produk baru',APP.form_({admin:8,ongkir:0,pack:2000,iklan:0}));return false},
  ubah(el){buka('Ubah produk',APP.form_(D.pr.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus produk ini?'))return false;D.pr=D.pr.filter(x=>x.id!==el.dataset.id);tutup()}
},
form:{simpan(o){if(!o.id){o.id=uid();D.pr.push(o)}else D.pr[D.pr.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')},target(o){D.target=o.target;toast('Target disimpan')}}
};
