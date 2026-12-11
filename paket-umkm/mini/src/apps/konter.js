const APP={slug:'konter',judul:'Buku Konter Pulsa & PPOB',ikon:'phone',kategori:'Khusus Usaha',
ringkas:'Untuk konter pulsa, kuota, token listrik, dan transfer: catat tiap transaksi dengan harga modal & jual, lihat laba harian dan saldo deposit.',
bantu:['Simpan <b>produk</b> yang sering dijual (pulsa 10rb, token 50rb, dll.) dengan harga modal dan jual.',
  'Setiap transaksi, ketuk produknya, isi nomor tujuan (opsional), dan simpan. Laba dihitung otomatis.',
  'Catat <b>isi deposit</b> saat top up saldo ke server/agen, supaya sisa saldo terpantau.',
  'Lihat laba hari ini, minggu ini, dan bulan ini di bagian atas.'],
tabs:[['jual','Transaksi'],['produk','Produk'],['deposit','Deposit']],
awal:()=>({pr:[],tx:[],dep:[]}),
contoh:()=>({pr:[{id:'p1',nama:'Pulsa 10rb',modal:10150,jual:12000},{id:'p2',nama:'Pulsa 25rb',modal:24900,jual:27000},{id:'p3',nama:'Token PLN 50rb',modal:50250,jual:52500},{id:'p4',nama:'Kuota 10GB',modal:42000,jual:47000},{id:'p5',nama:'Transfer bank (admin)',modal:2500,jual:5000}],
  tx:[{id:'t1',tgl:hariIni(),jam:'08:12',nama:'Pulsa 10rb',no:'0812xxxx001',modal:10150,jual:12000},{id:'t2',tgl:hariIni(),jam:'09:40',nama:'Token PLN 50rb',no:'',modal:50250,jual:52500},{id:'t3',tgl:hariIni(),jam:'10:05',nama:'Kuota 10GB',no:'0857xxxx321',modal:42000,jual:47000},{id:'t4',tgl:tambahHari(hariIni(),-1),jam:'16:20',nama:'Pulsa 25rb',no:'',modal:24900,jual:27000},{id:'t5',tgl:tambahHari(hariIni(),-1),jam:'18:44',nama:'Transfer bank (admin)',no:'',modal:2500,jual:5000}],
  dep:[{id:'d1',tgl:tambahHari(hariIni(),-2),jml:500000}]}),
laba:L=>jml(L,t=>(+t.jual||0)-(+t.modal||0)),
saldo(){return jml(D.dep,d=>d.jml)-jml(D.tx,t=>t.modal)},
view(t){
  if(t==='produk')return `<form class="card" data-form="produk"><h2>Produk</h2>${F.baris('pr',[{n:'nama',l:'Produk',span:1},{n:'modal',l:'Modal',t:'uang'},{n:'jual',l:'Jual',t:'uang'}],D.pr,'+ Tambah produk')}<button class="btn main wide">Simpan</button></form>`;
  if(t==='deposit')return `<div class="kpi"><div class="full"><small>Perkiraan sisa saldo deposit</small><b class="${APP.saldo()<100000?'bad':''}">${rp(APP.saldo())}</b></div></div>
    <form class="card" data-form="dep"><h2>Isi deposit</h2><div class="g2">${F.uang('jml','Jumlah top up','',{req:1})}${F.tgl('tgl','Tanggal',hariIni())}</div><button class="btn main wide">Simpan</button></form>
    ${D.dep.length?`<div class="list">${[...D.dep].reverse().map(d=>`<div class="item"><div class="mid"><b>${rp(d.jml)}</b><small>${tglID(d.tgl)}</small></div><button class="btn sm bad" data-act="hapusDep" data-id="${d.id}" aria-label="Hapus">✕</button></div>`).join('')}</div>`:''}`;
  const h=D.tx.filter(x=>x.tgl===hariIni()),mg=D.tx.filter(x=>selisihHari(x.tgl,hariIni())<7),bl=D.tx.filter(x=>x.tgl.startsWith(bulanIni()));
  return `<div class="kpi"><div><small>Laba hari ini</small><b>${rp(APP.laba(h))}</b></div><div><small>Transaksi hari ini</small><b>${h.length}</b></div><div><small>Laba 7 hari</small><b>${rp(APP.laba(mg))}</b></div><div><small>Laba bulan ini</small><b>${rp(APP.laba(bl))}</b></div>
  <div class="full"><small>Sisa saldo deposit</small><b class="${APP.saldo()<100000?'bad':''}">${rp(APP.saldo())}</b></div></div>
  <h3>Ketuk untuk mencatat</h3><div class="chips">${D.pr.map(p=>`<button data-act="jual" data-id="${p.id}">${esc(p.nama)}</button>`).join('')}<button data-act="lain">+ Lainnya</button></div>
  ${D.tx.length?`<h3 style="margin-top:14px">Transaksi terakhir</h3><div class="list">${[...D.tx].sort((a,b)=>(b.tgl+b.jam).localeCompare(a.tgl+a.jam)).slice(0,30).map(x=>`<button class="item" data-act="ubah" data-id="${x.id}"><div class="mid"><b>${esc(x.nama)}</b><small>${tglID(x.tgl)} ${esc(x.jam)}${x.no?' · '+esc(x.no):''}</small></div><div class="r">${rp(x.jual)}<br><small class="ok">+${rp(x.jual-x.modal)}</small></div></button>`).join('')}</div>`:''}`},
form_(x){return `<form data-form="tx">${F.sembunyi('id',x.id)}${F.teks('nama','Produk',x.nama,{req:1})}${F.teks('no','No. tujuan / ID pelanggan (opsional)',x.no,{im:'numeric'})}
  <div class="g2">${F.uang('modal','Harga modal',x.modal)}${F.uang('jual','Harga jual',x.jual)}</div><div class="g2">${F.tgl('tgl','Tanggal',x.tgl)}${F.jam('jam','Jam',x.jam)}</div>
  <div class="acts"><button class="btn main">Simpan</button>${x.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${x.id}">Hapus</button>`:''}</div></form>`},
act:{
  jual(el){const p=D.pr.find(x=>x.id===el.dataset.id);buka('Catat transaksi',APP.form_({nama:p.nama,modal:p.modal,jual:p.jual,tgl:hariIni(),jam:jamKini()}));return false},
  lain(){buka('Catat transaksi',APP.form_({tgl:hariIni(),jam:jamKini()}));return false},
  ubah(el){buka('Ubah transaksi',APP.form_(D.tx.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus transaksi ini?'))return false;D.tx=D.tx.filter(x=>x.id!==el.dataset.id);tutup()},
  hapusDep(el){if(!tanya('Hapus catatan deposit ini?'))return false;D.dep=D.dep.filter(x=>x.id!==el.dataset.id)}
},
form:{
  tx(o){if(!o.id){o.id=uid();D.tx.push(o);if(D.tx.length>3000)D.tx=D.tx.slice(-3000)}else D.tx[D.tx.findIndex(x=>x.id===o.id)]=o;toast('Tercatat · laba '+rp((+o.jual||0)-(+o.modal||0)))},
  produk(o){D.pr=o.pr.map(p=>({id:(D.pr.find(x=>x.nama===p.nama)||{}).id||uid(),...p}));toast('Disimpan')},
  dep(o){if(!o.jml)return false;D.dep.push({id:uid(),tgl:o.tgl||hariIni(),jml:o.jml});toast('Deposit dicatat')}
}
};
