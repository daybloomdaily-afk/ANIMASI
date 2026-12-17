const APP={slug:'penawaran',judul:'Surat Penawaran Harga',ikon:'clipboard',kategori:'Jualan Harian',
ringkas:'Buat surat penawaran harga (quotation) resmi untuk kantor, sekolah, atau acara. PDF rapi dengan kop, rincian, syarat, dan tanda tangan.',
bantu:['Isi <b>Data usaha</b> di ⚙ supaya kop surat lengkap (nama, alamat, logo).',
  'Ketuk <b>+ Penawaran baru</b>. Nomor surat terisi otomatis.',
  'Isi tujuan surat, perihal, daftar barang/jasa dan harganya, diskon atau PPN kalau perlu.',
  'Isi syarat: masa berlaku penawaran, cara bayar, waktu pengerjaan. Ketuk <b>PDF</b> untuk mengirim.',
  'Pakai <b>Duplikat</b> untuk membuat penawaran baru dari yang lama.'],
awal:()=>({sp:[],nomor:0,kode:'SPH'}),
contoh:()=>({kode:'SPH',nomor:2,sp:[
  {id:'a',no:1,tgl:tambahHari(hariIni(),-6),kepada:'Bapak/Ibu Panitia',instansi:'SMA Negeri 2',alamat:'Jl. Pendidikan No. 10',perihal:'Penawaran konsumsi acara perpisahan',
   items:[{nama:'Nasi kotak (nasi, ayam bakar, sayur, sambal, buah)',qty:250,satuan:'kotak',harga:25000},{nama:'Snack box isi 3',qty:250,satuan:'kotak',harga:10000},{nama:'Air mineral gelas',qty:20,satuan:'dus',harga:28000}],diskon:250000,ppn:0,
   berlaku:14,syarat:'DP 50% saat konfirmasi, pelunasan H-1.\nHarga sudah termasuk antar ke lokasi.\nPemesanan paling lambat 5 hari sebelum acara.',status:'Terkirim'},
  {id:'b',no:2,tgl:hariIni(),kepada:'Bagian Umum',instansi:'PT Sinar Abadi',alamat:'Kawasan Industri Blok A',perihal:'Penawaran jasa laundry seragam bulanan',
   items:[{nama:'Cuci + setrika seragam (per kg)',qty:120,satuan:'kg',harga:7000},{nama:'Antar jemput mingguan',qty:4,satuan:'kali',harga:25000}],diskon:0,ppn:11,berlaku:30,syarat:'Pembayaran tiap akhir bulan.\nPengerjaan 2 hari kerja.',status:'Draf'}]}),
hit(s){const sub=jml(s.items||[],i=>(+i.qty||0)*(+i.harga||0)),dpp=sub-(+s.diskon||0),ppn=dpp*(+s.ppn||0)/100;return {sub,dpp,ppn,total:dpp+ppn}},
noTeks:s=>{const d=keTgl(s.tgl||hariIni()),R=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];return `${String(s.no).padStart(3,'0')}/${D.kode||'SPH'}/${R[d.getMonth()]}/${d.getFullYear()}`},
view(){const L=D.sp.slice().sort((a,b)=>b.no-a.no);
  return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Penawaran baru</button></div>
  ${L.length?`<div class="list">${L.map(s=>`<button class="item" data-act="ubah" data-id="${s.id}"><div class="mid"><b>${esc(s.instansi||s.kepada)}</b><small>${esc(s.perihal||'')}</small><small>${APP.noTeks(s)} · ${tglID(s.tgl)}</small></div><div class="r">${rp(APP.hit(s).total)}<br><span class="tag ${s.status==='Diterima'?'ok':s.status==='Ditolak'?'bad':''}">${esc(s.status||'Draf')}</span></div></button>`).join('')}</div>`:kosong('📝','Belum ada surat penawaran.')}`},
form_(s){return `<form data-form="simpan" data-live="sp">${F.sembunyi('id',s.id)}${F.sembunyi('no',s.no)}<div class="g2">${F.tgl('tgl','Tanggal',s.tgl)}${F.pilih('status','Status',['Draf','Terkirim','Diterima','Ditolak'],s.status)}</div>
  ${F.teks('kepada','Kepada (nama / jabatan)',s.kepada,{req:1,ph:'Bapak/Ibu Pimpinan'})}<div class="g2">${F.teks('instansi','Instansi / perusahaan',s.instansi)}${F.teks('alamat','Alamat',s.alamat)}</div>${F.teks('perihal','Perihal',s.perihal,{ph:'Penawaran harga ...'})}
  <h3>Rincian</h3>${F.baris('items',[{n:'nama',l:'Barang / jasa',span:1},{n:'qty',l:'Jumlah',t:'angka'},{n:'satuan',l:'Satuan'},{n:'harga',l:'Harga satuan',t:'uang',w:'1.5fr'}],s.items,'+ Tambah baris')}
  <div class="g3">${F.uang('diskon','Diskon (Rp)',s.diskon||'')}${F.angka('ppn','PPN %',s.ppn||'')}${F.angka('berlaku','Berlaku (hari)',s.berlaku||14)}</div>
  ${F.area('syarat','Syarat & ketentuan',s.syarat,{ph:'DP 50%, pelunasan H-1, harga termasuk antar'})}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${s.id?`<button type="button" class="btn" data-act="pdf" data-id="${s.id}">📄 PDF</button><button type="button" class="btn" data-act="dup" data-id="${s.id}">Duplikat</button><button type="button" class="btn bad" data-act="hapus" data-id="${s.id}">Hapus</button>`:''}</div></form>`},
live:{sp(o){const h=APP.hit(o);return `<div class="hasil">${row('Subtotal',rp(h.sub))}${o.diskon?row('Diskon','-'+rp(o.diskon)):''}${o.ppn?row('PPN '+angka(o.ppn)+'%',rp(h.ppn)):''}${row('<b>Total penawaran</b>','<b>'+rp(h.total)+'</b>')}</div>`}},
act:{
  baru(){buka('Penawaran baru',APP.form_({tgl:hariIni(),items:[],berlaku:14,status:'Draf',syarat:'Harga dapat berubah sewaktu-waktu sebelum ada konfirmasi.\nPembayaran: DP 50%, pelunasan setelah pekerjaan selesai.'}));return false},
  ubah(el){const s=D.sp.find(x=>x.id===el.dataset.id);buka(APP.noTeks(s),APP.form_(s));return false},
  dup(el){const s=D.sp.find(x=>x.id===el.dataset.id);buka('Penawaran baru (salinan)',APP.form_({...s,id:'',no:'',tgl:hariIni(),status:'Draf'}));return false},
  hapus(el){if(!tanya('Hapus surat penawaran ini?'))return false;D.sp=D.sp.filter(x=>x.id!==el.dataset.id);tutup()},
  pdf(el){buatPDF(APP.pdf,D.sp.find(x=>x.id===el.dataset.id));return false}
},
form:{simpan(o){if(!o.items.length){toast('Isi minimal 1 baris rincian');return false}if(!o.id){o.id=uid();o.no=++D.nomor;D.sp.push(o)}else{o.no=+o.no;D.sp[D.sp.findIndex(x=>x.id===o.id)]=o}toast('Disimpan')}},
pdf(logo,s){const h=APP.hit(s),doc=pdfDoc('Surat Penawaran');doc.kop(logo,['No. '+APP.noTeks(s),tglPanjang(s.tgl)]);
  doc.p('Kepada Yth.',{size:10});doc.p(s.kepada+(s.instansi?'\n'+s.instansi:'')+(s.alamat?'\n'+s.alamat:''),{size:10,bold:1});doc.gap(4);
  doc.p('Perihal: '+(s.perihal||'Penawaran harga'),{size:10,bold:1});doc.gap(4);
  doc.p('Dengan hormat,\nBersama surat ini kami dari '+namaUsaha()+' bermaksud mengajukan penawaran harga dengan rincian sebagai berikut:',{size:10});
  doc.table([{t:'No',w:.5,a:'c'},{t:'Barang / jasa',w:4},{t:'Jumlah',w:1.3,a:'r'},{t:'Harga satuan',w:1.5,a:'r'},{t:'Total',w:1.6,a:'r'}],s.items.map((i,n)=>[n+1,i.nama,angka(i.qty)+' '+(i.satuan||''),rp(i.harga),rp(i.qty*i.harga)]));
  doc.kv([['Subtotal',rp(h.sub)],s.diskon?['Diskon','-'+rp(s.diskon)]:null,s.ppn?['PPN '+angka(s.ppn)+'%',rp(h.ppn)]:null,['Total',rp(h.total),{bold:1,size:12,line:1}]],{x:doc.W/2,w:doc.W/2-doc.M});
  doc.h('Syarat & ketentuan');doc.p((s.syarat?s.syarat+'\n':'')+'Penawaran ini berlaku '+(s.berlaku||14)+' hari sejak tanggal surat.'+(U.bayar?'\nPembayaran ke: '+U.bayar.replace(/\n/g,', '):''),{size:9.5});
  doc.p('Demikian surat penawaran ini kami sampaikan. Atas perhatian dan kerja samanya kami ucapkan terima kasih.',{size:10});
  doc.ttd(null,['Hormat kami,',namaUsaha()]);return [doc,'penawaran-'+(s.instansi||s.kepada)]}
};
