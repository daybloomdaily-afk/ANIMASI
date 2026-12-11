const APP={slug:'ternak',judul:'Catatan Pakan & Panen',ikon:'leaf',kategori:'Khusus Usaha',
ringkas:'Untuk ternak ayam, lele, ikan, atau bebek: catat bibit, pakan, kematian, dan hasil panen per periode. Tahu FCR dan untung bersih.',
bantu:['Ketuk <b>+ Periode</b>, isi nama kolam/kandang, jumlah bibit, dan harga bibit.',
  'Buka periode lalu catat <b>pakan</b> (kg & harga), <b>kematian</b>, dan <b>biaya lain</b> (obat, listrik).',
  'Saat panen, isi berat total (kg) dan harga jual per kg.',
  'Lihat FCR (pakan ÷ hasil panen), tingkat hidup, modal per kg, dan untung bersih.'],
awal:()=>({pr:[]}),
contoh:()=>({pr:[
  {id:'a',nama:'Kolam lele A',jenis:'Lele',mulai:tambahHari(hariIni(),-45),bibit:3000,hbibit:250,cat:[
    {id:'1',tgl:tambahHari(hariIni(),-40),jenis:'Pakan',kg:50,biaya:600000,ket:'Pelet 781'},{id:'2',tgl:tambahHari(hariIni(),-25),jenis:'Pakan',kg:100,biaya:1150000,ket:''},
    {id:'3',tgl:tambahHari(hariIni(),-20),jenis:'Mati',ekor:80,ket:'Hujan deras'},{id:'4',tgl:tambahHari(hariIni(),-10),jenis:'Pakan',kg:120,biaya:1380000,ket:''},{id:'5',tgl:tambahHari(hariIni(),-8),jenis:'Biaya lain',biaya:150000,ket:'Probiotik'}],panenKg:'',panenHarga:''},
  {id:'b',nama:'Kandang ayam 1',jenis:'Ayam broiler',mulai:tambahHari(hariIni(),-75),bibit:500,hbibit:7500,cat:[
    {id:'1',tgl:tambahHari(hariIni(),-70),jenis:'Pakan',kg:800,biaya:7600000,ket:''},{id:'2',tgl:tambahHari(hariIni(),-60),jenis:'Mati',ekor:18,ket:''},{id:'3',tgl:tambahHari(hariIni(),-50),jenis:'Biaya lain',biaya:650000,ket:'Vaksin & vitamin'}],panenKg:950,panenHarga:21000}]}),
hit(p){const c=p.cat||[],pakan=jml(c.filter(x=>x.jenis==='Pakan'),x=>x.kg),bPakan=jml(c.filter(x=>x.jenis==='Pakan'),x=>x.biaya),lain=jml(c.filter(x=>x.jenis==='Biaya lain'),x=>x.biaya),
  mati=jml(c.filter(x=>x.jenis==='Mati'),x=>x.ekor),bibit=+p.bibit||0,modal=bibit*(+p.hbibit||0)+bPakan+lain,kg=+p.panenKg||0,jual=kg*(+p.panenHarga||0);
  return {pakan,bPakan,lain,mati,hidup:bibit-mati,sr:bibit?(bibit-mati)/bibit*100:0,modal,kg,jual,fcr:kg?pakan/kg:0,mkg:kg?modal/kg:0,u:jual-modal}},
view(){return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Periode</button></div>
  ${D.pr.length?`<div class="list">${D.pr.map(p=>{const h=APP.hit(p);return `<button class="item" data-act="buka" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${esc(p.jenis)} · hari ke-${selisihHari(p.mulai,hariIni())} · hidup ${angka(h.hidup)} (${persen(h.sr)})</small></div><div class="r">${h.kg?`<span class="${h.u<0?'bad':'ok'}">${rp(h.u)}</span>`:rp(h.modal)+'<br><small>modal</small>'}</div></button>`}).join('')}</div>`:kosong('','Belum ada periode.')}`},
lembar(p){const h=APP.hit(p);
  buka(p.nama,`<div class="kpi"><div><small>Modal sejauh ini</small><b>${rp(h.modal)}</b></div><div><small>Hidup</small><b>${angka(h.hidup)} (${persen(h.sr)})</b></div><div><small>Pakan</small><b>${angka(h.pakan)} kg</b></div><div><small>${h.kg?'FCR':'Hari ke'}</small><b>${h.kg?angka(h.fcr,2):selisihHari(p.mulai,hariIni())}</b></div>
  ${h.kg?`<div class="full"><small>Untung bersih (panen ${angka(h.kg)} kg, modal ${rp(h.mkg)}/kg)</small><b class="${h.u<0?'bad':'ok'}">${rp(h.u)}</b></div>`:''}</div>
  <form class="card" data-form="catat">${F.sembunyi('pid',p.id)}<h2>Catat</h2><div class="g2">${F.pilih('jenis','Jenis',['Pakan','Mati','Biaya lain'],'Pakan')}${F.tgl('tgl','Tanggal',hariIni())}</div>
  <div class="g3">${F.angka('kg','Pakan (kg)','')}${F.angka('ekor','Mati (ekor)','')}${F.uang('biaya','Biaya (Rp)','')}</div>${F.teks('ket','Keterangan','')}<button class="btn main wide">Simpan catatan</button></form>
  <form class="card" data-form="panen">${F.sembunyi('pid',p.id)}<h2>Panen</h2><div class="g2">${F.angka('panenKg','Berat panen (kg)',p.panenKg)}${F.uang('panenHarga','Harga jual per kg',p.panenHarga)}</div><button class="btn wide">Simpan panen</button></form>
  ${(p.cat||[]).length?`<div class="card"><h2>Riwayat</h2>${[...p.cat].sort((a,b)=>b.tgl.localeCompare(a.tgl)).map(c=>row(`${tglID(c.tgl)} · ${c.jenis}${c.ket?' · '+esc(c.ket):''}`,(c.jenis==='Pakan'?angka(c.kg)+' kg · ':c.jenis==='Mati'?angka(c.ekor)+' ekor ':'')+(c.biaya?rp(c.biaya):'')+` <button class="btn sm bad" data-act="hapusCat" data-p="${p.id}" data-id="${c.id}" aria-label="Hapus">✕</button>`)).join('')}</div>`:''}
  <div class="acts"><button class="btn" data-act="ubah" data-id="${p.id}">Ubah periode</button><button class="btn" data-act="pdf" data-id="${p.id}">📄 PDF</button><button class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button></div>`)},
form_(p){return `<form data-form="simpan">${F.sembunyi('id',p.id)}<div class="g2">${F.teks('nama','Nama kolam / kandang',p.nama,{req:1})}${F.teks('jenis','Jenis ternak',p.jenis,{ph:'Lele / Ayam / Nila'})}</div>
  ${F.tgl('mulai','Tanggal tebar / masuk',p.mulai)}<div class="g2">${F.angka('bibit','Jumlah bibit (ekor)',p.bibit)}${F.uang('hbibit','Harga bibit per ekor',p.hbibit)}</div><div class="acts"><button class="btn main">Simpan</button></div></form>`},
act:{
  baru(){buka('Periode baru',APP.form_({mulai:hariIni()}));return false},
  buka(el){APP.lembar(D.pr.find(x=>x.id===el.dataset.id));return false},
  ubah(el){buka('Ubah periode',APP.form_(D.pr.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus periode ini beserta semua catatannya?'))return false;D.pr=D.pr.filter(x=>x.id!==el.dataset.id);tutup()},
  hapusCat(el){const p=D.pr.find(x=>x.id===el.dataset.p);p.cat=p.cat.filter(c=>c.id!==el.dataset.id);simpan();render();APP.lembar(p);return false},
  pdf(el){buatPDF(APP.pdf,D.pr.find(x=>x.id===el.dataset.id));return false}
},
form:{
  simpan(o){if(!o.id){o.id=uid();o.cat=[];o.panenKg='';o.panenHarga='';D.pr.unshift(o)}else{const i=D.pr.findIndex(x=>x.id===o.id);D.pr[i]={...D.pr[i],...o}}toast('Disimpan')},
  catat(o){const p=D.pr.find(x=>x.id===o.pid);delete o.pid;if(!o.kg&&!o.ekor&&!o.biaya){toast('Isi jumlahnya dulu');return false}o.id=uid();p.cat.push(o);simpan();render();APP.lembar(p);toast('Tercatat');return false},
  panen(o){const p=D.pr.find(x=>x.id===o.pid);p.panenKg=o.panenKg;p.panenHarga=o.panenHarga;simpan();render();APP.lembar(p);toast('Panen disimpan');return false}
},
pdf(logo,p){const h=APP.hit(p),doc=pdfDoc('Laporan Periode');doc.kop(logo,[p.nama+' · '+p.jenis,'Mulai '+tglPanjang(p.mulai)]);
  doc.kv([['Bibit',angka(p.bibit)+' ekor x '+rp(p.hbibit)],['Mati',angka(h.mati)+' ekor'],['Hidup',angka(h.hidup)+' ekor ('+persen(h.sr)+')'],['Total pakan',angka(h.pakan)+' kg = '+rp(h.bPakan)],['Biaya lain',rp(h.lain)],['Total modal',rp(h.modal),{bold:1,line:1}]]
   .concat(h.kg?[['Panen',angka(h.kg)+' kg x '+rp(p.panenHarga)],['Hasil penjualan',rp(h.jual)],['FCR',angka(h.fcr,2)],['Modal per kg',rp(h.mkg)],['Untung bersih',rp(h.u),{bold:1}]]:[]));
  doc.h('Riwayat');doc.table([{t:'Tanggal',w:1.4},{t:'Jenis',w:1.2},{t:'Jumlah',w:1.2,a:'r'},{t:'Biaya',w:1.4,a:'r'},{t:'Keterangan',w:2.4}],[...p.cat].sort((a,b)=>a.tgl.localeCompare(b.tgl)).map(c=>[tglID(c.tgl),c.jenis,c.jenis==='Pakan'?angka(c.kg)+' kg':c.jenis==='Mati'?angka(c.ekor)+' ekor':'',c.biaya?rp(c.biaya):'',c.ket||'']));
  return [doc,'laporan-'+p.nama]}
};
