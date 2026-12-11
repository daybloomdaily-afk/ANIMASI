const APP={slug:'pelanggan',judul:'Data Pelanggan & Repeat Order',ikon:'users',kategori:'Promosi',
ringkas:'Simpan kontak pelanggan dan riwayat belanjanya. Tahu siapa yang lama tidak order, lalu sapa lagi lewat WA.',
bantu:['Ketuk <b>+ Pelanggan</b>, isi nama dan nomor WA.',
  'Setiap pelanggan belanja, buka datanya lalu <b>Catat order</b> (tanggal & nominal).',
  'Tab <b>Perlu disapa</b> menampilkan pelanggan yang lama tidak order. Ketuk <b>Sapa via WA</b> untuk kirim pesan yang sudah disiapkan.',
  'Tab <b>Pelanggan</b> bisa diurutkan dari yang paling sering atau paling besar belanja.'],
tabs:[['sapa','Perlu disapa'],['semua','Pelanggan'],['pesan','Template pesan']],
awal:()=>({org:[],hari:30,pesan:'Halo kak {nama} 👋 Sudah lama nih nggak mampir ke {usaha}. Kami kangen! Minggu ini ada promo spesial buat pelanggan setia. Mau dipesankan seperti biasa? 😊'}),
contoh(){const n=['Bu Sari','Mas Andi','Kak Dewi','Pak Rudi','Mbak Lia','Bang Tono','Ibu Wati'];
  return {...APP.awal(),org:n.map((x,i)=>({id:'o'+i,nama:x,wa:'0812'+String(30000000+i*1111111).slice(0,8),ket:i%2?'Suka pedas':'',order:Array.from({length:2+(i*3)%6},(_,j)=>({tgl:tambahHari(hariIni(),-(i*9+j*12)),jml:25000+((i+j)*7%6)*15000}))}))}},
urut:'terakhir',
info(o){const L=(o.order||[]).slice().sort((a,b)=>b.tgl.localeCompare(a.tgl));return {akhir:L[0]?.tgl,kali:L.length,total:jml(L,x=>x.jml)}},
view(t){
  if(t==='pesan')return `<form class="card" data-form="pesan"><h2>Template pesan sapa</h2><p class="hint">Pakai <b>{nama}</b> untuk nama pelanggan dan <b>{usaha}</b> untuk nama usahamu.</p>${F.area('pesan','Pesan',D.pesan)}${F.angka('hari','Dianggap lama tidak order setelah (hari)',D.hari)}<button class="btn main wide">Simpan</button></form>`;
  const all=D.org.map(o=>({...o,...APP.info(o)}));
  if(t==='sapa'){const L=all.filter(o=>!o.akhir||selisihHari(o.akhir,hariIni())>=(+D.hari||30)).sort((a,b)=>b.total-a.total);
    return `<p class="hint">Pelanggan yang tidak order ${angka(D.hari)} hari atau lebih. Paling atas = paling besar belanjanya.</p>
    ${L.length?`<div class="list">${L.map(o=>`<div class="item"><div class="mid"><b>${esc(o.nama)}</b><small>${o.akhir?'Terakhir '+kapan(o.akhir):'Belum pernah order'} · ${o.kali}× · ${rp(o.total)}</small></div><button class="btn sm main" data-act="sapa" data-id="${o.id}">Sapa via WA</button></div>`).join('')}</div>`:kosong('😊','Semua pelanggan masih aktif order.')}`}
  const s={terakhir:(a,b)=>(b.akhir||'').localeCompare(a.akhir||''),sering:(a,b)=>b.kali-a.kali,besar:(a,b)=>b.total-a.total,nama:(a,b)=>a.nama.localeCompare(b.nama)};
  return `<div class="kpi"><div><small>Pelanggan</small><b>${all.length}</b></div><div><small>Order bulan ini</small><b>${jml(all,o=>(o.order||[]).filter(x=>x.tgl.startsWith(bulanIni())).length)}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Pelanggan</button></div>
  <div class="chips">${[['terakhir','Terbaru'],['sering','Paling sering'],['besar','Paling besar'],['nama','A–Z']].map(([k,l])=>`<button class="${APP.urut===k?'on':''}" data-act="urut" data-u="${k}">${l}</button>`).join('')}</div>
  ${all.length?`<div class="list">${all.sort(s[APP.urut]).map(o=>`<button class="item" data-act="lihat" data-id="${o.id}"><div class="mid"><b>${esc(o.nama)}</b><small>${o.akhir?'Terakhir '+kapan(o.akhir):'Belum order'} · ${o.kali}× order</small></div><div class="r">${rp(o.total)}</div></button>`).join('')}</div>`:kosong('👥','Belum ada pelanggan.')}`},
form_(o){return `<form data-form="simpan">${F.sembunyi('id',o.id)}${F.teks('nama','Nama',o.nama,{req:1})}${F.wa('wa','No. WA',o.wa)}${F.teks('ket','Catatan (selera, alamat, dll.)',o.ket)}<button class="btn main wide">Simpan</button></form>`},
lembar(o){const i=APP.info(o);buka(o.nama,`<div class="hasil" style="margin:0 0 12px">${row('Total belanja',rp(i.total))}${row('Jumlah order',i.kali+'×')}${row('Terakhir order',i.akhir?tglID(i.akhir)+' ('+kapan(i.akhir)+')':'-')}${o.ket?row('Catatan',esc(o.ket)):''}</div>
  <form data-form="order" class="card">${F.sembunyi('id',o.id)}<h2>Catat order</h2><div class="g2">${F.tgl('tgl','Tanggal',hariIni())}${F.uang('jml','Nominal','')}</div><button class="btn main wide">Simpan order</button></form>
  <div class="card"><h2>Riwayat order</h2>${(o.order||[]).slice().sort((a,b)=>b.tgl.localeCompare(a.tgl)).slice(0,20).map(x=>row(tglID(x.tgl),rp(x.jml))).join('')||'<p class="hint">Belum ada.</p>'}</div>
  <div class="acts">${o.wa?`<button class="btn main" data-act="sapa" data-id="${o.id}">💬 Sapa via WA</button>`:''}<button class="btn" data-act="ubah" data-id="${o.id}">Ubah</button><button class="btn bad" data-act="hapus" data-id="${o.id}">Hapus</button></div>`)},
act:{
  urut(el){APP.urut=el.dataset.u},
  baru(){buka('Pelanggan baru',APP.form_({}));return false},
  lihat(el){APP.lembar(D.org.find(o=>o.id===el.dataset.id));return false},
  ubah(el){buka('Ubah pelanggan',APP.form_(D.org.find(o=>o.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus pelanggan ini?'))return false;D.org=D.org.filter(o=>o.id!==el.dataset.id);tutup()},
  sapa(el){const o=D.org.find(x=>x.id===el.dataset.id);if(!o.wa){toast('Nomor WA belum diisi');return false}kirimWA(o.wa,D.pesan.replace(/\{nama\}/g,o.nama).replace(/\{usaha\}/g,namaUsaha()));return false}
},
form:{simpan(o){if(!o.id){o.id=uid();o.order=[];D.org.push(o)}else{const i=D.org.findIndex(x=>x.id===o.id);D.org[i]={...D.org[i],...o}}toast('Tersimpan')},
  order(o){if(!o.jml){toast('Isi nominal');return false}const x=D.org.find(p=>p.id===o.id);x.order.push({tgl:o.tgl||hariIni(),jml:o.jml});toast('Order dicatat')},
  pesan(o){Object.assign(D,o);toast('Template disimpan')}}
};
