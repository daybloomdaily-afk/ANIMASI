const APP={slug:'bagi-hasil',judul:'Bagi Hasil & Patungan',ikon:'users',kategori:'Keuangan',
ringkas:'Usaha patungan dengan teman atau keluarga? Catat modal tiap orang, hitung pembagian untung tiap bulan secara adil dan transparan.',
bantu:['Isi daftar <b>pemodal</b> dan jumlah modalnya. Persen kepemilikan dihitung otomatis (atau isi persen sendiri).',
  'Atur berapa persen untung yang disisihkan dulu untuk <b>kas usaha</b> dan berapa untuk <b>pengelola</b> (yang menjalankan usaha).',
  'Tiap bulan, ketuk <b>+ Bagi hasil</b> dan isi untung bersih bulan itu.',
  'Kirim rincian pembagian ke grup WA atau buat PDF sebagai bukti.'],
tabs:[['bagi','Bagi hasil'],['atur','Pemodal & aturan']],
awal:()=>({org:[],kas:10,kelola:20,pengelola:'',bh:[]}),
contoh:()=>({kas:10,kelola:20,pengelola:'Rudi',org:[{nama:'Rudi',modal:15000000,pct:''},{nama:'Sinta',modal:10000000,pct:''},{nama:'Pak Darto',modal:25000000,pct:''}],
  bh:[{id:'a',bln:isoTgl(new Date(new Date().getFullYear(),new Date().getMonth()-1,1)).slice(0,7),untung:8400000},{id:'b',bln:isoTgl(new Date(new Date().getFullYear(),new Date().getMonth()-2,1)).slice(0,7),untung:6150000}]}),
pct(){const tot=jml(D.org,o=>o.modal),manual=D.org.some(o=>o.pct!==''&&o.pct!=null);return D.org.map(o=>({...o,p:manual?(+o.pct||0):tot?(+o.modal||0)/tot*100:0}))},
hit(u){u=+u||0;const kas=u*(+D.kas||0)/100,kel=u*(+D.kelola||0)/100,sisa=u-kas-kel;return {kas,kel,sisa,org:APP.pct().map(o=>({...o,dapat:sisa*o.p/100}))}},
view(t){const P=APP.pct(),tp=jml(P,o=>o.p);
  if(t==='atur')return `<form class="card" data-form="atur"><h2>Pemodal</h2>${F.baris('org',[{n:'nama',l:'Nama',span:1},{n:'modal',l:'Modal',t:'uang'},{n:'pct',l:'% (opsional)',t:'angka'}],D.org,'+ Tambah pemodal')}
    <p class="hint">Kosongkan kolom % supaya dihitung dari besar modal.</p><h2 style="margin-top:14px">Aturan</h2><div class="g2">${F.angka('kas','Disisihkan untuk kas usaha %',D.kas)}${F.angka('kelola','Jatah pengelola %',D.kelola)}</div>${F.teks('pengelola','Nama pengelola',D.pengelola)}<button class="btn main wide">Simpan</button></form>
    ${P.length?`<div class="card"><h2>Kepemilikan</h2>${P.map(o=>row(esc(o.nama),persen(o.p)+' · '+rp(o.modal))).join('')}${Math.abs(tp-100)>0.5?`<p class="bad">Total persen ${persen(tp)}, harus 100%.</p>`:''}</div>`:''}`;
  return `<div class="kpi"><div><small>Total modal</small><b>${rp(jml(D.org,o=>o.modal))}</b></div><div><small>Pemodal</small><b>${D.org.length}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Bagi hasil</button></div>
  ${D.bh.length?`<div class="list">${[...D.bh].sort((a,b)=>b.bln.localeCompare(a.bln)).map(b=>`<button class="item" data-act="buka" data-id="${b.id}"><div class="mid"><b>${namaBulan(b.bln)}</b><small>Untung bersih ${rp(b.untung)}</small></div>${ik('arrow')}</button>`).join('')}</div>`:kosong('','Belum ada pembagian.')}`},
lembar(b){const h=APP.hit(b.untung);buka('Bagi hasil '+namaBulan(b.bln),`<div class="hasil">${row('Untung bersih',rp(b.untung))}${row('Kas usaha ('+persen(D.kas)+')',rp(h.kas))}${row('Pengelola'+(D.pengelola?' ('+esc(D.pengelola)+')':'')+' '+persen(D.kelola),rp(h.kel))}${row('Dibagi ke pemodal',rp(h.sisa))}</div>
  <div class="card" style="margin-top:12px"><h2>Bagian tiap pemodal</h2>${h.org.map(o=>row(esc(o.nama)+' ('+persen(o.p)+')',rp(o.dapat))).join('')}</div>
  <div class="acts"><button class="btn main" data-act="kirim" data-id="${b.id}">💬 Kirim ke WA</button><button class="btn" data-act="pdf" data-id="${b.id}">📄 PDF</button><button class="btn" data-act="ubah" data-id="${b.id}">Ubah</button><button class="btn bad" data-act="hapus" data-id="${b.id}">Hapus</button></div>`)},
form_(b){return `<form data-form="simpan">${F.sembunyi('id',b.id)}<label class="f"><span>Bulan</span><input type="month" name="bln" value="${esc(b.bln)}" required></label>${F.uang('untung','Untung bersih bulan itu',b.untung,{req:1})}<p class="hint">Untung bersih = pemasukan − semua biaya (bahan, gaji, sewa, dll.). Bisa diambil dari aplikasi Buku Kas.</p><div class="acts"><button class="btn main">Simpan</button></div></form>`},
act:{
  baru(){if(!D.org.length){toast('Isi pemodal dulu');keTab('atur');return false}buka('Bagi hasil',APP.form_({bln:bulanIni()}));return false},
  buka(el){APP.lembar(D.bh.find(x=>x.id===el.dataset.id));return false},
  ubah(el){buka('Ubah',APP.form_(D.bh.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus catatan bagi hasil ini?'))return false;D.bh=D.bh.filter(x=>x.id!==el.dataset.id);tutup()},
  kirim(el){const b=D.bh.find(x=>x.id===el.dataset.id),h=APP.hit(b.untung);
    kirimWA('',`*Bagi hasil ${namaBulan(b.bln)}* — ${namaUsaha()}\n\nUntung bersih: ${rp(b.untung)}\nKas usaha (${persen(D.kas)}): ${rp(h.kas)}\nPengelola${D.pengelola?' '+D.pengelola:''} (${persen(D.kelola)}): ${rp(h.kel)}\n\n*Bagian pemodal:*\n`+h.org.map(o=>`• ${o.nama} (${persen(o.p)}): *${rp(o.dapat)}*`).join('\n'));return false},
  pdf(el){buatPDF(APP.pdf,D.bh.find(x=>x.id===el.dataset.id));return false}
},
form:{atur(o){D.org=o.org.filter(x=>x.nama);D.kas=o.kas;D.kelola=o.kelola;D.pengelola=o.pengelola;toast('Disimpan')},
  simpan(o){if(!o.id){o.id=uid();D.bh.push(o)}else D.bh[D.bh.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}},
pdf(logo,b){const h=APP.hit(b.untung),doc=pdfDoc('Bagi Hasil');doc.kop(logo,[namaBulan(b.bln)]);
  doc.kv([['Untung bersih',rp(b.untung),{bold:1}],['Kas usaha ('+persen(D.kas)+')',rp(h.kas)],['Pengelola'+(D.pengelola?' - '+D.pengelola:'')+' ('+persen(D.kelola)+')',rp(h.kel)],['Dibagi ke pemodal',rp(h.sisa),{bold:1,line:1}]]);
  doc.h('Bagian pemodal');doc.table([{t:'Nama',w:3},{t:'Modal',w:2,a:'r'},{t:'Porsi',w:1.2,a:'r'},{t:'Bagian',w:2,a:'r'}],h.org.map(o=>[o.nama,rp(o.modal),persen(o.p),rp(o.dapat)]));
  doc.ttd(['Pengelola,',D.pengelola||'..................'],['Mengetahui,','..................']);return [doc,'bagi-hasil-'+b.bln]}
};
