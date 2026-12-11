const APP={slug:'harga-online',judul:'Harga Marketplace & Ojol',ikon:'store',kategori:'Harga & Modal',
ringkas:'Hitung harga jual di GoFood, GrabFood, ShopeeFood, Shopee, TikTok Shop supaya untung tidak habis kena potongan.',
bantu:['Isi <b>modal per produk</b> dan <b>untung bersih</b> yang mau kamu terima per produk.',
  'Aplikasi langsung menghitung harga jual minimal di tiap tempat jualan.',
  'Isi <b>harga jual sekarang</b> untuk melihat untung aslimu di tiap tempat (setelah dipotong).',
  'Potongan tiap aplikasi bisa berubah. Cek angka terbaru di aplikasi mitra/penjualmu, lalu ubah di tab <b>Potongan</b>.'],
tabs:[['hitung','Hitung harga'],['kanal','Potongan']],
awal:()=>({modal:'',untung:'',sekarang:'',bulat:500,kanal:APP.kanalAwal()}),
contoh:()=>({modal:12000,untung:5000,sekarang:20000,bulat:500,kanal:APP.kanalAwal()}),
kanalAwal:()=>[{nama:'Jual langsung / WA',pot:0,biaya:0},{nama:'GoFood',pot:20,biaya:0},{nama:'GrabFood',pot:20,biaya:0},{nama:'ShopeeFood',pot:20,biaya:0},{nama:'Shopee',pot:10,biaya:1250},{nama:'TikTok Shop',pot:10,biaya:0},{nama:'Tokopedia',pot:8,biaya:1000}],
view(t){
  if(t==='kanal')return `<div class="card"><h2>Potongan tiap tempat jualan</h2><p class="hint">Angka awal hanya <b>perkiraan</b>. Sesuaikan dengan potongan yang berlaku di akunmu (komisi %, ditambah biaya tetap per pesanan kalau ada).</p>
    <form data-form="kanal">${F.baris('kanal',[{n:'nama',l:'Tempat jualan',span:1},{n:'pot',l:'Potongan %',t:'angka'},{n:'biaya',l:'Biaya tetap / pesanan',t:'uang',w:'1.4fr'}],D.kanal,'+ Tambah tempat jualan')}
    <div class="acts"><button class="btn main">Simpan potongan</button><button type="button" class="btn" data-act="reset">Kembalikan bawaan</button></div></form></div>`;
  return `<form class="card" data-form="hitung" data-live="harga"><h2>Hitung harga jual</h2>
    <div class="g2">${F.uang('modal','Modal per produk',D.modal)}${F.uang('untung','Untung bersih yang diinginkan',D.untung)}</div>
    <div class="g2">${F.uang('sekarang','Harga jual sekarang (opsional)',D.sekarang)}${F.pilih('bulat','Bulatkan ke',[[100,'Rp100'],[500,'Rp500'],[1000,'Rp1.000']],D.bulat)}</div>
    <div data-hasil></div><div class="acts"><button class="btn main">Simpan angka</button><button type="button" class="btn" data-act="wa">📤 Kirim ke WA</button></div></form>`;
},
hasil(o){return D.kanal.map(k=>{const pot=(+k.pot||0)/100,min=pot>=1?0:((+o.modal||0)+(+o.untung||0)+(+k.biaya||0))/(1-pot);
  const s=+o.sekarang||0,uSkrg=s?s*(1-pot)-(+k.biaya||0)-(+o.modal||0):null;return {...k,min:bulat(min,+o.bulat||500),uSkrg}})},
live:{harga(o){if(!o.modal)return '<p class="hint">Isi modal dulu.</p>';const h=APP.hasil(o);
  return `<table class="t"><tr><th>Tempat jualan</th><th class="n">Harga minimal</th>${o.sekarang?'<th class="n">Untung di '+rp(o.sekarang)+'</th>':''}</tr>
  ${h.map(k=>`<tr><td>${esc(k.nama)}<br><small class="mute">${angka(k.pot)}%${k.biaya?' + '+rp(k.biaya):''}</small></td><td class="n"><b>${rp(k.min)}</b></td>${o.sekarang?`<td class="n ${k.uSkrg<0?'bad':k.uSkrg<(+o.untung||0)?'warn':'ok'}">${rp(k.uSkrg)}</td>`:''}</tr>`).join('')}</table>
  <p class="hint" style="margin-top:8px">Harga minimal = harga supaya untung bersihmu tetap ${rp(o.untung)} per produk setelah dipotong.</p>`}},
act:{
  reset(){if(!tanya('Kembalikan daftar potongan ke bawaan?'))return false;D.kanal=APP.kanalAwal();toast('Dikembalikan')},
  wa(el){const o=bacaForm(el.closest('form'));if(!o.modal){toast('Isi modal dulu');return false}
    const t=`*Harga jual minimal* (modal ${rp(o.modal)}, untung ${rp(o.untung)})\n`+APP.hasil(o).map(k=>`• ${k.nama}: ${rp(k.min)}`).join('\n');bagikanTeks(t);return false}
},
form:{hitung(o){Object.assign(D,o);toast('Angka disimpan')},kanal(o){if(!o.kanal.length){toast('Minimal 1 tempat jualan');return false}D.kanal=o.kanal;toast('Potongan disimpan')}}
};
