// Laundry Beres: tampilan & alur. Logika hitung ada di hitung.js, penyimpanan di db.js.
import * as H from './hitung.js';
import * as DB from './db.js';
import * as F from './foto.js';
import * as S from './sinkron.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = () => $('#main');
// Penjaga: layar yang selesai memuat setelah pemakai pindah layar tidak boleh menimpa layar baru.
const jaga = () => { const h = location.hash; return () => location.hash !== h; };
let A = null;      // atur bersama (ikut sinkron)
let HP = null;     // atur milik HP ini (huruf, nomor nota, rev, mode)
let sink = null;   // pengendali sinkron mode tim
const U = DB.pengguna;
const bisa = aksi => H.boleh(U.peran, aksi);
const kini = () => Date.now();
const tglID = ms => new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
const jamID = ms => new Date(ms).toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

const JENIS_POTONG = ['kemeja', 'kaos', 'celana', 'rok/dress', 'jaket', 'daleman', 'handuk', 'sprei', 'lainnya'];
const KONDISI = ['Barang di saku', 'Noda', 'Luntur', 'Robek', 'Kancing lepas'];
const METODE = ['Tunai', 'Transfer', 'QRIS', 'Saldo'];
const LAYANAN_AWAL = [
  { id: 'kiloan', nama: 'Cuci + setrika (kiloan)', satuan: 'kg', harga: 7000, hari: 2 },
  { id: 'cklipat', nama: 'Cuci kering lipat', satuan: 'kg', harga: 5000, hari: 2 },
  { id: 'setrika', nama: 'Setrika saja', satuan: 'kg', harga: 4000, hari: 2 },
  { id: 'bedcover', nama: 'Bedcover', satuan: 'pcs', harga: 25000, hari: 3 },
  { id: 'jas', nama: 'Jas / blazer', satuan: 'pcs', harga: 20000, hari: 3 },
  { id: 'sepatu', nama: 'Cuci sepatu', satuan: 'pasang', harga: 30000, hari: 3 }];
const ATUR_AWAL = nama => ({
  id: 'atur', profil: { nama, alamat: '', wa: '' }, pembulatan: 0.5, minKg: 3, biayaExpress: 5000, hapusFoto: true,
  aturanNota: 'Ganti rugi kerusakan/kehilangan maksimal 10x ongkos cuci barang tersebut. Komplain maksimal 1x24 jam setelah cucian diambil.',
  biaya: { listrik: 0, air: 0, deterjen: 0, pewangi: 0, plastik: 0, gas: 0 }, biayaTetap: 0,
  template: {
    siap: 'Halo {nama}, cucian nota {no} sudah SIAP DIAMBIL di {laundry}. Total {total}, sisa bayar {sisa}. Terima kasih 🙏',
    ingat3: 'Halo {nama}, mengingatkan cucian nota {no} sudah siap sejak {hari} hari lalu. Silakan diambil ya 🙏',
    ingat7: 'Halo {nama}, cucian nota {no} belum diambil sudah {hari} hari. Mohon segera diambil. Sisa bayar {sisa}.',
    ingat30: 'Halo {nama}, cucian nota {no} sudah {hari} hari tidak diambil. Sesuai ketentuan di nota, cucian lewat 30 hari bukan tanggung jawab laundry. Mohon segera diambil hari ini.'
  }
});
const isiTemplate = (t, n, extra = {}) => { const x = H.totalNota(n, A); return t.replace(/\{(\w+)\}/g, (_, k) => ({ nama: n.nama || 'Kak', no: n.no, laundry: A.profil.nama, total: H.rp(x.total), sisa: H.rp(x.sisa), ...extra })[k] ?? ''); };
const aturHitung = () => ({ ...A, ...HP });

// ---------- kerangka ----------
const IKON = {
  nota: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6M9 12h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  cucian: '<rect x="4" y="3" width="16" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/>',
  tagih: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  kas: '<rect x="3" y="6" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18" stroke="currentColor" stroke-width="2"/>',
  lainnya: '<circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/>'
};
const TAB = [['nota', 'Nota'], ['cucian', 'Cucian'], ['tagih', 'Tagih'], ['kas', 'Kas'], ['lainnya', 'Lainnya']];
function kepala(judul, { kembali = null, sub = '' } = {}) {
  const st = HP && HP.mode === 'tim' ? (S.status.ok === false ? '⚠ belum tersinkron' : S.status.ok ? '✓ tersinkron' : 'mode tim') : '';
  $('#top').innerHTML = `${kembali ? `<button class="back" aria-label="Kembali" data-go="${kembali}">←</button>` : ''}
    <div><h1>${esc(judul)}</h1><p>${esc(sub || A?.profil?.nama || '')}</p></div>
    <div class="kanan">${esc(U.nama || '')}${U.peran === 'admin' ? ' (admin)' : ''}<br><span id="stSink">${esc(st)}</span></div>`;
  document.title = 'Laundry Beres';
}
function navigasi(aktif) {
  const n = $('#nav'); n.hidden = false;
  n.innerHTML = TAB.map(([id, t]) => `<a href="#/${id}" data-tab="${id}"${aktif === id ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24">${IKON[id]}</svg>${t}</a>`).join('');
}
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) location.hash = g.dataset.go; });

// ---------- data bantu ----------
const notaSemua = () => DB.semua('nota');
const layananSemua = async () => (await DB.semua('layanan')).sort((a, b) => (a.urut ?? 0) - (b.urut ?? 0));
async function pelangganDari(nama, wa) {
  nama = nama.trim(); if (!nama) return null;
  const semua = await DB.semua('pelanggan'), w = String(wa || '').replace(/\D/g, '');
  let p = semua.find(x => (w && String(x.wa || '').replace(/\D/g, '') === w) || x.nama.toLowerCase() === nama.toLowerCase());
  if (!p) p = await DB.simpan('pelanggan', { nama, wa: wa || '', saldo: 0 });
  else if (wa && !p.wa) { p.wa = wa; p = await DB.simpan('pelanggan', p); }
  return p;
}
async function simpanHP() { HP = await DB.simpan('atur', HP, { catat: false }); }
async function simpanA() { A = await DB.simpan('atur', A, { catat: false }); setelahUbah(); }
function setelahUbah() { if (sink) sink.berubah(); }

