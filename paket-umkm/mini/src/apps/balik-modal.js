const APP={slug:'balik-modal',judul:'Hitung Modal & Balik Modal',ikon:'trend',kategori:'Harga & Modal',
ringkas:'Mau buka usaha atau tambah gerobak? Hitung modal awal, untung per bulan, dan berapa bulan modal kembali.',
bantu:['Isi daftar <b>modal awal</b>: peralatan, renovasi, stok pertama, dll.',
  'Isi perkiraan penjualan: harga jual, modal per produk, dan berapa terjual per hari.',
  'Isi <b>biaya tetap bulanan</b>: sewa, gaji, listrik, dll.',
  'Lihat hasilnya: untung bersih per bulan, titik impas (minimal terjual per hari), dan <b>lama balik modal</b>.',
  'Ubah-ubah angkanya untuk mencoba skenario (misal penjualan sepi vs ramai).'],
awal:()=>({modal:[],harga:'',hpp:'',terjual:'',hari:26,tetap:[]}),
contoh:()=>({modal:[{nama:'Gerobak + etalase',biaya:4500000},{nama:'Kompor, wajan, alat masak',biaya:1800000},{nama:'Stok bahan pertama',biaya:1200000},{nama:'Spanduk & promosi awal',biaya:500000}],
  harga:15000,hpp:8000,terjual:60,hari:26,tetap:[{nama:'Sewa lapak',biaya:750000},{nama:'Gaji 1 karyawan',biaya:1800000},{nama:'Listrik & gas',biaya:450000}]}),
view(){return `<form class="card" data-form="simpan" data-live="bm"><h2>1. Modal awal</h2>${F.baris('modal',[{n:'nama',l:'Keperluan',w:'1.5fr'},{n:'biaya',l:'Biaya',t:'uang'}],D.modal,'+ Tambah keperluan')}
  <h2 style="margin-top:14px">2. Perkiraan penjualan</h2><div class="g2">${F.uang('harga','Harga jual per produk',D.harga)}${F.uang('hpp','Modal (HPP) per produk',D.hpp)}</div>
  <div class="g2">${F.angka('terjual','Terjual per hari',D.terjual)}${F.angka('hari','Hari buka per bulan',D.hari)}</div>
  <h2 style="margin-top:14px">3. Biaya tetap per bulan</h2>${F.baris('tetap',[{n:'nama',l:'Biaya',w:'1.5fr'},{n:'biaya',l:'Per bulan',t:'uang'}],D.tetap,'+ Tambah biaya')}
  <div data-hasil></div><div class="acts"><button class="btn main">Simpan</button><button type="button" class="btn" data-act="pdf">📄 PDF</button></div></form>`},
hitung(o){const modal=jml(o.modal,x=>x.biaya),tetap=jml(o.tetap,x=>x.biaya),u1=(+o.harga||0)-(+o.hpp||0),hari=+o.hari||26,qb=(+o.terjual||0)*hari;
  const omzet=qb*(+o.harga||0),kotor=qb*u1,bersih=kotor-tetap,bep=u1>0?tetap/u1:Infinity,bepH=bep/hari,bln=bersih>0?modal/bersih:Infinity;
  return {modal,tetap,u1,omzet,kotor,bersih,bep,bepH,bln}},
live:{bm(o){const h=APP.hitung(o);if(!o.harga)return '<p class="hint">Isi harga jual dulu.</p>';
  const v=h.bersih<=0?['bad','Belum menutup biaya. Naikkan harga, tambah penjualan, atau tekan biaya tetap.']:h.bln<=6?['ok','Cepat balik modal.']:h.bln<=18?['warn','Masuk akal, tapi perlu konsisten.']:['bad','Lama balik modal. Pertimbangkan ulang modal atau target penjualan.'];
  return `<div class="hasil"><small>Lama balik modal</small><div class="besar">${isFinite(h.bln)?angka(h.bln,1)+' bulan':'Tidak balik modal'}</div><p class="${v[0]}" style="margin:4px 0 8px">${v[1]}</p>
  ${row('Total modal awal',rp(h.modal))}${row('Omzet per bulan',rp(h.omzet))}${row('Untung kotor per bulan',rp(h.kotor))}${row('Biaya tetap per bulan',rp(h.tetap))}${row('Untung bersih per bulan',rp(h.bersih),h.bersih<0?'bad':'ok')}
  ${row('Titik impas',isFinite(h.bep)?angka(Math.ceil(h.bepH))+' produk/hari':'-')}</div>`}},
act:{pdf(el){Object.assign(D,bacaForm(el.closest('form')));simpan();buatPDF(APP.pdf);return false}},
form:{simpan(o){Object.assign(D,o);toast('Disimpan')}},
pdf(logo){const h=APP.hitung(D),doc=pdfDoc('Rencana Modal');doc.kop(logo,[tglPanjang(hariIni())]);
  doc.big('Perkiraan lama balik modal',isFinite(h.bln)?angka(h.bln,1)+' bulan':'Tidak balik modal',{kanan:'Untung bersih '+rp(h.bersih)+'/bulan'});
  doc.h('Modal awal');doc.table([{t:'Keperluan',w:4},{t:'Biaya',w:1.6,a:'r'}],D.modal.map(x=>[x.nama,rp(x.biaya)]).concat([{c:['Total',rp(h.modal)],f:{bold:1}}]));
  doc.h('Perkiraan per bulan');doc.kv([['Harga jual / modal per produk',rp(D.harga)+' / '+rp(D.hpp)],['Terjual',angka(D.terjual)+'/hari x '+angka(D.hari)+' hari'],['Omzet',rp(h.omzet)],['Untung kotor',rp(h.kotor)],['Biaya tetap',rp(h.tetap)],['Untung bersih',rp(h.bersih),{bold:1,line:1}],['Titik impas',isFinite(h.bep)?angka(Math.ceil(h.bepH))+' produk per hari':'-']]);
  if(D.tetap.length){doc.h('Biaya tetap');doc.table([{t:'Biaya',w:4},{t:'Per bulan',w:1.6,a:'r'}],D.tetap.map(x=>[x.nama,rp(x.biaya)]))}
  doc.p('Catatan: ini perkiraan berdasarkan angka yang diisi, bukan jaminan hasil.',{size:8.5,color:'0.4 0.4 0.4'});
  return [doc,'rencana-modal']}
};
