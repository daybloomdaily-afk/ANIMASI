const APP={slug:'antrean',judul:'Antrean & Booking',ikon:'scissors',kategori:'Khusus Usaha',
ringkas:'Untuk salon, barbershop, klinik kecantikan, bengkel cuci. Atur antrean hari ini, booking jam, dan hitung komisi tiap kapster.',
bantu:['Isi daftar <b>layanan</b> dan nama <b>kapster/staf</b> beserta komisinya di tab Pengaturan.',
  'Pelanggan datang: ketuk <b>+ Antrean</b>. Nomor antrean otomatis. Pelanggan booking: ketuk <b>+ Booking</b> dan pilih tanggal & jam.',
  'Ketuk antrean untuk mengubah status: Menunggu → Dilayani → Selesai (catat pembayaran).',
  'Kirim pengingat booking atau kabar "giliran kamu" lewat WA. Lihat omzet & komisi staf di tab <b>Rekap</b>.'],
tabs:[['hari','Hari ini'],['booking','Booking'],['rekap','Rekap'],['atur','Layanan & staf']],
awal:()=>({layanan:[{id:'a',nama:'Potong rambut',harga:35000,menit:30},{id:'b',nama:'Potong + cuci',harga:45000,menit:40},{id:'c',nama:'Cukur jenggot',harga:15000,menit:15},{id:'d',nama:'Creambath',harga:60000,menit:60}],staf:[{id:'s1',nama:'Kapster 1',komisi:40}],q:[]}),
contoh(){const a=APP.awal();a.staf=[{id:'s1',nama:'Bang Riko',komisi:40},{id:'s2',nama:'Mas Adit',komisi:40}];
  const q=[],mk=(d,no,nama,wa,l,s,st,jam)=>{const lay=a.layanan.find(x=>x.id===l);q.push({id:'q'+d+no,tgl:tambahHari(hariIni(),d),no,nama,wa,l,lay:lay.nama,harga:lay.harga,s,st,jam,booking:!!jam})};
  [[-2,1,'Andre','','a','s1','Selesai'],[-2,2,'Bima','','b','s2','Selesai'],[-1,1,'Doni','','a','s2','Selesai'],[-1,2,'Fajar','','d','s1','Selesai'],[-1,3,'Gilang','','c','s1','Selesai'],
   [0,1,'Hadi','081200000001','a','s1','Selesai'],[0,2,'Irfan','081200000002','b','s2','Dilayani'],[0,3,'Joni','081200000003','a','s1','Menunggu'],[0,4,'Kevin','','c','','Menunggu']].forEach(r=>mk(...r));
  mk(0,5,'Pak Lukman','081200000005','d','s2','Menunggu','16:00');mk(1,1,'Mas Rangga','081200000006','b','s1','Menunggu','10:00');mk(2,1,'Kak Sinta','081200000007','d','s2','Menunggu','13:30');
  return {...a,q}},
view(t){
  if(t==='atur')return `<form class="card" data-form="atur"><h2>Layanan</h2>${F.baris('layanan',[{n:'nama',l:'Layanan',span:1},{n:'harga',l:'Harga',t:'uang'},{n:'menit',l:'Durasi (menit)',t:'angka'}],D.layanan,'+ Tambah layanan')}
    <h2 style="margin-top:14px">Kapster / staf</h2>${F.baris('staf',[{n:'nama',l:'Nama',w:'1.6fr'},{n:'komisi',l:'Komisi %',t:'angka'}],D.staf,'+ Tambah staf')}<button class="btn main wide">Simpan</button></form>`;
  if(t==='rekap'){const dari=bulanIni()+'-01',L=D.q.filter(x=>x.st==='Selesai'&&x.tgl>=dari),hari=D.q.filter(x=>x.st==='Selesai'&&x.tgl===hariIni());
    return `<div class="kpi"><div class="full"><small>Omzet bulan ini</small><b>${rp(jml(L,x=>x.harga))}</b></div><div><small>Pelanggan bulan ini</small><b>${L.length}</b></div><div><small>Omzet hari ini</small><b>${rp(jml(hari,x=>x.harga))}</b></div></div>
    <div class="card"><h2>Komisi staf bulan ini</h2>${D.staf.map(s=>{const k=L.filter(x=>x.s===s.id);return row(`${esc(s.nama)} <small class="mute">(${k.length} pelanggan, ${rp(jml(k,x=>x.harga))})</small>`,rp(jml(k,x=>x.harga)*(+s.komisi||0)/100))}).join('')}</div>
    <div class="card"><h2>Layanan terlaris</h2>${Object.entries(L.reduce((a,x)=>(a[x.lay]=(a[x.lay]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]).map(([n,c])=>row(esc(n),c+'×')).join('')||'<p class="hint">Belum ada.</p>'}</div>`}
  if(t==='booking'){const L=D.q.filter(x=>x.booking&&x.tgl>hariIni()).sort((a,b)=>(a.tgl+a.jam).localeCompare(b.tgl+b.jam));
    return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru" data-b="1">+ Booking</button></div>${L.length?`<div class="list">${L.map(APP.item).join('')}</div>`:kosong('📅','Belum ada booking untuk hari-hari berikutnya.')}`}
  const L=D.q.filter(x=>x.tgl===hariIni()).sort((a,b)=>({Dilayani:0,Menunggu:1,Selesai:2}[a.st]-{Dilayani:0,Menunggu:1,Selesai:2}[b.st])||(a.jam||'99').localeCompare(b.jam||'99')||a.no-b.no);
  const tunggu=L.filter(x=>x.st==='Menunggu').length;
  return `<div class="kpi"><div><small>Menunggu</small><b>${tunggu}</b></div><div><small>Selesai hari ini</small><b>${L.filter(x=>x.st==='Selesai').length}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Antrean</button><button class="btn" data-act="baru" data-b="1">+ Booking</button></div>
  ${L.length?`<div class="list">${L.map(APP.item).join('')}</div>`:kosong('💈','Belum ada antrean hari ini.')}`},
item:x=>{const s=D.staf.find(y=>y.id===x.s);return `<button class="item" data-act="ubah" data-id="${x.id}"><div class="mid"><b>${x.booking?'📅 '+(x.tgl!==hariIni()?tglID(x.tgl)+' ':'')+x.jam:'No. '+x.no} · ${esc(x.nama)}</b><small>${esc(x.lay)}${s?' · '+esc(s.nama):''}</small></div><div class="r"><span class="tag ${x.st==='Selesai'?'ok':x.st==='Dilayani'?'':'warn'}">${esc(x.st)}</span><br><small>${rp(x.harga)}</small></div></button>`},
form_(x){return `<form data-form="simpan">${F.sembunyi('id',x.id)}${F.sembunyi('booking',x.booking?'1':'')}<div class="g2">${F.teks('nama','Nama pelanggan',x.nama,{req:1})}${F.wa('wa','No. WA',x.wa)}</div>
  ${F.pilih('l','Layanan',D.layanan.map(l=>[l.id,l.nama+' · '+rp(l.harga)]),x.l)}${F.pilih('s','Kapster / staf',[['','Siapa saja']].concat(D.staf.map(s=>[s.id,s.nama])),x.s)}
  ${x.booking?`<div class="g2">${F.tgl('tgl','Tanggal',x.tgl,{req:1})}${F.jam('jam','Jam',x.jam)}</div>`:''}${x.id?F.pilih('st','Status',['Menunggu','Dilayani','Selesai','Batal'],x.st):''}
  <div class="acts"><button class="btn main">Simpan</button>${x.id?`${x.st==='Menunggu'?`<button type="button" class="btn" data-act="status" data-id="${x.id}" data-s="Dilayani">▶ Mulai layani</button>`:''}${x.st==='Dilayani'?`<button type="button" class="btn" data-act="status" data-id="${x.id}" data-s="Selesai">✅ Selesai</button>`:''}
  ${x.wa?`<button type="button" class="btn" data-act="wa" data-id="${x.id}">💬 ${x.booking?'Ingatkan booking':'Panggil giliran'}</button>`:''}<button type="button" class="btn bad" data-act="hapus" data-id="${x.id}">Hapus</button>`:''}</div></form>`},
act:{
  baru(el){const b=!!el.dataset.b;buka(b?'Booking baru':'Antrean baru',APP.form_({booking:b,tgl:b?tambahHari(hariIni(),1):hariIni(),jam:b?'10:00':'',l:D.layanan[0]&&D.layanan[0].id}));return false},
  ubah(el){const x=D.q.find(y=>y.id===el.dataset.id);buka(x.nama,APP.form_(x));return false},
  status(el){const x=D.q.find(y=>y.id===el.dataset.id);x.st=el.dataset.s;tutup();toast(x.st==='Selesai'?'Selesai · '+rp(x.harga):'Sedang dilayani')},
  hapus(el){if(!tanya('Hapus antrean ini?'))return false;D.q=D.q.filter(y=>y.id!==el.dataset.id);tutup()},
  wa(el){const x=D.q.find(y=>y.id===el.dataset.id);kirimWA(x.wa,x.booking?`Halo kak ${x.nama} 😊\nMengingatkan booking di *${namaUsaha()}*:\n📅 ${tglPanjang(x.tgl)} jam ${x.jam}\n✂️ ${x.lay}\n\nSampai ketemu! Kalau ada perubahan, kabari kami ya 🙏`:`Halo kak ${x.nama} 😊\nSebentar lagi giliran kakak (No. ${x.no}) di *${namaUsaha()}*. Silakan merapat ya 🙏`);return false}
},
form:{
  simpan(o){const lay=D.layanan.find(l=>l.id===o.l)||{},b=!!o.booking;
    if(!o.id){const tgl=b?o.tgl:hariIni();const x={...o,id:uid(),booking:b,tgl,jam:b?o.jam:'',lay:lay.nama,harga:+lay.harga||0,st:'Menunggu',no:1+Math.max(0,...D.q.filter(y=>y.tgl===tgl).map(y=>y.no||0))};D.q.push(x);toast(b?'Booking disimpan':'Antrean No. '+x.no)}
    else{const i=D.q.findIndex(y=>y.id===o.id);D.q[i]={...D.q[i],...o,booking:b,lay:lay.nama,harga:+lay.harga||0};if(o.st==='Batal')D.q.splice(i,1);toast('Disimpan')}},
  atur(o){if(!o.layanan.length){toast('Minimal 1 layanan');return false}D.layanan=o.layanan.map((l,i)=>({...l,id:(D.layanan[i]&&D.layanan[i].id)||uid()}));D.staf=o.staf.map((s,i)=>({...s,id:(D.staf[i]&&D.staf[i].id)||uid()}));toast('Disimpan')}
}
};