// ---------- mulai & kunci PIN ----------
async function layarMulai() {
  $('#nav').hidden = true; kepala('Laundry Beres', { sub: 'Selamat datang' });
  main().innerHTML = `<div class="card"><h2>Mulai pakai</h2><p class="hint">Isi nama laundry kamu. Bisa diubah nanti di Pengaturan.</p>
    <label for="mulaiNama">Nama laundry</label><input id="mulaiNama" autocomplete="organization" placeholder="contoh: Laundry Bersih Wangi">
    <label for="mulaiOwner">Nama kamu (owner)</label><input id="mulaiOwner" placeholder="contoh: Bu Rina">
    <div class="aksi"><button class="btn full" id="mulaiOk">Mulai</button></div></div>
    <div class="card"><h2>HP kedua (admin)?</h2><p class="hint">Kalau owner sudah memakai Laundry Beres mode tim di HP lain, tekan ini untuk mengambil datanya. Butuh internet.</p>
    <button class="btn dua full" id="mulaiGabung">Gabung tim</button><p class="hint" id="gabungInfo"></p></div>`;
  $('#mulaiOk').onclick = async () => {
    const nama = $('#mulaiNama').value.trim(); if (!nama) { toast('Isi nama laundry dulu'); return; }
    A = await DB.simpan('atur', ATUR_AWAL(nama), { catat: false });
    let i = 0; for (const l of LAYANAN_AWAL) await DB.simpan('layanan', { ...l, urut: i++ }, { catat: false });
    const s = await S.saya();
    HP = await DB.simpan('atur', { id: 'hp', huruf: (s && s.huruf) || 'A', nomorBerikut: 1, rev: 0, mode: 'satu' }, { catat: false });
    const o = await DB.simpan('karyawan', { nama: $('#mulaiOwner').value.trim() || 'Owner', peran: 'owner', pinHash: '' }, { catat: false });
    Object.assign(U, { id: o.id, nama: o.nama, peran: 'owner' });
    location.hash = '#/nota'; await rute();
  };
  $('#mulaiGabung').onclick = async () => {
    const info = $('#gabungInfo'); info.textContent = 'Menghubungi server…';
    const s = await S.saya();
    if (!s || !s.huruf) { info.textContent = 'Tidak tersambung ke server. Pastikan sudah aktivasi dan coba pakai data seluler.'; return; }
    HP = await DB.simpan('atur', { id: 'hp', huruf: s.huruf, nomorBerikut: 1, rev: 0, mode: 'tim' }, { catat: false });
    DB.setModeTim(() => true);
    const st = await S.jalan(HP);
    A = await DB.ambil('atur', 'atur');
    if (!st.ok || !A) { info.textContent = 'Data owner belum ada di server. Minta owner menyalakan mode tim dulu, lalu coba lagi.'; await DB.simpan('atur', { ...HP, rev: 0 }, { catat: false }); A = null; return; }
    await siapkanTim(); location.hash = '#/nota'; await kunci();
  };
}
async function hashPin(pin, id) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin + ':' + id));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
async function kunci() {
  const ks = await DB.semua('karyawan');
  const owner = ks.find(k => k.peran === 'owner');
  if (ks.length === 1 && !owner?.pinHash) { Object.assign(U, { id: owner.id, nama: owner.nama, peran: 'owner' }); return rute(); }
  $('#nav').hidden = true; kepala('Laundry Beres', { sub: 'Masuk dengan PIN' });
  main().innerHTML = `<div class="card kunci"><h2>Siapa yang jaga?</h2>
    <label for="pinNama">Nama</label><select id="pinNama">${ks.map(k => `<option value="${k.id}">${esc(k.nama)} (${k.peran})</option>`).join('')}</select>
    <label for="pinIsi">PIN</label><input id="pinIsi" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
    <div class="aksi"><button class="btn full" id="pinOk">Masuk</button></div><p class="hint" id="pinInfo"></p></div>`;
  $('#pinOk').onclick = async () => {
    const k = ks.find(x => x.id === $('#pinNama').value);
    if (k.pinHash && (await hashPin($('#pinIsi').value, k.id)) !== k.pinHash) { $('#pinInfo').textContent = 'PIN salah.'; return; }
    Object.assign(U, { id: k.id, nama: k.nama, peran: k.peran }); await rute();
  };
}

// ---------- NOTA BARU (kasir) ----------
let draf = null;
async function vNota() {
  const basi = jaga();
  if (basi()) return; kepala('Nota baru'); navigasi('nota');
  const ls = await layananSemua(), pel = await DB.semua('pelanggan');
  if (!draf) draf = { items: [], potong: {}, kondisi: [], fotoTerima: [], diskon: 0, ongkir: 0 };
  if (basi()) return; main().innerHTML = `
  <div class="card"><h2>Pelanggan</h2>
    <label for="nNama">Nama</label><input id="nNama" list="dlPel" autocomplete="off" value="${esc(draf.nama || '')}">
    <datalist id="dlPel">${pel.map(p => `<option value="${esc(p.nama)}">${esc(p.wa || '')}</option>`).join('')}</datalist>
    <label for="nWa">No. WhatsApp</label><input id="nWa" inputmode="tel" value="${esc(draf.wa || '')}" placeholder="08…"></div>
  <div class="card"><h2>Cucian</h2>
    <div class="row2"><div><label for="nLay">Layanan</label><select id="nLay">${ls.map(l => `<option value="${l.id}">${esc(l.nama)} · ${H.rp(l.harga)}/${esc(l.satuan)}</option>`).join('')}</select></div>
    <div><label for="nJml" id="nJmlL">Berat (kg)</label><input id="nJml" inputmode="decimal" placeholder="4,3"></div></div>
    <label><input type="checkbox" id="nExp">Express (+${H.rp(A.biayaExpress)})</label>
    <button class="btn dua full" id="nTambah" style="margin-top:8px">+ Tambah ke nota</button>
    <div id="nItems" style="margin-top:8px"></div>
    <p class="hint">Pembulatan ${A.pembulatan ? 'naik ke ' + H.fmtKg(A.pembulatan) + ' kg' : 'tidak ada'} · tarif minimal ${H.fmtKg(A.minKg)} kg</p></div>
  <div class="card"><h2>Jumlah potong</h2><p class="hint">Dicek lagi saat cucian diserahkan.</p>
    <div class="row3">${JENIS_POTONG.map(j => `<div><label for="p_${j}">${j}</label><input id="p_${j}" data-potong="${j}" inputmode="numeric" value="${draf.potong[j] || ''}"></div>`).join('')}</div></div>
  <div class="card"><h2>Cek kondisi & foto</h2>
    ${KONDISI.map(k => `<label><input type="checkbox" data-kondisi="${esc(k)}"${draf.kondisi.includes(k) ? ' checked' : ''}>${esc(k)}</label>`).join('')}
    <label for="nKet">Catatan</label><input id="nKet" value="${esc(draf.ket || '')}" placeholder="contoh: ada noda tinta di kemeja putih">
    <label for="nFoto">Foto saat terima</label><input id="nFoto" type="file" accept="image/*" capture="environment" multiple>
    <div class="foto" id="nFotoList"></div><p class="hint" id="nFotoInfo"></p></div>
  <div class="card"><h2>Bayar</h2>
    <div class="row2"><div><label for="nDiskon">Diskon (Rp)</label><input id="nDiskon" inputmode="numeric" value="${draf.diskon || ''}"></div>
    <div><label for="nOngkir">Antar-jemput (Rp)</label><input id="nOngkir" inputmode="numeric" value="${draf.ongkir || ''}"></div></div>
    <div class="row2"><div><label for="nBayar">Bayar sekarang (Rp)</label><input id="nBayar" inputmode="numeric" placeholder="0 = bayar nanti"></div>
    <div><label for="nMetode">Metode</label><select id="nMetode">${METODE.map(m => `<option>${m}</option>`).join('')}</select></div></div>
    <div class="aksi"><button class="btn dua" id="nLunas">Isi lunas</button></div>
    <p style="margin:10px 0 0">Total: <span class="angka" id="nTotal">Rp0</span></p><p class="kecil" id="nSelesai"></p>
    <button class="btn full" id="nSimpan" style="margin-top:8px">Simpan nota</button></div>`;
  const angka = id => Number(String($(id).value).replace(/\D/g, '')) || 0;
  const baca = () => {
    draf.nama = $('#nNama').value; draf.wa = $('#nWa').value; draf.ket = $('#nKet').value;
    draf.potong = {}; $$('[data-potong]').forEach(i => { const v = Number(i.value) || 0; if (v > 0) draf.potong[i.dataset.potong] = v; });
    draf.kondisi = $$('[data-kondisi]').filter(i => i.checked).map(i => i.dataset.kondisi);
    draf.diskon = angka('#nDiskon'); draf.ongkir = angka('#nOngkir');
  };
  const hariSelesai = () => Math.max(1, ...draf.items.map(i => (i.express ? 1 : i.hari || 2)));
  const gambar = () => {
    $('#nItems').innerHTML = draf.items.map((it, i) => `<div class="item"><div class="isi"><b>${esc(it.nama)}${it.express ? ' · express' : ''}</b>
      <small>${it.satuan === 'kg' ? `${H.fmtKg(it.kg)} kg → ditagih ${H.fmtKg(H.kgDitagih(it.kg, A))} kg` : `${it.q} ${esc(it.satuan)}`} × ${H.rp(it.harga)}</small></div>
      <b>${H.rp(H.nilaiItem(it, A))}</b><button class="btn dua" data-hapus-item="${i}" aria-label="Hapus">✕</button></div>`).join('') || '<p class="hint">Belum ada cucian.</p>';
    $('#nTotal').textContent = H.rp(H.totalNota(draf, A).total);
    $('#nSelesai').textContent = draf.items.length ? 'Perkiraan selesai: ' + new Date(kini() + hariSelesai() * H.HARI).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' }) : '';
    $$('[data-hapus-item]').forEach(b => b.onclick = () => { draf.items.splice(+b.dataset.hapusItem, 1); gambar(); });
  };
  const gantiLay = () => { const l = ls.find(x => x.id === $('#nLay').value); $('#nJmlL').textContent = l && l.satuan === 'kg' ? 'Berat (kg)' : `Jumlah (${l ? l.satuan : ''})`; $('#nJml').placeholder = l && l.satuan === 'kg' ? '4,3' : '1'; };
  $('#nLay').onchange = gantiLay; gantiLay();
  $('#nTambah').onclick = () => {
    const l = ls.find(x => x.id === $('#nLay').value); if (!l) return;
    const v = H.bacaBerat($('#nJml').value);
    if (v === null) { toast(l.satuan === 'kg' ? 'Berat harus angka lebih dari 0 (contoh 4,3)' : 'Jumlah harus lebih dari 0'); return; }
    if (l.satuan !== 'kg' && !Number.isInteger(v)) { toast('Jumlah harus bilangan bulat'); return; }
    draf.items.push({ layananId: l.id, nama: l.nama, satuan: l.satuan, harga: l.harga, hari: l.hari, ...(l.satuan === 'kg' ? { kg: v } : { q: v }), express: $('#nExp').checked });
    $('#nJml').value = ''; $('#nExp').checked = false; gambar();
  };
  ['#nDiskon', '#nOngkir'].forEach(s => $(s).oninput = () => { baca(); gambar(); });
  $('#nLunas').onclick = () => { baca(); $('#nBayar').value = H.totalNota(draf, A).total; };
  $('#nFoto').onchange = async e => {
    $('#nFotoInfo').textContent = 'Memproses foto…';
    let gagal = 0;
    for (const f of e.target.files) { const id = await F.simpan(f); if (id) draf.fotoTerima.push(id); else gagal++; }
    $('#nFotoInfo').textContent = gagal ? `Foto gagal disimpan (${gagal}). Memori HP mungkin penuh; nota tetap bisa disimpan.` : `${draf.fotoTerima.length} foto tersimpan.`;
    await tampilFoto('#nFotoList', draf.fotoTerima); e.target.value = '';
  };
  await tampilFoto('#nFotoList', draf.fotoTerima);
  $('#nSimpan').onclick = async () => {
    baca();
    if (!draf.nama.trim()) { toast('Isi nama pelanggan'); return; }
    if (!draf.items.length) { toast('Tambahkan cucian dulu'); return; }
    const p = await pelangganDari(draf.nama, draf.wa);
    const metode = $('#nMetode').value, jml = Math.min(angka('#nBayar'), H.totalNota(draf, A).total);
    if (jml && metode === 'Saldo' && (p.saldo || 0) < jml) { toast(`Saldo ${p.nama} tidak cukup (${H.rp(p.saldo || 0)})`); return; }
    const nota = { ...draf, pelangganId: p.id, no: H.nomorNota(HP), tgl: kini(), selesai: kini() + hariSelesai() * H.HARI, status: 'Diterima', ingat: [],
      bayar: jml ? [{ tgl: kini(), jml, metode, oleh: U.nama }] : [], olehBuat: U.nama };
    await simpanHP();
    if (jml && metode === 'Saldo') { p.saldo -= jml; await DB.simpan('pelanggan', p); }
    const n = await DB.simpan('nota', nota); draf = null; setelahUbah();
    location.hash = '#/n/' + n.id;
  };
  gambar();
}
async function tampilFoto(sel, ids) {
  const el = $(sel); if (!el) return;
  const urls = [];
  for (const id of ids || []) { const b = await DB.fotoAmbil(id); if (b) urls.push(URL.createObjectURL(b)); }
  el.innerHTML = urls.map(u => `<img src="${u}" alt="foto cucian">`).join('') || ((ids || []).length ? '<p class="hint">Foto tersimpan di HP lain / sudah dihapus.</p>' : '');
}

