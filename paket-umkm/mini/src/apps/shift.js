const APP={slug:'shift',judul:'Jadwal Shift Karyawan',ikon:'calendar',kategori:'Keuangan',
ringkas:'Atur jadwal shift mingguan karyawan dengan sekali ketuk, salin dari minggu lalu, lalu kirim ke grup WA atau cetak PDF.',
bantu:['Isi daftar <b>karyawan</b> dan jenis <b>shift</b> (misal Pagi 07–15, Siang 15–23) di tab Pengaturan.',
  'Di tab Jadwal, ketuk nama karyawan pada hari tertentu untuk mengganti shift-nya (berganti urut: Pagi → Siang → Libur …).',
  'Ketuk <b>Salin minggu lalu</b> supaya tidak mengisi dari nol.',
  'Kirim jadwal ke grup WA karyawan atau buat PDF untuk ditempel.'],
tabs:[['jadwal','Jadwal'],['atur','Pengaturan']],
awal:()=>({kar:[],sh:[{k:'P',nama:'Pagi',jam:'07.00–15.00'},{k:'S',nama:'Siang',jam:'15.00–23.00'},{k:'L',nama:'Libur',jam:''}],j:{}}),
contoh:()=>{const j={},sen=APP.senin(hariIni()),pola={a:'PPPSSLP',b:'SSLPPPS',c:'LPPPSSS',d:'PSSLPPP'};
  for(let i=0;i<7;i++){const t=tambahHari(sen,i);j[t]={};for(const k in pola)j[t][k]=pola[k][i]}
  return {kar:[{id:'a',nama:'Rina'},{id:'b',nama:'Dodi'},{id:'c',nama:'Sari'},{id:'d',nama:'Agus'}],sh:[{k:'P',nama:'Pagi',jam:'07.00–15.00'},{k:'S',nama:'Siang',jam:'15.00–23.00'},{k:'L',nama:'Libur',jam:''}],j}},
senin(t){const d=keTgl(t).getDay();return tambahHari(t,d===0?-6:1-d)},
mg:null,
HR:['Min','Sen','Sel','Rab','Kam','Jum','Sab'],
hari(t){return APP.HR[keTgl(t).getDay()]+' '+tglID(t).slice(0,-5)},
sh:k=>D.sh.find(s=>s.k===k),
view(t){
  if(t==='atur')return `<form class="card" data-form="atur"><h2>Karyawan</h2>${F.baris('kar',[{n:'nama',l:'Nama'}],D.kar,'+ Tambah karyawan')}
    <h2 style="margin-top:14px">Jenis shift</h2>${F.baris('sh',[{n:'k',l:'Kode',w:'.6fr'},{n:'nama',l:'Nama'},{n:'jam',l:'Jam'}],D.sh,'+ Tambah shift')}<p class="hint">Kode 1 huruf, misal P / S / M / L. Shift "Libur" boleh tanpa jam.</p><button class="btn main wide">Simpan</button></form>`;
  if(!D.kar.length)return kosong('','Isi daftar karyawan dulu di tab Pengaturan.');
  const sen=APP.mg||APP.senin(hariIni()),hr=Array.from({length:7},(_,i)=>tambahHari(sen,i));
  return `<div class="chips"><button data-act="geser" data-n="-7">‹ Minggu lalu</button><button class="on">${tglID(sen).slice(0,-5)} – ${tglID(hr[6])}</button><button data-act="geser" data-n="7">Minggu depan ›</button></div>
  <p class="hint">Ketuk nama untuk ganti shift: ${D.sh.map(s=>`<b>${esc(s.k)}</b> = ${esc(s.nama)}`).join(', ')}.</p>
  ${hr.map(d=>`<div class="card" style="padding:12px 14px${d===hariIni()?';border-color:var(--b)':''}"><b>${APP.hari(d)}</b>${d===hariIni()?' <span class="tag ok">Hari ini</span>':''}<div class="chips" style="margin:8px 0 0">${D.kar.map(k=>{const s=APP.sh((D.j[d]||{})[k.id]);return `<button class="${s&&!/libur/i.test(s.nama)?'on':''}" data-act="ganti" data-d="${d}" data-k="${k.id}">${esc(k.nama)} · ${s?esc(s.k):'–'}</button>`}).join('')}</div></div>`).join('')}
  <div class="acts"><button class="btn" data-act="salin">Salin minggu lalu</button><button class="btn main" data-act="kirim">💬 Kirim ke WA</button><button class="btn" data-act="pdf">📄 PDF</button></div>`},
act:{
  geser(el){APP.mg=tambahHari(APP.mg||APP.senin(hariIni()),+el.dataset.n)},
  ganti(el){const d=el.dataset.d,k=el.dataset.k;D.j[d]=D.j[d]||{};const ks=D.sh.map(s=>s.k),i=ks.indexOf(D.j[d][k]);D.j[d][k]=ks[(i+1)%ks.length]},
  salin(){const sen=APP.mg||APP.senin(hariIni());if(!tanya('Jadwal minggu ini diganti dengan jadwal minggu lalu?'))return false;for(let i=0;i<7;i++){const a=tambahHari(sen,i-7);if(D.j[a])D.j[tambahHari(sen,i)]={...D.j[a]}}toast('Disalin')},
  kirim(){const sen=APP.mg||APP.senin(hariIni());
    kirimWA('',`*Jadwal shift ${namaUsaha()}*\n${tglID(sen)} – ${tglID(tambahHari(sen,6))}\n`+Array.from({length:7},(_,i)=>{const d=tambahHari(sen,i);return `\n*${APP.hari(d)}*\n`+D.sh.map(s=>{const n=D.kar.filter(k=>(D.j[d]||{})[k.id]===s.k).map(k=>k.nama);return n.length?`${s.nama}${s.jam?' ('+s.jam+')':''}: ${n.join(', ')}`:''}).filter(Boolean).join('\n')}).join('\n'));return false},
  pdf(){buatPDF(APP.pdf);return false}
},
form:{atur(o){D.kar=o.kar.filter(k=>k.nama).map(k=>({id:(D.kar.find(x=>x.nama===k.nama)||{}).id||uid(),nama:k.nama}));D.sh=o.sh.filter(s=>s.k).map(s=>({...s,k:String(s.k).toUpperCase().slice(0,2)}));toast('Disimpan')}},
pdf(logo){const sen=APP.mg||APP.senin(hariIni()),hr=Array.from({length:7},(_,i)=>tambahHari(sen,i)),doc=pdfDoc('Jadwal Shift');doc.kop(logo,[tglID(sen)+' - '+tglID(hr[6])]);
  doc.table([{t:'Karyawan',w:2.2}].concat(hr.map(d=>({t:APP.hari(d),w:1.3,a:'c'}))),D.kar.map(k=>[k.nama].concat(hr.map(d=>{const s=APP.sh((D.j[d]||{})[k.id]);return s?s.nama:'-'}))),{size:8.5});
  doc.h('Keterangan');doc.kv(D.sh.map(s=>[s.k+' = '+s.nama,s.jam||'-']));return [doc,'jadwal-shift-'+sen]}
};
