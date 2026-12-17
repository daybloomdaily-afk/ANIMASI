// Sinkron mode tim (maks 2 HP) lewat Worker /laundry/sinkron → D1.
// Mode 1 HP tidak pernah memanggil fungsi di sini.
import * as DB from './db.js';
export const URL_SINKRON = '/laundry/sinkron', URL_SAYA = '/laundry/saya';
export const status = { ok: null, terakhir: 0, pesan: '' };
let lagi = false, tunda = null, interval = null, padaBerubah = () => {};
export const setPadaBerubah = f => { padaBerubah = f; };

export async function saya() {
  try { const r = await fetch(URL_SAYA, { credentials: 'same-origin' }); if (!r.ok) return null; return await r.json(); } catch { return null; }
}
// Satu putaran: kirim antrean, terima perubahan sejak rev terakhir.
export async function jalan(hp) {
  if (lagi) return status; lagi = true;
  try {
    let sejak = hp.rev || 0, adaBaru = false;
    for (let putaran = 0; putaran < 20; putaran++) {
      const kirim = (await DB.antrean()).slice(0, 200);
      const r = await fetch(URL_SINKRON, { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sejak, kirim: kirim.map(o => ({ jenis: o.jenis, id: o.id, data: o, ubah: o.ubah || 0, hapus: o.hapus ? 1 : 0 })) }) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      await DB.hapusAntre(kirim);
      for (const t of j.terima || []) if (await DB.terima({ ...t.data, ubah: t.ubah, hapus: t.hapus ? 1 : 0 })) adaBaru = true;
      sejak = j.rev; hp.rev = j.rev;
      if (!j.lagi && kirim.length < 200) break;
    }
    await DB.simpan('atur', hp, { dariServer: true });
    Object.assign(status, { ok: true, terakhir: Date.now(), pesan: 'Tersinkron' });
    if (adaBaru) padaBerubah();
  } catch (e) {
    Object.assign(status, { ok: false, pesan: 'Belum tersinkron — coba pakai data seluler' });
  } finally { lagi = false; }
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
