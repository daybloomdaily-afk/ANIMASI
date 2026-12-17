// Modul bersama halaman alat bonus: buka data aplikasi utama (IndexedDB yang sama).
import * as DB from '../db.js';
import * as H from '../hitung.js';
export { DB, H };
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const angka = el => Number(String(el.value).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')) || 0;
export async function siapkan(judul) {
  document.title = judul + ' · Laundry Beres';
  document.body.insertAdjacentHTML('afterbegin', `<header><a href="../index.html#/alat" aria-label="Kembali">←</a><h1>${esc(judul)}</h1></header>`);
  await DB.buka();
  const A = (await DB.ambil('atur', 'atur')) || { profil: { nama: 'Laundry' }, minKg: 0, pembulatan: 0, biayaExpress: 0, aturanNota: '', biaya: {} };
  const layanan = (await DB.semua('layanan')).sort((a, b) => (a.urut ?? 0) - (b.urut ?? 0));
  return { A, layanan };
}
export function unduhCanvas(cv, nama) {
  cv.toBlob(async b => {
    const f = new File([b], nama, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nama; document.body.appendChild(a); a.click(); a.remove();
  }, 'image/png');
}
