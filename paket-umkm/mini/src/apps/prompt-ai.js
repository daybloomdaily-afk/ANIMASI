const APP={slug:'prompt-ai',judul:'Prompt Promosi AI',ikon:'sparkles',kategori:'Promosi',
ringkas:'Prompt siap pakai yang otomatis terisi data usahamu. Salin ke ChatGPT / Gemini gratis, tanpa API key, tanpa kuota.',
bantu:['Isi <b>Profil usaha</b> sekali saja: jenis usaha, produk andalan, harga, keunggulan, target pembeli, kota.',
  'Pilih <b>jenis konten</b> yang dibutuhkan (caption, iklan, balas chat, balas ulasan, dll.).',
  'Ketuk <b>Salin prompt</b>, lalu <b>Buka ChatGPT</b> atau <b>Buka Gemini</b> dan tempel di kolom chat.',
  'Minta AI memperbaiki: "buat lebih singkat", "pakai bahasa gaul", "buat 5 versi lagi".'],
tabs:[['buat','Buat prompt'],['profil','Profil usaha']],
awal:()=>({jenis:'usaha',produk:'',harga:'',unggul:'',target:'',kota:'',promo:'',gaya:'santai & akrab',pilih:'caption',tambah:''}),
contoh:()=>({jenis:'warung makan rumahan',produk:'Ayam geprek sambal bawang',harga:'Rp17.000',unggul:'sambal diulek dadakan, ayam fresh tiap hari, porsi kenyang',target:'mahasiswa & pekerja kantoran',kota:'Palu',promo:'gratis es teh untuk 20 pembeli pertama hari Jumat',gaya:'santai & akrab',pilih:'caption',tambah:''}),
JENIS:{
  caption:['📸 Caption IG / FB / status WA','Buatkan 5 caption media sosial yang menarik untuk produk ini. Tiap caption: kalimat pembuka yang bikin berhenti scroll, 2–3 kalimat isi, ajakan bertindak, dan 5 hashtag lokal yang relevan. Variasikan sudut pandang: rasa/kualitas, harga, promo, testimoni, dan suasana.'],
  iklan:['📢 Teks iklan Facebook / Instagram','Buatkan 3 versi teks iklan Meta Ads (primary text maks 125 karakter untuk baris pertama, headline maks 40 karakter, deskripsi maks 30 karakter). Fokus pada masalah target pembeli dan solusinya. Jangan menjanjikan hal yang berlebihan.'],
  deskripsi:['🛒 Deskripsi produk marketplace / ojol','Buatkan deskripsi produk untuk marketplace / GoFood / GrabFood / ShopeeFood: judul produk yang mudah dicari (maks 60 karakter), deskripsi singkat 2–3 kalimat, poin keunggulan, dan kata kunci pencarian.'],
  video:['🎬 Script video TikTok / Reels','Buatkan 3 script video pendek 15–30 detik untuk TikTok/Reels. Tulis per adegan: detik ke-berapa, apa yang direkam, teks di layar, dan kalimat yang diucapkan. 3 detik pertama harus jadi hook yang kuat. Bisa direkam pakai HP tanpa alat khusus.'],
  chat:['💬 Balas chat calon pembeli','Buatkan template balasan chat WhatsApp untuk: (1) tanya harga, (2) tanya lokasi & jam buka, (3) minta diskon, (4) ragu-ragu mau beli, (5) setelah transfer. Ramah, singkat, dan mengarahkan ke pembelian.'],
  ulasan:['⭐ Balas ulasan / komplain','Buatkan template balasan untuk ulasan bintang 1–2 dan komplain pelanggan (makanan dingin, telat, salah pesanan, harga mahal). Minta maaf dengan tulus, jelaskan singkat tanpa menyalahkan, tawarkan solusi, dan ajak kembali. Buat juga balasan untuk ulasan bintang 5.'],
  broadcast:['📣 Pesan broadcast pelanggan lama','Buatkan 3 pesan broadcast WhatsApp untuk pelanggan lama supaya order lagi. Personal, tidak seperti spam, maksimal 5 baris, ada alasan kuat untuk order sekarang.'],
  ide:['💡 Ide promo yang tetap untung','Berikan 10 ide promo kreatif untuk usaha ini yang tidak membuat rugi (bukan sekadar diskon besar). Untuk tiap ide jelaskan: caranya, kenapa menarik, dan perkiraan risikonya. Sesuaikan dengan target pembeli dan kota.'],
  nama:['🏷️ Nama paket / menu baru','Buatkan 10 ide nama paket/bundling atau menu baru yang menarik dan mudah diingat, lengkap dengan isi paket dan alasan nama itu cocok untuk target pembeli.'],
  konten:['🗓️ Rencana konten 30 hari','Buatkan rencana konten media sosial 30 hari dalam bentuk tabel: tanggal, jenis konten (foto/video/story), ide konten, dan caption singkat. Campurkan konten jualan, edukasi, behind the scene, dan interaksi.']},
prompt(o){const j=APP.JENIS[o.pilih]||APP.JENIS.caption;
  return `Kamu adalah ahli pemasaran untuk usaha kecil di Indonesia.\n\nData usahaku:\n- Nama usaha: ${namaUsaha()}\n- Jenis usaha: ${D.jenis||'-'}\n- Produk andalan: ${D.produk||'-'}\n- Harga: ${D.harga||'-'}\n- Keunggulan: ${D.unggul||'-'}\n- Target pembeli: ${D.target||'-'}\n- Kota/area: ${D.kota||'-'}${D.promo?'\n- Promo yang sedang jalan: '+D.promo:''}${U.telp?'\n- Kontak order: '+U.telp:''}\n\nTugas: ${j[1]}\n\nGaya bahasa: ${D.gaya||'santai & akrab'}, bahasa Indonesia sehari-hari, mudah dipahami, tidak lebay, dan jujur (jangan mengarang klaim yang tidak ada di data).${o.tambah?'\n\nCatatan tambahan: '+o.tambah:''}`},
view(t){
  if(t==='profil')return `<form class="card" data-form="profil"><h2>Profil usaha</h2><p class="hint">Diisi sekali, dipakai di semua prompt. Nama usaha diambil dari ⚙ Data usaha.</p>
    ${F.teks('jenis','Jenis usaha',D.jenis,{ph:'warung makan / laundry / toko baju'})}${F.teks('produk','Produk / layanan andalan',D.produk)}${F.teks('harga','Harga',D.harga,{ph:'Rp17.000 / mulai Rp7.000 per kg'})}
    ${F.area('unggul','Keunggulan',D.unggul,{ph:'Bahan segar, antar gratis, buka 24 jam'})}${F.teks('target','Target pembeli',D.target,{ph:'ibu rumah tangga, mahasiswa'})}${F.teks('kota','Kota / area',D.kota)}
    ${F.teks('promo','Promo yang sedang jalan (opsional)',D.promo)}${F.pilih('gaya','Gaya bahasa',['santai & akrab','sopan & profesional','lucu & kekinian','hangat & kekeluargaan'],D.gaya)}<button class="btn main wide">Simpan profil</button></form>`;
  return `${!D.produk?'<div class="banner"><span>Isi profil usaha dulu supaya prompt lebih tepat.</span><button class="btn sm" data-act="_tab" data-t="profil">Isi profil</button></div>':''}
  <form class="card" data-form="pilih" data-live="p"><h2>Pilih jenis konten</h2><div class="list">${Object.entries(APP.JENIS).map(([k,[l]])=>`<label class="item" style="align-items:center"><input type="radio" name="pilih" value="${k}"${D.pilih===k?' checked':''}><div class="mid"><b>${l}</b></div></label>`).join('')}</div>
  ${F.teks('tambah','Permintaan tambahan (opsional)',D.tambah,{ph:'Untuk promo Ramadan / tambahkan emoji'})}<h2 style="margin-top:8px">Prompt siap pakai</h2><div data-hasil></div>
  <div class="acts"><button type="button" class="btn main" data-act="salin">📋 Salin prompt</button><button type="button" class="btn" data-act="buka" data-u="https://chatgpt.com/">Buka ChatGPT</button><button type="button" class="btn" data-act="buka" data-u="https://gemini.google.com/app">Buka Gemini</button></div></form>`},
live:{p(o){D.pilih=o.pilih||D.pilih;D.tambah=o.tambah;simpan();return `<div class="pre" id="hasilPrompt">${esc(APP.prompt(o))}</div>`}},
act:{
  async salin(){const ok=await salin($('#hasilPrompt').textContent);toast(ok?'Prompt disalin! Buka ChatGPT/Gemini lalu tempel.':'Tekan lama teks prompt lalu salin manual');return false},
  async buka(el){await salin($('#hasilPrompt').textContent);toast('Prompt disalin. Tempel di kolom chat.');window.open(el.dataset.u,'_blank');return false}
},
form:{profil(o){Object.assign(D,o);toast('Profil disimpan');keTab('buat')},pilih(){return false}}
};
