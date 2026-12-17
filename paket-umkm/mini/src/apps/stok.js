const APP={slug:'stok',judul:'Stok Barang',ikon:'box',kategori:'Jualan Harian',
ringkas:'Pantau stok barang masuk & keluar, dapat peringatan stok menipis, dan daftar belanja otomatis.',
bantu:['Ketuk <b>+ Barang</b>, isi nama, satuan, stok sekarang, dan <b>stok minimum</b> (batas aman).',
  'Saat barang datang atau terjual/terpakai, ketuk barangnya lalu pilih <b>Masuk</b> atau <b>Keluar</b>.',
  'Barang yang stoknya di bawah minimum muncul di atas dengan tanda <b>Menipis</b>.',
  'Ketuk <b>Daftar belanja</b> untuk mengirim daftar barang yang harus dibeli ke WA.'],
awal:()=>({barang:[]}),
contoh:()=>({barang:[['Beras 5 kg','karung',12,5,62000,68000],['Minyak goreng 1 L','botol',4,10,17500,19500],['Gula pasir 1 kg','bungkus',18,10,15500,17000],['Telur','kg',3,5,27000,30000],['Mie instan','dus',6,3,108000,118000],['Gas 3 kg','tabung',2,4,19000,22000],['Kopi sachet','renteng',9,5,12500,15000]]
  .map((b,i)=>({id:'s'+i,nama:b[0],satuan:b[1],stok:b[2],min:b[3],beli:b[4],jual:b[5],riwayat:[{tgl:tambahHari(hariIni(),-3),j:'m',q:b[2],ket:'Stok awal'}]}))}),
q:'',
view(){const L=D.barang.filter(b=>!APP.q||b.nama.toLowerCase().includes(APP.q)).sort((a,b)=>(a.stok<=a.min?0:1)-(b.stok<=b.min?0:1)||a.nama.localeCompare(b.nama));
  const tipis=D.barang.filter(b=>b.stok<=b.min),nilai=jml(D.barang,b=>b.stok*(b.beli||0));
  return `<div class="kpi"><div><small>Jenis barang</small><b>${D.barang.length}</b></div><div><small>Stok menipis</small><b class="${tipis.length?'bad':'ok'}">${tipis.length}</b></div><div class="full"><small>Nilai stok (harga beli)</small><b>${rp(nilai)}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Barang</button>${tipis.length?'<button class="btn" data-act="belanja">🛒 Daftar belanja</button>':''}<button class="btn" data-act="pdf">📄 PDF stok</button></div>
  <input class="cari" type="search" data-cari placeholder="Cari barang…" value="${esc(APP.q)}" aria-label="Cari barang">
  <div id="daftar">${APP.daftar(L)}</div>`},
daftar(L){return L.length?`<div class="list">${L.map(b=>`<button class="item" data-act="lihat" data-id="${b.id}"><div class="mid"><b>${esc(b.nama)}</b><small>Minimum ${angka(b.min)} ${esc(b.satuan)}${b.jual?' · jual '+rp(b.jual):''}</small></div><div class="r">${angka(b.stok)} ${esc(b.satuan)}${b.stok<=b.min?'<br><span class="tag bad">Menipis</span>':''}</div></button>`).join('')}</div>`:kosong('📦','Belum ada barang.')},
cari(v){APP.q=v.toLowerCase();$('#daftar').innerHTML=APP.daftar(D.barang.filter(b=>b.nama.toLowerCase().includes(APP.q)))},
form_(b){return `<form data-form="simpan">${F.sembunyi('id',b.id)}${F.teks('nama','Nama barang',b.nama,{req:1})}<div class="g2">${F.teks('satuan','Satuan',b.satuan||'pcs')}${F.angka('min','Stok minimum',b.min??0)}</div>
  ${b.id?'':F.angka('stok','Stok sekarang',0)}<div class="g2">${F.uang('beli','Harga beli',b.beli)}${F.uang('jual','Harga jual',b.jual)}</div>
  <div class="acts"><button class="btn main">Simpan</button>${b.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${b.id}">Hapus barang</button>`:''}</div></form>`},
lembar(b){buka(b.nama,`<div class="hasil" style="margin:0 0 12px"><small>Stok sekarang</small><div class="besar">${angka(b.stok)} ${esc(b.satuan)}</div>${b.stok<=b.min?'<span class="tag bad">Di bawah minimum ('+angka(b.min)+')</span>':''}</div>
  <form data-form="gerak" class="card">${F.sembunyi('id',b.id)}<h2>Stok masuk / keluar</h2><div class="g2">${F.pilih('j','Jenis',[['m','➕ Masuk (beli/datang)'],['k','➖ Keluar (terjual/terpakai/rusak)'],['s','✏️ Hitung ulang (stok opname)']])}${F.angka('q','Jumlah',1,{min:0})}</div>
  ${F.teks('ket','Keterangan','',{ph:'Dari supplier / terjual / rusak'})}<button class="btn main wide">Simpan</button></form>
  <div class="card"><h2>Riwayat</h2>${(b.riwayat||[]).slice(-15).reverse().map(r=>row(tglID(r.tgl)+' · '+esc(r.ket||''),(r.j==='m'?'+':r.j==='k'?'−':'= ')+angka(r.q),r.j==='m'?'ok':r.j==='k'?'bad':'')).join('')||'<p class="hint">Belum ada.</p>'}</div>
  <div class="acts"><button class="btn" data-act="ubah" data-id="${b.id}">Ubah data barang</button></div>`)},
act:{
  baru(){buka('Barang baru',APP.form_({}));return false},
  lihat(el){APP.lembar(D.barang.find(b=>b.id===el.dataset.id));return false},
  ubah(el){buka('Ubah barang',APP.form_(D.barang.find(b=>b.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus barang ini?'))return false;D.barang=D.barang.filter(b=>b.id!==el.dataset.id);tutup()},
  belanja(){const t=D.barang.filter(b=>b.stok<=b.min);bagikanTeks(`*Daftar belanja ${namaUsaha()}* (${tglID(hariIni())})\n\n`+t.map(b=>`☐ ${b.nama}: stok ${angka(b.stok)} ${b.satuan}, beli ±${angka(Math.max(1,b.min*2-b.stok))} ${b.satuan}`).join('\n'));return false},
  pdf(){buatPDF(APP.pdf);return false}
},
form:{
  simpan(o){if(!o.id){o.id=uid();o.stok=+o.stok||0;o.riwayat=[{tgl:hariIni(),j:'m',q:o.stok,ket:'Stok awal'}];D.barang.push(o)}else{const i=D.barang.findIndex(b=>b.id===o.id);D.barang[i]={...D.barang[i],...o}}toast('Barang disimpan')},
  gerak(o){const b=D.barang.find(x=>x.id===o.id),q=+o.q||0;if(o.j!=='s'&&!q)return false;
    b.stok=o.j==='m'?b.stok+q:o.j==='k'?b.stok-q:q;b.riwayat=(b.riwayat||[]).concat({tgl:hariIni(),j:o.j,q,ket:(o.ket||'')||(o.j==='m'?'Masuk':o.j==='k'?'Keluar':'Hitung ulang')}).slice(-60);
    if(b.stok<0)toast('Perhatian: stok jadi minus');else toast('Stok diperbarui: '+angka(b.stok)+' '+b.satuan)}
},
pdf(logo){const doc=pdfDoc('Laporan Stok');doc.kop(logo,[tglPanjang(hariIni())]);doc.big('Nilai stok (harga beli)',rp(jml(D.barang,b=>b.stok*(b.beli||0))),{kanan:D.barang.length+' jenis barang'});
  doc.table([{t:'Barang',w:3},{t:'Stok',w:1.2,a:'r'},{t:'Min',w:.8,a:'r'},{t:'Harga beli',w:1.3,a:'r'},{t:'Nilai',w:1.4,a:'r'},{t:'Cek fisik',w:1.1}],
    D.barang.slice().sort((a,b)=>a.nama.localeCompare(b.nama)).map(b=>({c:[b.nama,angka(b.stok)+' '+b.satuan,angka(b.min),rp(b.beli),rp(b.stok*(b.beli||0)),''],f:b.stok<=b.min?{color:'0.77 0.17 0.17'}:{}})));
  return [doc,'laporan-stok']}
};
