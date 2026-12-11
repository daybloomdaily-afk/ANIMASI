const APP={slug:'buku-kas',judul:'Buku Kas Harian',ikon:'wallet',kategori:'Keuangan',
ringkas:'Catat uang masuk & keluar, pisahkan uang usaha dan uang pribadi. Saldo dan laporan bulanan langsung jadi.',
bantu:['Ketuk <b>+ Uang masuk</b> atau <b>− Uang keluar</b>, isi jumlah dan keterangannya.',
  'Pilih kategori (penjualan, belanja bahan, gaji, sewa, dll.). Kategori <b>Ambil pribadi</b> untuk uang usaha yang dipakai keperluan rumah.',
  'Lihat saldo, total masuk/keluar, dan rincian per kategori di atas daftar.',
  'Ganti periode (hari ini / 7 hari / bulan ini / bulan lalu), lalu ketuk <b>PDF laporan</b> untuk menyimpan.'],
awal:()=>({kas:[],saldoAwal:0}),
KAT_M:['Penjualan','Pelunasan piutang','Modal tambahan','Pinjaman','Lainnya'],
KAT_K:['Belanja bahan / barang','Gaji / upah','Sewa tempat','Listrik, air, gas','Transport / bensin','Kemasan','Promosi / iklan','Bayar utang','Ambil pribadi','Lainnya'],
contoh(){const k=[];const t=n=>tambahHari(hariIni(),-n);
  for(let d=20;d>=0;d--){k.push({id:'m'+d,tgl:t(d),jenis:'m',jml:350000+((d*37)%9)*25000,kat:'Penjualan',ket:'Penjualan harian'});
    if(d%2===0)k.push({id:'b'+d,tgl:t(d),jenis:'k',jml:120000+((d*13)%5)*20000,kat:'Belanja bahan / barang',ket:'Belanja pasar'})}
  k.push({id:'g',tgl:t(15),jenis:'k',jml:1500000,kat:'Gaji / upah',ket:'Gaji karyawan 2 orang'},{id:'s',tgl:t(18),jenis:'k',jml:800000,kat:'Sewa tempat',ket:'Sewa kios bulan ini'},{id:'l',tgl:t(10),jenis:'k',jml:250000,kat:'Listrik, air, gas',ket:'Token listrik'},{id:'p',tgl:t(7),jenis:'k',jml:500000,kat:'Ambil pribadi',ket:'Uang sekolah anak'});
  return {kas:k,saldoAwal:1000000}},
per:'bulan',
rentang(){const h=hariIni();if(APP.per==='hari')return [h,h];if(APP.per==='7')return [tambahHari(h,-6),h];
  if(APP.per==='lalu'){const d=keTgl(bulanIni()+'-01');d.setDate(0);const a=isoTgl(d).slice(0,7);return [a+'-01',isoTgl(d)]}return [bulanIni()+'-01',h]},
saldo(sampai){return (+D.saldoAwal||0)+jml(D.kas.filter(x=>!sampai||x.tgl<=sampai),x=>x.jenis==='m'?x.jml:-x.jml)},
view(){const [a,b]=APP.rentang(),L=D.kas.filter(x=>x.tgl>=a&&x.tgl<=b).sort((x,y)=>y.tgl.localeCompare(x.tgl)),m=jml(L,x=>x.jenis==='m'?x.jml:0),k=jml(L,x=>x.jenis==='k'?x.jml:0),pri=jml(L,x=>x.kat==='Ambil pribadi'?x.jml:0);
  const perKat={};L.filter(x=>x.jenis==='k').forEach(x=>perKat[x.kat]=(perKat[x.kat]||0)+x.jml);
  return `<div class="kpi"><div class="full"><small>Saldo kas sekarang</small><b>${rp(APP.saldo())}</b></div><div><small>Masuk</small><b class="ok">${rp(m)}</b></div><div><small>Keluar</small><b class="bad">${rp(k)}</b></div>
  <div><small>Selisih periode</small><b class="${m-k<0?'bad':''}">${rp(m-k)}</b></div><div><small>Diambil pribadi</small><b>${rp(pri)}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru" data-j="m">+ Uang masuk</button><button class="btn" data-act="baru" data-j="k">− Uang keluar</button></div>
  <div class="chips">${[['hari','Hari ini'],['7','7 hari'],['bulan','Bulan ini'],['lalu','Bulan lalu']].map(([x,l])=>`<button class="${APP.per===x?'on':''}" data-act="per" data-p="${x}">${l}</button>`).join('')}</div>
  ${Object.keys(perKat).length?`<div class="card"><h2>Pengeluaran per kategori</h2>${Object.entries(perKat).sort((x,y)=>y[1]-x[1]).map(([kt,v])=>row(esc(kt),rp(v)+` <small class="mute">${persen(v/k*100)}</small>`)).join('')}</div>`:''}
  ${L.length?`<div class="list">${L.map(x=>`<button class="item" data-act="ubah" data-id="${x.id}"><div class="mid"><b>${esc(x.ket||x.kat)}</b><small>${tglID(x.tgl)} · ${esc(x.kat)}</small></div><div class="r ${x.jenis==='m'?'ok':'bad'}">${x.jenis==='m'?'+':'−'}${rp(x.jml)}</div></button>`).join('')}</div>`:kosong('📒','Belum ada catatan di periode ini.')}
  <div class="acts"><button class="btn" data-act="pdf">📄 PDF laporan</button><button class="btn" data-act="saldoAwal">Atur saldo awal</button></div>`},
form_(x){const kat=x.jenis==='m'?APP.KAT_M:APP.KAT_K;return `<form data-form="simpan">${F.sembunyi('id',x.id)}${F.sembunyi('jenis',x.jenis)}
  <div class="g2">${F.uang('jml','Jumlah',x.jml,{req:1})}${F.tgl('tgl','Tanggal',x.tgl,{req:1})}</div>${F.pilih('kat','Kategori',kat,x.kat)}${F.teks('ket','Keterangan',x.ket,{ph:x.jenis==='m'?'Penjualan hari ini':'Beli gas 2 tabung'})}
  <div class="acts"><button class="btn main">Simpan</button>${x.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${x.id}">Hapus</button>`:''}</div></form>`},
act:{
  per(el){APP.per=el.dataset.p},
  baru(el){const j=el.dataset.j;buka(j==='m'?'Uang masuk':'Uang keluar',APP.form_({jenis:j,tgl:hariIni()}));return false},
  ubah(el){const x=D.kas.find(k=>k.id===el.dataset.id);buka(x.jenis==='m'?'Ubah uang masuk':'Ubah uang keluar',APP.form_(x));return false},
  hapus(el){if(!tanya('Hapus catatan ini?'))return false;D.kas=D.kas.filter(k=>k.id!==el.dataset.id);tutup()},
  saldoAwal(){buka('Saldo awal',`<form data-form="saldo"><p class="hint">Uang kas yang sudah ada sebelum mulai mencatat di aplikasi ini.</p>${F.uang('saldoAwal','Saldo awal',D.saldoAwal)}<button class="btn main wide">Simpan</button></form>`);return false},
  pdf(){buatPDF(APP.pdf);return false}
},
form:{simpan(o){if(!o.jml){toast('Isi jumlahnya');return false}if(!o.id){o.id=uid();D.kas.push(o)}else D.kas[D.kas.findIndex(k=>k.id===o.id)]=o;toast('Tersimpan')},saldo(o){D.saldoAwal=o.saldoAwal||0}},
pdf(logo){const [a,b]=APP.rentang(),L=D.kas.filter(x=>x.tgl>=a&&x.tgl<=b).sort((x,y)=>x.tgl.localeCompare(y.tgl));const doc=pdfDoc('Laporan Kas');doc.kop(logo,[tglID(a)+' s/d '+tglID(b)]);
  const awal=APP.saldo(tambahHari(a,-1)),m=jml(L,x=>x.jenis==='m'?x.jml:0),k=jml(L,x=>x.jenis==='k'?x.jml:0);
  doc.kv([['Saldo awal periode',rp(awal)],['Total uang masuk',rp(m),{color:'0.04 0.48 0.31'}],['Total uang keluar',rp(k),{color:'0.77 0.17 0.17'}],['Saldo akhir periode',rp(awal+m-k),{bold:1,line:1,size:11.5}]]);
  let s=awal;doc.h('Rincian');doc.table([{t:'Tanggal',w:1.3},{t:'Keterangan',w:3},{t:'Masuk',w:1.3,a:'r'},{t:'Keluar',w:1.3,a:'r'},{t:'Saldo',w:1.4,a:'r'}],
    L.map(x=>{s+=x.jenis==='m'?x.jml:-x.jml;return [tglID(x.tgl),(x.ket||'')+' ('+x.kat+')',x.jenis==='m'?rp(x.jml):'',x.jenis==='k'?rp(x.jml):'',rp(s)]}),{size:8.5});
  return [doc,'laporan-kas']}
};