// ---------- DETAIL NOTA ----------
async function vDetail(id) {
  const basi = jaga();
  const n = await DB.ambil('nota', id);
  if (!n) { if (basi()) return; main().innerHTML = '<div class="card">Nota tidak ditemukan.</div>'; return; }
  if (basi()) return; kepala('Nota ' + n.no, { kembali: '#/cucian' }); navigasi('cucian');
  const at = aturHitung(), t = H.totalNota(n, at), i = H.STATUS.indexOf(n.status), lanjut = H.STATUS[i + 1];
  const tl = H.terlambat(n, kini()), ing = H.pengingatJatuh(n, kini());
  if (basi()) return; main().innerHTML = `
  <div class="card"><h2>${esc(n.nama)} <span class="chip ${n.status === 'Diambil' ? 'hijau' : tl ? 'merah' : ''}">${esc(n.status)}${tl ? ' · terlambat' : ''}</span></h2>
    <p class="hint">Masuk ${jamID(n.tgl)} · selesai ${tglID(n.selesai)} · dibuat ${esc(n.olehBuat || '')}</p>
    <div class="kpi"><div>Total<b>${H.rp(t.total)}</b></div><div>Sisa<b class="${t.sisa ? 'merah' : 'hijau'}">${t.sisa ? H.rp(t.sisa) : 'Lunas'}</b></div></div>
    <div class="aksi">
      ${lanjut && lanjut !== 'Diambil' ? `<button class="btn" id="dLanjut">Ubah ke: ${lanjut}</button>` : ''}
      ${n.status === 'Siap diambil' ? `<button class="btn ok" id="dSerah">Serahkan (hitung ulang)</button>` : ''}
      ${n.status === 'Siap diambil' && n.wa ? `<a class="btn dua" id="dKabar" target="_blank" href="${H.waLink(n.wa, isiTemplate(A.template.siap, n))}">Kabari siap (WA)</a>` : ''}
      ${ing && n.wa ? `<a class="btn dua" id="dIngat" target="_blank" data-ingat="${ing}" href="${H.waLink(n.wa, isiTemplate(A.template['ingat' + ing], n, { hari: ing }))}">Pengingat hari ke-${ing}</a>` : ''}
    </div></div>
  <div class="card"><h2>Nota</h2><pre class="nota" id="dTeks">${esc(H.notaTeks(n, at))}</pre>
    <div class="aksi">${n.wa ? `<a class="btn" id="dWa" target="_blank" href="${H.waLink(n.wa, H.notaTeks(n, at))}">Kirim nota WA</a>` : '<span class="hint">Isi no. WA pelanggan untuk kirim nota.</span>'}
      <button class="btn dua" id="dCetak">Cetak nota</button><button class="btn dua" id="dLabel">Cetak label</button></div></div>
  ${t.sisa ? `<div class="card"><h2>Terima pembayaran</h2><div class="row2"><div><label for="dJml">Jumlah</label><input id="dJml" inputmode="numeric" value="${t.sisa}"></div>
    <div><label for="dMet">Metode</label><select id="dMet">${METODE.map(m => `<option>${m}</option>`).join('')}</select></div></div>
    <div class="aksi"><button class="btn" id="dBayar">Simpan pembayaran</button></div></div>` : ''}
  <div class="card"><h2>Foto</h2><div class="foto" id="dFoto"></div>${n.fotoDihapus ? '<p class="hint">Foto sudah dihapus otomatis (30 hari setelah diambil).</p>' : ''}</div>
  ${bisa('hapusNota') ? `<div class="card"><button class="btn bahaya full" id="dHapus">Hapus nota</button></div>` : ''}`;
  await tampilFoto('#dFoto', [...(n.fotoTerima || []), ...(n.fotoSerah || [])]);
  const simpanN = async () => { await DB.simpan('nota', n); setelahUbah(); (basi() || vDetail(id)); };
  if ($('#dLanjut')) $('#dLanjut').onclick = async () => { n.status = lanjut; if (lanjut === 'Siap diambil') n.siapPada = kini(); await simpanN(); };
  if ($('#dIngat')) $('#dIngat').addEventListener('click', async () => { n.ingat = [...(n.ingat || []), ing]; await DB.simpan('nota', n); setelahUbah(); setTimeout(() => (basi() || vDetail(id)), 300); });
  if ($('#dSerah')) $('#dSerah').onclick = () => vSerah(n);
  $('#dCetak').onclick = () => cetak(H.notaTeks(n, at), 58);
  $('#dLabel').onclick = () => cetak(H.labelTeks(n), 58);
  if ($('#dBayar')) $('#dBayar').onclick = async () => {
    const jml = Math.min(Number($('#dJml').value.replace(/\D/g, '')) || 0, t.sisa), met = $('#dMet').value;
    if (!jml) { toast('Isi jumlah'); return; }
    if (met === 'Saldo') { const p = await DB.ambil('pelanggan', n.pelangganId); if (!p || (p.saldo || 0) < jml) { toast('Saldo tidak cukup'); return; } p.saldo -= jml; await DB.simpan('pelanggan', p); }
    n.bayar = [...(n.bayar || []), { tgl: kini(), jml, metode: met, oleh: U.nama }]; await simpanN();
  };
  if ($('#dHapus')) $('#dHapus').onclick = async () => { if (!confirm('Hapus nota ' + n.no + '? Tercatat di riwayat.')) return; await DB.hapus('nota', n.id); setelahUbah(); location.hash = '#/cucian'; };
}
function vSerah(n) {
  main().innerHTML = `<div class="card"><h2>Hitung ulang sebelum serah</h2><p class="hint">Saat terima: ${esc(H.potongTeks(n.potong) || 'tidak dicatat')}</p>
    <div class="row3">${JENIS_POTONG.map(j => `<div><label for="s_${j}">${j}</label><input id="s_${j}" data-serah="${j}" inputmode="numeric"></div>`).join('')}</div>
    <label for="sFoto">Foto saat serah (boleh dilewati)</label><input id="sFoto" type="file" accept="image/*" capture="environment">
    <p class="hint" id="sInfo"></p><div class="aksi"><button class="btn dua" data-go="#/n/${n.id}">Batal</button><button class="btn ok" id="sOk">Cocok, serahkan</button></div></div>`;
  $('#sOk').onclick = async () => {
    const serah = {}; $$('[data-serah]').forEach(i => { const v = Number(i.value) || 0; if (v > 0) serah[i.dataset.serah] = v; });
    const c = H.cocokPotong(n.potong, serah);
    if (!c.cocok) { $('#sInfo').innerHTML = '<b class="merah">Belum cocok:</b> ' + esc(Object.entries(c.selisih).map(([k, v]) => `${k} ${v > 0 ? '+' : ''}${v}`).join(', ')) + '. Cek lagi cucian sebelum diserahkan.'; return; }
    const f = $('#sFoto').files[0]; if (f) { const id = await F.simpan(f); if (id) n.fotoSerah = [...(n.fotoSerah || []), id]; }
    n.status = 'Diambil'; n.diambilPada = kini(); n.potongSerah = serah;
    await DB.simpan('nota', n); setelahUbah(); toast('Cucian diserahkan'); vDetail(n.id);
  };
}
function cetak(teks, mm) {
  let pa = $('#printArea'); if (!pa) { pa = document.createElement('div'); pa.id = 'printArea'; document.body.appendChild(pa); }
  pa.textContent = teks.replace(/\*/g, '').replace(/_/g, ''); $('#pageStyle').textContent = `@page{size:${mm}mm auto;margin:2mm}`;
  setTimeout(() => { try { window.print(); } catch { toast('Cetak tidak tersedia di browser ini'); } }, 80);
}

