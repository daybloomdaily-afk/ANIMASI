const APP={slug:'repack',judul:'Hitung Harga Repack',ikon:'box',kategori:'Harga & Modal',
ringkas:'Beli karungan atau grosir lalu dikemas ulang? Hitung modal per kemasan kecil (termasuk plastik, label, susut) dan harga jual yang untung.',
bantu:['Isi bahan yang dibeli: harga beli dan beratnya (misal gula 50 kg Rp850.000).',
  'Isi perkiraan <b>susut</b> (%) karena tumpah, lembap, atau tester.',
  'Tambahkan ukuran kemasan (250 g, 500 g, 1 kg) beserta biaya plastik/label per kemasan.',
  'Pilih untung %. Harga jual tiap ukuran dan total untung per karung langsung terlihat.'],
awal:()=>({pr:[]}),
contoh:()=>({pr:[
  {id:'a',nama:'Gula pasir',beli:850000,isi:50,sat:'kg',susut:1,untung:15,bulat:500,km:[{ukuran:0.25,label:'1/4 kg',biaya:250},{ukuran:0.5,label:'1/2 kg',biaya:300},{ukuran:1,label:'1 kg',biaya:400}]},
  {id:'b',nama:'Bumbu rendang bubuk',beli:420000,isi:5,sat:'kg',susut:3,untung:60,bulat:500,km:[{ukuran:0.05,label:'50 g',biaya:900},{ukuran:0.1,label:'100 g',biaya:1100}]}]}),
hit(p){const isi=(+p.isi||0)*(1-(+p.susut||0)/100),per=isi?(+p.beli||0)/isi:0;
  return {per,km:(p.km||[]).filter(k=>+k.ukuran>0).map(k=>{const m=per*k.ukuran+(+k.biaya||0),j=bulat(m*(1+(+p.untung||0)/100),+p.bulat||500),n=Math.floor(isi/k.ukuran);return {...k,m,j,u:j-m,n,uTot:(j-m)*n}})}},
view(){return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Bahan</button></div>
  ${D.pr.length?`<div class="list">${D.pr.map(p=>{const h=APP.hit(p);return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${h.km.map(k=>esc(k.label||k.ukuran+' '+p.sat)+': '+rp(k.j)).join(' · ')}</small></div><div class="r">${rp(h.per)}<br><small>/${esc(p.sat)}</small></div></button>`}).join('')}</div>`:kosong('','Belum ada bahan.')}`},
form_(p){return `<form data-form="simpan" data-live="rp">${F.sembunyi('id',p.id)}${F.teks('nama','Nama bahan',p.nama,{req:1})}<div class="g3">${F.uang('beli','Harga beli',p.beli)}${F.angka('isi','Isi / berat',p.isi)}${F.teks('sat','Satuan',p.sat,{ph:'kg / liter'})}</div>
  <div class="g3">${F.angka('susut','Susut %',p.susut)}${F.angka('untung','Untung %',p.untung)}${F.pilih('bulat','Bulatkan',[[100,'Rp100'],[500,'Rp500'],[1000,'Rp1.000']],p.bulat||500)}</div>
  <h3>Ukuran kemasan</h3><p class="hint">Ukuran dalam satuan yang sama dengan isi (misal 0,25 untuk 1/4 kg).</p>${F.baris('km',[{n:'label',l:'Nama kemasan'},{n:'ukuran',l:'Ukuran',t:'angka'},{n:'biaya',l:'Plastik+label',t:'uang'}],p.km||[],'+ Tambah ukuran')}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn" data-act="kirim" data-id="${p.id}">💬 Kirim harga</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
live:{rp(o){const h=APP.hit(o);if(!o.isi||!o.beli)return '<p class="hint">Isi harga beli dan berat dulu.</p>';
  return `<div class="hasil">${row('Modal per '+esc(o.sat||'satuan')+' (setelah susut)',rp(h.per))}</div>${h.km.length?`<table class="t" style="margin-top:10px"><tr><th>Kemasan</th><th class="n">Modal</th><th class="n">Jual</th><th class="n">Jadi</th></tr>${h.km.map(k=>`<tr><td>${esc(k.label||k.ukuran)}</td><td class="n">${rp(k.m)}</td><td class="n"><b>${rp(k.j)}</b></td><td class="n">${angka(k.n)}</td></tr>`).join('')}</table><p class="hint">"Jadi" = jumlah kemasan kalau 1 karung dikemas ukuran itu semua. Untung per karung: ${h.km.map(k=>esc(k.label||k.ukuran)+' '+rp(k.uTot)).join(' · ')}.</p>`:''}`}},
act:{
  baru(){buka('Bahan baru',APP.form_({sat:'kg',susut:1,untung:20,bulat:500,km:[]}));return false},
  ubah(el){buka('Ubah bahan',APP.form_(D.pr.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus bahan ini?'))return false;D.pr=D.pr.filter(x=>x.id!==el.dataset.id);tutup()},
  kirim(el){const p=D.pr.find(x=>x.id===el.dataset.id),h=APP.hit(p);kirimWA('',`*${p.nama}* — ${namaUsaha()}\n\n`+h.km.map(k=>`• ${k.label||k.ukuran+' '+p.sat}: *${rp(k.j)}*`).join('\n'));return false}
},
form:{simpan(o){if(!o.id){o.id=uid();D.pr.push(o)}else D.pr[D.pr.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}}
};
