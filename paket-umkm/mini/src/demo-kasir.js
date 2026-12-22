// ===== Demo Kasir Simpel untuk halaman /promo (dibuka dalam iframe) =====
// Disusun build.py → dist/demo-kasir.html. Memakai kasir.js + inti.js yang sudah DIPANGKAS build.py:
// tanpa penyimpanan browser, tanpa service worker, tanpa kode cetak / gambar / WA / PDF / ubah produk.
// Data hanya di memori: hilang saat halaman ditutup.
const DEMO={maks:3,n0:0,induk:null,
  // logo contoh (merek fiktif) kalau pengunjung belum memasang logo
  logoContoh:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><circle cx="120" cy="120" r="112" fill="#fff" stroke="#111" stroke-width="10"/><path d="M62 132h116c0 32-26 54-58 54s-58-22-58-54Z" fill="#111"/><path d="M92 112c-8-14 6-22 0-38M120 112c-8-14 6-22 0-38M148 112c-8-14 6-22 0-38" stroke="#111" stroke-width="9" fill="none" stroke-linecap="round"/></svg>'),
  namaContoh:'Kedai Sari Rasa',alamatContoh:'Jl. Contoh No. 1'};
const LINK_BELI='https://miniapps.myscalev.com/promo#beli';
// pesan ke halaman induk (/promo). Asal induk diketahui dari pesan "halo" yang asalnya sudah dicek.
// srcdoc: origin demo = origin halaman induk. Diterima hanya dari induk yang asalnya sama (atau domain Scalev bila dibuka lewat src).
const ASAL_INDUK=/^https:\/\/([a-z0-9-]+\.)*(myscalev\.com|scalev\.id|scalev\.com)$/;
addEventListener('message',e=>{if(e.source===window.parent&&e.source!==window&&(e.origin===location.origin||ASAL_INDUK.test(e.origin))&&e.data&&e.data.demo==='halo')DEMO.induk=e.origin});
const keInduk=pesan=>{if(DEMO.induk)window.parent.postMessage({demo:pesan},DEMO.induk)};
const sekaliInduk=(()=>{const s={};return p=>{if(!s[p]){s[p]=1;keInduk(p)}}})();

// ---- penyimpanan: hanya memori ----
function muat(){D={...APP.awal(),...APP.contoh()};DEMO.n0=D.trx.length;U={nama:'',alamat:'',logo:''}}
function simpan(){}
const namaUsaha=()=>U.nama||DEMO.namaContoh;
const usahaStruk=()=>({nama:namaUsaha(),alamat:U.nama?U.alamat:(U.alamat||DEMO.alamatContoh),logo:U.logo||DEMO.logoContoh});
const sisaDemo=()=>DEMO.maks-(D.trx.length-DEMO.n0);

// struk asli (APP.kanvasStruk, tidak diubah) + watermark diagonal tipis "CONTOH"
async function strukDemo(x){const asli=U;U=usahaStruk();let c;try{c=await APP.kanvasStruk(x)}finally{U=asli}
  const g=c.getContext('2d'),w=c.width,h=c.height;g.save();g.fillStyle='rgba(220,38,38,.13)';g.textAlign='center';g.textBaseline='middle';
  g.font=`800 ${Math.round(w*.15)}px system-ui,Arial,sans-serif`;
  for(let y=w*.35;y<h;y+=w*.75){g.save();g.translate(w/2,y);g.rotate(-Math.PI/6);g.fillText('CONTOH',0,0);g.restore()}
  g.restore();return c}

const tombolBeli=(teks='Beli versi lengkap · mulai Rp99.000')=>`<button type="button" class="btn main wide" data-act="beli">${esc(teks)}</button>`;
function ajakan(){buka('Demo sudah 3 transaksi',`<p class="hint">Ini batas demo. Di versi lengkap transaksinya tanpa batas, tersimpan di HP, dan struknya bisa dicetak, dikirim ke WA, atau dijadikan PDF.</p>${tombolBeli()}`)}