// ---------- CUCIAN (papan status) ----------
let filterSt = 'aktif';
async function vCucian() {
  const basi = jaga();
  if (basi()) return; kepala('Cucian'); navigasi('cucian');
  const ns = (await notaSemua()).sort((a, b) => b.tgl - a.tgl), k = kini();
  const pilih = filterSt === 'aktif' ? ns.filter(n => n.status !== 'Diambil') : filterSt === 'terlambat' ? ns.filter(n => H.terlambat(n, k)) : ns.filter(n => n.status === filterSt);
  const hit = s => s === 'aktif' ? ns.filter(n => n.status !== 'Diambil').length : s === 'terlambat' ? ns.filter(n => H.terlambat(n, k)).length : ns.filter(n => n.status === s).length;
  if (basi()) return; main().innerHTML = `<div class="chips">${['aktif', 'terlambat', ...H.STATUS].map(s => `<button data-f="${s}" aria-pressed="${filterSt === s}">${s === 'aktif' ? 'Belum diambil' : s} (${hit(s)})</button>`).join('')}</div>
    <div class="card" id="dafCucian">${pilih.map(barisNota).join('') || '<p class="hint">Tidak ada cucian.</p>'}</div>`;
  $$('[data-f]').forEach(b => b.onclick = () => { filterSt = b.dataset.f; (basi() || vCucian()); });
}
function barisNota(n) {
  const t = H.totalNota(n, aturHitung()), tl = H.terlambat(n, kini());
  return `<div class="item" data-go="#/n/${n.id}" data-nota="${esc(n.no)}"><div class="isi"><b>${esc(n.no)} · ${esc(n.nama)}</b>
    <small>${esc(n.status)} · selesai ${tglID(n.selesai)}${H.jumlahPotong(n.potong) ? ' · ' + H.jumlahPotong(n.potong) + ' potong' : ''}</small></div>
    <div style="text-align:right">${tl ? '<span class="chip merah">terlambat</span><br>' : ''}<b>${H.rp(t.total)}</b>${t.sisa ? `<small class="merah">sisa ${H.rp(t.sisa)}</small>` : '<small class="hijau">lunas</small>'}</div></div>`;
}

// ---------- TAGIH (anti kabur) ----------
async function vTagih() {
  const basi = jaga();
  if (basi()) return; kepala('Tagih & pengingat'); navigasi('tagih');
  const ns = await notaSemua(), k = kini(), at = aturHitung();
  const belumAmbil = ns.filter(n => n.status === 'Siap diambil').sort((a, b) => (a.siapPada || a.tgl) - (b.siapPada || b.tgl));
  const belumLunas = ns.filter(n => H.totalNota(n, at).sisa > 0).sort((a, b) => a.tgl - b.tgl);
  const baris = n => { const ing = H.pengingatJatuh(n, k), hari = Math.floor((k - (n.siapPada || n.tgl)) / H.HARI);
    return `<div class="item" data-go="#/n/${n.id}"><div class="isi"><b>${esc(n.no)} · ${esc(n.nama)}</b><small>${n.status === 'Siap diambil' ? `siap ${hari} hari lalu` : `masuk ${tglID(n.tgl)}`} · sisa ${H.rp(H.totalNota(n, at).sisa)}</small></div>
    ${ing ? `<span class="chip ${ing === 30 ? 'merah' : 'kuning'}">ingatkan hari ke-${ing}</span>` : ''}</div>`; };
  if (basi()) return; main().innerHTML = `<div class="card"><h2>Belum diambil (${belumAmbil.length})</h2><p class="hint">Terlama di atas. Pengingat WA hari ke-3, 7, dan 30.</p><div id="tAmbil">${belumAmbil.map(baris).join('') || '<p class="hint">Semua sudah diambil 👍</p>'}</div></div>
    <div class="card"><h2>Belum lunas (${belumLunas.length})</h2><div id="tLunas">${belumLunas.map(baris).join('') || '<p class="hint">Tidak ada utang pelanggan 👍</p>'}</div>
    <p class="kecil">Total belum dibayar: <b>${H.rp(belumLunas.reduce((a, n) => a + H.totalNota(n, at).sisa, 0))}</b></p></div>`;
}

