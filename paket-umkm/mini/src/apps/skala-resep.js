const APP={slug:'skala-resep',judul:'Skala Resep',ikon:'chef',kategori:'Khusus Usaha',
ringkas:'Simpan resep, lalu ubah jumlah porsi sekali ketuk. Takaran semua bahan dihitung ulang otomatis, lengkap dengan biayanya.',
bantu:['Ketuk <b>+ Resep baru</b>, isi nama resep, hasil (misal 20 porsi), dan daftar bahan dengan takarannya.',
  'Isi harga bahan per satuan kalau mau tahu modal per porsi (opsional).',
  'Buka resep, lalu isi <b>mau buat berapa porsi</b>. Semua takaran langsung disesuaikan.',
  'Kirim takaran baru ke WA (untuk karyawan dapur) atau buat PDF.'],
awal:()=>({rs:[]}),
contoh:()=>({rs:[
  {id:'a',nama:'Risoles mayo',hasil:30,satuan:'pcs',bahan:[{nama:'Tepung terigu',qty:250,sat:'gram',harga:13},{nama:'Telur',qty:3,sat:'butir',harga:2200},{nama:'Susu cair',qty:500,sat:'ml',harga:20},{nama:'Smoked beef',qty:10,sat:'lembar',harga:1500},{nama:'Mayones',qty:200,sat:'gram',harga:45},{nama:'Tepung panir',qty:150,sat:'gram',harga:30}],cat:'Goreng api sedang sampai kuning keemasan.'},
  {id:'b',nama:'Es kopi susu gula aren',hasil:10,satuan:'gelas',bahan:[{nama:'Espresso',qty:300,sat:'ml',harga:25},{nama:'Susu UHT',qty:1500,sat:'ml',harga:18},{nama:'Gula aren cair',qty:250,sat:'ml',harga:40}],cat:''}]}),
skala:{},
view(){return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Resep baru</button></div>
  ${D.rs.length?`<div class="list">${D.rs.map(r=>`<button class="item" data-act="buka" data-id="${r.id}"><div class="mid"><b>${esc(r.nama)}</b><small>${angka(r.hasil)} ${esc(r.satuan)} · ${r.bahan.length} bahan</small></div><div class="r">${APP.biaya(r)?rp(APP.biaya(r)/(+r.hasil||1))+'<br><small>/'+esc(r.satuan)+'</small>':''}</div></button>`).join('')}</div>`:kosong('','Belum ada resep.')}`},
biaya:r=>jml(r.bahan||[],b=>(+b.qty||0)*(+b.harga||0)),
fmt:q=>angka(q,q<10?2:q<100?1:0),
lembar(r,target){
  return `<form data-form="hitung" data-live="sk">${F.sembunyi('id',r.id)}<div class="g2">${F.angka('target','Mau buat berapa '+esc(r.satuan)+'?',target||r.hasil)}<div class="f"><span>Resep asli</span><input disabled value="${angka(r.hasil)} ${esc(r.satuan)}"></div></div><div data-hasil></div>
  <div class="acts"><button type="button" class="btn main" data-act="wa" data-id="${r.id}">💬 Kirim ke WA</button><button type="button" class="btn" data-act="pdf" data-id="${r.id}">📄 PDF</button><button type="button" class="btn" data-act="ubah" data-id="${r.id}">Ubah resep</button></div></form>`},
tabel(r,target){const k=(+target||+r.hasil)/(+r.hasil||1),bi=APP.biaya(r)*k;
  return `<table class="t"><tr><th>Bahan</th><th class="n">Takaran</th></tr>${r.bahan.map(b=>`<tr><td>${esc(b.nama)}</td><td class="n">${APP.fmt(b.qty*k)} ${esc(b.sat)}</td></tr>`).join('')}</table>
  ${bi?`<div class="hasil" style="margin-top:10px">${row('Total biaya bahan',rp(bi))}${row('Modal per '+esc(r.satuan),rp(bi/(+target||+r.hasil||1)))}</div>`:''}${r.cat?`<p class="hint" style="margin-top:8px">${esc(r.cat)}</p>`:''}`},
live:{sk(o){const r=D.rs.find(x=>x.id===o.id);APP.skala[o.id]=o.target;return APP.tabel(r,o.target)}},
form_(r){return `<form data-form="simpan">${F.sembunyi('id',r.id)}${F.teks('nama','Nama resep',r.nama,{req:1})}<div class="g2">${F.angka('hasil','Hasil resep',r.hasil,{req:1})}${F.teks('satuan','Satuan hasil',r.satuan,{ph:'porsi / pcs / gelas'})}</div>
  <h3>Bahan</h3>${F.baris('bahan',[{n:'nama',l:'Nama bahan',span:1},{n:'qty',l:'Takaran',t:'angka'},{n:'sat',l:'Satuan'},{n:'harga',l:'Harga/satuan',t:'uang'}],r.bahan||[],'+ Tambah bahan')}
  ${F.area('cat','Catatan cara buat (opsional)',r.cat)}<div class="acts"><button class="btn main">Simpan</button>${r.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${r.id}">Hapus</button>`:''}</div></form>`},
teks(r,t){const k=(+t||+r.hasil)/(+r.hasil||1);return `*${r.nama}* — untuk ${angka(+t||r.hasil)} ${r.satuan}\n\n`+r.bahan.map(b=>`• ${b.nama}: ${APP.fmt(b.qty*k)} ${b.sat}`).join('\n')+(r.cat?`\n\nCatatan: ${r.cat}`:'')},
act:{
  baru(){buka('Resep baru',APP.form_({hasil:'',satuan:'porsi',bahan:[]}));return false},
  buka(el){const r=D.rs.find(x=>x.id===el.dataset.id);buka(r.nama,APP.lembar(r,APP.skala[r.id]));return false},
  ubah(el){buka('Ubah resep',APP.form_(D.rs.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus resep ini?'))return false;D.rs=D.rs.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const r=D.rs.find(x=>x.id===el.dataset.id);kirimWA('',APP.teks(r,APP.skala[r.id]));return false},
  pdf(el){const r=D.rs.find(x=>x.id===el.dataset.id);buatPDF(APP.pdf,r,APP.skala[r.id]);return false}
},
form:{hitung(){return false},simpan(o){o.hasil=+o.hasil||1;o.satuan=o.satuan||'porsi';if(!o.id){o.id=uid();D.rs.push(o)}else D.rs[D.rs.findIndex(x=>x.id===o.id)]=o;toast('Resep disimpan')}},
pdf(logo,r,t){t=+t||+r.hasil;const k=t/(+r.hasil||1),bi=APP.biaya(r)*k,doc=pdfDoc('Resep');doc.kop(logo,[r.nama,'Untuk '+angka(t)+' '+r.satuan]);
  doc.table([{t:'Bahan',w:4},{t:'Takaran',w:2,a:'r'}].concat(bi?[{t:'Biaya',w:1.6,a:'r'}]:[]),r.bahan.map(b=>[b.nama,APP.fmt(b.qty*k)+' '+b.sat].concat(bi?[rp(b.qty*k*(+b.harga||0))]:[])));
  if(bi)doc.kv([['Total biaya bahan',rp(bi),{bold:1}],['Modal per '+r.satuan,rp(bi/t)]]);if(r.cat){doc.h('Catatan');doc.p(r.cat)}return [doc,'resep-'+r.nama]}
};
