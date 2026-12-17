const APP={slug:'katalog',judul:'Katalog & Daftar Harga WA',ikon:'bag',kategori:'Promosi',
ringkas:'Simpan daftar produk + foto + harga. Sekali ketuk jadi teks katalog WA atau gambar daftar harga untuk status.',
bantu:['Ketuk <b>+ Produk</b>, isi nama, harga, kategori, keterangan singkat, dan foto (opsional).',
  'Matikan <b>Tersedia</b> kalau produk sedang habis, supaya tidak ikut di katalog.',
  'Ketuk <b>Kirim teks katalog</b> untuk membagikan daftar menu/produk ke WA, grup, atau status.',
  'Ketuk <b>Gambar daftar harga</b> untuk membuat gambar siap pasang di status WA / Instagram.'],
awal:()=>({produk:[],judul:'Daftar Harga',catatan:'Pesan lewat WA ya kak 🙏'}),
contoh:()=>({judul:'Menu Hari Ini',catatan:'Order via WA, bisa antar area kota 🛵',produk:[
  ['Ayam Geprek Sambal Bawang',17000,'Makanan','Pedas level 1–5'],['Nasi Ayam Bakar Madu',20000,'Makanan','Nasi + lalapan + sambal'],['Mie Goreng Jawa',15000,'Makanan',''],['Es Teh Jumbo',5000,'Minuman',''],['Es Kopi Susu Aren',15000,'Minuman','Gula aren asli'],['Pisang Coklat Keju',12000,'Camilan','Isi 5']]
  .map((p,i)=>({id:'c'+i,nama:p[0],harga:p[1],kat:p[2],ket:p[3],ada:true,foto:''}))}),
view(){const kat=APP.perKat(D.produk);
  return `<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Produk</button><button class="btn" data-act="teks">💬 Kirim teks katalog</button><button class="btn" data-act="gambar">🖼️ Gambar daftar harga</button></div>
  <form class="card" data-form="judul">${F.teks('judul','Judul katalog',D.judul)}${F.teks('catatan','Catatan bawah (cara order, area antar, dll.)',D.catatan)}<button class="btn sm">Simpan judul</button></form>
  ${D.produk.length?Object.entries(kat).map(([k,L])=>`<h3>${esc(k)}</h3><div class="list">${L.map(p=>`<button class="item" data-act="ubah" data-id="${p.id}">${p.foto?`<img class="foto" src="${p.foto}" alt="">`:''}<div class="mid"><b>${esc(p.nama)}</b><small>${esc(p.ket||'')}</small></div><div class="r">${rp(p.harga)}${p.ada===false?'<br><span class="tag bad">Habis</span>':''}</div></button>`).join('')}</div>`).join(''):kosong('🛍️','Belum ada produk.')}`},
perKat(L){const k={};L.forEach(p=>(k[p.kat||'Lainnya']=k[p.kat||'Lainnya']||[]).push(p));return k},
form_(p){return `<form data-form="simpan">${F.sembunyi('id',p.id)}${F.teks('nama','Nama produk',p.nama,{req:1})}<div class="g2">${F.uang('harga','Harga',p.harga,{req:1})}${F.teks('kat','Kategori',p.kat,{ph:'Makanan',list:'kat'})}</div>
  <datalist id="kat">${[...new Set(D.produk.map(x=>x.kat).filter(Boolean))].map(k=>`<option value="${esc(k)}">`).join('')}</datalist>
  ${F.teks('ket','Keterangan singkat',p.ket,{ph:'Isi 5 / pedas / ukuran L'})}
  <label class="f"><span>Foto (opsional)</span><input type="file" name="_foto" accept="image/*"></label>${p.foto?`<img src="${p.foto}" alt="" style="height:70px;border-radius:10px">`:''}
  ${F.cek('ada','Tersedia (tampil di katalog)',p.ada!==false)}
  <div class="acts"><button class="btn main">Simpan</button>${p.id?`<button type="button" class="btn bad" data-act="hapus" data-id="${p.id}">Hapus</button>`:''}</div></form>`},
act:{
  baru(){buka('Produk baru',APP.form_({ada:true}));return false},
  ubah(el){buka('Ubah produk',APP.form_(D.produk.find(p=>p.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus produk ini?'))return false;D.produk=D.produk.filter(p=>p.id!==el.dataset.id);tutup()},
  teks(){const kat=APP.perKat(D.produk.filter(p=>p.ada!==false));
    bagikanTeks(`*${D.judul} · ${namaUsaha()}*\n`+Object.entries(kat).map(([k,L])=>`\n*${k}*\n`+L.map(p=>`• ${p.nama}${p.ket?' ('+p.ket+')':''} — ${rp(p.harga)}`).join('\n')).join('\n')+`\n\n${D.catatan||''}${U.telp?'\n📲 '+U.telp:''}`);return false},
  async gambar(){const blob=await APP.buatGambar();const f=new File([blob],'daftar-harga.png',{type:'image/png'});window.__gambar=f;
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return false}catch(e){if(e.name==='AbortError')return false}}
    unduh(f.name,f);toast('Gambar tersimpan. Pasang di status WA dari galeri.');return false}
},
form:{async simpan(o,form){const file=form._foto.files[0];delete o._foto;const lama=D.produk.find(p=>p.id===o.id);o.foto=lama?lama.foto:'';
  if(file){try{o.foto=await kecilkanGambar(file,360,.78)}catch(e){toast('Foto tidak bisa dibaca')}}
  if(!o.id){o.id=uid();D.produk.push(o)}else D.produk[D.produk.findIndex(p=>p.id===o.id)]=o;toast('Produk disimpan')},
  judul(o){Object.assign(D,o);toast('Disimpan')}},
async buatGambar(){const kat=APP.perKat(D.produk.filter(p=>p.ada!==false)),W=1080,P=70;let rows=0;Object.values(kat).forEach(L=>rows+=L.length+1.4);
  const H=Math.max(1350,330+rows*78+200),cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle=MEREK.warna;c.fillRect(0,0,W,250);
  c.fillStyle='#fff';c.textBaseline='alphabetic';c.font='800 66px system-ui,sans-serif';c.fillText(D.judul||'Daftar Harga',P,130,W-2*P);
  c.font='500 40px system-ui,sans-serif';c.fillText(namaUsaha(),P,195,W-2*P);
  let y=330;for(const [k,L] of Object.entries(kat)){c.fillStyle=MEREK.warna;c.font='800 42px system-ui,sans-serif';c.fillText(k.toUpperCase(),P,y);y+=30;
    for(const p of L){y+=48;c.fillStyle='#1b1d1c';c.font='600 40px system-ui,sans-serif';const h=rp(p.harga);c.textAlign='right';c.fillText(h,W-P,y);const hw=c.measureText(h).width;c.textAlign='left';
      let n=p.nama;while(c.measureText(n).width>W-2*P-hw-40&&n.length>3)n=n.slice(0,-2);if(n!==p.nama)n+='…';c.fillText(n,P,y);
      if(p.ket){c.fillStyle='#646a67';c.font='400 30px system-ui,sans-serif';c.fillText(p.ket,P,y+36,W-2*P-hw-40);y+=30}y+=30}
    y+=36}
  c.fillStyle='#f2f2ef';c.fillRect(0,H-150,W,150);c.fillStyle='#1b1d1c';c.font='600 36px system-ui,sans-serif';c.fillText(D.catatan||'',P,H-85,W-2*P);
  if(U.telp){c.font='800 36px system-ui,sans-serif';c.fillStyle=MEREK.warna;c.fillText('WA '+U.telp,P,H-38,W-2*P)}
  return new Promise(r=>cv.toBlob(r,'image/png'))}
};