// ---------- KAS ----------
const bulanIni = () => H.tglKey(kini()).slice(0, 7);
let bulanKas = null;
async function entriKas(bulan) {
  const ns = await notaSemua(), kas = await DB.semua('kas'), out = [];
  for (const n of ns) for (const b of n.bayar || []) if (b.metode !== 'Saldo') out.push({ tgl: b.tgl, jenis: 'masuk', jml: b.jml, ket: `Nota ${n.no} · ${n.nama}`, metode: b.metode, auto: true });
  for (const k of kas) out.push(k);
  return out.filter(e => H.tglKey(e.tgl).startsWith(bulan)).sort((a, b) => b.tgl - a.tgl);
}
async function vKas() {
  const basi = jaga();
  if (basi()) return; kepala('Buku kas'); navigasi('kas'); bulanKas = bulanKas || bulanIni();
  const es = await entriKas(bulanKas), masuk = es.filter(e => e.jenis === 'masuk').reduce((a, e) => a + e.jml, 0), keluar = es.filter(e => e.jenis === 'keluar').reduce((a, e) => a + e.jml, 0);
  if (basi()) return; main().innerHTML = `<div class="card"><label for="kBulan">Bulan</label><input id="kBulan" type="month" value="${bulanKas}">
    <div class="kpi" style="margin-top:8px"><div>Masuk<b class="hijau">${H.rp(masuk)}</b></div><div>Keluar<b class="merah">${H.rp(keluar)}</b></div></div>
    <p class="kecil">Selisih kas: <b>${H.rp(masuk - keluar)}</b>. Pemasukan dari nota tercatat otomatis.</p></div>
  <div class="card"><h2>Catat</h2><div class="row2"><div><label for="kJenis">Jenis</label><select id="kJenis"><option value="keluar">Pengeluaran</option><option value="masuk">Pemasukan lain</option></select></div>
    <div><label for="kJml">Jumlah (Rp)</label><input id="kJml" inputmode="numeric"></div></div>
    <div class="row2"><div><label for="kKat">Kategori</label><select id="kKat">${['Deterjen & pewangi', 'Plastik', 'Listrik', 'Air', 'Gas', 'Gaji', 'Sewa', 'Perawatan mesin', 'Lainnya'].map(x => `<option>${x}</option>`).join('')}</select></div>
    <div><label for="kMet">Metode</label><select id="kMet"><option>Tunai</option><option>Transfer</option></select></div></div>
    <label for="kKet">Keterangan</label><input id="kKet"><div class="aksi"><button class="btn" id="kSimpan">Simpan</button></div></div>
  <div class="card" id="kDaftar">${es.map(e => `<div class="item"><div class="isi"><b>${esc(e.ket || e.kat)}</b><small>${jamID(e.tgl)} · ${esc(e.metode || '')}${e.auto ? '' : ' · ' + esc(e.kat || '')}</small></div>
    <b class="${e.jenis === 'masuk' ? 'hijau' : 'merah'}">${e.jenis === 'masuk' ? '+' : '-'}${H.rp(e.jml)}</b>${!e.auto && bisa('hapusNota') ? `<button class="btn dua" data-hk="${e.id}" aria-label="Hapus">✕</button>` : ''}</div>`).join('') || '<p class="hint">Belum ada catatan bulan ini.</p>'}</div>`;
  $('#kBulan').onchange = e => { bulanKas = e.target.value || bulanIni(); (basi() || vKas()); };
  $('#kSimpan').onclick = async () => {
    const jml = Number($('#kJml').value.replace(/\D/g, '')) || 0; if (!jml) { toast('Isi jumlah'); return; }
    await DB.simpan('kas', { tgl: kini(), jenis: $('#kJenis').value, jml, kat: $('#kKat').value, metode: $('#kMet').value, ket: $('#kKet').value || $('#kKat').value });
    setelahUbah(); (basi() || vKas());
  };
  $$('[data-hk]').forEach(b => b.onclick = async () => { if (confirm('Hapus catatan ini?')) { await DB.hapus('kas', b.dataset.hk); setelahUbah(); (basi() || vKas()); } });
}

// ---------- LAINNYA ----------
function vLainnya() {
  kepala('Lainnya'); navigasi('lainnya');
  const m = [['pelanggan', 'Pelanggan & deposit', true], ['laporan', 'Laporan laba', bisa('lihatLaba')], ['setoran', 'Setoran harian', true], ['riwayat', 'Riwayat ubah/hapus', true],
    ['karyawan', 'Karyawan & PIN', bisa('ubahAturan')], ['atur', 'Pengaturan & harga', bisa('ubahAturan')], ['cadangan', 'Cadangan data', true], ['tim', 'Mode tim (2 HP)', true]];
  main().innerHTML = `<div class="card">${m.filter(x => x[2]).map(([r, t]) => `<div class="item" data-go="#/${r}" data-menu="${r}"><div class="isi"><b>${t}</b></div>›</div>`).join('')}
    <div class="item" id="lKeluar"><div class="isi"><b>Ganti pengguna</b><small>Masuk sebagai ${esc(U.nama)}</small></div>›</div></div>
    <p class="kecil" style="text-align:center">Laundry Beres · HP ${esc(HP.huruf)} · nota berikut ${esc(HP.huruf)}-${String(HP.nomorBerikut).padStart(4, '0')}</p>`;
  $('#lKeluar').onclick = () => { Object.assign(U, { id: null, nama: '', peran: 'owner' }); kunci(); };
}

async function vPelanggan() {
  const basi = jaga();
  if (basi()) return; kepala('Pelanggan', { kembali: '#/lainnya' }); navigasi('lainnya');
  const ps = (await DB.semua('pelanggan')).sort((a, b) => a.nama.localeCompare(b.nama)), ns = await notaSemua();
  if (basi()) return; main().innerHTML = `<div class="card"><input id="cari" placeholder="Cari nama / WA"></div><div class="card" id="pDaftar"></div>`;
  const gambar = q => { $('#pDaftar').innerHTML = ps.filter(p => !q || (p.nama + ' ' + (p.wa || '')).toLowerCase().includes(q)).map(p => {
    const pn = ns.filter(n => n.pelangganId === p.id); const tot = pn.reduce((a, n) => a + H.totalNota(n, aturHitung()).total, 0);
    return `<div class="item" data-go="#/p/${p.id}"><div class="isi"><b>${esc(p.nama)}</b><small>${esc(p.wa || '-')} · ${pn.length} nota · ${H.rp(tot)}</small></div>${p.saldo ? `<span class="chip hijau">saldo ${H.rp(p.saldo)}</span>` : ''}</div>`; }).join('') || '<p class="hint">Belum ada pelanggan. Pelanggan tercatat otomatis dari nota.</p>'; };
  $('#cari').oninput = e => gambar(e.target.value.toLowerCase()); gambar('');
}
async function vPelDetail(id) {
  const basi = jaga();
  const p = await DB.ambil('pelanggan', id); if (!p) return;
  if (basi()) return; kepala(p.nama, { kembali: '#/pelanggan' }); navigasi('lainnya');
  const ns = (await notaSemua()).filter(n => n.pelangganId === id).sort((a, b) => b.tgl - a.tgl);
  if (basi()) return; main().innerHTML = `<div class="card"><h2>Saldo deposit: <span id="pSaldo">${H.rp(p.saldo || 0)}</span></h2>
    <div class="row2"><div><label for="pIsi">Isi saldo (Rp)</label><input id="pIsi" inputmode="numeric"></div><div><label for="pMet">Metode</label><select id="pMet"><option>Tunai</option><option>Transfer</option><option>QRIS</option></select></div></div>
    <div class="aksi"><button class="btn" id="pIsiOk">Isi saldo</button></div>
    <label for="pWa">No. WA</label><input id="pWa" inputmode="tel" value="${esc(p.wa || '')}"><div class="aksi"><button class="btn dua" id="pWaOk">Simpan WA</button></div></div>
    <div class="card"><h2>Riwayat nota (${ns.length})</h2>${ns.map(barisNota).join('') || '<p class="hint">Belum ada nota.</p>'}</div>`;
  $('#pIsiOk').onclick = async () => {
    const j = Number($('#pIsi').value.replace(/\D/g, '')) || 0; if (!j) { toast('Isi jumlah'); return; }
    p.saldo = (p.saldo || 0) + j; await DB.simpan('pelanggan', p);
    await DB.simpan('kas', { tgl: kini(), jenis: 'masuk', jml: j, kat: 'Deposit', metode: $('#pMet').value, ket: `Deposit ${p.nama}` });
    setelahUbah(); (basi() || vPelDetail(id));
  };
  $('#pWaOk').onclick = async () => { p.wa = $('#pWa').value; await DB.simpan('pelanggan', p); setelahUbah(); toast('Tersimpan'); };
}

