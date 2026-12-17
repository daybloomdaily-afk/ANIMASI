const APP={slug:'belanja',judul:'Daftar Belanja Bahan',ikon:'cart',kategori:'Jualan Harian',
ringkas:'Daftar belanja ke pasar/grosir yang bisa dicentang, lengkap perkiraan biaya. Kirim ke WA orang yang belanja.',
bantu:['Simpan <b>bahan langganan</b> sekali saja (nama, satuan, perkiraan harga, tempat beli).',
  'Ketuk bahan untuk memasukkannya ke <b>daftar belanja</b> dan isi jumlahnya.',
  'Saat belanja, centang yang sudah dibeli dan isi harga sebenarnya. Total dihitung otomatis.',
  'Kirim daftar ke WA orang yang belanja. Setelah selesai, ketuk <b>Selesai belanja</b> supaya tercatat di riwayat.'],
tabs:[['daftar','Daftar belanja'],['bahan','Bahan langganan'],['riwayat','Riwayat']],
awal:()=>({bahan:[],daftar:[],riwayat:[]}),
contoh:()=>({bahan:[{id:'b1',nama:'Beras',sat:'kg',harga:14000,tempat:'Grosir'},{id:'b2',nama:'Minyak goreng',sat:'liter',harga:18000,tempat:'Grosir'},{id:'b3',nama:'Cabai rawit',sat:'kg',harga:60000,tempat:'Pasar'},{id:'b4',nama:'Bawang merah',sat:'kg',harga:38000,tempat:'Pasar'},{id:'b5',nama:'Ayam potong',sat:'ekor',harga:42000,tempat:'Pasar'},{id:'b6',nama:'Gas 3 kg',sat:'tabung',harga:22000,tempat:'Pangkalan'}],
  daftar:[{id:'d1',nama:'Ayam potong',sat:'ekor',qty:5,harga:42000,tempat:'Pasar',ok:true,beli:210000},{id:'d2',nama:'Cabai rawit',sat:'kg',qty:1,harga:60000,tempat:'Pasar',ok:false},{id:'d3',nama:'Minyak goreng',sat:'liter',qty:4,harga:18000,tempat:'Grosir',ok:false}],
  riwayat:[{id:'r1',tgl:tambahHari(hariIni(),-3),total:486000,n:7},{id:'r2',tgl:tambahHari(hariIni(),-6),total:512000,n:8}]}),
est:d=>(+d.qty||0)*(+d.harga||0),
real:d=>d.ok?(d.beli!==''&&d.beli!=null?+d.beli:APP.est(d)):0,
view(t){
  if(t==='bahan')return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="bahanBaru">+ Bahan</button></div>
    ${D.bahan.length?`<div class="list">${D.bahan.map(b=>`<div class="item"><div class="mid"><b>${esc(b.nama)}</b><small>${rp(b.harga)}/${esc(b.sat)}${b.tempat?' · '+esc(b.tempat):''}</small></div><button class="btn sm main" data-act="masuk" data-id="${b.id}">+ Daftar</button><button class="btn sm" data-act="bahanUbah" data-id="${b.id}" aria-label="Ubah">${ik('edit')}</button></div>`).join('')}</div>`:kosong('','Belum ada bahan langganan.')}`;
  if(t==='riwayat'){const bln=D.riwayat.filter(r=>r.tgl.startsWith(bulanIni()));
    return `<div class="kpi"><div class="full"><small>Belanja bulan ini</small><b>${rp(jml(bln,r=>r.total))}</b></div></div>${D.riwayat.length?`<div class="list">${[...D.riwayat].sort((a,b)=>b.tgl.localeCompare(a.tgl)).map(r=>`<div class="item"><div class="mid"><b>${tglID(r.tgl)}</b><small>${r.n} barang</small></div><div class="r">${rp(r.total)}</div></div>`).join('')}</div>`:kosong('','Belum ada riwayat.')}`}
  const tempat=[...new Set(D.daftar.map(d=>d.tempat||'Lainnya'))],sudah=D.daftar.filter(d=>d.ok).length;
  return `<div class="kpi"><div><small>Perkiraan total</small><b>${rp(jml(D.daftar,APP.est))}</b></div><div><small>Sudah dibelanjakan</small><b>${rp(jml(D.daftar,APP.real))}</b></div><div class="full"><small>Progres</small><b>${sudah} dari ${D.daftar.length} barang</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="item">+ Barang</button>${D.daftar.length?`<button class="btn" data-act="kirim">💬 Kirim ke WA</button><button class="btn" data-act="selesai">✅ Selesai belanja</button>`:''}</div>
  ${D.daftar.length?tempat.map(tp=>`<h3>${esc(tp)}</h3><div class="list">${D.daftar.filter(d=>(d.tempat||'Lainnya')===tp).map(d=>`<button class="item" data-act="buka" data-id="${d.id}"><span class="tag ${d.ok?'ok':''}">${d.ok?'✓':'○'}</span><div class="mid"><b style="${d.ok?'text-decoration:line-through;opacity:.6':''}">${esc(d.nama)}</b><small>${angka(d.qty)} ${esc(d.sat)} × ${rp(d.harga)}</small></div><div class="r">${rp(d.ok?APP.real(d):APP.est(d))}</div></button>`).join('')}</div>`).join(''):kosong('','Daftar kosong. Tambah dari tab Bahan langganan.')}`},
formItem(d){return `<form data-form="item">${F.sembunyi('id',d.id)}${F.teks('nama','Nama barang',d.nama,{req:1})}<div class="g2">${F.angka('qty','Jumlah',d.qty)}${F.teks('sat','Satuan',d.sat)}</div>
  <div class="g2">${F.uang('harga','Perkiraan harga/satuan',d.harga)}${F.teks('tempat','Tempat beli',d.tempat)}</div>${F.cek('ok','Sudah dibeli',d.ok)}${F.uang('beli','Harga total sebenarnya (kalau beda)',d.beli??'')}
  <div class="acts"><button class="btn main">Simpan</button>${d.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${d.id}">Hapus</button>`:''}</div></form>`},
formBahan(b){return `<form data-form="bahan">${F.sembunyi('id',b.id)}${F.teks('nama','Nama bahan',b.nama,{req:1})}<div class="g2">${F.teks('sat','Satuan',b.sat,{ph:'kg / liter / ikat'})}${F.uang('harga','Perkiraan harga',b.harga)}</div>${F.teks('tempat','Tempat beli',b.tempat,{ph:'Pasar / Grosir'})}
  <div class="acts"><button class="btn main">Simpan</button>${b.id?`<button type="button" class="btn bad" data-act="bahanHapus" data-id="${b.id}">Hapus</button>`:''}</div></form>`},
act:{
  item(){buka('Tambah barang',APP.formItem({qty:1}));return false},
  buka(el){buka('Barang',APP.formItem(D.daftar.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){D.daftar=D.daftar.filter(x=>x.id!==el.dataset.id);tutup()},
  masuk(el){const b=D.bahan.find(x=>x.id===el.dataset.id),ada=D.daftar.find(d=>d.nama===b.nama);if(ada){ada.qty=(+ada.qty||0)+1}else D.daftar.push({id:uid(),nama:b.nama,sat:b.sat,qty:1,harga:b.harga,tempat:b.tempat,ok:false});toast(b.nama+' masuk daftar')},
  bahanBaru(){buka('Bahan langganan',APP.formBahan({}));return false},
  bahanUbah(el){buka('Ubah bahan',APP.formBahan(D.bahan.find(x=>x.id===el.dataset.id)));return false},
  bahanHapus(el){D.bahan=D.bahan.filter(x=>x.id!==el.dataset.id);tutup()},
  kirim(){const tempat=[...new Set(D.daftar.map(d=>d.tempat||'Lainnya'))];
    kirimWA('',`*Daftar belanja ${namaUsaha()}* (${tglID(hariIni())})\n`+tempat.map(tp=>`\n_${tp}_\n`+D.daftar.filter(d=>(d.tempat||'Lainnya')===tp).map(d=>`${d.ok?'✅':'⬜'} ${d.nama} — ${angka(d.qty)} ${d.sat}`).join('\n')).join('\n')+`\n\nPerkiraan total: ${rp(jml(D.daftar,APP.est))}`);return false},
  selesai(){const ok=D.daftar.filter(d=>d.ok);if(!ok.length){toast('Belum ada yang dicentang');return false}
    if(!tanya('Simpan '+ok.length+' barang yang sudah dibeli ke riwayat dan hapus dari daftar?'))return false;
    D.riwayat.push({id:uid(),tgl:hariIni(),total:jml(ok,APP.real),n:ok.length});D.daftar=D.daftar.filter(d=>!d.ok);toast('Tersimpan di riwayat')}
},
form:{
  item(o){if(o.beli==='')delete o.beli;if(!o.id){o.id=uid();D.daftar.push(o)}else D.daftar[D.daftar.findIndex(x=>x.id===o.id)]=o},
  bahan(o){if(!o.id){o.id=uid();D.bahan.push(o)}else D.bahan[D.bahan.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}
}
};
