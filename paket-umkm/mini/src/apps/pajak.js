const APP={slug:'pajak',judul:'Hitung Pajak UMKM 0,5%',ikon:'percent',kategori:'Keuangan',
ringkas:'Catat omzet bulanan, hitung PPh Final 0,5% otomatis (termasuk bebas pajak Rp500 juta pertama untuk pribadi), dan ingat batas setor.',
bantu:['Pilih jenis wajib pajak: <b>orang pribadi</b> atau <b>badan</b> (CV/PT/koperasi).',
  'Isi omzet (penjualan kotor) tiap bulan. Bukan untung, tapi semua uang penjualan.',
  'Aplikasi menghitung pajak 0,5% per bulan. Untuk orang pribadi, omzet setahun sampai Rp500 juta tidak kena pajak.',
  'Setor paling lambat tanggal 15 bulan berikutnya. Aturan bisa berubah, cek ke kantor pajak atau pajak.go.id.'],
awal:()=>({jenis:'pribadi',tahun:+hariIni().slice(0,4),omzet:{}}),
contoh:()=>{const y=+hariIni().slice(0,4),o={};[38,42,40,51,47,55,49,58,62,60,57,70].forEach((v,i)=>o[y+'-'+String(i+1).padStart(2,'0')]=v*1000000);return {jenis:'pribadi',tahun:y,omzet:o}},
hit(){const y=+D.tahun,bebas=D.jenis==='pribadi'?500000000:0;let kum=0;
  return Array.from({length:12},(_,i)=>{const k=y+'-'+String(i+1).padStart(2,'0'),o=+D.omzet[k]||0;kum+=o;const dasar=Math.max(0,Math.min(o,kum-bebas));
    return {k,o,kum,dasar,pajak:Math.floor(dasar*0.005),batas:isoTgl(new Date(y,i+1,15))}})},
view(){const R=APP.hit(),tot=jml(R,r=>r.pajak),om=jml(R,r=>r.o),blnKini=bulanIni(),now=R.find(r=>r.k===blnKini);
  return `<form class="card" data-form="atur"><div class="g2">${F.pilih('jenis','Jenis wajib pajak',[['pribadi','Orang pribadi'],['badan','Badan (CV/PT/koperasi)']],D.jenis)}${F.angka('tahun','Tahun',D.tahun)}</div><button class="btn sm main">Terapkan</button></form>
  <div class="kpi"><div><small>Omzet ${D.tahun}</small><b>${rp(om)}</b></div><div><small>Total pajak</small><b>${rp(tot)}</b></div>
  ${D.jenis==='pribadi'?`<div class="full"><small>Sisa omzet bebas pajak (Rp500 juta)</small><b>${rp(Math.max(0,500000000-om))}</b></div>`:''}</div>
  ${now&&now.pajak?`<div class="banner"><span>Pajak ${namaBulan(blnKini)}: <b>${rp(now.pajak)}</b>, setor paling lambat ${tglID(now.batas)}.</span></div>`:''}
  <div class="list">${R.map(r=>`<button class="item" data-act="isi" data-k="${r.k}"><div class="mid"><b>${namaBulan(r.k)}</b><small>Omzet ${r.o?rp(r.o):'belum diisi'}${r.o&&!r.pajak&&D.jenis==='pribadi'?' · masih bebas pajak':''}</small></div><div class="r">${r.pajak?rp(r.pajak)+'<br><small>setor ≤ '+tglID(r.batas)+'</small>':'-'}</div></button>`).join('')}</div>
  <div class="acts"><button class="btn" data-act="pdf">📄 PDF rekap</button></div>
  <p class="hint">Perhitungan PPh Final 0,5% berdasarkan aturan UMKM yang berlaku saat aplikasi dibuat. Masa berlaku tarif ini terbatas (umumnya 7 tahun untuk orang pribadi). Pastikan ke kantor pajak atau pajak.go.id sebelum menyetor.</p>`},
act:{
  isi(el){const k=el.dataset.k;buka('Omzet '+namaBulan(k),`<form data-form="omzet">${F.sembunyi('k',k)}${F.uang('o','Omzet (total penjualan kotor)',D.omzet[k]??'')}<p class="hint">Tip: ambil dari total penjualan di aplikasi Kasir atau Buku Kas.</p><div class="acts"><button class="btn main">Simpan</button></div></form>`);return false},
  pdf(){buatPDF(APP.pdf);return false}
},
form:{atur(o){D.jenis=o.jenis;D.tahun=+o.tahun||D.tahun;toast('Diterapkan')},omzet(o){if(o.o==='')delete D.omzet[o.k];else D.omzet[o.k]=+o.o;toast('Disimpan')}},
pdf(logo){const R=APP.hit(),doc=pdfDoc('Rekap PPh Final 0,5%');doc.kop(logo,['Tahun '+D.tahun,D.jenis==='pribadi'?'Orang pribadi':'Badan']);
  doc.table([{t:'Bulan',w:2},{t:'Omzet',w:2,a:'r'},{t:'Omzet kumulatif',w:2,a:'r'},{t:'Pajak 0,5%',w:1.6,a:'r'},{t:'Batas setor',w:1.6,a:'r'}],R.map(r=>[namaBulan(r.k),rp(r.o),rp(r.kum),rp(r.pajak),r.pajak?tglID(r.batas):'-']).concat([{c:['Total',rp(jml(R,r=>r.o)),'',rp(jml(R,r=>r.pajak)),''],f:{bold:1}}]));
  doc.p('Catatan: perkiraan untuk membantu pencatatan. Aturan dan tarif dapat berubah; konfirmasi ke kantor pajak.',{size:8.5,color:'0.4 0.4 0.4'});return [doc,'rekap-pajak-'+D.tahun]}
};
