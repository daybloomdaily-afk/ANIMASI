// Penyimpanan Laundry Beres (IndexedDB).
// Store "data": semua catatan, kunci "jenis/id". Store "antre": perubahan yang belum terkirim (mode tim).
// Store "foto": foto cucian (TIDAK pernah disinkron).
const NAMA = 'laundry-beres';
let db = null;
const JENIS = ['nota', 'pelanggan', 'layanan', 'kas', 'karyawan', 'setoran', 'riwayat', 'atur', 'langganan', 'komplain', 'stok', 'absen'];
export const pengguna = { id: null, nama: '', peran: 'owner' };   // diisi app.js setelah PIN
let modeTim = () => false;
export const setModeTim = f => { modeTim = f; };

const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = (store, mode = 'readonly') => db.transaction(store, mode).objectStore(store);

export async function buka() {
  const r = indexedDB.open(NAMA, 1);
  r.onupgradeneeded = () => {
    const d = r.result;
    d.createObjectStore('data').createIndex('jenis', 'jenis');
    d.createObjectStore('antre');
    d.createObjectStore('foto');
  };
  db = await req(r);
}
export const ambil = (jenis, id) => req(tx('data').get(jenis + '/' + id)).then(o => (o && !o.hapus ? o : null));
export async function semua(jenis, { termasukHapus = false } = {}) {
  const arr = await req(tx('data').index('jenis').getAll(jenis));
  return termasukHapus ? arr : arr.filter(o => !o.hapus);
}
export const idBaru = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const salin = o => JSON.parse(JSON.stringify(o));

// Simpan + catat riwayat (sebelum–sesudah) + antre sinkron.
export async function simpan(jenis, obj, { catat = true, dariServer = false } = {}) {
  if (!JENIS.includes(jenis)) throw new Error('jenis tidak dikenal: ' + jenis);
  obj = salin(obj); obj.jenis = jenis; if (!obj.id) obj.id = idBaru();
  const kunci = jenis + '/' + obj.id;
  const lama = await req(tx('data').get(kunci));
  if (!dariServer) { obj.ubah = Date.now(); obj.oleh = pengguna.id; obj.olehNama = pengguna.nama; }
  const t = db.transaction(['data', 'antre'], 'readwrite');
  t.objectStore('data').put(obj, kunci);
  if (!dariServer && modeTim() && !lokal(jenis, obj.id)) t.objectStore('antre').put({ jenis, id: obj.id }, kunci);
  await new Promise((res, rej) => { t.oncomplete = res; t.onerror = () => rej(t.error); });
  if (catat && !dariServer && jenis !== 'riwayat' && jenis !== 'atur') {
    await simpan('riwayat', { id: idBaru(), waktu: Date.now(), siapa: pengguna.nama, jenisData: jenis, idData: obj.id,
      aksi: obj.hapus ? 'hapus' : lama ? 'ubah' : 'baru', sebelum: lama ? ringkas(lama) : null, sesudah: ringkas(obj) }, { catat: false });
  }
  return obj;
}
// atur/hp = data milik HP ini saja (huruf nota, nomor berikut, rev sinkron, mode): tidak pernah dikirim.
export const lokal = (jenis, id) => jenis === 'atur' && id === 'hp';
const ringkas = o => { const c = salin(o); delete c.jenis; delete c.ubah; delete c.oleh; delete c.olehNama; return c; };
export async function hapus(jenis, id) { const o = await ambil(jenis, id); if (o) { o.hapus = 1; await simpan(jenis, o); } }

// antrean sinkron
export const antrean = async () => {
  const keys = await req(tx('antre').getAllKeys());
  const out = [];
  for (const k of keys) { const o = await req(tx('data').get(k)); if (o) out.push(o); }
  return out;
};
export async function hapusAntre(list) { const t = db.transaction('antre', 'readwrite'); for (const o of list) t.objectStore('antre').delete(o.jenis + '/' + o.id); await new Promise(r => { t.oncomplete = r; t.onerror = r; }); }
// Kumpulkan dulu, baru tulis dalam satu transaksi (transaksi IndexedDB tertutup sendiri kalau ada await di tengah).
export async function antreSemua() {
  const semuaO = []; for (const j of JENIS) for (const o of await semua(j, { termasukHapus: true })) if (!lokal(j, o.id)) semuaO.push(o);
  const t = db.transaction('antre', 'readwrite'), s = t.objectStore('antre');
  for (const o of semuaO) s.put({ jenis: o.jenis, id: o.id }, o.jenis + '/' + o.id);
  await new Promise((res, rej) => { t.oncomplete = res; t.onerror = () => rej(t.error); });
}
// Terima dari server: menang kalau lebih baru.
export async function terima(o) {
  if (lokal(o.jenis, o.id)) return false;
  const lama = await req(tx('data').get(o.jenis + '/' + o.id));
  if (lama && (lama.ubah || 0) >= (o.ubah || 0)) return false;
  await simpan(o.jenis, o, { dariServer: true }); return true;
}

// foto
export const fotoSimpan = (id, blob) => req(tx('foto', 'readwrite').put(blob, id));
export const fotoAmbil = id => req(tx('foto').get(id));
export const fotoHapus = id => req(tx('foto', 'readwrite').delete(id));
export const fotoSemuaKunci = () => req(tx('foto').getAllKeys());

// cadangan (tanpa foto)
export async function ekspor() { const out = { app: 'laundry-beres', versi: 1, waktu: Date.now(), data: {} }; for (const j of JENIS) out.data[j] = await semua(j, { termasukHapus: true }); return out; }
export async function impor(isi) {
  if (!isi || isi.app !== 'laundry-beres' || !isi.data) throw new Error('File bukan cadangan Laundry Beres');
  await req(tx('data', 'readwrite').clear());
  const s = tx('data', 'readwrite');
  for (const j of JENIS) for (const o of isi.data[j] || []) s.put(o, j + '/' + o.id);
  await new Promise(r => { s.transaction.oncomplete = r; });
}
