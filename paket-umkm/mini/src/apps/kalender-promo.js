const APP={slug:'kalender-promo',judul:'Kalender Promo & Ide Konten',ikon:'calendar',kategori:'Promosi',
ringkas:'Momen jualan setahun (tanggal kembar, gajian, hari besar) lengkap dengan ide promo, plus rencana konten harianmu.',
bantu:['Tab <b>Momen</b> menampilkan momen jualan 60 hari ke depan: tanggal kembar, gajian, hari besar, dan hari nasional.',
  'Ketuk momen untuk melihat ide promo, lalu <b>Masukkan ke rencana</b>.',
  'Tab <b>Rencana konten</b>: catat ide postingan per tanggal (foto, video, story, promo) dan tandai kalau sudah diposting.',
  'Ketuk tombol <b>AI</b> di atas untuk minta ide caption dan konten berdasarkan rencanamu.'],
tabs:[['momen','Momen'],['rencana','Rencana konten']],
awal:()=>({rc:[]}),
contoh:()=>({rc:[
  {id:'a',tgl:tambahHari(hariIni(),1),judul:'Foto menu baru + harga',jenis:'Foto',status:'Ide',ket:'Pakai cahaya pagi dekat jendela'},
  {id:'b',tgl:tambahHari(hariIni(),3),judul:'Video proses masak 15 detik',jenis:'Video',status:'Dibuat',ket:''},
  {id:'c',tgl:tambahHari(hariIni(),-2),judul:'Testimoni pelanggan',jenis:'Story',status:'Diposting',ket:'Screenshot chat (izin dulu)'}]}),
TETAP:[['01-01','Tahun Baru','Promo "awal tahun hemat" atau paket keluarga untuk libur.'],['02-14','Hari Valentine','Paket berdua / hampers cokelat / diskon untuk pasangan.'],
  ['03-08','Hari Perempuan Internasional','Apresiasi pelanggan perempuan: bonus kecil atau cerita owner perempuan.'],['04-21','Hari Kartini','Konten kebaya / tokoh perempuan, promo khusus ibu-ibu.'],
  ['05-01','Hari Buruh','Paket hemat pekerja, promo jam makan siang.'],['06-01','Hari Lahir Pancasila','Konten merah putih, promo bertema persatuan.'],['07-23','Hari Anak Nasional','Menu/produk anak, bonus mainan kecil, foto pelanggan cilik.'],
  ['08-17','HUT Kemerdekaan RI','Promo angka 17 / 45 / 80, lomba foto, tema merah putih.'],['10-02','Hari Batik Nasional','Diskon untuk yang pakai batik, konten tim pakai batik.'],
  ['10-16','Hari Pangan Sedunia','Edukasi bahan lokal, cerita asal bahan baku.'],['10-28','Sumpah Pemuda','Promo pelajar & mahasiswa.'],['12-22','Hari Ibu','Hampers untuk ibu, promo "traktir ibu".'],
  ['12-25','Natal','Hampers, kue, ucapan untuk pelanggan yang merayakan.'],['12-31','Malam Tahun Baru','Paket bakar-bakar, pesanan besar, open PO jauh hari.']],
GESER:[['2027-02-06','Imlek (perkiraan)','Hampers merah-emas, promo angka 8.'],['2027-02-08','Awal Ramadan (perkiraan)','Menu sahur & buka, open PO takjil, jam buka disesuaikan.'],
  ['2027-03-10','Idulfitri (perkiraan)','Open PO kue/hampers 3–4 minggu sebelumnya, THR = daya beli naik.'],['2027-05-17','Iduladha (perkiraan)','Bumbu & olahan daging, jasa masak kurban.'],
  ['2027-06-07','Tahun Baru Islam (perkiraan)','Konten resolusi & doa, promo awal tahun Hijriah.'],['2027-08-15','Maulid Nabi (perkiraan)','Pesanan nasi kotak & kue untuk acara pengajian.'],['2027-12-25','Natal','Hampers & kue Natal.']],
momen(){const out=[],now=hariIni(),y=+now.slice(0,4);
  for(const th of [y,y+1]){APP.TETAP.forEach(([md,n,i])=>out.push({tgl:th+'-'+md,nama:n,ide:i}));
    for(let m=1;m<=12;m++){const mm=String(m).padStart(2,'0');
      out.push({tgl:`${th}-${mm}-${mm}`,nama:`Tanggal kembar ${m}.${m}`,ide:'Diskon atau gratis ongkir khusus hari ini. Umumkan H-3 di status & IG.'});
      out.push({tgl:`${th}-${mm}-25`,nama:'Gajian (tanggal 25)',ide:'Paket "gajian" sedikit lebih mewah, atau beli 2 lebih hemat.'})}}
  APP.GESER.forEach(([t,n,i])=>out.push({tgl:t,nama:n,ide:i}));
  const seen=new Set();return out.filter(x=>{const k=x.tgl+x.nama;if(seen.has(k))return false;seen.add(k);const d=selisihHari(now,x.tgl);return d>=0&&d<=60}).sort((a,b)=>a.tgl.localeCompare(b.tgl))},
view(t){
  if(t==='rencana'){const L=[...D.rc].sort((a,b)=>a.tgl.localeCompare(b.tgl)),depan=L.filter(x=>x.tgl>=hariIni()),lalu=L.filter(x=>x.tgl<hariIni());
    const it=x=>`<button class="item" data-act="ubah" data-id="${x.id}"><div class="mid"><b>${esc(x.judul)}</b><small>${tglID(x.tgl)} (${kapan(x.tgl)}) · ${esc(x.jenis)}</small></div><div class="r"><span class="tag ${x.status==='Diposting'?'ok':x.status==='Dibuat'?'warn':''}">${esc(x.status)}</span></div></button>`;
    return `<div class="kpi"><div><small>Rencana ke depan</small><b>${depan.length}</b></div><div><small>Sudah diposting</small><b>${D.rc.filter(x=>x.status==='Diposting').length}</b></div></div>
    <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Rencana konten</button><button class="btn" data-act="kirim">💬 Kirim jadwal ke WA</button></div>
    ${depan.length?`<div class="list">${depan.map(it).join('')}</div>`:kosong('','Belum ada rencana. Tambah dari tab Momen atau tombol di atas.')}
    ${lalu.length?`<h3 style="margin-top:16px">Sudah lewat</h3><div class="list">${lalu.reverse().slice(0,20).map(it).join('')}</div>`:''}`}
  const M=APP.momen();
  return `<p class="hint">Momen jualan 60 hari ke depan. Tanggal hari besar keagamaan adalah perkiraan, cek kalender resmi.</p>
  <div class="list">${M.map((m,i)=>`<button class="item" data-act="momen" data-i="${i}"><div class="mid"><b>${esc(m.nama)}</b><small>${tglID(m.tgl)} · ${kapan(m.tgl)}</small></div>${ik('arrow')}</button>`).join('')}</div>`},
form_(x){return `<form data-form="simpan">${F.sembunyi('id',x.id)}${F.teks('judul','Ide konten',x.judul,{req:1,ph:'Foto produk baru / video testimoni'})}<div class="g2">${F.tgl('tgl','Tanggal posting',x.tgl)}${F.pilih('jenis','Jenis',['Foto','Video','Story','Promo','Live'],x.jenis)}</div>
  ${F.pilih('status','Status',['Ide','Dibuat','Diposting'],x.status||'Ide')}${F.area('ket','Catatan',x.ket)}<div class="acts"><button class="btn main">Simpan</button>${x.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${x.id}">Hapus</button>`:''}</div></form>`},
act:{
  momen(el){const m=APP.momen()[+el.dataset.i];buka(m.nama,`<div class="hasil" style="margin:0 0 12px">${row('Tanggal',tglPanjang(m.tgl))}${row('Kapan',kapan(m.tgl))}</div><div class="card"><h2>Ide promo</h2><p style="margin:0">${esc(m.ide)}</p></div>
    <div class="acts"><button class="btn main" data-act="dariMomen" data-i="${el.dataset.i}">+ Masukkan ke rencana</button></div>`);return false},
  dariMomen(el){const m=APP.momen()[+el.dataset.i];buka('Rencana konten',APP.form_({tgl:tambahHari(m.tgl,-3),judul:'Promo '+m.nama,jenis:'Promo',status:'Ide',ket:m.ide}));return false},
  baru(){buka('Rencana konten',APP.form_({tgl:hariIni(),jenis:'Foto',status:'Ide'}));return false},
  ubah(el){buka('Ubah rencana',APP.form_(D.rc.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus rencana ini?'))return false;D.rc=D.rc.filter(x=>x.id!==el.dataset.id);tutup()},
  kirim(){const L=D.rc.filter(x=>x.tgl>=hariIni()).sort((a,b)=>a.tgl.localeCompare(b.tgl));
    kirimWA('',`*Jadwal konten ${namaUsaha()}*\n\n`+(L.map(x=>`• ${tglID(x.tgl)} — ${x.jenis}: ${x.judul} [${x.status}]`).join('\n')||'(belum ada)'));return false}
},
form:{simpan(o){if(!o.id){o.id=uid();D.rc.push(o)}else D.rc[D.rc.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}}
};
