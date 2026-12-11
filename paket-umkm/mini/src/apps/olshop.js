const APP={slug:'olshop',judul:'Rekap Pesanan Olshop',ikon:'truck',kategori:'Khusus Usaha',
ringkas:'Untuk jualan online lewat WA/IG/FB. Catat pesanan, ongkir, resi, status kirim, dan untung bersih per pesanan.',
bantu:['Ketuk <b>+ Pesanan</b>, isi nama pembeli, alamat, produk, modal, ongkir, dan kurir.',
  'Ubah status: Belum bayar → Dibayar → Dikemas → Dikirim (isi resi) → Selesai.',
  'Ketuk <b>Format label</b> untuk menyalin alamat siap tempel di label pengiriman.',
  'Kirim konfirmasi pesanan & nomor resi ke pembeli lewat WA. Lihat omzet & untung di tab <b>Rekap</b>.'],
tabs:[['aktif','Pesanan'],['selesai','Selesai'],['rekap','Rekap']],
awal:()=>({o:[],nomor:0}),
contoh:()=>({nomor:5,o:[
  {id:'a',no:1,tgl:tambahHari(hariIni(),-4),nama:'Dina Pratiwi',wa:'081277001100',alamat:'Jl. Kenanga No. 5, RT 02/03, Kel. Lolu, Palu Timur, Sulteng 94111',items:[{nama:'Gamis Aira (Navy, L)',qty:1,harga:185000,modal:120000}],ongkir:18000,kurir:'J&T',resi:'JT1234567890',bayar:'Transfer',status:'Selesai',sumber:'Instagram'},
  {id:'b',no:2,tgl:tambahHari(hariIni(),-1),nama:'Rahma',wa:'081277002200',alamat:'Perum Griya Asri Blok C2, Makassar 90231',items:[{nama:'Hijab segi empat (Mocca)',qty:3,harga:45000,modal:25000}],ongkir:22000,kurir:'JNE',resi:'',bayar:'Transfer',status:'Dikemas',sumber:'WA'},
  {id:'c',no:3,tgl:hariIni(),nama:'Bu Yanti',wa:'081277003300',alamat:'Jl. Sudirman 88, Poso 94611',items:[{nama:'Gamis Aira (Maroon, XL)',qty:1,harga:185000,modal:120000},{nama:'Hijab segi empat (Hitam)',qty:1,harga:45000,modal:25000}],ongkir:28000,kurir:'SiCepat',resi:'',bayar:'COD',status:'Belum bayar',sumber:'Facebook'},
  {id:'d',no:4,tgl:hariIni(),nama:'Nadia',wa:'081277004400',alamat:'Jl. Diponegoro 12, Palu Barat',items:[{nama:'Tunik Sasa (M)',qty:2,harga:120000,modal:78000}],ongkir:12000,kurir:'Kurir lokal',resi:'',bayar:'Transfer',status:'Dibayar',sumber:'Instagram'},
  {id:'e',no:5,tgl:tambahHari(hariIni(),-2),nama:'Sri Wahyuni',wa:'081277005500',alamat:'Desa Sidera, Sigi 94364',items:[{nama:'Hijab instan (Sage)',qty:2,harga:55000,modal:32000}],ongkir:15000,kurir:'J&T',resi:'JT9988776655',bayar:'Transfer',status:'Dikirim',sumber:'WA'}]}),
ST:['Belum bayar','Dibayar','Dikemas','Dikirim','Selesai','Batal'],
hit(o){const jual=jml(o.items||[],i=>(+i.qty||0)*(+i.harga||0)),modal=jml(o.items||[],i=>(+i.qty||0)*(+i.modal||0));return {jual,modal,total:jual+(+o.ongkir||0),untung:jual-modal}},
fs:'Semua',
view(t){
  if(t==='rekap'){const dari=bulanIni()+'-01',L=D.o.filter(o=>o.tgl>=dari&&o.status!=='Batal'),h=L.map(APP.hit);
    const per={};L.forEach((o,i)=>{per[o.sumber||'Lainnya']=(per[o.sumber||'Lainnya']||0)+h[i].jual});
    const prod={};L.forEach(o=>o.items.forEach(i=>prod[i.nama]=(prod[i.nama]||0)+(+i.qty||0)));
    return `<div class="kpi"><div class="full"><small>Untung kotor bulan ini (tanpa ongkir)</small><b>${rp(jml(h,x=>x.untung))}</b></div><div><small>Omzet produk</small><b>${rp(jml(h,x=>x.jual))}</b></div><div><small>Pesanan</small><b>${L.length}</b></div></div>
    <div class="card"><h2>Omzet per sumber pesanan</h2>${Object.entries(per).sort((a,b)=>b[1]-a[1]).map(([k,v])=>row(esc(k),rp(v))).join('')||'<p class="hint">Belum ada.</p>'}</div>
    <div class="card"><h2>Produk terlaris</h2>${Object.entries(prod).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>row(esc(k),angka(v)+' pcs')).join('')||'<p class="hint">Belum ada.</p>'}</div>`}
  const sel=t==='selesai',L=D.o.filter(o=>(o.status==='Selesai'||o.status==='Batal')===sel).filter(o=>sel||APP.fs==='Semua'||o.status===APP.fs).sort((a,b)=>b.no-a.no);
  const cnt=s=>D.o.filter(o=>o.status===s).length;
  return `${sel?'':`<div class="acts" style="margin:0 0 12px"><button class="btn main" data-act="baru">+ Pesanan</button></div>
  <div class="chips">${['Semua','Belum bayar','Dibayar','Dikemas','Dikirim'].map(s=>`<button class="${APP.fs===s?'on':''}" data-act="fs" data-s="${s}">${s}${s==='Semua'?'':' ('+cnt(s)+')'}</button>`).join('')}</div>`}
  ${L.length?`<div class="list">${L.map(o=>{const h=APP.hit(o);return `<button class="item" data-act="ubah" data-id="${o.id}"><div class="mid"><b>#${o.no} ${esc(o.nama)}</b><small>${esc(o.items.map(i=>angka(i.qty)+'× '+i.nama).join(', '))}</small><small>${tglID(o.tgl)} · ${esc(o.kurir||'')} · ${esc(o.bayar||'')}${o.resi?' · '+esc(o.resi):''}</small></div><div class="r">${rp(h.total)}<br><span class="tag ${o.status==='Selesai'||o.status==='Dikirim'?'ok':o.status==='Belum bayar'?'bad':'warn'}">${esc(o.status)}</span></div></button>`}).join('')}</div>`:kosong('📮','Tidak ada pesanan di sini.')}`},
form_(o){return `<form data-form="simpan" data-live="os">${F.sembunyi('id',o.id)}${F.sembunyi('no',o.no)}<div class="g2">${F.teks('nama','Nama pembeli',o.nama,{req:1})}${F.wa('wa','No. WA / HP',o.wa)}</div>
  ${F.area('alamat','Alamat lengkap',o.alamat)}<h3>Produk</h3>${F.baris('items',[{n:'nama',l:'Produk (warna, ukuran)',span:1},{n:'qty',l:'Jml',t:'angka',w:'.7fr'},{n:'harga',l:'Harga jual',t:'uang',w:'1.3fr'},{n:'modal',l:'Modal',t:'uang',w:'1.3fr'}],o.items,'+ Tambah produk')}
  <div class="g2">${F.uang('ongkir','Ongkir',o.ongkir||'')}${F.teks('kurir','Kurir',o.kurir,{list:'kurir'})}</div><datalist id="kurir">${['J&T','JNE','SiCepat','AnterAja','Ninja','POS','Kurir lokal','GoSend','GrabExpress'].map(k=>`<option value="${k}">`).join('')}</datalist>
  <div class="g2">${F.pilih('bayar','Pembayaran',['Transfer','COD','E-wallet','QRIS'],o.bayar)}${F.pilih('sumber','Sumber pesanan',['WA','Instagram','Facebook','TikTok','Shopee','Lainnya'],o.sumber)}</div>
  <div class="g2">${F.pilih('status','Status',APP.ST,o.status||'Belum bayar')}${F.teks('resi','No. resi',o.resi)}</div>${F.tgl('tgl','Tanggal pesan',o.tgl)}<div data-hasil></div>
  <div class="acts"><button class="btn main">Simpan</button>${o.id?`<button type="button" class="btn" data-act="wa" data-id="${o.id}" data-j="konfirm">💬 Konfirmasi</button><button type="button" class="btn" data-act="wa" data-id="${o.id}" data-j="resi">🚚 Kirim resi</button><button type="button" class="btn" data-act="label" data-id="${o.id}">🏷️ Format label</button><button type="button" class="btn bad" data-act="hapus" data-id="${o.id}">Hapus</button>`:''}</div></form>`},
live:{os(o){const h=APP.hit(o);return `<div class="hasil">${row('Harga produk',rp(h.jual))}${row('Ongkir',rp(o.ongkir))}${row('<b>Total bayar pembeli</b>','<b>'+rp(h.total)+'</b>')}${row('Untung (produk − modal)',rp(h.untung),h.untung<0?'bad':'ok')}</div>`}},
act:{
  fs(el){APP.fs=el.dataset.s},
  baru(){buka('Pesanan baru',APP.form_({tgl:hariIni(),items:[],status:'Belum bayar',bayar:'Transfer',sumber:'WA'}));return false},
  ubah(el){const o=D.o.find(x=>x.id===el.dataset.id);buka('Pesanan #'+o.no,APP.form_(o));return false},
  hapus(el){if(!tanya('Hapus pesanan ini?'))return false;D.o=D.o.filter(x=>x.id!==el.dataset.id);tutup()},
  label(el){const o=D.o.find(x=>x.id===el.dataset.id);bagikanTeks(`PENGIRIM: ${namaUsaha()}${U.telp?' ('+U.telp+')':''}\n\nPENERIMA: ${o.nama}\nHP: ${o.wa||'-'}\n${o.alamat}\n\nIsi: ${o.items.map(i=>angka(i.qty)+'× '+i.nama).join(', ')}${o.bayar==='COD'?'\n*COD: '+rp(APP.hit(o).total)+'*':''}`);return false},
  wa(el){const o=D.o.find(x=>x.id===el.dataset.id),h=APP.hit(o);
    kirimWA(o.wa,el.dataset.j==='resi'?`Halo kak ${o.nama} 😊\nPesanan #${o.no} dari *${namaUsaha()}* sudah dikirim 🚚\n\nKurir: ${o.kurir}\nNo. resi: *${o.resi||'(menyusul)'}*\n\nTerima kasih sudah belanja 🙏`
      :`Halo kak ${o.nama}, terima kasih sudah order di *${namaUsaha()}* 🙏\n\n*Pesanan #${o.no}*\n`+o.items.map(i=>`• ${i.nama} ${angka(i.qty)}× ${rp(i.harga)}`).join('\n')+`\nOngkir (${o.kurir||'-'}): ${rp(o.ongkir)}\n*Total: ${rp(h.total)}*\n\nDikirim ke:\n${o.alamat}\n\n${o.bayar==='COD'?'Pembayaran COD (bayar saat barang sampai).':'Silakan transfer'+(U.bayar?' ke:\n'+U.bayar:'')+'\nKirim bukti transfer ya kak 😊'}`);return false}
},
form:{simpan(o){if(!o.items.length){toast('Isi minimal 1 produk');return false}if(!o.id){o.id=uid();o.no=++D.nomor;D.o.push(o)}else{o.no=+o.no;D.o[D.o.findIndex(x=>x.id===o.id)]=o}toast('Pesanan disimpan')}}
};
