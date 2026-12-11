const APP={slug:'cek-promo',judul:'Cek Promo & Diskon Aman',ikon:'tag',kategori:'Harga & Modal',
ringkas:'Sebelum pasang diskon, beli 2 gratis 1, atau gratis ongkir, cek dulu masih untung atau malah rugi.',
bantu:['Isi <b>harga jual normal</b> dan <b>modal per produk</b>.',
  'Pilih jenis promo: diskon persen, potongan rupiah, beli X gratis Y, harga paket, atau gratis ongkir.',
  'Lihat hasilnya: untung per transaksi sebelum & sesudah promo, dan apakah <b>aman</b>, <b>tipis</b>, atau <b>rugi</b>.',
  'Lihat juga <b>diskon maksimal</b> yang masih aman, dan berapa produk harus terjual supaya untung totalnya sama.'],
awal:()=>({harga:'',modal:'',jenis:'persen',nilai:'',x:2,y:1,paketIsi:3,paketHarga:'',ongkir:'',min:20}),
contoh:()=>({harga:15000,modal:8500,jenis:'xy',nilai:20,x:2,y:1,paketIsi:3,paketHarga:40000,ongkir:10000,min:20}),
view(){
  const o=D;return `<form class="card" data-form="simpan" data-live="promo"><h2>Data produk</h2>
  <div class="g2">${F.uang('harga','Harga jual normal',o.harga)}${F.uang('modal','Modal per produk',o.modal)}</div>
  ${F.pilih('jenis','Jenis promo',[['persen','Diskon persen (%)'],['rupiah','Potongan rupiah'],['xy','Beli X gratis Y'],['paket','Harga paket / bundling'],['ongkir','Gratis ongkir (ditanggung penjual)']],o.jenis)}
  <div class="g3">${F.angka('nilai','Diskon %',o.nilai)}${F.uang('potong','Potongan Rp',o.potong||'')}${F.uang('ongkir','Ongkir ditanggung',o.ongkir)}</div>
  <div class="g3">${F.angka('x','Beli (X)',o.x)}${F.angka('y','Gratis (Y)',o.y)}${F.angka('min','Untung minimal %',o.min)}</div>
  <div class="g2">${F.angka('paketIsi','Isi paket (pcs)',o.paketIsi)}${F.uang('paketHarga','Harga paket',o.paketHarga)}</div>
  <p class="hint">Isi kolom yang sesuai jenis promo saja. Kolom lain boleh diabaikan.</p>
  <div data-hasil></div><div class="acts"><button class="btn main">Simpan</button></div></form>`;
},
hitung(o){const h=+o.harga||0,m=+o.modal||0;let pcs=1,bayar=h,ket='';
  if(o.jenis==='persen'){bayar=h*(1-(+o.nilai||0)/100);ket='Diskon '+angka(o.nilai)+'%'}
  else if(o.jenis==='rupiah'){bayar=h-(+o.potong||0);ket='Potongan '+rp(o.potong)}
  else if(o.jenis==='xy'){const x=Math.max(1,+o.x||1),y=+o.y||0;pcs=x+y;bayar=h*x;ket=`Beli ${x} gratis ${y}`}
  else if(o.jenis==='paket'){pcs=Math.max(1,+o.paketIsi||1);bayar=+o.paketHarga||0;ket=`Paket ${pcs} pcs ${rp(bayar)}`}
  else if(o.jenis==='ongkir'){bayar=h-(+o.ongkir||0);ket='Gratis ongkir '+rp(o.ongkir)}
  const normalU=(h-m)*pcs,promoU=bayar-m*pcs,pct=bayar?promoU/bayar*100:0,minP=+o.min||0;
  const status=promoU<0?['bad','RUGI','Promo ini membuatmu rugi. Jangan dipakai.']:pct<minP?['warn','TIPIS','Masih untung, tapi di bawah target untung minimalmu.']:['ok','AMAN','Promo ini masih untung sesuai target.'];
  const maksDiskon=h?Math.max(0,(1-m/(h*(1-minP/100)))*100):0; // diskon % maksimal supaya untung >= min%
  const perlu=promoU>0&&normalU>promoU?normalU/promoU:null;
  return {pcs,bayar,ket,normalU,promoU,pct,status,maksDiskon,perlu}},
live:{promo(o){if(!o.harga||!o.modal)return '<p class="hint">Isi harga jual dan modal dulu.</p>';const r=APP.hitung(o);
  return `<div class="hasil"><span class="tag ${r.status[0]}">${r.status[1]}</span><p style="margin:6px 0 8px">${r.status[2]}</p>
  ${row('Promo',esc(r.ket))}${row('Pembeli bayar',rp(r.bayar)+' untuk '+angka(r.pcs)+' pcs')}
  ${row('Untung tanpa promo',rp(r.normalU))}${row('Untung dengan promo',rp(r.promoU)+' ('+persen(r.pct)+')',r.status[0])}
  ${row('Diskon maksimal yang masih aman',persen(r.maksDiskon))}
  ${r.perlu?row('Supaya untung total sama',`penjualan harus ${angka(r.perlu,1)}× lipat`):''}</div>`}},
form:{simpan(o){Object.assign(D,o);toast('Disimpan')}}
};
