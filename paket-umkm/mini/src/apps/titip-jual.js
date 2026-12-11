const APP={slug:'titip-jual',judul:'Catatan Titip Jual',ikon:'store',kategori:'Jualan Harian',
ringkas:'Titip kue/produk ke warung, kantin, atau toko? Catat jumlah titip, yang laku, yang kembali, dan uang setoran tiap tempat.',
bantu:['Ketuk <b>+ Titip</b>, pilih tempat (warung/kantin), isi produk, jumlah titip, dan harga setor per pcs.',
  'Saat mengambil, buka catatannya lalu isi <b>sisa</b> barang. Yang laku dan uang setoran dihitung otomatis.',
  'Kirim nota titip ke WA pemilik warung supaya sama-sama tercatat.',
  'Tab <b>Rekap tempat</b> menunjukkan tempat mana yang paling laku dan berapa persen yang kembali.'],
tabs:[['aktif','Titipan'],['rekap','Rekap tempat']],
awal:()=>({tt:[]}),
contoh:()=>({tt:[
  {id:'a',tgl:hariIni(),tempat:'Kantin SMP 2',wa:'081233334444',items:[{nama:'Risoles',titip:30,harga:2000,sisa:''},{nama:'Donat',titip:20,harga:2500,sisa:''}],selesai:false},
  {id:'b',tgl:tambahHari(hariIni(),-1),tempat:'Warung Bu Tini',wa:'081255556666',items:[{nama:'Risoles',titip:20,harga:2000,sisa:3},{nama:'Pastel',titip:15,harga:2000,sisa:5}],selesai:true},
  {id:'c',tgl:tambahHari(hariIni(),-1),tempat:'Kantin SMP 2',wa:'081233334444',items:[{nama:'Risoles',titip:30,harga:2000,sisa:2},{nama:'Donat',titip:20,harga:2500,sisa:4}],selesai:true},
  {id:'d',tgl:tambahHari(hariIni(),-2),tempat:'Warung Bu Tini',wa:'081255556666',items:[{nama:'Risoles',titip:20,harga:2000,sisa:6}],selesai:true}]}),
hit(t){const r={titip:0,laku:0,sisa:0,setor:0};(t.items||[]).forEach(i=>{const s=i.sisa===''||i.sisa==null?0:+i.sisa,l=Math.max(0,(+i.titip||0)-s);r.titip+=+i.titip||0;r.sisa+=s;r.laku+=l;r.setor+=l*(+i.harga||0)});return r},
item(t){const h=APP.hit(t);return `<button class="item" data-act="buka" data-id="${t.id}"><div class="mid"><b>${esc(t.tempat)}</b><small>${tglID(t.tgl)} · titip ${angka(h.titip)} pcs${t.selesai?' · laku '+angka(h.laku):''}</small></div><div class="r">${t.selesai?rp(h.setor):'<span class="tag warn">Belum diambil</span>'}</div></button>`},
view(t){
  if(t==='rekap'){const g={};D.tt.filter(x=>x.selesai).forEach(x=>{const h=APP.hit(x),k=x.tempat;g[k]=g[k]||{titip:0,laku:0,setor:0,n:0};g[k].titip+=h.titip;g[k].laku+=h.laku;g[k].setor+=h.setor;g[k].n++});
    const L=Object.entries(g).sort((a,b)=>b[1].setor-a[1].setor);
    return L.length?`<div class="list">${L.map(([k,v])=>`<div class="item"><div class="mid"><b>${esc(k)}</b><small>${v.n}× titip · laku ${persen(v.titip?v.laku/v.titip*100:0)} · kembali ${persen(v.titip?(v.titip-v.laku)/v.titip*100:0)}</small></div><div class="r">${rp(v.setor)}</div></div>`).join('')}</div><p class="hint" style="margin-top:10px">Kalau yang kembali sering di atas 20%, kurangi jumlah titip di tempat itu.</p>`:kosong('','Belum ada titipan yang selesai.')}
  const blm=D.tt.filter(x=>!x.selesai),sls=D.tt.filter(x=>x.selesai).sort((a,b)=>b.tgl.localeCompare(a.tgl)),bln=sls.filter(x=>x.tgl.startsWith(bulanIni()));
  return `<div class="kpi"><div><small>Belum diambil</small><b>${blm.length} tempat</b></div><div><small>Setoran bulan ini</small><b>${rp(jml(bln,x=>APP.hit(x).setor))}</b></div></div>
  <div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Titip</button></div>
  ${blm.length?`<h3>Masih dititip</h3><div class="list">${blm.map(APP.item).join('')}</div>`:''}${sls.length?`<h3 style="margin-top:14px">Sudah diambil</h3><div class="list">${sls.slice(0,30).map(APP.item).join('')}</div>`:''}${!D.tt.length?kosong('','Belum ada titipan.'):''}`},
form_(t){const tempat=[...new Set(D.tt.map(x=>x.tempat))];
  return `<form data-form="simpan" data-live="tj">${F.sembunyi('id',t.id)}<datalist id="dlTempat">${tempat.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <div class="g2">${F.teks('tempat','Tempat titip',t.tempat,{req:1,list:'dlTempat'})}${F.wa('wa','WA pemilik tempat',t.wa)}</div>${F.tgl('tgl','Tanggal titip',t.tgl)}
  <h3>Produk</h3>${F.baris('items',[{n:'nama',l:'Produk',span:1},{n:'titip',l:'Titip',t:'angka'},{n:'harga',l:'Harga setor',t:'uang'},{n:'sisa',l:'Sisa',t:'angka'}],t.items||[],'+ Tambah produk')}
  ${F.cek('selesai','Sudah diambil (sisa sudah diisi)',t.selesai)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${t.id?`<button type="button" class="btn" data-act="wa" data-id="${t.id}">💬 Nota ke WA</button><button type="button" class="btn bad" data-act="hapus" data-id="${t.id}">Hapus</button>`:''}</div></form>`},
live:{tj(o){const h=APP.hit(o);return `<div class="hasil">${row('Total titip',angka(h.titip)+' pcs')}${row('Laku',angka(h.laku)+' pcs')}${row('Kembali',angka(h.sisa)+' pcs')}${row('Uang setoran',rp(h.setor),'ok')}</div>`}},
act:{
  baru(){const akhir=D.tt[0];buka('Titip baru',APP.form_({tgl:hariIni(),items:akhir?akhir.items.map(i=>({nama:i.nama,titip:i.titip,harga:i.harga,sisa:''})):[]}));return false},
  buka(el){buka('Titipan',APP.form_(D.tt.find(x=>x.id===el.dataset.id)));return false},
  hapus(el){if(!tanya('Hapus catatan titipan ini?'))return false;D.tt=D.tt.filter(x=>x.id!==el.dataset.id);tutup()},
  wa(el){const t=D.tt.find(x=>x.id===el.dataset.id),h=APP.hit(t);
    kirimWA(t.wa,`*Nota Titip Jual*\n${namaUsaha()} → ${t.tempat}\nTanggal: ${tglID(t.tgl)}\n\n`+t.items.map(i=>{const s=i.sisa===''?null:+i.sisa;return `• ${i.nama}: titip ${angka(i.titip)}${s!=null?`, sisa ${angka(s)}, laku ${angka(i.titip-s)} × ${rp(i.harga)} = ${rp((i.titip-s)*i.harga)}`:` @ ${rp(i.harga)}`}`}).join('\n')+(t.selesai?`\n\n*Total setoran: ${rp(h.setor)}*`:'')+`\n\nTerima kasih 🙏`);return false}
},
form:{simpan(o){if(!o.id){o.id=uid();D.tt.unshift(o)}else D.tt[D.tt.findIndex(x=>x.id===o.id)]=o;toast('Disimpan')}}
};
