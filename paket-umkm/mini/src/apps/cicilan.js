const APP={slug:'cicilan',judul:'Cicilan & Kredit Pelanggan',ikon:'coins',kategori:'Keuangan',
ringkas:'Jual barang dengan cicilan (HP, elektronik, perabot, emas): jadwal angsuran otomatis, catat setoran, dan tagih yang telat lewat WA.',
bantu:['Ketuk <b>+ Kredit</b>, isi pembeli, barang, harga kredit, DP, dan tenor (berapa kali cicil, mingguan atau bulanan).',
  'Jadwal angsuran dibuat otomatis lengkap dengan tanggal jatuh tempo.',
  'Setiap pembeli setor, buka datanya lalu ketuk <b>Bayar</b> pada angsuran itu.',
  'Bagian atas menunjukkan yang telat. Ketuk <b>Tagih via WA</b> untuk mengingatkan dengan sopan.'],
awal:()=>({kr:[]}),
contoh:()=>{const k=(id,nama,wa,brg,harga,dp,n,per,mulai,lunasKe)=>({id,nama,wa,brg,harga,dp,n,per,mulai,bayar:Array.from({length:lunasKe},(_,i)=>({ke:i+1,tgl:APP.jatuh({mulai,per},i+1)}))});
  return {kr:[k('a','Pak Yusuf','081211002233','HP Android 128GB',2850000,500000,10,'bulan',tambahHari(hariIni(),-95),2),k('b','Ibu Wati','081255006677','Kulkas 2 pintu',4200000,700000,12,'bulan',tambahHari(hariIni(),-40),1),k('c','Mas Bayu','081288004455','Kompor + tabung',650000,100000,10,'minggu',tambahHari(hariIni(),-50),7)]}},
jatuh(k,ke){const d=keTgl(k.mulai);if(k.per==='minggu')d.setDate(d.getDate()+7*ke);else d.setMonth(d.getMonth()+ke);return isoTgl(d)},
hit(k){const n=+k.n||1,ang=Math.ceil(((+k.harga||0)-(+k.dp||0))/n/100)*100,lunas=(k.bayar||[]).length,jad=Array.from({length:n},(_,i)=>({ke:i+1,tgl:APP.jatuh(k,i+1),bayar:(k.bayar||[]).find(b=>b.ke===i+1)})),
  telat=jad.filter(j=>!j.bayar&&j.tgl<hariIni()),next=jad.find(j=>!j.bayar);return {ang,lunas,jad,telat,next,sisa:Math.max(0,(n-lunas)*ang)}},
view(){const L=D.kr.map(k=>[k,APP.hit(k)]),aktif=L.filter(([k,h])=>h.next),telat=aktif.filter(([,h])=>h.telat.length);
  return `<div class="kpi"><div><small>Piutang cicilan</small><b>${rp(jml(aktif,([,h])=>h.sisa))}</b></div><div><small>Telat bayar</small><b class="${telat.length?'bad':''}">${telat.length} orang</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Kredit</button></div>
  ${aktif.length?`<div class="list">${aktif.sort((a,b)=>a[1].next.tgl.localeCompare(b[1].next.tgl)).map(([k,h])=>`<button class="item" data-act="buka" data-id="${k.id}"><div class="mid"><b>${esc(k.nama)} · ${esc(k.brg)}</b><small>Angsuran ${h.lunas}/${k.n} · berikutnya ${tglID(h.next.tgl)} (${kapan(h.next.tgl)})</small></div><div class="r">${rp(h.ang)}${h.telat.length?`<br><span class="tag bad">Telat ${h.telat.length}×</span>`:''}</div></button>`).join('')}</div>`:kosong('','Tidak ada cicilan berjalan.')}
  ${L.length>aktif.length?`<h3 style="margin-top:14px">Lunas</h3><div class="list">${L.filter(([,h])=>!h.next).map(([k])=>`<button class="item" data-act="buka" data-id="${k.id}"><div class="mid"><b>${esc(k.nama)} · ${esc(k.brg)}</b></div><span class="tag ok">Lunas</span></button>`).join('')}</div>`:''}`},
lembar(k){const h=APP.hit(k);buka(k.nama,`<div class="hasil" style="margin:0 0 12px">${row('Barang',esc(k.brg))}${row('Harga kredit',rp(k.harga))}${row('DP',rp(k.dp))}${row('Angsuran',rp(h.ang)+' × '+k.n+' ('+(k.per==='minggu'?'mingguan':'bulanan')+')')}${row('Sisa',rp(h.sisa),h.sisa?'bad':'ok')}</div>
  <div class="card"><h2>Jadwal angsuran</h2>${h.jad.map(j=>`<div class="row" style="align-items:center"><span>Ke-${j.ke} · ${tglID(j.tgl)}</span><span>${j.bayar?`<span class="tag ok">Lunas ${tglID(j.bayar.tgl)}</span> <button class="btn sm" data-act="batal" data-id="${k.id}" data-ke="${j.ke}" aria-label="Batalkan">↺</button>`:`${j.tgl<hariIni()?'<span class="tag bad">Telat</span> ':''}<button class="btn sm main" data-act="bayar" data-id="${k.id}" data-ke="${j.ke}">Bayar</button>`}</span></div>`).join('')}</div>
  <div class="acts">${h.next&&k.wa?`<button class="btn main" data-act="tagih" data-id="${k.id}">💬 Tagih via WA</button>`:''}<button class="btn" data-act="ubah" data-id="${k.id}">Ubah</button><button class="btn" data-act="pdf" data-id="${k.id}">📄 PDF</button><button class="btn bad" data-act="hapus" data-id="${k.id}">Hapus</button></div>`)},
form_(k){return `<form data-form="simpan" data-live="ck">${F.sembunyi('id',k.id)}<div class="g2">${F.teks('nama','Nama pembeli',k.nama,{req:1})}${F.wa('wa','No. WA',k.wa)}</div>${F.teks('brg','Barang',k.brg,{req:1})}
  <div class="g2">${F.uang('harga','Harga kredit (total)',k.harga,{req:1})}${F.uang('dp','DP',k.dp)}</div><div class="g3">${F.angka('n','Tenor (kali)',k.n)}${F.pilih('per','Setiap',[['bulan','Bulan'],['minggu','Minggu']],k.per)}${F.tgl('mulai','Tanggal akad',k.mulai)}</div><div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button></div></form>`},
live:{ck(o){const h=APP.hit({...o,bayar:[]});return `<div class="hasil">${row('Angsuran',rp(h.ang)+' × '+(+o.n||1))}${row('Angsuran pertama',o.mulai?tglID(APP.jatuh(o,1)):'-')}</div>`}},
act:{
  baru(){buka('Kredit baru',APP.form_({n:10,per:'bulan',mulai:hariIni()}));return false},
  buka(el){APP.lembar(D.kr.find(x=>x.id===el.dataset.id));return false},
  ubah(el){buka('Ubah kredit',APP.form_(D.kr.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus data kredit ini?'))return false;D.kr=D.kr.filter(x=>x.id!==el.dataset.id);tutup()},
  bayar(el){const k=D.kr.find(x=>x.id===el.dataset.id);k.bayar.push({ke:+el.dataset.ke,tgl:hariIni()});simpan();render();APP.lembar(k);toast(APP.hit(k).next?'Angsuran dicatat':'Lunas! 🎉');return false},
  batal(el){const k=D.kr.find(x=>x.id===el.dataset.id);if(!tanya('Batalkan pembayaran angsuran ke-'+el.dataset.ke+'?'))return false;k.bayar=k.bayar.filter(b=>b.ke!==+el.dataset.ke);simpan();render();APP.lembar(k);return false},
  tagih(el){const k=D.kr.find(x=>x.id===el.dataset.id),h=APP.hit(k),j=h.telat[0]||h.next;
    kirimWA(k.wa,`Selamat ${salam()} ${k.nama} 🙏\nKami dari *${namaUsaha()}* mengingatkan angsuran *${k.brg}* ke-${j.ke} sebesar *${rp(h.ang)}*, jatuh tempo ${tglPanjang(j.tgl)}${h.telat.length>1?` (ada ${h.telat.length} angsuran yang terlewat)`:''}.${U.bayar?'\n\nPembayaran bisa ke:\n'+U.bayar:''}\n\nTerima kasih atas kerja samanya 😊`);return false},
  pdf(el){buatPDF(APP.pdf,D.kr.find(x=>x.id===el.dataset.id));return false}
},
form:{simpan(o){o.n=Math.max(1,Math.round(+o.n||1));if(!o.id){o.id=uid();o.bayar=[];D.kr.push(o)}else{const i=D.kr.findIndex(x=>x.id===o.id);D.kr[i]={...D.kr[i],...o}}toast('Disimpan')}},
pdf(logo,k){const h=APP.hit(k),doc=pdfDoc('Kartu Angsuran');doc.kop(logo,['Akad '+tglPanjang(k.mulai)]);
  doc.kv([['Pembeli',k.nama+(k.wa?' ('+k.wa+')':'')],['Barang',k.brg],['Harga kredit',rp(k.harga)],['DP',rp(k.dp)],['Angsuran',rp(h.ang)+' x '+k.n+(k.per==='minggu'?' minggu':' bulan')],['Sisa',rp(h.sisa),{bold:1,line:1}]]);
  doc.h('Jadwal');doc.table([{t:'Ke',w:.6,a:'c'},{t:'Jatuh tempo',w:2},{t:'Jumlah',w:1.6,a:'r'},{t:'Status',w:2.2}],h.jad.map(j=>[j.ke,tglID(j.tgl),rp(h.ang),j.bayar?'Lunas '+tglID(j.bayar.tgl):j.tgl<hariIni()?'TELAT':'-']));
  doc.ttd(['Pembeli,',k.nama],['Penjual,',namaUsaha()]);return [doc,'kartu-angsuran-'+k.nama]}
};
