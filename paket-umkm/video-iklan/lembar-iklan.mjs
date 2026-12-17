// Lembar kontak: 1 gambar per adegan (di 75% durasinya) untuk cek cepat. node lembar-iklan.mjs [id…]
import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill} from '@remotion/renderer';
import {execSync} from 'child_process';
import fs from 'fs';
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: new URL('./src/index.ts', import.meta.url).pathname});
const ids = process.argv.slice(2).length ? process.argv.slice(2) : ['V1-AturanPakaiHarian', 'V2-DuaPembeli', 'V3-BukuTulis', 'V4-PayungKemarau'];
fs.mkdirSync('out/lembar', {recursive: true});
for (const id of ids) {
  const comp = await selectComposition({serveUrl, id, inputProps: {id}, browserExecutable});
  // hitung ulang batas adegan dari naskah lewat halaman tidak praktis → ambil 8 titik merata + akhir
  const n = 8, files = [];
  const {jadwal, NASKAH} = await import('./out/naskah.mjs');
  const {out} = jadwal(NASKAH.find((x) => x.id === id));
  for (let i = 0; i < out.length; i++) {
    const frame = Math.min(comp.durationInFrames - 1, out[i].from + Math.floor(out[i].dur * .75));
    const output = `out/lembar/${id}-${i}.png`;
    await renderStill({composition: comp, serveUrl, output, frame, inputProps: {id}, scale: .3, browserExecutable});
    files.push(output);
  }
  execSync(`python3 -c "
from PIL import Image;import sys
fs=sys.argv[1:];ims=[Image.open(f) for f in fs];w,h=ims[0].size
c=Image.new('RGB',(w*4+30,h*2+10),'white')
for i,im in enumerate(ims):c.paste(im,((i%4)*(w+10),(i//4)*(h+10)))
c.save('out/lembar/${id}.png')" ${files.join(' ')}`);
  console.log('ok', id);
}
