const APP={slug:'kos',judul:'Tagihan Kos & Kontrakan',ikon:'home',kategori:'Khusus Usaha',
ringkas:'Daftar kamar & penghuni, siapa yang sudah/belum bayar bulan ini, pengingat jatuh tempo lewat WA, dan kwitansi PDF.',
bantu:['Ketuk <b>+ Kamar</b>, isi nama/nomor kamar, harga sewa per bulan, nama penghuni, nomor WA, dan <b>tanggal jatuh tempo</b> tiap bulan.',
  'Tab <b>Bulan ini</b> menampilkan kamar yang belum bayar, paling atas yang sudah lewat jatuh tempo.',
  'Ketuk <b>Ingatkan</b> untuk mengirim pengingat sopan lewat WA. Saat penghuni bayar, ketuk <b>Terima bayar</b>.',
  'Kwitansi pembayaran bisa dikirim sebagai PDF.'],
tabs:[['bulan','Bulan ini'],['kamar','Kamar'],['riwayat','Riwayat bayar']],
awal:()=>({kamar:[],bayar:[]}),
contoh:()=>{const k=[['A1','Rizky',650000,5,'081266601'],['A2','Putri',650000,10,'081266602'],['A3','',650000,1,''],['B1','Fauzan',800000,1,'081266604'],['B2','Sarah',800000,15,'081266605'],['B3','Wahyu',800000,25,'081266606']]
  .map((x,i)=>({id:'k'+i,nama:x[0],penghuni:x[1],harga:x[2],tempo:x[3],wa:x[4]?x[4]+'00':'',masuk:tambahHari(hariIni(),-120-i*20)}));
  const b=[];k.forEach((x,i)=>{if(!x.penghuni)return;for(let m=1;m<=3;m++){const d=keTgl(bulanIni()+'-01');d.setMonth(d.getMonth()-m);b.push({id:'b'+i+m,kid:x.id,bulan:isoTgl(d).slice(0,7),jml:x.harga,tgl:isoTgl(d).slice(0,8)+String(x.tempo).padStart(2,'0'),metode:'Transfer'})}});
  b.push({id:'bx1',kid:'k3',bulan:bulanIni(),jml:800000,tgl:hariIni(),metode:'Transfer'});return {kamar:k,bayar:b}},
tempoBulanIni(k){const d=keTgl(bulanIni()+'-01'),akhir=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return bulanIni()+'-'+String(Math.min(+k.tempo||1,akhir)).padStart(2,'0')},
lunas(k,bln){return jml(D.bayar.filter(b=>b.kid===k.id&&b.bulan===bln),b=>b.jml)>=(+k.harga||0)},
view(t){const isi=D.kamar.filter(k=>k.penghuni);
  if(t==='kamar')return `<div class="kpi"><div><small>Kamar terisi</small><b>${isi.length} / ${D.kamar.length}</b></div><div><small>Potensi sewa / bulan</small><b>${rp(jml(isi,k=>k.harga))}</b></div></div>
    <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Kamar</button></div>${D.kamar.length?`<div class="list">${D.kamar.map(k=>`<button class="item" data-act="ubah" data-id="${k.id}"><div class="mid"><b>Kamar ${esc(k.nama)}</b><small>${k.penghuni?esc(k.penghuni)+' · jatuh tempo tgl '+k.tempo:'Kosong'}</small></div><div class="r">${rp(k.harga)}${k.penghuni?'':'<br><span class="tag">Kosong</span>'}</div></button>`).join('')}</div>`:kosong('🏠','Belum ada kamar.')}`;
  if(t==='riwayat'){const L=D.bayar.slice().sort((a,b)=>b.tgl.localeCompare(a.tgl)).slice(0,60);
    return L.length?`<div class="list">${L.map(b=>{const k=D.kamar.find(x=>x.id===b.kid)||{};return `<div class="item"><div class="mid"><b>Kamar ${esc(k.nama||'?')} · ${esc(k.penghuni||'')}</b><small>Sewa ${namaBulan(b.bulan)} · dibayar ${tglID(b.tgl)} · ${esc(b.metode)}</small></div><div class="r">${rp(b.jml)}<br><button class="btn sm" data-act="kwitansi" data-id="${b.id}">📄</button></div></div>`}).join('')}</div>`:kosong('🧾','Belum ada pembayaran.')}
  const bln=bulanIni(),belum=isi.filter(k=>!APP.lunas(k,bln)).sort((a,b)=>(+a.tempo)-(+b.tempo)),sudah=isi.filter(k=>APP.lunas(k,bln)),masuk=jml(D.bayar.filter(b=>b.bulan===bln),b=>b.jml);
  return `<div class="kpi"><div class="full"><small>Sewa masuk ${namaBulan(bln)}</small><b>${rp(masuk)}</b></div><div><small>Belum bayar</small><b class="${belum.length?'bad':'ok'}">${belum.length} kamar</b></div><div><small>Sisa tagihan</small><b>${rp(jml(belum,k=>k.harga-jml(D.bayar.filter(b=>b.kid===k.id&&b.bulan===bln),b=>b.jml)))}</b></div></div>
  <h3>Belum bayar</h3>${belum.length?`<div class="list">${belum.map(k=>{const tp=APP.tempoBulanIni(k),tl=tp<hariIni();return `<div class="item" style="flex-wrap:wrap"><div class="mid"><b>Kamar ${esc(k.nama)} · ${esc(k.penghuni)}</b><small>Jatuh tempo ${tglID(tp)} (${kapan(tp)})</small>${tl?'<span class="tag bad">Telat</span>':''}</div><div class="r">${rp(k.harga)}</div><div class="acts" style="flex-basis:100%;margin-top:2px"><button class="btn sm" data-act="ingat" data-id="${k.id}">💬 Ingatkan</button><button class="btn sm main" data-act="terima" data-id="${k.id}">Terima bayar</button></div></div>`}).join('')}</div>`:kosong('🎉','Semua penghuni sudah bayar bulan ini.')}
  ${sudah.length?`<h3>Sudah bayar</h3><div class="list">${sudah.map(k=>`<div class="item"><div class="mid"><b>Kamar ${esc(k.nama)} · ${esc(k.penghuni)}</b></div><div class="r"><span class="tag ok">Lunas</span></div></div>`).join('')}</div>`:''}`},
form_(k){return `<form data-form="simpan">${F.sembunyi('id',k.id)}<div class="g2">${F.teks('nama','Nama / nomor kamar',k.nama,{req:1})}${F.uang('harga','Sewa per bulan',k.harga,{req:1})}</div>
  <div class="g2">${F.teks('penghuni','Nama penghuni (kosongkan jika kosong)',k.penghuni)}${F.wa('wa','No. WA penghuni',k.wa)}</div><div class="g2">${F.angka('tempo','Jatuh tempo tiap tanggal',k.tempo||1,{min:1})}${F.tgl('masuk','Tanggal mulai sewa',k.masuk)}</div>
  <div class="acts"><button class="btn main">Simpan</button>${k.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${k.id}">Hapus kamar</button>`:''}</div></form>`},
act:{
  baru(){buka('Kamar baru',APP.form_({tempo:1,masuk:hariIni()}));return false},
  ubah(el){buka('Ubah kamar',APP.form_(D.kamar.find(k=>k.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus kamar ini?'))return false;D.kamar=D.kamar.filter(k=>k.id!==el.dataset.id);tutup()},
  terima(el){const k=D.kamar.find(x=>x.id===el.dataset.id);buka('Terima bayar · Kamar '+k.nama,`<form data-form="bayar">${F.sembunyi('kid',k.id)}<div class="g2">${F.uang('jml','Jumlah',k.harga)}${F.tgl('tgl','Tanggal bayar',hariIni())}</div><div class="g2">${F.teks('bulan','Untuk bulan (YYYY-MM)',bulanIni())}${F.pilih('metode','Cara bayar',['Transfer','Tunai','QRIS'])}</div><button class="btn main wide">Simpan</button></form>`);return false},
  ingat(el){const k=D.kamar.find(x=>x.id===el.dataset.id);if(!k.wa){toast('Nomor WA penghuni belum diisi');return false}
    kirimWA(k.wa,`Selamat ${salam()} kak ${k.penghuni} 🙏\nMengingatkan sewa kamar ${k.nama} di *${namaUsaha()}* bulan ${namaBulan(bulanIni())} sebesar *${rp(k.harga)}*, jatuh tempo ${tglID(APP.tempoBulanIni(k))}.${U.bayar?'\n\nPembayaran ke:\n'+U.bayar:''}\n\nTerima kasih 😊`);return false},
  kwitansi(el){buatPDF(APP.pdf,D.bayar.find(b=>b.id===el.dataset.id));return false}
},
form:{simpan(o){if(!o.id){o.id=uid();D.kamar.push(o)}else D.kamar[D.kamar.findIndex(k=>k.id===o.id)]=o;toast('Kamar disimpan')},
  bayar(o){if(!o.jml)return false;if(!/^\d{4}-\d{2}$/.test(o.bulan)){toast('Format bulan: 2026-12');return false}const b={...o,id:uid()};D.bayar.push(b);simpan();render();
    const k=D.kamar.find(x=>x.id===o.kid);buka('Pembayaran dicatat ✅',`<p>Kamar ${esc(k.nama)} · ${esc(k.penghuni)} · ${rp(b.jml)}</p><div class="acts"><button class="btn main" data-act="kwitansi" data-id="${b.id}">📄 Kwitansi PDF</button><button class="btn" data-act="_tutup">Selesai</button></div>`);return false}},
pdf(logo,b){const k=D.kamar.find(x=>x.id===b.kid)||{},doc=pdfDoc('Kwitansi');doc.kop(logo,['No. KW-'+b.id.slice(-6).toUpperCase(),tglPanjang(b.tgl)]);
  doc.kv([['Sudah terima dari',k.penghuni||'-',{bold:1}],['Untuk pembayaran','Sewa kamar '+(k.nama||'')+' bulan '+namaBulan(b.bulan)],['Cara bayar',b.metode]]);doc.gap(8);
  doc.big('Jumlah',rp(b.jml));doc.stempel('LUNAS','0.04 0.48 0.31',1);doc.gap(40);doc.ttd(null,['Penerima,',namaUsaha()]);return [doc,'kwitansi-'+(k.nama||'')+'-'+b.bulan]}
};
