// Sinkron mode tim (maks 2 HP) lewat Worker /laundry/sinkron → D1.
// Mode 1 HP tidak pernah memanggil fungsi di sini. Server menerima maks 40 baris per kirim (batas query D1 gratis).
const PER_KIRIM = 40;
import * as DB from './db.js';
export const URL_SINKRON = '/laundry/sinkron', URL_SAYA = '/laundry/saya';
export const status = { ok: null, terakhir: 0, pesan: '' };
let berjalan = null, tunda = null, interval = null, padaBerubah = () => {};
export const setPadaBerubah = f => { padaBerubah = f; };

export async function saya() {
  try { const r = await fetch(URL_SAYA, { credentials: 'same-origin' }); if (!r.ok) return null; return await r.json(); } catch { return null; }
}
// Kalau sinkron sedang jalan, tunggu selesai lalu jalan sekali lagi (supaya perubahan terbaru ikut).
export function jalan(hp) {
  if (berjalan) return berjalan.then(() => jalan(hp));
  berjalan = putaran(hp).finally(() => { berjalan = null; });
  return berjalan;
}
// Satu putaran: kirim antrean, terima perubahan sejak rev terakhir.
async function putaran(hp) {
  try {
    let sejak = hp.rev || 0, adaBaru = false;
    for (let putaran = 0; putaran < 50; putaran++) {
      const kirim = (await DB.antrean()).slice(0, PER_KIRIM);
      const r = await fetch(URL_SINKRON, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sejak, kirim: kirim.map(o => ({ jenis: o.jenis, id: o.id, data: o, ubah: o.ubah || 0, hapus: o.hapus ? 1 : 0 })) }) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      await DB.hapusAntre(kirim);
      for (const t of j.terima || []) if (await DB.terima({ ...t.data, ubah: t.ubah, hapus: t.hapus ? 1 : 0 })) adaBaru = true;
      // nota berhuruf HP ini yang sudah ada di server (mis. aplikasi dipasang ulang): lanjutkan nomornya, jangan mulai dari 1 lagi
      for (const t of j.terima || []) { const m = t.jenis === 'nota' && /^([A-Z]+)-(\d+)$/.exec(t.data.no || ''); if (m && m[1] === hp.huruf) hp.nomorBerikut = Math.max(hp.nomorBerikut || 1, Number(m[2]) + 1); }
      sejak = j.rev; hp.rev = j.rev;
      if (!j.lagi && kirim.length < PER_KIRIM) break;
    }
    await DB.simpan('atur', hp, { dariServer: true });
    Object.assign(status, { ok: true, terakhir: Date.now(), pesan: 'Tersinkron' });
    if (adaBaru) padaBerubah();
  } catch (e) {
    Object.assign(status, { ok: false, pesan: 'Belum tersinkron — coba pakai data seluler' });
  }
  return status;
}
export function mulai(getHp) {
  const go = () => jalan(getHp());
  go();
  clearInterval(interval); interval = setInterval(go, 120000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') go(); });
  addEventListener('online', go);
  return { berubah() { clearTimeout(tunda); tunda = setTimeout(go, 5000); } };
}
