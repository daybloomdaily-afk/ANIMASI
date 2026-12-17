const APP={slug:'tarif-laundry',judul:'Hitung Tarif Laundry',ikon:'shirt',kategori:'Harga & Modal',
ringkas:'Hitung modal cuci per kg (deterjen, pewangi, listrik, air, plastik, tenaga) lalu tentukan tarif kiloan dan express yang tetap untung.',
bantu:['Isi biaya bulanan: deterjen, pewangi, listrik, air, plastik, gaji, sewa, dll.',
  'Isi perkiraan cucian per bulan (kg). Modal per kg dihitung otomatis.',
  'Pilih untung yang diinginkan. Tarif reguler, kilat, dan express disarankan otomatis.',
  'Simpan daftar tarif lalu kirim ke WA atau status pelanggan.'],
tabs:[['hitung','Hitung modal'],['tarif','Daftar tarif']],
awal:()=>({biaya:[],kg:'',untung:40,kilat:30,express:70,tarif:[]}),
contoh:()=>({biaya:[{nama:'Deterjen & pelembut',biaya:650000},{nama:'Pewangi',biaya:300000},{nama:'Listrik',biaya:900000},{nama:'Air PDAM',biaya:250000},{nama:'Plastik & label',biaya:180000},{nama:'Gaji 1 karyawan',biaya:1800000},{nama:'Sewa tempat',biaya:1000000},{nama:'Penyusutan mesin',biaya:300000}],
  kg:1100,untung:40,kilat:30,express:70,tarif:[{nama:'Cuci + setrika (reguler 2 hari)',harga:7000,sat:'kg'},{nama:'Cuci + setrika kilat (1 hari)',harga:9000,sat:'kg'},{nama:'Express 6 jam',harga:12000,sat:'kg'},{nama:'Setrika saja',harga:5000,sat:'kg'},{nama:'Bed cover',harga:25000,sat:'pcs'},{nama:'Jas / gaun',harga:20000,sat:'pcs'}]}),
hit(o){const b=jml(o.biaya||[],x=>x.biaya),kg=+o.kg||0,m=kg?b/kg:0,u=1+(+o.untung||0)/100;
  return {b,m,reg:bulat(m*u,500),kil:bulat(m*u*(1+(+o.kilat||0)/100),500),exp:bulat(m*u*(1+(+o.express||0)/100),500)}},
view(t){
  if(t==='tarif')return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="kirim">💬 Kirim daftar tarif</button><button class="btn" data-act="pdf">📄 PDF</button></div>
    <form class="card" data-form="tarif"><h2>Daftar tarif</h2>${F.baris('tarif',[{n:'nama',l:'Layanan',span:1},{n:'harga',l:'Harga',t:'uang'},{n:'sat',l:'Per'}],D.tarif,'+ Tambah layanan')}<button class="btn main wide">Simpan daftar tarif</button></form>`;
  return `<form class="card" data-form="simpan" data-live="tl"><h2>Biaya per bulan</h2>${F.baris('biaya',[{n:'nama',l:'Biaya',w:'1.6fr'},{n:'biaya',l:'Per bulan',t:'uang'}],D.biaya,'+ Tambah biaya')}
  <div class="g2">${F.angka('kg','Cucian per bulan (kg)',D.kg)}${F.angka('untung','Untung %',D.untung)}</div><div class="g2">${F.angka('kilat','Tambahan kilat %',D.kilat)}${F.angka('express','Tambahan express %',D.express)}</div>
  <div data-hasil></div><div class="acts"><button class="btn main">Simpan</button><button type="button" class="btn" data-act="pakai">Pakai di daftar tarif</button></div></form>`},
live:{tl(o){const h=APP.hit(o);if(!o.kg)return '<p class="hint">Isi perkiraan kg per bulan.</p>';
  return `<div class="hasil"><small>Modal per kg</small><div class="besar">${rp(h.m)}</div>${row('Total biaya per bulan',rp(h.b))}${row('Tarif reguler disarankan',rp(h.reg)+'/kg','ok')}${row('Tarif kilat',rp(h.kil)+'/kg')}${row('Tarif express',rp(h.exp)+'/kg')}${row('Untung per bulan (semua reguler)',rp((h.reg-h.m)*(+o.kg||0)),'ok')}</div>`}},
act:{
  pakai(el){Object.assign(D,bacaForm(el.closest('form')));const h=APP.hit(D);const set=(n,v)=>{const x=D.tarif.find(t=>t.nama===n);if(x)x.harga=v;else D.tarif.unshift({nama:n,harga:v,sat:'kg'})};
    set('Cuci + setrika kilat (1 hari)',h.kil);set('Express 6 jam',h.exp);set('Cuci + setrika (reguler 2 hari)',h.reg);toast('Tarif diperbarui');keTab('tarif');return false},
  kirim(){kirimWA('',`*Daftar Harga ${namaUsaha()}* 🧺\n\n`+D.tarif.map(t=>`• ${t.nama}: *${rp(t.harga)}*/${t.sat||'kg'}`).join('\n')+`${U.alamat?'\n\n📍 '+U.alamat:''}${U.telp?'\n📞 '+U.telp:''}\n\nBisa antar-jemput, tanya dulu ya 😊`);return false},
  pdf(){buatPDF(APP.pdf);return false}
},
form:{simpan(o){Object.assign(D,o);toast('Disimpan')},tarif(o){D.tarif=o.tarif;toast('Daftar tarif disimpan')}},
pdf(logo){const doc=pdfDoc('Daftar Harga');doc.kop(logo,['Berlaku mulai '+tglPanjang(hariIni())]);
  doc.table([{t:'Layanan',w:5},{t:'Harga',w:2,a:'r'}],D.tarif.map(t=>[t.nama,rp(t.harga)+' / '+(t.sat||'kg')]),{size:11});return [doc,'daftar-harga-laundry']}
};
