import test from 'node:test';
import assert from 'node:assert/strict';
import { server, hp, mulai, tidakScrollSamping } from './bantu.mjs';

const PORT = 8731;
let srv;
test.before(async () => { srv = await server(PORT); });
test.after(() => srv.kill());

test('T1 kerangka: judul, tanpa scroll samping, SW aktif, jalan offline', async () => {
  const { b, c, p, galat } = await hp(PORT);
  await mulai(p);
  assert.match(await p.title(), /Laundry Beres/);
  assert.ok(await tidakScrollSamping(p));
  await p.reload(); await p.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 10000 });
  await c.setOffline(true);
  await p.reload(); await p.waitForSelector('[data-tab]');
  assert.match(await p.locator('header').innerText(), /Laundry Tes/);
  assert.deepEqual(galat, []);
  await b.close();
});
