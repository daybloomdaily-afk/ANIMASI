const APP={slug:'nama-usaha',judul:'Ide Nama Usaha & Slogan (AI)',ikon:'sparkles',kategori:'Promosi',
ringkas:'Bingung kasih nama usaha, produk, atau slogan? Isi sedikit info, prompt siap tempel ke ChatGPT / Gemini gratis. Simpan ide favoritmu.',
bantu:['Isi info usaha: jenis usaha, produk, target pembeli, kesan yang diinginkan, dan kata yang mau dipakai.',
  'Pilih yang dicari: nama usaha, slogan, nama produk/menu, atau bio Instagram.',
  'Ketuk <b>Salin prompt</b>, lalu tempel di ChatGPT atau Gemini.',
  'Simpan nama atau slogan yang kamu suka di tab <b>Favorit</b>, lalu minta pendapat teman lewat WA.'],
tabs:[['buat','Buat prompt'],['fav','Favorit']],
awal:()=>({jenis:'',produk:'',target:'',kesan:'ramah & dekat',kata:'',hindari:'',bahasa:'Indonesia',kota:'',pilih:'nama',fav:[]}),
contoh:()=>({jenis:'usaha kue rumahan',produk:'bolu pandan, brownies, kue kering lebaran',target:'ibu-ibu & kantor untuk hampers',kesan:'hangat & rumahan',kata:'dapur, ibu',hindari:'nama yang susah dieja',bahasa:'Indonesia',kota:'Palu',pilih:'nama',
  fav:[{id:'a',jenis:'Nama usaha',teks:'Dapur Ibu Nara'},{id:'b',jenis:'Slogan',teks:'Manisnya seperti buatan ibu sendiri'}]}),
JENIS:{nama:['Nama usaha','Buatkan 15 ide nama usaha. Syarat: mudah diucapkan dan diingat, maksimal 3 kata, cocok untuk logo dan akun Instagram. Untuk tiap nama beri arti/alasan singkat. Tandai 3 nama terbaik.'],
  slogan:['Slogan / tagline','Buatkan 12 ide slogan (tagline) singkat maksimal 7 kata yang menjelaskan keunggulan usaha ini dan mudah diingat. Kelompokkan: yang lucu, yang elegan, dan yang to the point.'],
  produk:['Nama produk / menu','Buatkan ide nama produk/menu yang menarik untuk tiap produk yang disebutkan (masing-masing 5 ide), mudah dibaca di daftar menu dan marketplace.'],
  bio:['Bio Instagram & TikTok','Buatkan 5 versi bio Instagram/TikTok maksimal 150 karakter: apa yang dijual, keunggulan, area/kota, dan ajakan order. Boleh pakai emoji secukupnya.'],
  cek:['Cek nama yang sudah ada','Aku sudah punya ide nama di kolom "kata yang mau dipakai". Nilai tiap nama dari 1–10 untuk: mudah diingat, mudah dieja, cocok dengan produk, dan kesan. Beri saran perbaikan dan ingatkan aku untuk cek merek terdaftar di PDKI (pdki-indonesia.dgip.go.id) serta ketersediaan username Instagram.']},
prompt(o){const j=APP.JENIS[o.pilih]||APP.JENIS.nama;
  return `Kamu adalah ahli branding untuk usaha kecil di Indonesia.\n\nInfo usahaku:\n- Jenis usaha: ${o.jenis||'-'}\n- Produk: ${o.produk||'-'}\n- Target pembeli: ${o.target||'-'}\n- Kesan yang diinginkan: ${o.kesan||'-'}\n- Kata yang mau dipakai / ide awal: ${o.kata||'-'}\n- Hindari: ${o.hindari||'-'}\n- Kota: ${o.kota||'-'}\n- Bahasa nama: ${o.bahasa}\n\nTugas: ${j[1]}\n\nJawab dalam bahasa Indonesia, ringkas, dalam bentuk daftar bernomor.`},
view(t){
  if(t==='fav')return `<form class="card" data-form="fav"><h2>Simpan ide favorit</h2><div class="g2">${F.pilih('jenis','Jenis',['Nama usaha','Slogan','Nama produk','Bio'],'Nama usaha')}${F.teks('teks','Ide','',{req:1})}</div><button class="btn main wide">Simpan</button></form>
    ${D.fav.length?`<div class="list">${D.fav.map(f=>`<div class="item"><div class="mid"><b>${esc(f.teks)}</b><small>${esc(f.jenis)}</small></div><button class="btn sm bad" data-act="hapusFav" data-id="${f.id}" aria-label="Hapus">✕</button></div>`).join('')}</div>
    <div class="acts"><button class="btn" data-act="minta">💬 Minta pendapat via WA</button></div>`:kosong('','Belum ada favorit.')}`;
  return `<form class="card" data-form="info" data-live="nu"><h2>Info usaha</h2>${F.teks('jenis','Jenis usaha',D.jenis,{ph:'warung kopi / laundry / toko hijab'})}${F.teks('produk','Produk utama',D.produk)}${F.teks('target','Target pembeli',D.target)}
  <div class="g2">${F.pilih('kesan','Kesan',['ramah & dekat','hangat & rumahan','modern & kekinian','mewah & elegan','lucu & unik','islami','tradisional'],D.kesan)}${F.pilih('bahasa','Bahasa nama',['Indonesia','Inggris','campuran Indonesia-Inggris','bahasa daerah'],D.bahasa)}</div>
  <div class="g2">${F.teks('kata','Kata yang mau dipakai',D.kata)}${F.teks('kota','Kota',D.kota)}</div>${F.teks('hindari','Hindari (opsional)',D.hindari)}
  <h2 style="margin-top:8px">Yang dicari</h2><div class="list">${Object.entries(APP.JENIS).map(([k,[l]])=>`<label class="item" style="align-items:center"><input type="radio" name="pilih" value="${k}"${D.pilih===k?' checked':''}><div class="mid"><b>${l}</b></div></label>`).join('')}</div>
  <h2 style="margin-top:12px">Prompt siap pakai</h2><div data-hasil></div>
  <div class="acts"><button type="button" class="btn main" data-act="salin">📋 Salin prompt</button><button type="button" class="btn" data-act="web" data-u="https://chatgpt.com/">Buka ChatGPT</button><button type="button" class="btn" data-act="web" data-u="https://gemini.google.com/app">Buka Gemini</button></div></form>`},
live:{nu(o){Object.assign(D,o);simpan();return `<div class="pre" id="hasilPrompt">${esc(APP.prompt(o))}</div>`}},
act:{
  async salin(){const ok=await salin($('#hasilPrompt').textContent);toast(ok?'Prompt disalin! Tempel di ChatGPT / Gemini.':'Tekan lama teks prompt lalu salin');return false},
  async web(el){await salin($('#hasilPrompt').textContent);toast('Prompt disalin. Tempel di kolom chat.');window.open(el.dataset.u,'_blank');return false},
  hapusFav(el){D.fav=D.fav.filter(f=>f.id!==el.dataset.id)},
  minta(){kirimWA('',`Halo! Aku lagi pilih nama & slogan untuk usahaku (${D.jenis||'usaha baru'}). Menurutmu yang mana paling bagus? 🙏\n\n`+D.fav.map((f,i)=>`${i+1}. ${f.teks} (${f.jenis})`).join('\n')+`\n\nBalas nomornya ya 😊`);return false}
},
form:{info(){return false},fav(o){D.fav.push({id:uid(),...o});toast('Disimpan ke favorit')}}
};
