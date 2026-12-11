const APP={slug:'rental',judul:'Catatan Sewa & Rental',ikon:'key',kategori:'Khusus Usaha',
ringkas:'Untuk sewa alat pesta, kamera, motor, baju adat, atau alat camping: jadwal sewa, jaminan, denda telat, dan cek barang bentrok.',
bantu:['Simpan <b>barang sewaan</b> dengan tarif per hari dan denda telat per hari.',
  'Ketuk <b>+ Sewa</b>, pilih barang, isi penyewa, tanggal ambil & kembali, dan jaminan (KTP/uang).',
  'Aplikasi memberi peringatan kalau barang sudah disewa orang lain di tanggal yang sama.',
  'Saat barang kembali, ketuk <b>Sudah kembali</b>. Denda telat dihitung otomatis.'],
tabs:[['sewa','Sewa'],['barang','Barang']],
awal:()=>({br:[],sw:[]}),
contoh:()=>({br:[{id:'b1',nama:'Tenda dome 4 orang',tarif:50000,denda:25000,stok:3},{id:'b2',nama:'Kamera mirrorless + lensa kit',tarif:150000,denda:100000,stok:1},{id:'b3',nama:'Kursi plastik (per 10)',tarif:30000,denda:15000,stok:10}],
  sw:[{id:'s1',bid:'b2',nama:'Rizal',wa:'081299001122',qty:1,ambil:tambahHari(hariIni(),-3),kembali:tambahHari(hariIni(),-1),jaminan:'KTP + Rp500.000',bayar:300000,selesai:false,tglKembali:''},
    {id:'s2',bid:'b1',nama:'Komunitas Pecinta Alam',wa:'081277001133',qty:2,ambil:hariIni(),kembali:tambahHari(hariIni(),2),jaminan:'KTM',bayar:200000,selesai:false,tglKembali:''},
    {id:'s3',bid:'b3',nama:'Bu Haji Salmah',wa:'',qty:5,ambil:tambahHari(hariIni(),3),kembali:tambahHari(hariIni(),4),jaminan:'-',bayar:150000,selesai:false,tglKembali:''},
    {id:'s4',bid:'b1',nama:'Andre',wa:'',qty:1,ambil:tambahHari(hariIni(),-9),kembali:tambahHari(hariIni(),-7),jaminan:'KTP',bayar:100000,selesai:true,tglKembali:tambahHari(hariIni(),-7)}]}),
brg:id=>D.br.find(b=>b.id===id)||{nama:'(barang dihapus)',tarif:0,denda:0,stok:1},
hit(s){const b=APP.brg(s.bid),hari=Math.max(1,selisihHari(s.ambil,s.kembali)),biaya=hari*(+b.tarif||0)*(+s.qty||1),akhir=s.selesai?s.tglKembali:hariIni(),telat=Math.max(0,selisihHari(s.kembali,akhir)),denda=telat*(+b.denda||0)*(+s.qty||1);
  return {hari,biaya,telat,denda,total:biaya+denda,sisa:biaya+denda-(+s.bayar||0)}},
bentrok(o){const b=APP.brg(o.bid),sampai=x=>x.kembali>x.ambil?x.kembali:tambahHari(x.ambil,1);let max=0,n=0;
  for(let d=o.ambil;d<sampai(o)&&n<366;d=tambahHari(d,1),n++)max=Math.max(max,jml(D.sw.filter(s=>s.id!==o.id&&s.bid===o.bid&&!s.selesai&&s.ambil<=d&&d<sampai(s)),s=>s.qty));
  return max+(+o.qty||1)>(+b.stok||1)?max:-1},
item(s){const b=APP.brg(s.bid),h=APP.hit(s);return `<button class="item" data-act="ubah" data-id="${s.id}"><div class="mid"><b>${esc(b.nama)}${+s.qty>1?' ×'+s.qty:''}</b><small>${esc(s.nama)} · ${tglID(s.ambil)} → ${tglID(s.kembali)}</small></div><div class="r">${s.selesai?'<span class="tag ok">Kembali</span>':h.telat?`<span class="tag bad">Telat ${h.telat} hr</span>`:s.ambil>hariIni()?'<span class="tag">Booking</span>':'<span class="tag warn">Disewa</span>'}<br><small>${h.sisa>0?'sisa '+rp(h.sisa):'lunas'}</small></div></button>`},
view(t){
  if(t==='barang')return `<form class="card" data-form="barang"><h2>Barang sewaan</h2>${F.baris('br',[{n:'nama',l:'Barang',span:1},{n:'tarif',l:'Tarif/hari',t:'uang'},{n:'denda',l:'Denda/hari',t:'uang'},{n:'stok',l:'Stok',t:'angka',w:'.7fr'}],D.br,'+ Tambah barang')}<button class="btn main wide">Simpan</button></form>`;
  const aktif=D.sw.filter(s=>!s.selesai).sort((a,b)=>a.kembali.localeCompare(b.kembali)),telat=aktif.filter(s=>APP.hit(s).telat>0),bln=D.sw.filter(s=>s.ambil.startsWith(bulanIni()));
  return `<div class="kpi"><div><small>Sedang disewa / booking</small><b>${aktif.length}</b></div><div><small>Telat kembali</small><b class="${telat.length?'bad':''}">${telat.length}</b></div><div class="full"><small>Pendapatan sewa bulan ini</small><b>${rp(jml(bln,s=>APP.hit(s).total))}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Sewa</button></div>
  ${aktif.length?`<div class="list">${aktif.map(APP.item).join('')}</div>`:kosong('','Tidak ada barang yang sedang disewa.')}
  ${D.sw.some(s=>s.selesai)?`<h3 style="margin-top:14px">Riwayat</h3><div class="list">${D.sw.filter(s=>s.selesai).slice(-15).reverse().map(APP.item).join('')}</div>`:''}`},
form_(s){return `<form data-form="simpan" data-live="rt">${F.sembunyi('id',s.id)}${F.pilih('bid','Barang',D.br.map(b=>[b.id,b.nama+' ('+rp(b.tarif)+'/hari)']),s.bid)}<div class="g2">${F.teks('nama','Penyewa',s.nama,{req:1})}${F.wa('wa','No. WA',s.wa)}</div>
  <div class="g3">${F.angka('qty','Jumlah',s.qty||1)}${F.tgl('ambil','Tanggal ambil',s.ambil)}${F.tgl('kembali','Tanggal kembali',s.kembali)}</div><div class="g2">${F.teks('jaminan','Jaminan',s.jaminan,{ph:'KTP / uang'})}${F.uang('bayar','Sudah dibayar',s.bayar)}</div>
  ${F.sembunyi('selesai',s.selesai?'1':'')}${F.sembunyi('tglKembali',s.tglKembali)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${s.id&&!s.selesai?`<button type="button" class="btn" data-act="kembali" data-id="${s.id}">✅ Sudah kembali</button>`:''}${s.id?`<button type="button" class="btn" data-act="wa" data-id="${s.id}">💬 Nota ke WA</button><button type="button" class="btn bad" data-act="hapus" data-id="${s.id}">Hapus</button>`:''}</div></form>`},
live:{rt(o){o.selesai=!!o.selesai;if(!o.ambil||!o.kembali)return '';const h=APP.hit(o),bt=APP.bentrok(o);
  return `${bt>=0?`<div class="banner"><span>⚠️ Bentrok: di tanggal itu sudah tersewa ${bt} dari stok ${APP.brg(o.bid).stok}.</span></div>`:''}<div class="hasil">${row('Lama sewa',h.hari+' hari')}${row('Biaya sewa',rp(h.biaya))}${h.denda?row('Denda telat '+h.telat+' hari',rp(h.denda),'bad'):''}${row('Total',rp(h.total))}${row('Sisa bayar',rp(h.sisa),h.sisa>0?'bad':'ok')}</div>`}},
act:{
  baru(){if(!D.br.length){toast('Isi daftar barang dulu');keTab('barang');return false}buka('Sewa baru',APP.form_({bid:D.br[0].id,qty:1,ambil:hariIni(),kembali:tambahHari(hariIni(),1)}));return false},
  ubah(el){buka('Data sewa',APP.form_(D.sw.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus data sewa ini?'))return false;D.sw=D.sw.filter(x=>x.id!==el.dataset.id);tutup()},
  kembali(el){const s=D.sw.find(x=>x.id===el.dataset.id);s.selesai=true;s.tglKembali=hariIni();const h=APP.hit(s);toast(h.denda?'Kembali. Denda telat '+rp(h.denda):'Barang kembali ✅');tutup()},
  wa(el){const s=D.sw.find(x=>x.id===el.dataset.id),b=APP.brg(s.bid),h=APP.hit(s);
    kirimWA(s.wa,`*Nota Sewa* — ${namaUsaha()}\n\nPenyewa: ${s.nama}\nBarang: ${b.nama}${+s.qty>1?' × '+s.qty:''}\nAmbil: ${tglPanjang(s.ambil)}\n*Kembali: ${tglPanjang(s.kembali)}*\nJaminan: ${s.jaminan||'-'}\n\nBiaya sewa (${h.hari} hari): ${rp(h.biaya)}${h.denda?'\nDenda telat: '+rp(h.denda):''}\nDibayar: ${rp(s.bayar)}\n*Sisa: ${rp(Math.max(0,h.sisa))}*\n\nDenda telat ${rp(b.denda)}/hari. Terima kasih 🙏`);return false}
},
form:{barang(o){D.br=o.br.map(b=>({id:(D.br.find(x=>x.nama===b.nama)||{}).id||uid(),...b,stok:+b.stok||1}));toast('Disimpan')},
  simpan(o){o.selesai=!!o.selesai;o.qty=+o.qty||1;if(o.kembali<o.ambil){toast('Tanggal kembali harus setelah tanggal ambil');return false}if(!o.id){o.id=uid();D.sw.push(o)}else D.sw[D.sw.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}}
};