async function vLaporan() {
  const basi = jaga();
  if (!bisa('lihatLaba')) { location.hash = '#/lainnya'; return; }
  if (basi()) return; kepala('Laporan laba', { kembali: '#/lainnya' }); navigasi('lainnya'); bulanKas = bulanKas || bulanIni();
  const at = aturHitung(), ns = (await notaSemua()).filter(n => H.tglKey(n.tgl).startsWith(bulanKas));
  const omzet = ns.reduce((a, n) => a + H.totalNota(n, at).total, 0);
  const kg = ns.reduce((a, n) => a + (n.items || []).filter(i => i.satuan === 'kg').reduce((x, i) => x + H.kgDitagih(i.kg, at), 0), 0);
  const kgOmzet = ns.reduce((a, n) => a + (n.items || []).filter(i => i.satuan === 'kg').reduce((x, i) => x + H.nilaiItem(i, at), 0), 0);
  const hppKg = H.hppPerKg(A.biaya, kg), laba = H.labaBulan({ omzet, kg, hppKg, biayaTetap: A.biayaTetap || 0, kerugian: 0 });
  const imp = H.titikImpas({ hargaRataKg: kg ? kgOmzet / kg : 0, hppKg, biayaTetap: A.biayaTetap || 0, kgSudah: kg });
  const per = (f) => { const m = {}; for (const n of ns) f(n, m); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 5); };
  const lay = per((n, m) => (n.items || []).forEach(i => { m[i.nama] = (m[i.nama] || 0) + H.nilaiItem(i, at); }));
  const pel = per((n, m) => { m[n.nama] = (m[n.nama] || 0) + H.totalNota(n, at).total; });
  const B = Object.keys(A.biaya);
  if (basi()) return; main().innerHTML = `<div class="card"><label for="lBulan">Bulan</label><input id="lBulan" type="month" value="${bulanKas}">
    <div class="kpi" style="margin-top:8px"><div>Omzet<b>${H.rp(omzet)}</b></div><div>Cucian masuk<b>${H.fmtKg(Math.round(kg * 10) / 10)} kg</b></div>
    <div>HPP per kg<b>${H.rp(hppKg)}</b></div><div>Laba bersih<b id="lLaba" class="${laba < 0 ? 'merah' : 'hijau'}">${H.rp(laba)}</b></div></div>
    <p class="kecil" id="lImpas">${imp.kgPerlu === null ? 'Isi biaya di bawah untuk melihat titik impas.' : imp.kgSisa > 0 ? `Titik impas: ${imp.kgPerlu} kg/bulan. Perlu <b>${imp.kgSisa} kg lagi</b> bulan ini untuk menutup biaya tetap.` : `Titik impas ${imp.kgPerlu} kg sudah terlewati 👍`}</p></div>
  <div class="card"><h2>Biaya bulan ini</h2><p class="hint">Bahan & utilitas dipakai untuk HPP per kg. Biaya tetap = sewa, gaji, cicilan, dll.</p>
    <div class="row2">${B.map(b => `<div><label for="b_${b}">${b}</label><input id="b_${b}" data-biaya="${b}" inputmode="numeric" value="${A.biaya[b] || ''}"></div>`).join('')}</div>
    <label for="bTetap">Biaya tetap per bulan</label><input id="bTetap" inputmode="numeric" value="${A.biayaTetap || ''}">
    <div class="aksi"><button class="btn" id="bSimpan">Simpan & hitung</button><button class="btn dua" id="lCsv">Unduh CSV (Excel)</button></div></div>
  <div class="card"><h2>Layanan terlaris</h2>${lay.map(([k, v]) => `<div class="item"><div class="isi">${esc(k)}</div><b>${H.rp(v)}</b></div>`).join('') || '<p class="hint">-</p>'}</div>
  <div class="card"><h2>Pelanggan teratas</h2>${pel.map(([k, v]) => `<div class="item"><div class="isi">${esc(k)}</div><b>${H.rp(v)}</b></div>`).join('') || '<p class="hint">-</p>'}</div>`;
  $('#lBulan').onchange = e => { bulanKas = e.target.value || bulanIni(); (basi() || vLaporan()); };
  $('#bSimpan').onclick = async () => { $$('[data-biaya]').forEach(i => { A.biaya[i.dataset.biaya] = Number(i.value.replace(/\D/g, '')) || 0; }); A.biayaTetap = Number($('#bTetap').value.replace(/\D/g, '')) || 0; await simpanA(); (basi() || vLaporan()); };
  $('#lCsv').onclick = () => {
    const rows = [['No', 'Tanggal', 'Pelanggan', 'Status', 'Kg', 'Total', 'Dibayar', 'Sisa']].concat(ns.map(n => { const t = H.totalNota(n, at); return [n.no, H.tglKey(n.tgl), n.nama, n.status, (n.items || []).filter(i => i.satuan === 'kg').reduce((a, i) => a + i.kg, 0), t.total, t.dibayar, t.sisa]; }));
    unduh(`laporan-${bulanKas}.csv`, rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n'), 'text/csv');
  };
}
function unduh(nama, isi, tipe) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([isi], { type: tipe })); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); }

async function vSetoran() {
  const basi = jaga();
  if (basi()) return; kepala('Setoran harian', { kembali: '#/lainnya' }); navigasi('lainnya');
  const tgl = H.tglKey(kini()), ns = await notaSemua(), kas = await DB.semua('kas');
  const s = H.setoranHarian(ns, kas, tgl, 0), daftar = (await DB.semua('setoran')).sort((a, b) => b.waktu - a.waktu).slice(0, 30);
  if (basi()) return; main().innerHTML = `<div class="card"><h2>Hari ini (${tglID(kini())})</h2><p>Uang tunai menurut aplikasi: <b id="sApp">${H.rp(s.menurutApp)}</b></p>
    <label for="sLaci">Uang tunai di laci (Rp)</label><input id="sLaci" inputmode="numeric"><p id="sSel" class="kecil"></p>
    <div class="aksi"><button class="btn" id="sSimpan">Simpan setoran</button></div></div>
    <div class="card"><h2>Riwayat setoran</h2>${daftar.map(d => `<div class="item"><div class="isi"><b>${esc(d.tgl)} · ${esc(d.oleh)}</b><small>app ${H.rp(d.menurutApp)} · laci ${H.rp(d.diLaci)}</small></div><b class="${d.selisih < 0 ? 'merah' : d.selisih > 0 ? 'hijau' : ''}">${d.selisih > 0 ? '+' : ''}${H.rp(d.selisih)}</b></div>`).join('') || '<p class="hint">Belum ada setoran.</p>'}</div>`;
  const hitung = () => H.setoranHarian(ns, kas, tgl, Number($('#sLaci').value.replace(/\D/g, '')) || 0);
  $('#sLaci').oninput = () => { const x = hitung(); $('#sSel').innerHTML = `Selisih: <b class="${x.selisih < 0 ? 'merah' : ''}">${H.rp(x.selisih)}</b>`; };
  $('#sSimpan').onclick = async () => { if ($('#sLaci').value === '') { toast('Isi uang di laci'); return; } await DB.simpan('setoran', { tgl, waktu: kini(), oleh: U.nama, ...hitung() }); setelahUbah(); toast('Setoran tersimpan'); (basi() || vSetoran()); };
}

