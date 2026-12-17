const APP={slug:'supplier',judul:'Supplier & Banding Harga',ikon:'truck',kategori:'Jualan Harian',
ringkas:'Simpan kontak supplier dan harga barang dari tiap supplier. Langsung kelihatan mana yang paling murah, lalu pesan lewat WA.',
bantu:['Tab <b>Supplier</b>: simpan nama, nomor WA, dan catatan (minimal order, hari kirim).',
  'Tab <b>Barang</b>: ketuk <b>+ Barang</b>, lalu isi harga dari beberapa supplier.',
  'Harga termurah ditandai otomatis, lengkap dengan selisihnya.',
  'Ketuk <b>Pesan</b> untuk mengirim pesanan ke WA supplier.'],
tabs:[['barang','Barang'],['sup','Supplier']],
awal:()=>({sup:[],br:[]}),
contoh:()=>({sup:[{id:'s1',nama:'Toko Grosir Sinar',wa:'081311112222',cat:'Min. order Rp500rb, kirim Selasa & Jumat'},{id:'s2',nama:'Agen Sembako Pak Udin',wa:'081333334444',cat:'Bisa tempo 7 hari'},{id:'s3',nama:'Distributor Maju Jaya',wa:'081355556666',cat:'Harga naik tiap awal bulan'}],
  br:[{id:'b1',nama:'Minyak goreng 2 L',sat:'pouch',hg:[{sid:'s1',harga:34500,tgl:tambahHari(hariIni(),-3)},{sid:'s2',harga:35000,tgl:tambahHari(hariIni(),-10)},{sid:'s3',harga:33800,tgl:tambahHari(hariIni(),-1)}]},
    {id:'b2',nama:'Gula pasir 1 kg',sat:'kg',hg:[{sid:'s1',harga:16800,tgl:tambahHari(hariIni(),-3)},{sid:'s2',harga:16500,tgl:tambahHari(hariIni(),-10)}]},
    {id:'b3',nama:'Telur ayam',sat:'rak',hg:[{sid:'s2',harga:52000,tgl:tambahHari(hariIni(),-2)},{sid:'s3',harga:54000,tgl:tambahHari(hariIni(),-5)}]}]}),
sp:id=>D.sup.find(s=>s.id===id)||{nama:'(supplier dihapus)',wa:''},
murah:b=>[...(b.hg||[])].filter(h=>+h.harga>0).sort((a,c)=>a.harga-c.harga),
view(t){
  if(t==='sup')return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="supBaru">+ Supplier</button></div>${D.sup.length?`<div class="list">${D.sup.map(s=>`<button class="item" data-act="supUbah" data-id="${s.id}"><div class="mid"><b>${esc(s.nama)}</b><small>${esc(s.wa||'')}${s.cat?' · '+esc(s.cat):''}</small></div>${ik('arrow')}</button>`).join('')}</div>`:kosong('','Belum ada supplier.')}`;
  return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Barang</button></div>
  ${D.br.length?`<div class="list">${D.br.map(b=>{const M=APP.murah(b);return `<button class="item" data-act="buka" data-id="${b.id}"><div class="mid"><b>${esc(b.nama)}</b><small>${M.length?'Termurah: '+esc(APP.sp(M[0].sid).nama):'Belum ada harga'}${M.length>1?' · hemat '+rp(M[M.length-1].harga-M[0].harga)+'/'+esc(b.sat||'pcs'):''}</small></div><div class="r">${M.length?rp(M[0].harga):''}</div></button>`}).join('')}</div>`:kosong('','Belum ada barang.')}`},
lembar(b){const M=APP.murah(b);buka(b.nama,`<div class="list">${M.map((h,i)=>{const s=APP.sp(h.sid);return `<div class="item"><div class="mid"><b>${esc(s.nama)}${i===0?' <span class="tag ok">Termurah</span>':''}</b><small>${rp(h.harga)}/${esc(b.sat||'pcs')}${i?' · +'+rp(h.harga-M[0].harga):''} · dicek ${kapan(h.tgl)}</small></div>${s.wa?`<button class="btn sm main" data-act="pesan" data-b="${b.id}" data-s="${h.sid}">Pesan</button>`:''}</div>`}).join('')||'<p class="hint">Belum ada harga.</p>'}</div>
  <div class="acts"><button class="btn" data-act="ubah" data-id="${b.id}">Ubah harga</button><button class="btn bad" data-act="hapus" data-id="${b.id}">Hapus</button></div>`)},
form_(b){return `<form data-form="simpan">${F.sembunyi('id',b.id)}<div class="g2">${F.teks('nama','Nama barang',b.nama,{req:1})}${F.teks('sat','Satuan',b.sat,{ph:'kg / dus / rak'})}</div>
  <h3>Harga per supplier</h3>${D.sup.length?D.sup.map(s=>{const h=(b.hg||[]).find(x=>x.sid===s.id)||{};return F.uang('h_'+s.id,esc(s.nama),h.harga??'')}).join(''):'<p class="hint">Tambah supplier dulu di tab Supplier.</p>'}
  <div class="acts"><button class="btn main">Simpan</button></div></form>`},
formSup(s){return `<form data-form="sup">${F.sembunyi('id',s.id)}${F.teks('nama','Nama supplier',s.nama,{req:1})}${F.wa('wa','No. WA',s.wa)}${F.area('cat','Catatan',s.cat,{ph:'Minimal order, hari kirim, tempo'})}
  <div class="acts"><button class="btn main">Simpan</button>${s.id?`<button type="button" class="btn bad" data-act="supHapus" data-id="${s.id}">Hapus</button>`:''}</div></form>`},
act:{
  baru(){buka('Barang baru',APP.form_({}));return false},
  buka(el){APP.lembar(D.br.find(x=>x.id===el.dataset.id));return false},
  ubah(el){buka('Ubah harga',APP.form_(D.br.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus barang ini?'))return false;D.br=D.br.filter(x=>x.id!==el.dataset.id);tutup()},
  supBaru(){buka('Supplier baru',APP.formSup({}));return false},
  supUbah(el){buka('Ubah supplier',APP.formSup(D.sup.find(x=>x.id===el.dataset.id)));return false},
  supHapus(el){if(!tanya('Hapus supplier ini?'))return false;D.sup=D.sup.filter(x=>x.id!==el.dataset.id);tutup()},
  pesan(el){const b=D.br.find(x=>x.id===el.dataset.b),s=APP.sp(el.dataset.s);kirimWA(s.wa,`Selamat ${salam()} ${s.nama} 🙏\nSaya dari *${namaUsaha()}* mau pesan:\n\n• ${b.nama} — ... ${b.sat||'pcs'}\n\nMohon info total dan jadwal kirimnya. Terima kasih.`);return false}
},
form:{
  simpan(o){const lama=D.br.find(x=>x.id===o.id),hg=[];D.sup.forEach(s=>{const v=o['h_'+s.id];delete o['h_'+s.id];if(v!==''&&v!=null){const l=lama&&(lama.hg||[]).find(x=>x.sid===s.id);hg.push({sid:s.id,harga:v,tgl:l&&+l.harga===+v?l.tgl:hariIni()})}});o.hg=hg;
    if(!o.id){o.id=uid();D.br.push(o)}else D.br[D.br.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')},
  sup(o){if(!o.id){o.id=uid();D.sup.push(o)}else D.sup[D.sup.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}
}
};
