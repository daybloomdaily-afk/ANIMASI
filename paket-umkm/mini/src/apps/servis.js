const APP={slug:'servis',judul:'Nota Servis & Pengingat',ikon:'wrench',kategori:'Khusus Usaha',
ringkas:'Untuk bengkel motor/mobil, servis HP & elektronik. Nota jasa + sparepart, riwayat per pelanggan, dan pengingat servis berikutnya.',
bantu:['Ketuk <b>+ Servis baru</b>, isi pelanggan, kendaraan/barang (plat nomor / merk), dan keluhan.',
  'Tambahkan baris <b>jasa</b> dan <b>sparepart</b>. Total dihitung otomatis.',
  'Isi tanggal <b>servis berikutnya</b> (misal 2 bulan lagi). Tab <b>Pengingat</b> menampilkan pelanggan yang sudah waktunya servis.',
  'Kirim nota ke WA atau buat PDF. Ketuk <b>Ingatkan</b> untuk mengirim pengingat servis lewat WA.'],
tabs:[['servis','Servis'],['ingat','Pengingat'],['cari','Riwayat']],
awal:()=>({sv:[],nomor:0,jarak:60}),
contoh:()=>({jarak:60,nomor:4,sv:[
  {id:'a',no:1,tgl:tambahHari(hariIni(),-58),nama:'Pak Agus',wa:'081211223344',unit:'DN 4521 AB · Honda Beat',km:'18200',keluhan:'Servis rutin',items:[{nama:'Jasa servis ringan',qty:1,harga:45000},{nama:'Oli mesin 0,8 L',qty:1,harga:55000}],status:'Diambil',lagi:tambahHari(hariIni(),2),bayar:100000},
  {id:'b',no:2,tgl:tambahHari(hariIni(),-70),nama:'Mbak Rani',wa:'081299887766',unit:'DN 3310 KC · Yamaha NMAX',km:'24100',keluhan:'Rem bunyi',items:[{nama:'Jasa servis rem',qty:1,harga:35000},{nama:'Kampas rem depan',qty:1,harga:65000}],status:'Diambil',lagi:tambahHari(hariIni(),-10),bayar:100000},
  {id:'c',no:3,tgl:hariIni(),nama:'Bang Erik',wa:'081255443322',unit:'DN 6677 FA · Honda Vario',km:'9800',keluhan:'Mesin brebet, ganti busi',items:[{nama:'Jasa tune up',qty:1,harga:60000},{nama:'Busi',qty:1,harga:25000},{nama:'Filter udara',qty:1,harga:55000}],status:'Dikerjakan',lagi:tambahHari(hariIni(),60),bayar:0},
  {id:'d',no:4,tgl:hariIni(),nama:'Ibu Merry',wa:'',unit:'Samsung A14 (HP)',km:'',keluhan:'Layar retak',items:[{nama:'Ganti LCD',qty:1,harga:450000}],status:'Menunggu sparepart',lagi:'',bayar:200000}]}),
ST:['Antre','Dikerjakan','Menunggu sparepart','Selesai','Diambil'],
q:'',
tot:s=>jml(s.items||[],i=>(+i.qty||0)*(+i.harga||0)),
item(s){const t=APP.tot(s);return `<button class="item" data-act="ubah" data-id="${s.id}"><div class="mid"><b>${esc(s.unit||s.nama)}</b><small>${esc(s.nama)} · ${tglID(s.tgl)} · ${esc(s.keluhan||'')}</small></div><div class="r">${rp(t)}<br><span class="tag ${s.status==='Diambil'?'ok':s.status==='Selesai'?'ok':'warn'}">${esc(s.status)}</span></div></button>`},
view(t){
  if(t==='ingat'){const terbaru={};D.sv.forEach(s=>{const k=(s.unit||s.nama).toLowerCase();if(!terbaru[k]||terbaru[k].tgl<s.tgl)terbaru[k]=s});
    const L=Object.values(terbaru).filter(s=>s.lagi&&selisihHari(hariIni(),s.lagi)<=7).sort((a,b)=>a.lagi.localeCompare(b.lagi));
    return `<p class="hint">Pelanggan yang jadwal servis berikutnya sudah lewat atau tinggal 7 hari lagi.</p>${L.length?`<div class="list">${L.map(s=>`<div class="item"><div class="mid"><b>${esc(s.unit)}</b><small>${esc(s.nama)} · jadwal ${tglID(s.lagi)} (${kapan(s.lagi)})</small></div><button class="btn sm main" data-act="ingat" data-id="${s.id}">Ingatkan</button></div>`).join('')}</div>`:kosong('✅','Belum ada yang jatuh jadwal servis.')}`}
  if(t==='cari'){const q=APP.q,L=D.sv.filter(s=>!q||(s.unit+' '+s.nama).toLowerCase().includes(q)).sort((a,b)=>b.tgl.localeCompare(a.tgl));
    return `<input class="cari" type="search" data-cari value="${esc(q)}" placeholder="Cari plat nomor / nama / merk…" aria-label="Cari"><div id="hasilCari">${L.length?`<div class="list">${L.slice(0,50).map(APP.item).join('')}</div>`:kosong('🔎','Tidak ketemu.')}</div>`}
  const L=D.sv.filter(s=>s.status!=='Diambil').sort((a,b)=>a.no-b.no),hari=D.sv.filter(s=>s.tgl===hariIni());
  return `<div class="kpi"><div><small>Unit dalam bengkel</small><b>${L.length}</b></div><div><small>Omzet hari ini</small><b>${rp(jml(hari,APP.tot))}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Servis baru</button></div>${L.length?`<div class="list">${L.map(APP.item).join('')}</div>`:kosong('🔧','Tidak ada unit yang sedang diservis.')}`},
cari(v){APP.q=v.toLowerCase();const L=D.sv.filter(s=>(s.unit+' '+s.nama).toLowerCase().includes(APP.q)).sort((a,b)=>b.tgl.localeCompare(a.tgl));$('#hasilCari').innerHTML=L.length?`<div class="list">${L.slice(0,50).map(APP.item).join('')}</div>`:kosong('🔎','Tidak ketemu.')},
form_(s){return `<form data-form="simpan" data-live="sv">${F.sembunyi('id',s.id)}${F.sembunyi('no',s.no)}<div class="g2">${F.teks('nama','Nama pelanggan',s.nama,{req:1})}${F.wa('wa','No. WA',s.wa)}</div>
  ${F.teks('unit','Kendaraan / barang',s.unit,{ph:'DN 1234 AB · Honda Beat',req:1})}<div class="g2">${F.teks('km','KM / keterangan unit',s.km,{im:'numeric'})}${F.tgl('tgl','Tanggal masuk',s.tgl)}</div>${F.area('keluhan','Keluhan / pekerjaan',s.keluhan)}
  <h3>Jasa & sparepart</h3>${F.baris('items',[{n:'nama',l:'Jasa / sparepart',span:1},{n:'qty',l:'Jumlah',t:'angka'},{n:'harga',l:'Harga',t:'uang',w:'1.6fr'}],s.items,'+ Tambah baris')}
  <div class="g2">${F.pilih('status','Status',APP.ST,s.status||'Antre')}${F.uang('bayar','Sudah dibayar',s.bayar||'')}</div>${F.tgl('lagi','Servis berikutnya (opsional)',s.lagi)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${s.id?`<button type="button" class="btn" data-act="wa" data-id="${s.id}">💬 Nota ke WA</button><button type="button" class="btn" data-act="pdf" data-id="${s.id}">📄 PDF</button><button type="button" class="btn bad" data-act="hapus" data-id="${s.id}">Hapus</button>`:''}</div></form>`},
live:{sv(o){const t=APP.tot(o);return `<div class="hasil">${row('Total',rp(t))}${row('Sisa bayar',rp(t-(+o.bayar||0)),t-(+o.bayar||0)>0?'bad':'ok')}</div>`}},
teks(s){const t=APP.tot(s),bl=t-(+s.bayar||0);return `*NOTA SERVIS #${s.no}*\n${namaUsaha()}\n\nPelanggan: ${s.nama}\nUnit: ${s.unit}${s.km?' (KM '+s.km+')':''}\nTanggal: ${tglID(s.tgl)}\nPekerjaan: ${s.keluhan||'-'}\n\n`+s.items.map(i=>`• ${i.nama} ${angka(i.qty)}× ${rp(i.harga)} = ${rp(i.qty*i.harga)}`).join('\n')+`\n\n*Total: ${rp(t)}*${bl>0?'\nSisa bayar: '+rp(bl):'\nLUNAS ✅'}${s.lagi?'\n\n🔔 Servis berikutnya: '+tglID(s.lagi):''}\n\nTerima kasih 🙏`},
act:{
  baru(){buka('Servis baru',APP.form_({tgl:hariIni(),items:[],status:'Antre',lagi:tambahHari(hariIni(),+D.jarak||60)}));return false},
  ubah(el){const s=D.sv.find(x=>x.id===el.dataset.id);buka('Servis #'+s.no,APP.form_(s));return false},
  hapus(el){if(!tanya('Hapus data servis ini?'))return false;D.sv=D.sv.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const s=D.sv.find(x=>x.id===el.dataset.id);kirimWA(s.wa,APP.teks(s));return false},
  ingat(el){const s=D.sv.find(x=>x.id===el.dataset.id);if(!s.wa){toast('Nomor WA belum diisi');return false}
    kirimWA(s.wa,`Selamat ${salam()} ${s.nama} 🙏\nKami dari *${namaUsaha()}* mau mengingatkan, *${s.unit}* sudah waktunya servis rutin (jadwal ${tglID(s.lagi)}).\nServis teratur bikin kendaraan awet dan aman dipakai.\n\nMau dijadwalkan hari apa? 😊`);return false},
  pdf(el){buatPDF(APP.pdf,D.sv.find(x=>x.id===el.dataset.id));return false}
},
form:{simpan(o){o.bayar=+o.bayar||0;if(!o.id){o.id=uid();o.no=++D.nomor;D.sv.push(o)}else{o.no=+o.no;D.sv[D.sv.findIndex(x=>x.id===o.id)]=o}toast('Disimpan')}},
pdf(logo,s){const t=APP.tot(s),bl=t-(+s.bayar||0),doc=pdfDoc('Nota Servis');doc.kop(logo,['No. #'+s.no,tglPanjang(s.tgl)]);
  doc.kv([['Pelanggan',s.nama+(s.wa?' ('+s.wa+')':'')],['Unit',s.unit+(s.km?' · KM '+s.km:'')],['Keluhan / pekerjaan',s.keluhan||'-']]);doc.gap(6);
  doc.table([{t:'Jasa / sparepart',w:4},{t:'Jumlah',w:1,a:'r'},{t:'Harga',w:1.5,a:'r'},{t:'Subtotal',w:1.6,a:'r'}],s.items.map(i=>[i.nama,angka(i.qty),rp(i.harga),rp(i.qty*i.harga)]));
  doc.kv([['Total',rp(t),{bold:1,size:12}],['Dibayar',rp(s.bayar)],['Sisa',rp(Math.max(0,bl)),{bold:1}]],{x:doc.W/2,w:doc.W/2-doc.M});
  doc.gap(4);doc.stempel(bl>0?'BELUM LUNAS':'LUNAS',bl>0?'0.77 0.17 0.17':'0.04 0.48 0.31',1);doc.gap(44);
  if(s.lagi)doc.p('Servis berikutnya: '+tglPanjang(s.lagi),{bold:1});doc.ttd(['Pelanggan,',s.nama],['Mekanik / teknisi,',namaUsaha()]);
  return [doc,'nota-servis-'+s.no]}
};