async function vRiwayat() {
  const basi = jaga();
  if (basi()) return; kepala('Riwayat ubah/hapus', { kembali: '#/lainnya' }); navigasi('lainnya');
  const rs = (await DB.semua('riwayat')).filter(r => r.jenisData !== 'karyawan' || bisa('ubahAturan')).sort((a, b) => b.waktu - a.waktu).slice(0, 200);
  const beda = r => { if (!r.sebelum) return ''; const out = [];
    for (const k of new Set([...Object.keys(r.sebelum), ...Object.keys(r.sesudah || {})])) { if (['id', 'pinHash'].includes(k)) continue; const a = JSON.stringify(r.sebelum[k]), b = JSON.stringify((r.sesudah || {})[k]); if (a !== b) out.push(`${k}: ${a ?? '-'} → ${b ?? '-'}`); }
    return out.join('; '); };
  if (basi()) return; main().innerHTML = `<div class="card"><p class="hint">Catatan ini tidak bisa diubah atau dihapus dari aplikasi.</p><div id="rDaftar">${rs.map(r => `<div class="item"><div class="isi"><b>${esc(r.aksi)} ${esc(r.jenisData)} ${esc(r.sesudah?.no || r.sesudah?.nama || '')}</b>
    <small>${jamID(r.waktu)} · ${esc(r.siapa || '-')}</small>${beda(r) ? `<small style="display:block;word-break:break-word">${esc(beda(r).slice(0, 400))}</small>` : ''}</div></div>`).join('') || '<p class="hint">Belum ada riwayat.</p>'}</div></div>`;
}

async function vKaryawan() {
  const basi = jaga();
  if (!bisa('ubahAturan')) { location.hash = '#/lainnya'; return; }
  if (basi()) return; kepala('Karyawan & PIN', { kembali: '#/lainnya' }); navigasi('lainnya');
  const ks = await DB.semua('karyawan');
  if (basi()) return; main().innerHTML = `<div class="card"><p class="hint">Kalau ada lebih dari 1 orang, aplikasi minta PIN saat dibuka. Admin tidak bisa hapus nota, ubah harga/aturan, atau lihat laba.</p>
    ${ks.map(k => `<div class="item"><div class="isi"><b>${esc(k.nama)}</b><small>${k.peran}${k.pinHash ? ' · PIN aktif' : ' · tanpa PIN'}</small></div>
    <button class="btn dua" data-pin="${k.id}">PIN</button>${k.peran !== 'owner' ? `<button class="btn dua" data-hka="${k.id}" aria-label="Hapus">✕</button>` : ''}</div>`).join('')}</div>
    <div class="card"><h2>Tambah karyawan</h2><label for="kaNama">Nama</label><input id="kaNama">
    <div class="row2"><div><label for="kaPeran">Peran</label><select id="kaPeran"><option value="admin">admin</option><option value="owner">owner</option></select></div>
    <div><label for="kaPin">PIN (4–6 angka)</label><input id="kaPin" inputmode="numeric" maxlength="6"></div></div>
    <div class="aksi"><button class="btn" id="kaOk">Tambah</button></div></div>`;
  const pinSah = p => /^\d{4,6}$/.test(p);
  $('#kaOk').onclick = async () => {
    const nama = $('#kaNama').value.trim(), pin = $('#kaPin').value; if (!nama) { toast('Isi nama'); return; } if (!pinSah(pin)) { toast('PIN 4–6 angka'); return; }
    const k = await DB.simpan('karyawan', { nama, peran: $('#kaPeran').value, pinHash: '' }); k.pinHash = await hashPin(pin, k.id); await DB.simpan('karyawan', k); setelahUbah();
    if (!ks.find(x => x.peran === 'owner')?.pinHash) toast('Jangan lupa pasang PIN owner juga');
    (basi() || vKaryawan());
  };
  $$('[data-pin]').forEach(b => b.onclick = async () => { const pin = prompt('PIN baru (4–6 angka):'); if (pin === null) return; if (!pinSah(pin)) { toast('PIN 4–6 angka'); return; } const k = await DB.ambil('karyawan', b.dataset.pin); k.pinHash = await hashPin(pin, k.id); await DB.simpan('karyawan', k); setelahUbah(); (basi() || vKaryawan()); });
  $$('[data-hka]').forEach(b => b.onclick = async () => { if (confirm('Hapus karyawan ini?')) { await DB.hapus('karyawan', b.dataset.hka); setelahUbah(); (basi() || vKaryawan()); } });
}

