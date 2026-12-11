const APP={slug:'grosir',judul:'Harga Grosir & Eceran',ikon:'layers',kategori:'Harga & Modal',
ringkas:'Buat harga bertingkat: eceran, grosir, dan partai besar dari modal yang sama. Tetap untung di tiap tingkat, siap kirim ke pembeli.',
bantu:['Ketuk <b>+ Produk</b>, isi modal per satuan.',
  'Atur tingkat harga: mulai berapa pcs, dan untung (%) di tingkat itu. Semakin banyak beli, untung per pcs makin kecil.',
  'Coba <b>cek pesanan</b>: isi jumlah beli untuk melihat harga per pcs dan total yang harus dibayar.',
  'Kirim daftar harga bertingkat ke WA calon reseller atau pembeli grosir.'],
awal:()=>({pr:[]}),
contoh:()=>({pr:[
  {id:'a',nama:'Keripik pisang 250 g',modal:9000,sat:'bungkus',bulat:500,tingkat:[{min:1,untung:60},{min:12,untung:40},{min:50,untung:28},{min:200,untung:20}]},
  {id:'b',nama:'Kopi bubuk robusta 200 g',modal:22000,sat:'pak',bulat:1000,tingkat:[{min:1,untung:50},{min:10,untung:35},{min:50,untung:25}]}]}),
harga(p,t){return bulat((+p.modal||0)*(1+(+t.untung||0)/100),+p.bulat||500)},
urut:p=>[...(p.tingkat||[])].filter(t=>+t.min>0).sort((a,b)=>a.min-b.min),
untuk(p,q){const T=APP.urut(p);let t=T[0];T.forEach(x=>{if(q>=+x.min)t=x});return t},
view(){return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Produk</button>${D.pr.length?'<button class="btn" data-act="kirim">💬 Kirim semua harga</button>':''}</div>
  ${D.pr.length?`<div class="list">${D.pr.map(p=>{const T=APP.urut(p);return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${T.map(t=>`≥${angka(t.min)}: ${rp(APP.harga(p,t))}`).join(' · ')}</small></div><div class="r">${T.length?rp(APP.harga(p,T[0])):''}<br><small>eceran</small></div></button>`}).join('')}</div>`:kosong('','Belum ada produk.')}`},
form_(p){return `<form data-form="simpan" data-live="gr">${F.sembunyi('id',p.id)}${F.teks('nama','Nama produk',p.nama,{req:1})}<div class="g3">${F.uang('modal','Modal per satuan',p.modal,{req:1})}${F.teks('sat','Satuan',p.sat,{ph:'pcs / pak'})}${F.pilih('bulat','Bulatkan',[[100,'Rp100'],[500,'Rp500'],[1000,'Rp1.000']],p.bulat||500)}</div>
  <h3>Tingkat harga</h3>${F.baris('tingkat',[{n:'min',l:'Mulai beli (pcs)',t:'angka'},{n:'untung',l:'Untung %',t:'angka'}],p.tingkat||[],'+ Tambah tingkat')}
  ${F.angka('cek','Cek pesanan: jumlah beli','')}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn" data-act="kirimSatu" data-id="${p.id}">💬 Kirim ke WA</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
live:{gr(o){const T=APP.urut(o);if(!T.length||!o.modal)return '<p class="hint">Isi modal dan minimal 1 tingkat harga.</p>';
  let h=`<table class="t"><tr><th>Beli</th><th class="n">Harga/${esc(o.sat||'pcs')}</th><th class="n">Untung/pcs</th></tr>${T.map((t,i)=>{const hg=APP.harga(o,t);return `<tr><td>${angka(t.min)}${T[i+1]?'–'+angka(T[i+1].min-1):'+'}</td><td class="n">${rp(hg)}</td><td class="n">${rp(hg-o.modal)}</td></tr>`}).join('')}</table>`;
  if(+o.cek>0){const t=APP.untuk(o,+o.cek),hg=APP.harga(o,t);h+=`<div class="hasil" style="margin-top:10px">${row('Harga per '+esc(o.sat||'pcs'),rp(hg))}${row('Total bayar ('+angka(o.cek)+')',rp(hg*o.cek))}${row('Untungmu',rp((hg-o.modal)*o.cek),'ok')}</div>`}return h}},
teks(p){const T=APP.urut(p);return `*${p.nama}*\n`+T.map((t,i)=>`• Beli ${angka(t.min)}${T[i+1]?'–'+angka(T[i+1].min-1):'+'} ${p.sat||'pcs'}: *${rp(APP.harga(p,t))}*/${p.sat||'pcs'}`).join('\n')},
act:{
  baru(){buka('Produk baru',APP.form_({sat:'pcs',bulat:500,tingkat:[{min:1,untung:50},{min:12,untung:35},{min:50,untung:25}]}));return false},
  ubah(el){buka('Ubah produk',APP.form_(D.pr.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus produk ini?'))return false;D.pr=D.pr.filter(x=>x.id!==el.dataset.id);tutup()},
  kirimSatu(el){kirimWA('',`*Daftar Harga ${namaUsaha()}*\n\n`+APP.teks(D.pr.find(x=>x.id===el.dataset.id))+`\n\nSemakin banyak, semakin hemat 😊`);return false},
  kirim(){kirimWA('',`*Daftar Harga Grosir ${namaUsaha()}*\n\n`+D.pr.map(APP.teks).join('\n\n')+`${U.telp?'\n\nOrder: '+U.telp:''}`);return false}
},
form:{simpan(o){delete o.cek;if(!o.id){o.id=uid();D.pr.push(o)}else D.pr[D.pr.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}}
};
