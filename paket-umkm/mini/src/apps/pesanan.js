const APP={slug:'pesanan',judul:'Catatan Pesanan (PO) & DP',ikon:'calendar',kategori:'Jualan Harian',
ringkas:'Catat pesanan yang diambil/dikirim nanti: tanggal, isi, DP, dan sisa bayar. Tidak ada lagi pesanan yang terlupa.',
bantu:['Ketuk <b>+ Pesanan</b>, isi nama pemesan, tanggal ambil/kirim, isi pesanan, total harga, dan DP.',
  'Tab <b>Akan datang</b> mengurutkan pesanan dari yang paling dekat. Pesanan hari ini & besok diberi tanda.',
  'Ubah status: Baru → Diproses → Siap → Selesai. Kirim konfirmasi atau kabar "pesanan siap" lewat WA.',
  'Buat <b>PDF</b> nota pesanan lengkap dengan DP dan sisa yang harus dibayar.'],
tabs:[['datang','Akan datang'],['selesai','Selesai']],
awal:()=>({po:[],nomor:0}),
contoh:()=>({nomor:4,po:[
  {id:'a',no:1,nama:'Bu Ratna',wa:'081233334444',tgl:hariIni(),jam:'15:00',items:[{nama:'Nasi tumpeng mini',qty:1,harga:350000},{nama:'Ayam ingkung',qty:1,harga:150000}],total:500000,dp:250000,status:'Diproses',kirim:'Ambil sendiri',ket:'Ulang tahun anak'},
  {id:'b',no:2,nama:'Kantor Kecamatan',wa:'081255556666',tgl:tambahHari(hariIni(),1),jam:'08:00',items:[{nama:'Snack box',qty:80,harga:12000}],total:960000,dp:500000,status:'Baru',kirim:'Diantar',ket:'Rapat, antar ke aula'},
  {id:'c',no:3,nama:'Mbak Yuni',wa:'',tgl:tambahHari(hariIni(),4),jam:'',items:[{nama:'Bolu pandan loyang 22',qty:2,harga:85000}],total:170000,dp:0,status:'Baru',kirim:'Ambil sendiri',ket:''},
  {id:'d',no:4,nama:'Pak Hendra',wa:'',tgl:tambahHari(hariIni(),-2),jam:'',items:[{nama:'Nasi kotak',qty:30,harga:22000}],total:660000,dp:660000,status:'Selesai',kirim:'Diantar',ket:''}]}),
ST:['Baru','Diproses','Siap','Selesai','Batal'],
view(t){const sel=t==='selesai',L=D.po.filter(p=>(p.status==='Selesai'||p.status==='Batal')===sel).sort((a,b)=>sel?b.tgl.localeCompare(a.tgl):(a.tgl+a.jam).localeCompare(b.tgl+b.jam));
  const aktif=D.po.filter(p=>p.status!=='Selesai'&&p.status!=='Batal'),sisa=jml(aktif,p=>p.total-p.dp);
  return `${sel?'':`<div class="kpi"><div><small>Pesanan aktif</small><b>${aktif.length}</b></div><div><small>Sisa yang akan ditagih</small><b>${rp(sisa)}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Pesanan</button></div>`}
  ${L.length?`<div class="list">${L.map(p=>{const n=selisihHari(hariIni(),p.tgl),tag=sel?'':n<0?'<span class="tag bad">Lewat</span>':n===0?'<span class="tag bad">Hari ini</span>':n===1?'<span class="tag warn">Besok</span>':'';
    return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)} ${tag}</b><small>${tglID(p.tgl)}${p.jam?' '+p.jam:''} · ${esc(p.items.map(i=>angka(i.qty)+' '+i.nama).join(', '))}</small><small>${esc(p.status)} · ${esc(p.kirim||'')}</small></div><div class="r">${rp(p.total)}${p.total-p.dp>0?`<br><small class="bad">sisa ${rp(p.total-p.dp)}</small>`:'<br><span class="tag ok">Lunas</span>'}</div></button>`}).join('')}</div>`:kosong('🗓️',sel?'Belum ada pesanan selesai.':'Tidak ada pesanan yang akan datang.')}`},
form_(p){return `<form data-form="simpan" data-live="po">${F.sembunyi('id',p.id)}${F.sembunyi('no',p.no)}${F.teks('nama','Nama pemesan',p.nama,{req:1})}${F.wa('wa','No. WA',p.wa)}
  <div class="g2">${F.tgl('tgl','Tanggal ambil/kirim',p.tgl,{req:1})}${F.jam('jam','Jam',p.jam)}</div>
  <h3>Isi pesanan</h3>${F.baris('items',[{n:'nama',l:'Produk',span:1},{n:'qty',l:'Jumlah',t:'angka'},{n:'harga',l:'Harga satuan',t:'uang',w:'1.6fr'}],p.items,'+ Tambah produk')}
  <div class="g2">${F.uang('dp','DP / sudah dibayar',p.dp||'')}${F.pilih('kirim','Pengambilan',['Ambil sendiri','Diantar','Kurir/ojol'],p.kirim)}</div>
  ${F.pilih('status','Status',APP.ST,p.status||'Baru')}${F.area('ket','Catatan (alamat, permintaan khusus)',p.ket)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn" data-act="wa" data-id="${p.id}" data-j="konfirm">💬 Konfirmasi</button><button type="button" class="btn" data-act="wa" data-id="${p.id}" data-j="siap">📣 Kabari siap</button><button type="button" class="btn" data-act="pdf" data-id="${p.id}">📄 PDF</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
live:{po(o){const t=jml(o.items,i=>(+i.qty||0)*(+i.harga||0));return `<div class="hasil">${row('Total',rp(t))}${row('DP',rp(o.dp))}${row('Sisa bayar',rp(t-(+o.dp||0)),t-(+o.dp||0)>0?'bad':'ok')}</div>`}},
teks(p,j){const s=p.total-p.dp,isi=p.items.map(i=>`• ${angka(i.qty)} ${i.nama} = ${rp(i.qty*i.harga)}`).join('\n');
  return j==='siap'?`Halo kak ${p.nama} 😊\nPesanan kakak di *${namaUsaha()}* sudah *SIAP* ${p.kirim==='Ambil sendiri'?'diambil':'dikirim'} ✅\n\n${isi}\n${s>0?`\nSisa pembayaran: *${rp(s)}*`:'\nSudah lunas, terima kasih 🙏'}`
  :`Halo kak ${p.nama}, terima kasih sudah pesan di *${namaUsaha()}* 🙏\n\n*Pesanan #${p.no}*\n${isi}\n\nTotal: ${rp(p.total)}\nDP: ${rp(p.dp)}\n*Sisa: ${rp(s)}*\n\n📅 ${tglPanjang(p.tgl)}${p.jam?' jam '+p.jam:''} (${p.kirim})${p.ket?'\n📝 '+p.ket:''}${s>0&&U.bayar?'\n\nPembayaran:\n'+U.bayar:''}`},
act:{
  baru(){buka('Pesanan baru',APP.form_({tgl:tambahHari(hariIni(),1),items:[],status:'Baru'}));return false},
  ubah(el){const p=D.po.find(x=>x.id===el.dataset.id);buka('Pesanan #'+p.no,APP.form_(p));return false},
  hapus(el){if(!tanya('Hapus pesanan ini?'))return false;D.po=D.po.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const p=D.po.find(x=>x.id===el.dataset.id);kirimWA(p.wa,APP.teks(p,el.dataset.j));return false},
  pdf(el){buatPDF(APP.pdf,D.po.find(x=>x.id===el.dataset.id));return false}
},
form:{simpan(o){if(!o.items.length){toast('Isi minimal 1 produk');return false}o.total=jml(o.items,i=>(+i.qty||0)*(+i.harga||0));o.dp=+o.dp||0;
  if(!o.id){o.id=uid();o.no=++D.nomor;D.po.push(o)}else{o.no=+o.no;D.po[D.po.findIndex(x=>x.id===o.id)]=o}toast('Pesanan disimpan')}},
pdf(logo,p){const s=p.total-p.dp,doc=pdfDoc('Nota Pesanan');doc.kop(logo,['No. PO-'+String(p.no).padStart(4,'0'),'Dibuat '+tglPanjang(hariIni())]);
  doc.kv([['Pemesan',p.nama+(p.wa?' ('+p.wa+')':'')],['Tanggal '+(p.kirim==='Ambil sendiri'?'ambil':'kirim'),tglPanjang(p.tgl)+(p.jam?' jam '+p.jam:'')],['Pengambilan',p.kirim]]);doc.gap(6);
  doc.table([{t:'Produk',w:4},{t:'Jumlah',w:1,a:'r'},{t:'Harga',w:1.5,a:'r'},{t:'Subtotal',w:1.6,a:'r'}],p.items.map(i=>[i.nama,angka(i.qty),rp(i.harga),rp(i.qty*i.harga)]));
  doc.kv([['Total',rp(p.total),{bold:1}],['DP / sudah dibayar',rp(p.dp)],['Sisa bayar',rp(s),{bold:1,size:12}]],{x:doc.W/2,w:doc.W/2-doc.M});
  doc.gap(6);doc.stempel(s>0?'BELUM LUNAS':'LUNAS',s>0?'0.77 0.17 0.17':'0.04 0.48 0.31',1);doc.gap(44);
  if(p.ket){doc.h('Catatan');doc.p(p.ket)}if(s>0&&U.bayar){doc.h('Pembayaran');doc.p(U.bayar)}
  return [doc,'pesanan-'+p.no+'-'+p.nama]}
};