async function vAtur() {
  const basi = jaga();
  if (!bisa('ubahAturan')) { location.hash = '#/lainnya'; return; }
  if (basi()) return; kepala('Pengaturan', { kembali: '#/lainnya' }); navigasi('lainnya');
  const ls = await layananSemua();
  if (basi()) return; main().innerHTML = `<div class="card"><h2>Profil laundry</h2><label for="aNama">Nama</label><input id="aNama" value="${esc(A.profil.nama)}">
    <label for="aAlamat">Alamat</label><input id="aAlamat" value="${esc(A.profil.alamat)}"><label for="aWa">No. WA laundry</label><input id="aWa" inputmode="tel" value="${esc(A.profil.wa)}"></div>
  <div class="card"><h2>Aturan timbangan & tarif</h2><div class="row3">
    <div><label for="aBulat">Pembulatan</label><select id="aBulat">${[[0, 'Tidak'], [0.1, '0,1 kg'], [0.5, '0,5 kg'], [1, '1 kg']].map(([v, t]) => `<option value="${v}"${A.pembulatan === v ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
    <div><label for="aMin">Min. kg</label><input id="aMin" inputmode="decimal" value="${H.fmtKg(A.minKg)}"></div>
    <div><label for="aExp">Express (Rp)</label><input id="aExp" inputmode="numeric" value="${A.biayaExpress}"></div></div>
    <p class="hint">Pembulatan selalu ke atas. Hanya owner yang bisa mengubah.</p></div>
  <div class="card"><h2>Layanan & harga</h2><div id="aLay">${ls.map(l => `<div class="row3" style="margin-bottom:6px" data-lay="${l.id}"><input data-k="nama" value="${esc(l.nama)}" aria-label="Nama layanan">
    <input data-k="harga" inputmode="numeric" value="${l.harga}" aria-label="Harga"><div style="display:flex;gap:4px"><select data-k="satuan" aria-label="Satuan">${['kg', 'pcs', 'pasang', 'meter'].map(s => `<option${s === l.satuan ? ' selected' : ''}>${s}</option>`).join('')}</select>
    <input data-k="hari" inputmode="numeric" value="${l.hari}" aria-label="Lama hari" style="width:52px"></div></div>`).join('')}</div>
    <p class="hint">Kolom: nama · harga · satuan · lama (hari).</p><div class="aksi"><button class="btn dua" id="aLayTambah">+ Layanan</button></div></div>
  <div class="card"><h2>Ketentuan di nota</h2><label for="aAturan">Aturan ganti rugi</label><textarea id="aAturan">${esc(A.aturanNota)}</textarea>
    <p class="hint">Kalimat "${esc(H.ATURAN_30)}" selalu ikut tercetak.</p></div>
  <div class="card"><h2>Template WA</h2>${[['siap', 'Siap diambil'], ['ingat3', 'Pengingat hari ke-3'], ['ingat7', 'Pengingat hari ke-7'], ['ingat30', 'Pengingat hari ke-30']].map(([k, t]) => `<label for="t_${k}">${t}</label><textarea id="t_${k}" data-tpl="${k}">${esc(A.template[k])}</textarea>`).join('')}
    <p class="hint">Kata kunci: {nama} {no} {total} {sisa} {hari} {laundry}</p></div>
  <div class="card"><h2>Foto</h2><label><input type="checkbox" id="aFoto"${A.hapusFoto ? ' checked' : ''}>Hapus foto otomatis 30 hari setelah cucian diambil</label><p class="hint" id="aFotoInfo"></p></div>
  <div class="card"><button class="btn full" id="aSimpan">Simpan pengaturan</button></div>`;
  F.ukuranTotal().then(t => { const el = $('#aFotoInfo'); if (el) el.textContent = `Foto tersimpan di HP ini: ${(t / 1024 / 1024).toFixed(1)} MB`; });
  $('#aLayTambah').onclick = async () => { await DB.simpan('layanan', { nama: 'Layanan baru', satuan: 'kg', harga: 0, hari: 2, urut: ls.length }); setelahUbah(); (basi() || vAtur()); };
  $('#aSimpan').onclick = async () => {
    const min = H.bacaBerat($('#aMin').value);
    Object.assign(A.profil, { nama: $('#aNama').value.trim() || A.profil.nama, alamat: $('#aAlamat').value, wa: $('#aWa').value });
    A.pembulatan = Number($('#aBulat').value); A.minKg = min || 0; A.biayaExpress = Number($('#aExp').value.replace(/\D/g, '')) || 0;
    A.aturanNota = $('#aAturan').value; A.hapusFoto = $('#aFoto').checked; $$('[data-tpl]').forEach(t => { A.template[t.dataset.tpl] = t.value; });
    for (const row of $$('[data-lay]')) {
      const l = ls.find(x => x.id === row.dataset.lay), v = k => row.querySelector(`[data-k="${k}"]`).value;
      const baru = { ...l, nama: v('nama'), harga: Number(v('harga').replace(/\D/g, '')) || 0, satuan: v('satuan'), hari: Number(v('hari')) || 1 };
      if (JSON.stringify(baru) !== JSON.stringify(l)) await DB.simpan('layanan', baru);
    }
    await simpanA(); toast('Pengaturan tersimpan'); (basi() || vAtur());
  };
}

async function vCadangan() {
  const basi = jaga();
  if (basi()) return; kepala('Cadangan data', { kembali: '#/lainnya' }); navigasi('lainnya');
  if (basi()) return; main().innerHTML = `<div class="card"><h2>Simpan cadangan</h2><p class="hint">Unduh 1 file berisi semua data (tanpa foto). Simpan ke Google Drive atau kirim ke WA sendiri. Lakukan rutin, misalnya tiap minggu.</p>
    <button class="btn full" id="cEkspor">Unduh cadangan</button></div>
    <div class="card"><h2>Pulihkan</h2><p class="hint">Untuk pindah HP. <b>Semua data di HP ini akan diganti</b> isi file.</p><input id="cImpor" type="file" accept=".json,application/json"></div>`;
  $('#cEkspor').onclick = async () => unduh(`laundry-beres-${H.tglKey(kini())}.json`, JSON.stringify(await DB.ekspor()), 'application/json');
  $('#cImpor').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const isi = JSON.parse(await f.text()); if (!confirm('Ganti semua data di HP ini dengan isi cadangan?')) return; const hpLama = HP; await DB.impor(isi); await DB.simpan('atur', hpLama, { catat: false }); await muat(); toast('Data dipulihkan'); location.hash = '#/cucian'; }
    catch (err) { toast(err.message || 'File tidak bisa dibaca'); }
  };
}

async function vTim() {
  const basi = jaga();
  if (basi()) return; kepala('Mode tim (2 HP)', { kembali: '#/lainnya' }); navigasi('lainnya');
  const tim = HP.mode === 'tim';
  if (basi()) return; main().innerHTML = `<div class="card"><h2>${tim ? 'Mode tim aktif' : 'Mode 1 HP'}</h2>
    <p class="hint">${tim ? 'Data dikirim ke HP kedua lewat internet (tiap ada perubahan dan tiap 2 menit). Foto tidak ikut, tetap di HP yang memotret.' : 'Semua data hanya di HP ini, tanpa internet. Nyalakan mode tim kalau owner dan admin memakai 2 HP.'}</p>
    <p>HP ini: <b>${esc(HP.huruf)}</b> (nomor nota ${esc(HP.huruf)}-0001 dst.)</p>
    ${tim ? `<p id="tStatus">${esc(S.status.pesan || 'Belum sinkron')}${S.status.terakhir ? ' · ' + jamID(S.status.terakhir) : ''}</p><button class="btn full" id="tSinkron">Sinkron sekarang</button>`
      : bisa('ubahAturan') ? '<button class="btn full" id="tNyala">Nyalakan mode tim</button>' : '<p class="hint">Hanya owner yang bisa menyalakan mode tim.</p>'}
    <p class="hint" id="tInfo"></p></div>
    <div class="card"><h2>Cara pakai di HP kedua</h2><p class="hint">1. Buka link aktivasi di HP admin, isi nomor pesanan + email yang sama.<br>2. Di layar awal pilih <b>Gabung tim</b>.<br>3. Kalau gagal di WiFi, pakai data seluler (ada WiFi yang memblokir alamat aplikasi).</p></div>`;
  if ($('#tSinkron')) $('#tSinkron').onclick = async () => { $('#tStatus').textContent = 'Menyinkron…'; await S.jalan(HP); (basi() || vTim()); };
  if ($('#tNyala')) $('#tNyala').onclick = async () => {
    $('#tInfo').textContent = 'Menghubungi server…';
    const s = await S.saya(); if (!s || !s.huruf) { $('#tInfo').textContent = 'Tidak tersambung ke server. Coba pakai data seluler.'; return; }
    HP.huruf = HP.huruf || s.huruf; HP.mode = 'tim'; await simpanHP(); DB.setModeTim(() => true); await DB.antreSemua();
    await siapkanTim(); await S.jalan(HP); (basi() || vTim());
  };
}
async function siapkanTim() {
  DB.setModeTim(() => HP.mode === 'tim');
  S.setPadaBerubah(async () => { A = await DB.ambil('atur', 'atur') || A; rute(); });
  sink = S.mulai(() => HP);
}

// ---------- rute ----------
async function rute() {
  if (!A || !HP) return layarMulai();
  if (!U.id) return kunci();
  const h = location.hash.replace(/^#\/?/, '') || 'nota', [r, id] = h.split('/');
  const V = { nota: vNota, cucian: vCucian, tagih: vTagih, kas: vKas, lainnya: vLainnya, pelanggan: vPelanggan, laporan: vLaporan, setoran: vSetoran, riwayat: vRiwayat, karyawan: vKaryawan, atur: vAtur, cadangan: vCadangan, tim: vTim };
  if (r === 'n') return vDetail(id);
  if (r === 'p') return vPelDetail(id);
  scrollTo(0, 0);
  return (V[r] || vNota)();
}
async function muat() { A = await DB.ambil('atur', 'atur'); HP = await DB.ambil('atur', 'hp'); }
addEventListener('hashchange', rute);

(async () => {
  await DB.buka(); await muat();
  if (HP && HP.mode === 'tim') await siapkanTim(); else DB.setModeTim(() => false);
  if (A && A.hapusFoto) F.hapusLama(await notaSemua()).catch(() => {});
  if (A && HP) await kunci(); else await layarMulai();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.APP = { siap: true, DB, H, get HP() { return HP; }, get A() { return A; }, S };
})();
