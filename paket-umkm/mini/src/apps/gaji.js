const APP={slug:'gaji',judul:'Gaji & Absen Karyawan',ikon:'briefcase',kategori:'Keuangan',
ringkas:'Absen harian sekali ketuk, catat kasbon, lalu gaji dihitung otomatis lengkap dengan slip gaji PDF / WA.',
bantu:['Tab <b>Karyawan</b>: tambahkan karyawan, pilih gaji <b>harian</b> atau <b>bulanan</b>, dan uang makan per hari masuk (opsional).',
  'Tab <b>Absen</b>: tiap hari ketuk status tiap karyawan (Hadir / Izin / Libur / Alpa).',
  'Catat <b>kasbon</b> (pinjaman) di data karyawan. Kasbon otomatis memotong gaji.',
  'Tab <b>Gaji</b>: pilih periode, lihat rincian, lalu kirim <b>slip gaji</b> lewat WA atau PDF.'],
tabs:[['absen','Absen'],['gaji','Gaji'],['karyawan','Karyawan']],
awal:()=>({kar:[],absen:{},kasbon:[],dari:'',sampai:''}),
contoh(){const kar=[{id:'k1',nama:'Rina',wa:'081211110000',jenis:'harian',gaji:90000,makan:15000},{id:'k2',nama:'Dodi',wa:'081222220000',jenis:'bulanan',gaji:2400000,makan:0,hk:26}];
  const absen={};for(let d=13;d>=0;d--){const t=tambahHari(hariIni(),-d);absen[t]={k1:d%6===5?'L':d===9?'I':'H',k2:d%7===6?'L':'H'}}
  return {kar,absen,kasbon:[{id:'b1',kid:'k1',tgl:tambahHari(hariIni(),-5),jml:100000,ket:'Kasbon'}],dari:tambahHari(hariIni(),-13),sampai:hariIni()}},
tglAbsen:null,
ST:{H:['Hadir','ok'],I:['Izin','warn'],L:['Libur','mute'],A:['Alpa','bad']},
rekap(k,dari,sampai){let H=0,I=0,L=0,A=0;for(const [t,v] of Object.entries(D.absen)){if(t<dari||t>sampai||!v[k.id])continue;({H:()=>H++,I:()=>I++,L:()=>L++,A:()=>A++})[v[k.id]]()}
  const pokok=k.jenis==='harian'?H*(+k.gaji||0):(+k.gaji||0)-(A*(+k.gaji||0)/(+k.hk||26)),makan=H*(+k.makan||0),kb=jml(D.kasbon.filter(x=>x.kid===k.id&&x.tgl>=dari&&x.tgl<=sampai),x=>x.jml);
  return {H,I,L,A,pokok,makan,kb,total:pokok+makan-kb}},
view(t){
  if(t==='karyawan')return (D.kar.length?`<div class="list">${D.kar.map(k=>`<button class="item" data-act="ubahK" data-id="${k.id}"><div class="mid"><b>${esc(k.nama)}</b><small>Gaji ${k.jenis} ${rp(k.gaji)}${k.makan?' · makan '+rp(k.makan)+'/hari':''}</small></div><div class="r">›</div></button>`).join('')}</div>`:kosong('👷','Belum ada karyawan.'))+
    `<div class="acts"><button class="btn main" data-act="baruK">+ Karyawan</button><button class="btn" data-act="kasbon">+ Catat kasbon</button></div>
    ${D.kasbon.length?`<div class="card" style="margin-top:12px"><h2>Kasbon terakhir</h2>${D.kasbon.slice(-10).reverse().map(x=>row(tglID(x.tgl)+' · '+esc((D.kar.find(k=>k.id===x.kid)||{}).nama||'-'),rp(x.jml)+` <button class="btn sm bad" data-act="hapusKb" data-id="${x.id}" aria-label="Hapus">✕</button>`)).join('')}</div>`:''}`;
  if(!D.kar.length)return kosong('👷','Tambahkan karyawan dulu.','<button class="btn main" data-act="_tab" data-t="karyawan">Ke tab Karyawan</button>');
  if(t==='gaji'){const dari=D.dari||bulanIni()+'-01',sampai=D.sampai||hariIni();
    return `<form class="card" data-form="periode"><div class="g2">${F.tgl('dari','Dari',dari)}${F.tgl('sampai','Sampai',sampai)}</div><button class="btn sm">Terapkan periode</button></form>
    ${D.kar.map(k=>{const r=APP.rekap(k,dari,sampai);return `<div class="card"><h2>${esc(k.nama)}</h2>${row('Hadir / izin / libur / alpa',`${r.H} / ${r.I} / ${r.L} / ${r.A}`)}${row('Gaji pokok',rp(r.pokok))}${r.makan?row('Uang makan',rp(r.makan)):''}${r.kb?row('Potong kasbon','-'+rp(r.kb),'bad'):''}${row('<b>Diterima</b>','<b>'+rp(r.total)+'</b>')}
      <div class="acts"><button class="btn sm main" data-act="slipWA" data-id="${k.id}">💬 Slip ke WA</button><button class="btn sm" data-act="slipPDF" data-id="${k.id}">📄 Slip PDF</button></div></div>`}).join('')}
    <div class="kpi"><div class="full"><small>Total gaji periode ini</small><b>${rp(jml(D.kar,k=>APP.rekap(k,dari,sampai).total))}</b></div></div>`}
  const tg=APP.tglAbsen||hariIni(),a=D.absen[tg]||{};
  return `<div class="card"><div class="g2" style="align-items:end"><label class="f"><span>Tanggal absen</span><input type="date" data-cari value="${tg}"></label><button class="btn" data-act="semuaHadir" style="margin-bottom:10px">Semua hadir</button></div>
  ${D.kar.map(k=>`<div class="row" style="align-items:center"><span><b>${esc(k.nama)}</b></span><span class="chips" style="margin:0">${Object.entries(APP.ST).map(([s,[l]])=>`<button class="${a[k.id]===s?'on':''}" data-act="absen" data-k="${k.id}" data-s="${s}">${l}</button>`).join('')}</span></div>`).join('')}</div>
  <p class="hint">Ketuk status untuk menyimpan. Ganti tanggal untuk mengisi hari lain.</p>`},
cari(v){if(v){APP.tglAbsen=v;render()}},
formK(k){return `<form data-form="karyawan">${F.sembunyi('id',k.id)}${F.teks('nama','Nama',k.nama,{req:1})}${F.wa('wa','No. WA',k.wa)}
  <div class="g2">${F.pilih('jenis','Jenis gaji',[['harian','Harian'],['bulanan','Bulanan']],k.jenis)}${F.uang('gaji','Nominal gaji',k.gaji,{req:1})}</div>
  <div class="g2">${F.uang('makan','Uang makan / hari hadir',k.makan||'')}${F.angka('hk','Hari kerja sebulan (bulanan)',k.hk||26)}</div><p class="hint">Gaji bulanan dipotong per hari <b>alpa</b> (gaji ÷ hari kerja).</p>
  <div class="acts"><button class="btn main">Simpan</button>${k.id?`<button type="button" class="btn bad" data-act="hapusK" data-id="${k.id}">Hapus</button>`:''}</div></form>`},
slipTeks(k){const dari=D.dari||bulanIni()+'-01',sampai=D.sampai||hariIni(),r=APP.rekap(k,dari,sampai);
  return `*SLIP GAJI*\n${namaUsaha()}\n\nNama: ${k.nama}\nPeriode: ${tglID(dari)} – ${tglID(sampai)}\nHadir ${r.H} hari · Izin ${r.I} · Libur ${r.L} · Alpa ${r.A}\n\nGaji pokok: ${rp(r.pokok)}${r.makan?'\nUang makan: '+rp(r.makan):''}${r.kb?'\nPotong kasbon: -'+rp(r.kb):''}\n*Diterima: ${rp(r.total)}*\n\nTerima kasih atas kerja kerasnya 🙏`},
act:{
  absen(el){const tg=APP.tglAbsen||hariIni();D.absen[tg]=D.absen[tg]||{};D.absen[tg][el.dataset.k]=el.dataset.s},
  semuaHadir(){const tg=APP.tglAbsen||hariIni();D.absen[tg]=Object.fromEntries(D.kar.map(k=>[k.id,'H']));toast('Semua ditandai hadir')},
  baruK(){buka('Karyawan baru',APP.formK({jenis:'harian'}));return false},
  ubahK(el){buka('Ubah karyawan',APP.formK(D.kar.find(k=>k.id===el.dataset.id)));return false},
  hapusK(el){if(!tanya('Hapus karyawan ini?'))return false;D.kar=D.kar.filter(k=>k.id!==el.dataset.id);tutup()},
  kasbon(){if(!D.kar.length){toast('Tambahkan karyawan dulu');return false}buka('Catat kasbon',`<form data-form="kasbon">${F.pilih('kid','Karyawan',D.kar.map(k=>[k.id,k.nama]))}<div class="g2">${F.uang('jml','Jumlah','')}${F.tgl('tgl','Tanggal',hariIni())}</div>${F.teks('ket','Keterangan','Kasbon')}<button class="btn main wide">Simpan</button></form>`);return false},
  hapusKb(el){if(!tanya('Hapus kasbon ini?'))return false;D.kasbon=D.kasbon.filter(x=>x.id!==el.dataset.id)},
  slipWA(el){const k=D.kar.find(x=>x.id===el.dataset.id);kirimWA(k.wa,APP.slipTeks(k));return false},
  slipPDF(el){buatPDF(APP.pdf,D.kar.find(x=>x.id===el.dataset.id));return false}
},
form:{karyawan(o){if(!o.id){o.id=uid();D.kar.push(o)}else D.kar[D.kar.findIndex(k=>k.id===o.id)]=o;toast('Tersimpan')},
  kasbon(o){if(!o.jml){toast('Isi jumlah');return false}D.kasbon.push({...o,id:uid()});toast('Kasbon dicatat')},
  periode(o){D.dari=o.dari;D.sampai=o.sampai}},
pdf(logo,k){const dari=D.dari||bulanIni()+'-01',sampai=D.sampai||hariIni(),r=APP.rekap(k,dari,sampai),doc=pdfDoc('Slip Gaji');doc.kop(logo,['Periode '+tglID(dari)+' - '+tglID(sampai)]);
  doc.kv([['Nama karyawan',k.nama,{bold:1}],['Jenis gaji',k.jenis==='harian'?'Harian ('+rp(k.gaji)+'/hari)':'Bulanan ('+rp(k.gaji)+')'],['Kehadiran',`Hadir ${r.H} hari, izin ${r.I}, libur ${r.L}, alpa ${r.A}`]]);doc.gap(8);
  doc.table([{t:'Rincian',w:4},{t:'Jumlah',w:1.6,a:'r'}],[['Gaji pokok',rp(r.pokok)],r.makan?['Uang makan ('+r.H+' hari)',rp(r.makan)]:null,r.kb?['Potongan kasbon','-'+rp(r.kb)]:null].filter(Boolean).concat([{c:['Total diterima',rp(r.total)],f:{bold:1,bg:'0.93 0.96 0.95'}}]));
  doc.ttd(['Penerima,',k.nama],['Hormat kami,',namaUsaha()]);return [doc,'slip-gaji-'+k.nama]}
};
