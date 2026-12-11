const APP={slug:'jahit',judul:'Nota Jahit & Ukuran Badan',ikon:'scissors',kategori:'Khusus Usaha',
ringkas:'Untuk penjahit & konveksi rumahan: simpan ukuran badan tiap pelanggan, catat pesanan jahit, DP, tenggat, dan kirim nota ke WA.',
bantu:['Ketuk <b>+ Pesanan</b>, isi nama pelanggan, model pakaian, bahan, harga, DP, dan tanggal jadi.',
  'Isi <b>ukuran badan</b> (lingkar dada, pinggang, panjang baju, dll.). Ukuran tersimpan dan otomatis terisi di pesanan berikutnya.',
  'Ubah status: Antre → Dipotong → Dijahit → Selesai → Diambil.',
  'Kirim nota & ukuran ke WA pelanggan untuk konfirmasi, atau buat PDF.'],
tabs:[['pesanan','Pesanan'],['ukuran','Ukuran pelanggan']],
UK:['Lingkar dada','Lingkar pinggang','Lingkar pinggul','Panjang baju','Lebar bahu','Panjang lengan','Lingkar lengan','Panjang celana/rok','Lingkar paha','Lingkar leher'],
ST:['Antre','Dipotong','Dijahit','Selesai','Diambil'],
awal:()=>({ps:[],uk:{},nomor:0}),
contoh:()=>({nomor:3,uk:{'bu ratna':{'Lingkar dada':96,'Lingkar pinggang':82,'Lingkar pinggul':104,'Panjang baju':110,'Lebar bahu':38,'Panjang lengan':56}},ps:[
  {id:'a',no:1,nama:'Bu Ratna',wa:'081244556677',model:'Gamis kancing depan',bahan:'Wolfis (dari pelanggan)',harga:180000,dp:100000,tgl:tambahHari(hariIni(),-4),jadi:tambahHari(hariIni(),3),status:'Dijahit',uk:{'Lingkar dada':96,'Lingkar pinggang':82,'Lingkar pinggul':104,'Panjang baju':110,'Lebar bahu':38,'Panjang lengan':56},cat:'Saku samping kanan'},
  {id:'b',no:2,nama:'Mas Fajar',wa:'081266778899',model:'Kemeja batik lengan pendek',bahan:'Batik katun',harga:120000,dp:50000,tgl:tambahHari(hariIni(),-6),jadi:tambahHari(hariIni(),-1),status:'Selesai',uk:{'Lingkar dada':100,'Panjang baju':72,'Lebar bahu':45},cat:''},
  {id:'c',no:3,nama:'SD Inpres 3',wa:'',model:'Seragam olahraga 30 stel',bahan:'Lotto',harga:3600000,dp:1500000,tgl:hariIni(),jadi:tambahHari(hariIni(),14),status:'Antre',uk:{},cat:'Ukuran S 10, M 15, L 5'}]}),
item(p){const telat=p.jadi&&p.jadi<hariIni()&&p.status!=='Diambil'&&p.status!=='Selesai';return `<button class="item" data-act="ubah" data-id="${p.id}"><div class="mid"><b>${esc(p.nama)} · ${esc(p.model)}</b><small>#${p.no} · jadi ${p.jadi?tglID(p.jadi)+' ('+kapan(p.jadi)+')':'-'}</small></div><div class="r"><span class="tag ${p.status==='Diambil'||p.status==='Selesai'?'ok':telat?'bad':'warn'}">${esc(p.status)}</span><br><small>${(+p.harga||0)-(+p.dp||0)>0?'sisa '+rp(p.harga-p.dp):'lunas'}</small></div></button>`},
view(t){
  if(t==='ukuran'){const L=Object.entries(D.uk);return L.length?`<div class="list">${L.map(([n,u])=>`<button class="item" data-act="lihatUk" data-n="${esc(n)}"><div class="mid"><b>${esc(n.replace(/\b\w/g,c=>c.toUpperCase()))}</b><small>${Object.keys(u).length} ukuran tersimpan</small></div>${ik('arrow')}</button>`).join('')}</div>`:kosong('','Ukuran tersimpan otomatis saat membuat pesanan.')}
  const aktif=D.ps.filter(p=>p.status!=='Diambil').sort((a,b)=>(a.jadi||'9').localeCompare(b.jadi||'9')),ambil=D.ps.filter(p=>p.status==='Diambil');
  return `<div class="kpi"><div><small>Pesanan berjalan</small><b>${aktif.length}</b></div><div><small>Belum dibayar</small><b>${rp(jml(aktif,p=>(+p.harga||0)-(+p.dp||0)))}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Pesanan</button></div>
  ${aktif.length?`<div class="list">${aktif.map(APP.item).join('')}</div>`:kosong('','Tidak ada pesanan berjalan.')}${ambil.length?`<h3 style="margin-top:14px">Sudah diambil</h3><div class="list">${ambil.slice(-20).reverse().map(APP.item).join('')}</div>`:''}`},
form_(p){const u=p.uk||{};return `<form data-form="simpan">${F.sembunyi('id',p.id)}${F.sembunyi('no',p.no)}<div class="g2">${F.teks('nama','Nama pelanggan',p.nama,{req:1})}${F.wa('wa','No. WA',p.wa)}</div>
  <div class="g2">${F.teks('model','Model pakaian',p.model,{req:1})}${F.teks('bahan','Bahan',p.bahan)}</div><div class="g3">${F.uang('harga','Harga',p.harga)}${F.uang('dp','DP',p.dp)}${F.pilih('status','Status',APP.ST,p.status||'Antre')}</div>
  <div class="g2">${F.tgl('tgl','Tanggal pesan',p.tgl)}${F.tgl('jadi','Tanggal jadi',p.jadi)}</div>
  <h3>Ukuran (cm)</h3><div class="g2">${APP.UK.map(k=>F.angka('uk_'+APP.UK.indexOf(k),k,u[k]??'')).join('')}</div>${F.area('cat','Catatan model / detail',p.cat)}
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn" data-act="wa" data-id="${p.id}">💬 Nota ke WA</button><button type="button" class="btn" data-act="pdf" data-id="${p.id}">📄 PDF</button><button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
act:{
  baru(){buka('Pesanan jahit',APP.form_({tgl:hariIni(),jadi:tambahHari(hariIni(),7),status:'Antre'}));
    const n=$('.sheet input[name=nama]');n.addEventListener('change',()=>{const u=D.uk[n.value.trim().toLowerCase()];if(u){APP.UK.forEach((k,i)=>{const el=$(`.sheet input[name=uk_${i}]`);if(el&&u[k]!=null&&!el.value)el.value=u[k]});toast('Ukuran lama dimuat')}});return false},
  ubah(el){buka('Pesanan #'+D.ps.find(x=>x.id===el.dataset.id).no,APP.form_(D.ps.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus pesanan ini?'))return false;D.ps=D.ps.filter(x=>x.id!==el.dataset.id);tutup()},
  lihatUk(el){const n=el.dataset.n,u=D.uk[n];buka(n,`<div class="hasil">${Object.entries(u).map(([k,v])=>row(k,angka(v)+' cm')).join('')}</div><div class="acts"><button class="btn bad" data-act="hapusUk" data-n="${esc(n)}">Hapus ukuran</button></div>`);return false},
  hapusUk(el){if(!tanya('Hapus ukuran pelanggan ini?'))return false;delete D.uk[el.dataset.n];tutup()},
  wa(el){const p=D.ps.find(x=>x.id===el.dataset.id),s=(+p.harga||0)-(+p.dp||0);
    kirimWA(p.wa,`*Nota Jahit #${p.no}*\n${namaUsaha()}\n\nNama: ${p.nama}\nModel: ${p.model}${p.bahan?'\nBahan: '+p.bahan:''}\nTanggal jadi: ${tglPanjang(p.jadi)}\n\n`+(Object.keys(p.uk||{}).length?'Ukuran (cm):\n'+Object.entries(p.uk).map(([k,v])=>`• ${k}: ${angka(v)}`).join('\n')+'\n\n':'')+`Harga: ${rp(p.harga)}\nDP: ${rp(p.dp)}\n*Sisa: ${rp(s)}*\n\nMohon dicek ukurannya ya 🙏`);return false},
  pdf(el){buatPDF(APP.pdf,D.ps.find(x=>x.id===el.dataset.id));return false}
},
form:{simpan(o){o.uk={};APP.UK.forEach((k,i)=>{const v=o['uk_'+i];delete o['uk_'+i];if(v!==''&&v!=null)o.uk[k]=v});
  if(Object.keys(o.uk).length)D.uk[o.nama.trim().toLowerCase()]={...(D.uk[o.nama.trim().toLowerCase()]||{}),...o.uk};
  if(!o.id){o.id=uid();o.no=++D.nomor;D.ps.push(o)}else{o.no=+o.no;D.ps[D.ps.findIndex(x=>x.id===o.id)]=o}toast('Disimpan')}},
pdf(logo,p){const s=(+p.harga||0)-(+p.dp||0),doc=pdfDoc('Nota Jahit');doc.kop(logo,['No. #'+p.no,tglPanjang(p.tgl)]);
  doc.kv([['Pelanggan',p.nama+(p.wa?' ('+p.wa+')':'')],['Model',p.model],['Bahan',p.bahan||'-'],['Tanggal jadi',tglPanjang(p.jadi)]]);
  if(Object.keys(p.uk||{}).length){doc.h('Ukuran (cm)');doc.table([{t:'Bagian',w:3},{t:'Ukuran',w:1.4,a:'r'}],Object.entries(p.uk).map(([k,v])=>[k,angka(v)]))}
  if(p.cat){doc.h('Catatan');doc.p(p.cat)}doc.kv([['Harga',rp(p.harga)],['DP',rp(p.dp)],['Sisa',rp(s),{bold:1,line:1}]],{x:doc.W/2,w:doc.W/2-doc.M});
  doc.gap(4);doc.stempel(s>0?'BELUM LUNAS':'LUNAS',s>0?'0.77 0.17 0.17':'0.04 0.48 0.31',1);doc.gap(44);return [doc,'nota-jahit-'+p.no]}
};
