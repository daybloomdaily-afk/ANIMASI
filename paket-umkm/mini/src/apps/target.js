const APP={slug:'target',judul:'Target Penjualan',ikon:'target',kategori:'Jualan Harian',
ringkas:'Pasang target omzet bulanan, isi penjualan tiap hari, dan lihat berapa yang harus dikejar per hari supaya target tercapai.',
bantu:['Isi <b>target omzet</b> bulan ini dan jumlah hari buka.',
  'Setiap tutup toko, ketuk tanggal hari ini lalu isi omzet hari itu.',
  'Lihat progres: sudah tercapai berapa persen, kurang berapa, dan <b>target per hari</b> untuk sisa hari.',
  'Kirim progres ke grup WA tim supaya semua semangat.'],
awal:()=>({tg:{}}),
contoh:()=>{const bl=bulanIni(),d=+hariIni().slice(8),h={};for(let i=1;i<d;i++)h[bl+'-'+String(i).padStart(2,'0')]=[1450000,1720000,980000,2100000,1600000,1850000,0][i%7];return {tg:{[bl]:{target:45000000,buka:26,h}}}},
bln:null,
cur(){const b=APP.bln||bulanIni();D.tg[b]=D.tg[b]||{target:'',buka:26,h:{}};return [b,D.tg[b]]},
hit(b,x){const [y,m]=b.split('-').map(Number),nHari=new Date(y,m,0).getDate(),tot=jml(Object.values(x.h),v=>v),hariIsi=Object.values(x.h).filter(v=>+v>0).length;
  const kini=b===bulanIni()?+hariIni().slice(8):b<bulanIni()?nHari+1:1,sisaKal=Math.max(0,nHari-kini+1),sisaBuka=Math.max(1,Math.round(sisaKal*(+x.buka||26)/nHari)),kurang=Math.max(0,(+x.target||0)-tot);
  return {nHari,tot,hariIsi,rata:hariIsi?tot/hariIsi:0,pct:x.target?tot/x.target*100:0,kurang,perHari:kurang/sisaBuka,sisaBuka,proyeksi:hariIsi?tot/hariIsi*(+x.buka||26):0}},
view(){const [b,x]=APP.cur(),h=APP.hit(b,x);
  return `<div class="chips"><button data-act="geser" data-n="-1">‹</button><button class="on">${namaBulan(b)}</button><button data-act="geser" data-n="1">›</button></div>
  <form class="card" data-form="atur">${F.sembunyi('b',b)}<div class="g2">${F.uang('target','Target omzet bulan ini',x.target)}${F.angka('buka','Hari buka sebulan',x.buka)}</div><button class="btn sm main">Simpan target</button></form>
  ${x.target?`<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:26px">${persen(h.pct)}</b><span class="hint">${rp(h.tot)} dari ${rp(x.target)}</span></div>
  <div style="height:14px;border-radius:99px;background:var(--b2);overflow:hidden;margin:8px 0"><div style="height:100%;width:${Math.min(100,h.pct)}%;background:var(--b);border-radius:99px"></div></div>
  ${row('Kurang',rp(h.kurang),h.kurang?'bad':'ok')}${row('Harus dikejar per hari (sisa ±'+h.sisaBuka+' hari buka)',h.kurang?rp(h.perHari):'Target tercapai 🎉')}${row('Rata-rata per hari sejauh ini',rp(h.rata))}${row('Perkiraan akhir bulan',rp(h.proyeksi),h.proyeksi>=x.target?'ok':'warn')}</div>`:''}
  <h3>Omzet harian</h3><div class="list">${Array.from({length:h.nHari},(_,i)=>{const d=b+'-'+String(i+1).padStart(2,'0'),v=x.h[d];return d>hariIni()?'':`<button class="item" data-act="isi" data-d="${d}"><div class="mid"><b>${tglID(d)}</b><small>${d===hariIni()?'Hari ini':''}</small></div><div class="r">${v!=null&&v!==''?rp(v):'<span class="tag">Isi</span>'}</div></button>`}).reverse().join('')}</div>
  <div class="acts"><button class="btn" data-act="kirim">💬 Kirim progres ke WA</button></div>`},
act:{
  geser(el){const [b]=APP.cur(),[y,m]=b.split('-').map(Number),d=new Date(y,m-1+(+el.dataset.n),1);APP.bln=isoTgl(d).slice(0,7)},
  isi(el){const [,x]=APP.cur(),d=el.dataset.d;buka('Omzet '+tglID(d),`<form data-form="isi">${F.sembunyi('d',d)}${F.uang('v','Omzet hari ini',x.h[d]??'')}<p class="hint">Isi 0 kalau tutup.</p><div class="acts"><button class="btn main">Simpan</button></div></form>`);return false},
  kirim(){const [b,x]=APP.cur(),h=APP.hit(b,x);kirimWA('',`*Progres target ${namaBulan(b)}* — ${namaUsaha()}\n\n🎯 Target: ${rp(x.target)}\n✅ Tercapai: ${rp(h.tot)} (${persen(h.pct)})\n⏳ Kurang: ${rp(h.kurang)}\n\n${h.kurang?`Ayo kejar *${rp(h.perHari)} per hari*! 💪`:'Target tercapai! Terima kasih tim 🎉'}`);return false}
},
form:{atur(o){const x=D.tg[o.b];x.target=o.target;x.buka=+o.buka||26;toast('Target disimpan')},isi(o){const [,x]=APP.cur();if(o.v==='')delete x.h[o.d];else x.h[o.d]=+o.v;toast('Disimpan')}}
};
