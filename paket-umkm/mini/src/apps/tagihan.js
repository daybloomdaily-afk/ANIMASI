const APP={slug:'tagihan',judul:'Pengingat Tagihan Usaha',ikon:'bell',kategori:'Keuangan',
ringkas:'Jangan sampai telat bayar listrik, sewa, internet, BPJS, atau cicilan bank. Lihat yang jatuh tempo, centang yang sudah dibayar tiap bulan.',
bantu:['Ketuk <b>+ Tagihan</b>, isi nama, jumlah (perkiraan), dan tanggal jatuh tempo tiap bulan.',
  'Bagian atas menampilkan tagihan yang belum dibayar bulan ini, urut dari yang paling dekat.',
  'Setelah bayar, ketuk <b>Sudah bayar</b> dan isi jumlah sebenarnya.',
  'Tab <b>Rekap</b> menunjukkan total biaya tetap per bulan.'],
tabs:[['bulan','Bulan ini'],['rekap','Rekap']],
awal:()=>({tg:[],bayar:{}}),
contoh:()=>{const b=bulanIni();return {tg:[{id:'a',nama:'Listrik PLN',jml:850000,tgl:20,ket:'ID pel 1234xxxx'},{id:'b',nama:'Sewa ruko',jml:2500000,tgl:5,ket:'Ke Pak Haji Amir'},{id:'c',nama:'Internet / WiFi',jml:350000,tgl:15,ket:''},{id:'d',nama:'Cicilan KUR',jml:1450000,tgl:25,ket:'Bank BRI'},{id:'e',nama:'BPJS Ketenagakerjaan',jml:120000,tgl:15,ket:'2 karyawan'}],
  bayar:{[b]:{b:{tgl:b+'-04',jml:2500000}}}}},
jt(t,b){const [y,m]=b.split('-').map(Number),n=new Date(y,m,0).getDate();return b+'-'+String(Math.min(+t.tgl||1,n)).padStart(2,'0')},
view(t){const b=bulanIni(),by=D.bayar[b]||{};
  if(t==='rekap'){const bl=Object.keys(D.bayar).sort().reverse().slice(0,12);
    return `<div class="kpi"><div class="full"><small>Perkiraan biaya tetap per bulan</small><b>${rp(jml(D.tg,x=>x.jml))}</b></div></div>
    ${bl.length?`<div class="list">${bl.map(k=>`<div class="item"><div class="mid"><b>${namaBulan(k)}</b><small>${Object.keys(D.bayar[k]).length} tagihan dibayar</small></div><div class="r">${rp(jml(Object.values(D.bayar[k]),v=>v.jml))}</div></div>`).join('')}</div>`:kosong('','Belum ada pembayaran tercatat.')}`}
  const L=D.tg.map(x=>({...x,due:APP.jt(x,b),lunas:by[x.id]})).sort((a,c)=>a.due.localeCompare(c.due)),blm=L.filter(x=>!x.lunas),sdh=L.filter(x=>x.lunas);
  return `<div class="kpi"><div><small>Belum dibayar</small><b>${rp(jml(blm,x=>x.jml))}</b></div><div><small>Sudah dibayar</small><b>${rp(jml(sdh,x=>x.lunas.jml))}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Tagihan</button></div>
  ${blm.length?`<h3>Belum dibayar · ${namaBulan(b)}</h3><div class="list">${blm.map(x=>{const n=selisihHari(hariIni(),x.due);return `<div class="item"><div class="mid"><b>${esc(x.nama)}</b><small>${rp(x.jml)} · ${tglID(x.due)} (${kapan(x.due)})</small></div>${n<0?'<span class="tag bad">Telat</span>':n<=3?'<span class="tag warn">Segera</span>':''}<button class="btn sm main" data-act="bayar" data-id="${x.id}">Sudah bayar</button></div>`}).join('')}</div>`:D.tg.length?'<div class="banner"><span>Semua tagihan bulan ini sudah dibayar 🎉</span></div>':''}
  ${sdh.length?`<h3 style="margin-top:14px">Sudah dibayar</h3><div class="list">${sdh.map(x=>`<div class="item"><span class="tag ok">✓</span><div class="mid"><b>${esc(x.nama)}</b><small>${tglID(x.lunas.tgl)}</small></div><div class="r">${rp(x.lunas.jml)}</div><button class="btn sm" data-act="batal" data-id="${x.id}" aria-label="Batalkan">↺</button></div>`).join('')}</div>`:''}
  ${D.tg.length?`<h3 style="margin-top:14px">Semua tagihan</h3><div class="list">${D.tg.map(x=>`<button class="item" data-act="ubah" data-id="${x.id}"><div class="mid"><b>${esc(x.nama)}</b><small>Tiap tanggal ${x.tgl}${x.ket?' · '+esc(x.ket):''}</small></div><div class="r">${rp(x.jml)}</div></button>`).join('')}</div>`:kosong('','Belum ada tagihan.')}`},
form_(x){return `<form data-form="simpan">${F.sembunyi('id',x.id)}${F.teks('nama','Nama tagihan',x.nama,{req:1,ph:'Listrik / sewa / cicilan'})}<div class="g2">${F.uang('jml','Jumlah (perkiraan)',x.jml)}${F.angka('tgl','Jatuh tempo tiap tanggal',x.tgl,{min:1})}</div>${F.teks('ket','Keterangan',x.ket,{ph:'No. pelanggan / rekening'})}
  <div class="acts"><button class="btn main">Simpan</button>${x.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${x.id}">Hapus</button>`:''}</div></form>`},
act:{
  baru(){buka('Tagihan baru',APP.form_({tgl:10}));return false},
  ubah(el){buka('Ubah tagihan',APP.form_(D.tg.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus tagihan ini?'))return false;D.tg=D.tg.filter(x=>x.id!==el.dataset.id);tutup()},
  bayar(el){const x=D.tg.find(t=>t.id===el.dataset.id);buka('Bayar '+x.nama,`<form data-form="bayar">${F.sembunyi('id',x.id)}<div class="g2">${F.uang('jml','Jumlah dibayar',x.jml)}${F.tgl('tgl','Tanggal bayar',hariIni())}</div><div class="acts"><button class="btn main">Simpan</button></div></form>`);return false},
  batal(el){const b=bulanIni();if(!tanya('Batalkan tanda sudah bayar?'))return false;delete (D.bayar[b]||{})[el.dataset.id]}
},
form:{simpan(o){o.tgl=Math.min(31,Math.max(1,Math.round(+o.tgl||1)));if(!o.id){o.id=uid();D.tg.push(o)}else D.tg[D.tg.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')},
  bayar(o){const b=bulanIni();D.bayar[b]=D.bayar[b]||{};D.bayar[b][o.id]={tgl:o.tgl||hariIni(),jml:o.jml};toast('Tercatat sudah dibayar')}}
};
