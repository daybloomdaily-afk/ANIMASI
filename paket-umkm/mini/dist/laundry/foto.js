// Foto cucian: dikompres ±100 KB, disimpan di HP saja (tidak ikut sinkron).
import * as DB from './db.js';
export const BATAS = 100 * 1024;
const muat = file => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
export async function kompres(file, { lebarMaks = 1000, batas = BATAS } = {}) {
  const img = await muat(file);
  let w = img.naturalWidth, h = img.naturalHeight;
  if (w > lebarMaks) { h = Math.round(h * lebarMaks / w); w = lebarMaks; }
  const cv = document.createElement('canvas');
  let blob, q = 0.8;
  for (let i = 0; i < 8; i++) {
    cv.width = w; cv.height = h; cv.getContext('2d').drawImage(img, 0, 0, w, h);
    blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', q));
    if (blob.size <= batas) break;
    if (q > 0.45) q -= 0.15; else { w = Math.round(w * 0.8); h = Math.round(h * 0.8); }
  }
  URL.revokeObjectURL(img.src);
  return blob;
}
// Simpan; kalau memori penuh kembalikan null (nota tetap tersimpan).
export async function simpan(file) {
  try { const b = await kompres(file); const id = DB.idBaru(); await DB.fotoSimpan(id, b); return id; }
  catch (e) { console.warn('foto gagal', e); return null; }
}
// Hapus foto nota yang sudah diambil > hari.
export async function hapusLama(notaList, hari = 30, kini = Date.now()) {
  let n = 0;
  for (const nota of notaList) {
    if (nota.status !== 'Diambil' || !nota.diambilPada || kini - nota.diambilPada < hari * 86400000) continue;
    const ids = [...(nota.fotoTerima || []), ...(nota.fotoSerah || [])];
    if (!ids.length) continue;
    for (const id of ids) { await DB.fotoHapus(id); n++; }
    nota.fotoTerima = []; nota.fotoSerah = []; nota.fotoDihapus = true;
    await DB.simpan('nota', nota, { catat: false });
  }
  return n;
}
export async function ukuranTotal() { let t = 0; for (const k of await DB.fotoSemuaKunci()) { const b = await DB.fotoAmbil(k); t += b ? b.size : 0; } return t; }
