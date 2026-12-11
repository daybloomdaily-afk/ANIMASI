const APP={slug:'stempel',judul:'Kartu Stempel Pelanggan',ikon:'star',kategori:'Promosi',
ringkas:'Kartu stempel digital: beli 10 gratis 1. Tambah stempel tiap pelanggan belanja, kirim status kartunya lewat WA.',
bantu:['Atur aturan di <b>Pengaturan</b>: berapa stempel untuk dapat hadiah, dan hadiahnya apa.',
  'Ketuk <b>+ Pelanggan</b>, isi nama dan nomor WA.',
  'Setiap pelanggan belanja, cari namanya lalu ketuk <b>+1 stempel</b>.',
  'Kalau stempel penuh, ketuk <b>Tukar hadiah</b>. Kirim kartu ke WA supaya pelanggan semangat balik lagi.'],
tabs:[['kartu','Kartu'],['atur','Pengaturan']],
awal:()=>({target:10,hadiah:'1 produk gratis',pl:[]}),
contoh:()=>({target:10,hadiah:'1 kopi susu gratis',pl:[{id:'a',nama:'Dimas',wa:'081233221100',st:7,tukar:1,akhir:tambahHari(hariIni(),-1)},{id:'b',nama:'Mbak Nisa',wa:'081277889900',st:9,tukar:0,akhir:hariIni()},{id:'c',nama:'Pak Hendra',wa:'',st:2,tukar:2,akhir:tambahHari(hariIni(),-12)}]}),
q:'',
kartu(p){const n=+D.target||10;return `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:8px 0">${Array.from({length:n},(_,i)=>`<span style="aspect-ratio:1;border-radius:50%;display:grid;place-items:center;border:2px ${i<p.st?'solid var(--b)':'dashed var(--line)'};background:${i<p.st?'var(--b)':'transparent'};color:#fff">${i<p.st?ik('star'):''}</span>`).join('')}</div>`},
daftar(){const q=APP.q,L=D.pl.filter(p=>!q||p.nama.toLowerCase().includes(q)).sort((a,b)=>(b.akhir||'').localeCompare(a.akhir||''));
  return L.length?`<div class="list">${L.map(p=>`<button class="item" data-act="buka" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)}</b><small>${p.akhir?'Terakhir '+kapan(p.akhir):''}${p.tukar?' · sudah tukar '+p.tukar+'×':''}</small></div><div class="r"><b>${p.st}/${D.target}</b>${p.st>=D.target?'<br><span class="tag ok">Penuh!</span>':''}</div></button>`).join('')}</div>`:kosong('','Belum ada pelanggan.')},
view(t){
  if(t==='atur')return `<form class="card" data-form="atur"><h2>Aturan kartu</h2>${F.angka('target','Jumlah stempel untuk dapat hadiah',D.target)}${F.teks('hadiah','Hadiahnya',D.hadiah)}<button class="btn main wide">Simpan</button></form>`;
  return `<div class="kpi"><div><small>Pelanggan</small><b>${D.pl.length}</b></div><div><small>Siap tukar hadiah</small><b>${D.pl.filter(p=>p.st>=D.target).length}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Pelanggan</button></div><input class="cari" type="search" data-cari value="${esc(APP.q)}" placeholder="Cari nama…" aria-label="Cari"><div id="dft">${APP.daftar()}</div>`},
cari(v){APP.q=v.toLowerCase();$('#dft').innerHTML=APP.daftar()},
lembar(p){buka(p.nama,`<div class="card" style="text-align:center"><b style="font-size:28px">${p.st} / ${D.target}</b><p class="hint" style="margin:0">Hadiah: ${esc(D.hadiah)}</p>${APP.kartu(p)}</div>
  <div class="acts"><button class="btn main" data-act="tambah" data-id="${p.id}">+1 stempel</button><button class="btn" data-act="kurang" data-id="${p.id}">−1</button>${p.st>=D.target?`<button class="btn main" data-act="tukar" data-id="${p.id}">🎁 Tukar hadiah</button>`:''}${p.wa?`<button class="btn" data-act="wa" data-id="${p.id}">💬 Kirim kartu ke WA</button>`:''}</div>
  <form data-form="simpan" style="margin-top:14px">${F.sembunyi('id',p.id)}<div class="g2">${F.teks('nama','Nama',p.nama,{req:1})}${F.wa('wa','No. WA',p.wa)}</div><div class="acts"><button class="btn main">Simpan</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button></div></form>`)},
ubahSt(id,d){const p=D.pl.find(x=>x.id===id);p.st=Math.max(0,p.st+d);if(d>0)p.akhir=hariIni();simpan();render();APP.lembar(p);return p},
act:{
  baru(){buka('Pelanggan baru',`<form data-form="simpan">${F.teks('nama','Nama','',{req:1})}${F.wa('wa','No. WA','')}${F.angka('st','Stempel awal',1)}<div class="acts"><button class="btn main">Simpan</button></div></form>`);return false},
  buka(el){APP.lembar(D.pl.find(x=>x.id===el.dataset.id));return false},
  tambah(el){const p=APP.ubahSt(el.dataset.id,1);toast(p.st>=D.target?'Stempel penuh! 🎉':'Stempel ditambah');return false},
  kurang(el){APP.ubahSt(el.dataset.id,-1);return false},
  tukar(el){const p=D.pl.find(x=>x.id===el.dataset.id);p.st-=+D.target;p.tukar=(p.tukar||0)+1;simpan();render();APP.lembar(p);toast('Hadiah ditukar 🎁');return false},
  hapus(el){if(!tanya('Hapus pelanggan ini?'))return false;D.pl=D.pl.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const p=D.pl.find(x=>x.id===el.dataset.id),n=+D.target,sisa=Math.max(0,n-p.st);
    kirimWA(p.wa,`Halo ${p.nama} 👋\nTerima kasih sudah belanja di *${namaUsaha()}*!\n\nKartu stempelmu:\n${'⭐'.repeat(Math.min(p.st,n))}${'⚪'.repeat(sisa)}\n*${p.st}/${n}*\n\n${sisa?`Tinggal ${sisa} lagi dapat *${D.hadiah}* 🎁`:`Stempel penuh! Tukar dengan *${D.hadiah}* di kunjungan berikutnya 🎉`}`);return false}
},
form:{atur(o){D.target=Math.max(1,+o.target||10);D.hadiah=o.hadiah;toast('Disimpan')},
  simpan(o){if(!o.id){o.id=uid();o.st=+o.st||0;o.tukar=0;o.akhir=hariIni();D.pl.push(o)}else{const p=D.pl.find(x=>x.id===o.id);p.nama=o.nama;p.wa=o.wa}toast('Disimpan')}}
};
