// Render semua video tutorial: node render-tutorial.mjs [slug...]
// Bahan dari ../mini/rekam-tutorial.js (public/tutorial/<slug>/). Hasil: out/tutorial/NN-<slug>.mp4
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import fs from 'fs';
import path from 'path';

const DIR = path.dirname(new URL(import.meta.url).pathname);
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const urut = JSON.parse(fs.readFileSync(path.join(DIR, '../mini/src/urutan.json')));
const RES = ['ganti-merek', 'online', 'pasang-hp'];
const PANDUAN = {mulai: 'R0', nawarin: 'R4'}; // dari ../mini/rekam-panduan.js
const pilih = process.argv.slice(2).length ? process.argv.slice(2) : [...urut, ...RES];
const OUT = path.join(DIR, 'out/tutorial');
fs.mkdirSync(OUT, {recursive: true});

const serveUrl = await bundle({entryPoint: path.join(DIR, 'src/index.ts')});
for (const slug of pilih) {
  const inputProps = JSON.parse(fs.readFileSync(path.join(DIR, 'public/tutorial', slug, 'data.json')));
  const composition = await selectComposition({serveUrl, id: 'Tutorial', inputProps, browserExecutable});
  const no = PANDUAN[slug] || (RES.includes(slug) ? 'R' + (RES.indexOf(slug) + 1) : String(urut.indexOf(slug) + 1).padStart(2, '0'));
  const file = path.join(OUT, `${no}-${slug}.mp4`);
  const t = Date.now();
  await renderMedia({composition, serveUrl, codec: 'h264', outputLocation: file, inputProps, browserExecutable, concurrency: 4, crf: 23});
  console.log('✅', no, slug, Math.round(composition.durationInFrames / 30) + 's', Math.round((Date.now() - t) / 1000) + 's render');
}
