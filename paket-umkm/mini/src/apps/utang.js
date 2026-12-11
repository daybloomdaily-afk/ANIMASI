const APP={slug:'utang',judul:'Utang Piutang',ikon:'swap',kategori:'Keuangan',
ringkas:'Catat siapa yang belum bayar (bon/kasbon) dan utangmu ke supplier. Tagih sopan lewat WA sekali ketuk.',
bantu:['Pilih tab <b>Piutang</b> (orang berutang ke kamu) atau <b>Utang</b> (kamu berutang ke supplier).',
  'Ketuk <b>+ Catat</b>, isi nama, nomor WA, jumlah, dan tanggal jatuh tempo.',
  'Kalau ada pembayaran (cicil atau lunas), buka catatannya lalu isi <b>Bayar</b>. Sisa dihitung otomatis.',
  'Ketuk <b>Tagih via WA</b> untuk mengirim pesan pengingat yang sopan, lengkap dengan sisa dan info rekeningmu.'],
tabs:[['piutang','Piutang (ditagih)'],['utang','Utang (dibayar)']],
awal:()=>({data:[]}),
contoh:()=>({data:[
  {id:'a',jenis:'piutang',nama:'Bu Ani (warung sebelah)',wa:'081234567890',jml:450000,tgl:tambahHari(hariIni(),-20),tempo:tambahHari(hariIni(),-6),ket:'Ambil gas & beras',bayar:[{tgl:tambahHari(hariIni(),-10),jml:150000}]},
  {id:'b',jenis:'piutang',nama:'Mas Joko',wa:'081311112222',jml:85000,tgl:tambahHari(hariIni(),-3),tempo:tambahHari(hariIni(),4),ket:'Bon makan seminggu',bayar:[]},
  {id:'c',jenis:'piutang',nama:'Kantor Desa',wa:'',jml:1200000,tgl:tambahHari(hariIni(),-30),tempo:tambahHari(hariIni(),-15),ket:'Konsumsi rapat',bayar:[{tgl:tambahHari(hariIni(),-14),jml:1200000}]},
  {id:'d',jenis:'utang',nama:'Toko Grosir Sinar',wa:'081377778888',jml:2300000,tgl:tambahHari(hariIni(),-9),tempo:tambahHari(hariIni(),5),ket:'Stok minyak & gula',bayar:[{tgl:tambahHari(hariIni(),-2),jml:1000000}]}]}),
hit(x){const dibayar=jml(x.bayar||[],b=>b.jml);return {dibayar,sisa:(+x.jml||0)-dibayar}},
lihatLunas:false,
view(t){const L=D.data.filter(x=>x.jenis===t),aktif=L.filter(x=>APP.hit(x).sisa>0).sort((a,b)=>(a.tempo||'9').localeCompare(b.tempo||'9')),lunas=L.filter(x=>APP.hit(x).sisa<=0);
  const tot=jml(aktif,x=>APP.hit(x).sisa),telat=aktif.filter(x=>x.tempo&&x.tempo<hariIni());
  const item=x=>{const h=APP.hit(x),tl=x.tempo&&x.tempo<hariIni()&&h.sisa>0;return `<button class="item" data-act="lihat" data-id="${x.id}"><div class="mid"><b>${esc(x.nama)}</b><small>${esc(x.ket||'')}${x.tempo&&h.sisa>0?' · jatuh tempo '+kapan(x.tempo):''}</small></div><div class="r">${h.sisa>0?rp(h.sisa):'<span class="tag ok">Lunas</span>'}${tl?'<br><span class="tag bad">Telat</span>':''}</div></button>`};
  return `<div class="kpi"><div class="full"><small>${t==='piutang'?'Total yang belum dibayar orang':'Total utangmu yang belum dibayar'}</small><b>${rp(tot)}</b></div><div><small>Orang</small><b>${aktif.length}</b></div><div><small>Lewat jatuh tempo</small><b class="${telat.length?'bad':''}">${telat.length} (${rp(jml(telat,x=>APP.hit(x).sisa))})</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru" data-j="${t}">+ Catat ${t==='piutang'?'piutang':'utang'}</button></div>
  ${aktif.length?`<div class="list">${aktif.map(item).join('')}</div>`:kosong('🎉',t==='piutang'?'Tidak ada yang berutang. Mantap!':'Tidak ada utang.')}
  ${lunas.length?`<div class="acts"><button class="btn" data-act="tglLunas">${APP.lihatLunas?'Sembunyikan':'Lihat'} yang sudah lunas (${lunas.length})</button></div>${APP.lihatLunas?`<div class="list" style="margin-top:8px">${lunas.map(item).join('')}</div>`:''}`:''}`},
form_(x){return `<form data-form="simpan">${F.sembunyi('id',x.id)}${F.sembunyi('jenis',x.jenis)}${F.teks('nama',x.jenis==='piutang'?'Nama yang berutang':'Nama supplier / pemberi utang',x.nama,{req:1})}${F.wa('wa','No. WA',x.wa)}
  <div class="g2">${F.uang('jml','Jumlah utang',x.jml,{req:1})}${F.tgl('tgl','Tanggal',x.tgl)}</div><div class="g2">${F.tgl('tempo','Jatuh tempo',x.tempo)}${F.teks('ket','Keterangan',x.ket)}</div>
  <div class="acts"><button class="btn main">Simpan</button></div></form>`},
lembar(x){const h=APP.hit(x);buka(x.nama,`<div class="hasil" style="margin:0 0 12px">${row('Jumlah awal',rp(x.jml))}${row('Sudah dibayar',rp(h.dibayar))}${row('Sisa',h.sisa>0?rp(h.sisa):'LUNAS',h.sisa>0?'bad':'ok')}${x.tempo?row('Jatuh tempo',tglID(x.tempo)+' ('+kapan(x.tempo)+')'):''}${x.ket?row('Keterangan',esc(x.ket)):''}</div>
  ${h.sisa>0?`<form data-form="bayar" class="card">${F.sembunyi('id',x.id)}<h2>Catat pembayaran</h2><div class="g2">${F.uang('jml','Jumlah dibayar',h.sisa)}${F.tgl('tgl','Tanggal',hariIni())}</div><button class="btn main wide">Simpan pembayaran</button></form>`:''}
  ${(x.bayar||[]).length?`<div class="card"><h2>Riwayat bayar</h2>${x.bayar.map((b,i)=>row(tglID(b.tgl),rp(b.jml)+` <button class="btn sm bad" data-act="hapusBayar" data-id="${x.id}" data-i="${i}" aria-label="Hapus">✕</button>`)).join('')}</div>`:''}
  <div class="acts">${h.sisa>0&&x.jenis==='piutang'?`<button class="btn main" data-act="tagih" data-id="${x.id}">💬 Tagih via WA</button>`:''}<button class="btn" data-act="ubah" data-id="${x.id}">Ubah</button><button class="btn bad" data-act="hapus" data-id="${x.id}">Hapus</button></div>`)},
act:{
  tglLunas(){APP.lihatLunas=!APP.lihatLunas},
  baru(el){buka(el.dataset.j==='piutang'?'Catat piutang':'Catat utang',APP.form_({jenis:el.dataset.j,tgl:hariIni(),tempo:tambahHari(hariIni(),7)}));return false},
  lihat(el){APP.lembar(D.data.find(x=>x.id===el.dataset.id));return false},
  ubah(el){const x=D.data.find(d=>d.id===el.dataset.id);buka('Ubah',APP.form_(x));return false},
  hapus(el){if(!tanya('Hapus catatan ini beserta riwayat bayarnya?'))return false;D.data=D.data.filter(x=>x.id!==el.dataset.id);tutup()},
  hapusBayar(el){const x=D.data.find(d=>d.id===el.dataset.id);x.bayar.splice(+el.dataset.i,1);simpan();render();APP.lembar(x);return false},
  tagih(el){const x=D.data.find(d=>d.id===el.dataset.id),h=APP.hit(x);
    kirimWA(x.wa,`Selamat ${salam()} ${x.nama} 🙏\n\nMohon maaf mengganggu. Kami dari *${namaUsaha()}* ingin mengingatkan catatan${x.ket?' "'+x.ket+'"':''} sebesar ${rp(x.jml)}${h.dibayar?', sudah dibayar '+rp(h.dibayar):''}.\n\n*Sisa: ${rp(h.sisa)}*${x.tempo?'\nJatuh tempo: '+tglID(x.tempo):''}${U.bayar?'\n\nPembayaran bisa ke:\n'+U.bayar:''}\n\nTerima kasih banyak 🙏`);return false}
},
form:{
  simpan(o){if(!o.id){o.id=uid();o.bayar=[];D.data.push(o)}else{const i=D.data.findIndex(x=>x.id===o.id);D.data[i]={...D.data[i],...o}}toast('Tersimpan')},
  bayar(o){const x=D.data.find(d=>d.id===o.id);if(!o.jml)return false;x.bayar.push({tgl:o.tgl||hariIni(),jml:o.jml});toast(APP.hit(x).sisa<=0?'Lunas! 🎉':'Pembayaran dicatat')}
}
};
