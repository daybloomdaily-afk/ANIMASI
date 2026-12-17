const APP={slug:'arisan',judul:'Catatan Arisan',ikon:'users',kategori:'Keuangan',
ringkas:'Kelola arisan: daftar anggota, iuran per putaran, siapa sudah bayar, kocok pemenang, dan pengingat lewat WA.',
bantu:['Isi <b>Pengaturan arisan</b>: nama arisan, iuran per putaran, dan daftar anggota beserta nomor WA.',
  'Tiap putaran, centang anggota yang sudah bayar. Yang belum bayar bisa diingatkan lewat WA.',
  'Ketuk <b>Kocok pemenang</b> untuk mengundi acak dari anggota yang belum pernah dapat. Bisa juga pilih manual.',
  'Kirim rekap putaran ke grup WA supaya semua transparan.'],
tabs:[['putaran','Putaran'],['anggota','Anggota'],['atur','Pengaturan']],
awal:()=>({nama:'',iuran:'',ang:[],put:[]}),
contoh:()=>({nama:'Arisan Ibu-ibu RT 03',iuran:200000,
  ang:[{id:'1',nama:'Bu Ani',wa:'081211110001'},{id:'2',nama:'Bu Sri',wa:'081211110002'},{id:'3',nama:'Bu Dewi',wa:'081211110003'},{id:'4',nama:'Bu Rina',wa:'081211110004'},{id:'5',nama:'Bu Yuli',wa:''},{id:'6',nama:'Bu Lastri',wa:'081211110006'}],
  put:[{id:'p1',ke:1,tgl:tambahHari(hariIni(),-30),bayar:['1','2','3','4','5','6'],menang:'3'},{id:'p2',ke:2,tgl:hariIni(),bayar:['1','2','4'],menang:''}]}),
aktif:()=>D.put[D.put.length-1],
nm:id=>(D.ang.find(a=>a.id===id)||{}).nama||'-',
view(t){
  if(t==='atur')return `<form class="card" data-form="atur"><h2>Pengaturan</h2>${F.teks('nama','Nama arisan',D.nama)}${F.uang('iuran','Iuran per orang per putaran',D.iuran)}<button class="btn main wide">Simpan</button></form>
    <p class="hint">Total uang per putaran = iuran × jumlah anggota (${rp((+D.iuran||0)*D.ang.length)}).</p>`;
  if(t==='anggota'){const sudah=new Set(D.put.map(p=>p.menang).filter(Boolean));
    return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="angBaru">+ Anggota</button></div>${D.ang.length?`<div class="list">${D.ang.map(a=>`<button class="item" data-act="angUbah" data-id="${a.id}"><div class="mid"><b>${esc(a.nama)}</b><small>${esc(a.wa||'tanpa WA')}</small></div><div class="r">${sudah.has(a.id)?'<span class="tag ok">Sudah dapat</span>':'<span class="tag">Belum dapat</span>'}</div></button>`).join('')}</div>`:kosong('','Belum ada anggota.')}`}
  const p=APP.aktif();if(!D.ang.length)return kosong('','Tambah anggota dulu di tab Anggota.');
  if(!p)return `<div class="acts"><button class="btn main" data-act="putBaru">Mulai putaran 1</button></div>`;
  const by=new Set(p.bayar),total=(+D.iuran||0)*D.ang.length;
  return `<div class="kpi"><div class="full"><small>${esc(D.nama||'Arisan')} · putaran ${p.ke} · ${tglID(p.tgl)}</small><b>${rp((+D.iuran||0)*by.size)} / ${rp(total)}</b></div><div><small>Sudah bayar</small><b>${by.size}/${D.ang.length}</b></div><div><small>Pemenang</small><b>${p.menang?esc(APP.nm(p.menang)):'-'}</b></div></div>
  <div class="list">${D.ang.map(a=>`<div class="item"><span class="tag ${by.has(a.id)?'ok':'bad'}">${by.has(a.id)?'Lunas':'Belum'}</span><div class="mid"><b>${esc(a.nama)}</b></div><button class="btn sm ${by.has(a.id)?'':'main'}" data-act="bayar" data-id="${a.id}">${by.has(a.id)?'Batal':'Bayar'}</button>${!by.has(a.id)&&a.wa?`<button class="btn sm" data-act="ingat" data-id="${a.id}" aria-label="Ingatkan">${ik('chat')}</button>`:''}</div>`).join('')}</div>
  <div class="acts"><button class="btn main" data-act="kocok">🎲 Kocok pemenang</button><button class="btn" data-act="kirim">💬 Kirim rekap</button><button class="btn" data-act="putBaru">Putaran berikutnya</button></div>
  ${D.put.length>1?`<h3 style="margin-top:16px">Riwayat pemenang</h3><div class="list">${D.put.slice(0,-1).reverse().map(x=>`<div class="item"><div class="mid"><b>Putaran ${x.ke}: ${esc(APP.nm(x.menang))}</b><small>${tglID(x.tgl)}</small></div></div>`).join('')}</div>`:''}`},
formAng(a){return `<form data-form="ang">${F.sembunyi('id',a.id)}${F.teks('nama','Nama',a.nama,{req:1})}${F.wa('wa','No. WA',a.wa)}<div class="acts"><button class="btn main">Simpan</button>${a.id?`<button type="button" class="btn bad" data-act="angHapus" data-id="${a.id}">Hapus</button>`:''}</div></form>`},
act:{
  angBaru(){buka('Anggota baru',APP.formAng({}));return false},
  angUbah(el){buka('Ubah anggota',APP.formAng(D.ang.find(a=>a.id===el.dataset.id)));return false},
  angHapus(el){if(!tanya('Hapus anggota ini?'))return false;D.ang=D.ang.filter(a=>a.id!==el.dataset.id);tutup()},
  putBaru(){const p=APP.aktif();if(p&&!p.menang&&!tanya('Putaran ini belum ada pemenang. Tetap lanjut?'))return false;D.put.push({id:uid(),ke:(p?p.ke:0)+1,tgl:hariIni(),bayar:[],menang:''});toast('Putaran baru dimulai')},
  bayar(el){const p=APP.aktif(),i=p.bayar.indexOf(el.dataset.id);if(i>=0)p.bayar.splice(i,1);else p.bayar.push(el.dataset.id)},
  ingat(el){const a=D.ang.find(x=>x.id===el.dataset.id),p=APP.aktif();kirimWA(a.wa,`Halo ${a.nama} 🙏\nMengingatkan iuran *${D.nama||'arisan'}* putaran ${p.ke} sebesar *${rp(D.iuran)}* belum tercatat.${U.bayar?'\n\nBisa transfer ke:\n'+U.bayar:''}\n\nTerima kasih 😊`);return false},
  kocok(){const p=APP.aktif(),sudah=new Set(D.put.map(x=>x.menang).filter(Boolean));
    if(p.menang&&!tanya('Putaran ini sudah ada pemenang. Kocok ulang?'))return false;if(p.menang)sudah.delete(p.menang);
    const c2=D.ang.filter(a=>!sudah.has(a.id));if(!c2.length){toast('Semua anggota sudah dapat. Arisan selesai 🎉');return false}
    const m=c2[Math.floor(Math.random()*c2.length)];p.menang=m.id;toast('Pemenang: '+m.nama+' 🎉')},
  kirim(){const p=APP.aktif(),by=new Set(p.bayar);kirimWA('',`*${D.nama||'Arisan'}* — putaran ${p.ke} (${tglID(p.tgl)})\n\nSudah bayar (${by.size}/${D.ang.length}):\n`+D.ang.filter(a=>by.has(a.id)).map(a=>'✅ '+a.nama).join('\n')+`\n\nBelum bayar:\n`+(D.ang.filter(a=>!by.has(a.id)).map(a=>'⏳ '+a.nama).join('\n')||'-')+`\n\nTerkumpul: *${rp((+D.iuran||0)*by.size)}*${p.menang?'\n🎉 Pemenang: *'+APP.nm(p.menang)+'*':''}`);return false}
},
form:{atur(o){Object.assign(D,o);toast('Disimpan')},ang(o){if(!o.id){o.id=uid();D.ang.push(o)}else D.ang[D.ang.findIndex(a=>a.id===o.id)]=o}}
};