APP.lembarStruk=(x,baru)=>{const sisa=sisaDemo();
  buka(baru?'Transaksi tersimpan ✅':'Nota #'+String(x.no).padStart(4,'0'),`<div data-pratinjau class="demo-struk"><small class="mute">Menyiapkan struk…</small></div>
  ${baru?`<p class="hint" style="text-align:center;margin-top:10px">Transaksi demo ${DEMO.maks-sisa} dari ${DEMO.maks}.${sisa?'':' Ini yang terakhir.'}</p>`:''}
  <div class="acts">${[['🖨️ Cetak struk','Cetak struk'],['🖼️ Kirim gambar / WA','Kirim struk ke WA'],['📄 PDF','PDF struk']].map(([l,f])=>`<button type="button" class="btn" data-act="kunci" data-fitur="${f}">${l} 🔒</button>`).join('')}</div>
  <div style="margin-top:12px">${tombolBeli()}</div>`);
  strukDemo(x).then(c=>{const el=$('[data-pratinjau]');if(!el)return;const img=new Image();img.src=c.toDataURL();img.alt='Struk dengan nama dan logo usahamu';el.replaceChildren(img);if(baru)sekaliInduk('struk')})};

// fitur versi lengkap: kodenya tidak ada di demo, tombolnya membuka ajakan beli
const kunci=f=>{buka('Ada di versi lengkap',`<p class="hint"><b>${esc(f)}</b> ada di versi lengkap Kasir Simpel, bersama 44 aplikasi usaha lainnya.</p>${tombolBeli()}`);return false};
const LABEL_KUNCI={pdfRekap:'PDF rekap penjualan',baruP:'Tambah produk',ubahP:'Ubah produk'};
for(const n in LABEL_KUNCI)APP.act[n]=()=>kunci(LABEL_KUNCI[n]);
APP.act.kunci=el=>kunci(el.dataset.fitur);
APP.act.beli=()=>{keInduk('beli');if(!DEMO.induk)window.open(LINK_BELI,'_top');return false};
const bayarAsli=APP.form.bayar;
APP.form.bayar=(o,form)=>{if(sisaDemo()<=0){ajakan();return false}return bayarAsli(o,form)};

// ---- kartu "Pasang nama & logo usahamu" (di luar #isi, jadi tidak ikut digambar ulang) ----
function kartuDemo(){const el=$('#demoKartu');
  el.innerHTML=`<div class="card demo-kartu"><h2>Pasang nama & logo usahamu</h2>
  <p class="hint">Lalu coba transaksi di bawah: struknya langsung memakai nama & logomu.</p>
  <div class="g2">${F.teks('nama','Nama usaha','',{ph:DEMO.namaContoh})}${F.teks('alamat','Alamat (opsional)','',{ph:DEMO.alamatContoh})}</div>
  <label class="f"><span>Logo (opsional)</span><input type="file" accept="image/*" name="logo"></label>
  <p class="demo-logo"><img alt="Logo" data-logo src="${DEMO.logoContoh}"><small class="mute" data-ket>Logo contoh. 🔒 Logo hanya diproses di HP kamu, tidak diunggah ke server.</small></p>
  <p class="demo-galat" data-galat role="alert" hidden></p></div>`;
  el.addEventListener('input',e=>{const n=e.target.name;if(n!=='nama'&&n!=='alamat')return;U[n]=e.target.value.trim().slice(0,60);
    const s=$('#top small');if(s)s.textContent=namaUsaha()});
  el.addEventListener('change',async e=>{if(e.target.name!=='logo')return;const f=e.target.files[0],gl=$('[data-galat]',el);gl.hidden=true;if(!f)return;
    try{if(f.type&&!f.type.startsWith('image/'))throw 0;U.logo=await kecilkanGambar(f,256,.9);$('[data-logo]',el).src=U.logo;
      $('[data-ket]',el).textContent='Logo terpasang. 🔒 Logo hanya diproses di HP kamu, tidak diunggah ke server.';sekaliInduk('logo')}
    catch(err){U.logo='';$('[data-logo]',el).src=DEMO.logoContoh;e.target.value='';gl.hidden=false;
      gl.textContent='Gambar tidak bisa dibaca. Pilih file gambar lain (JPG atau PNG), misalnya foto atau screenshot logomu.'}})}
