import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

export type Kotak = {x: number; y: number; w: number; h: number} | null;
export type Frame = {img: string; langkah: number; kotak: Kotak; jenis: 'ketuk' | 'hasil' | 'sorot' | 'layar'};
export type DataTutorial = {slug: string; judul: string; ringkas: string; warna: string; ubin: string; bantu: string[]; frames: Frame[]; penutup?: string};

export const FPS = 30;
const INTRO = 75, OUTRO = 90;
const LAMA: Record<Frame['jenis'], number> = {ketuk: 60, hasil: 75, sorot: 90, layar: 90};
const MIN_LANGKAH = 135; // tiap langkah tampil minimal 4,5 detik supaya teks sempat dibaca

// susun jadwal: tiap gambar dapat [mulai, lama]; langkah pendek diperpanjang di gambar terakhirnya
export const jadwal = (d: DataTutorial) => {
  const out: {f: Frame; from: number; dur: number}[] = [];
  let t = INTRO;
  for (let l = 0; l < d.bantu.length; l++) {
    const fs = d.frames.filter((f) => f.langkah === l);
    const durs = fs.map((f) => LAMA[f.jenis]);
    const total = durs.reduce((a, b) => a + b, 0);
    if (fs.length && total < MIN_LANGKAH) durs[durs.length - 1] += MIN_LANGKAH - total;
    fs.forEach((f, i) => {out.push({f, from: t, dur: durs[i]}); t += durs[i];});
  }
  return {out, total: t + OUTRO, akhirLangkah: t};
};

// layar HP 390×844 (gambar 2x) ditampilkan di bingkai
const HP_W = 600, HP_H = HP_W * 844 / 390, SKALA = HP_W / 390;
const font = 'Inter, sans-serif';

const Tebal: React.FC<{teks: string; warna: string}> = ({teks, warna}) => (
  <>{teks.split('**').map((s, i) => i % 2 ? <span key={i} style={{background: warna, color: '#fff', padding: '0 12px', borderRadius: 12, whiteSpace: 'nowrap', boxDecorationBreak: 'clone'}}>{s}</span> : <span key={i}>{s}</span>)}</>
);

const Ubin: React.FC<{html: string; size: number}> = ({html, size}) => {
  const m = html.match(/--u1:([^;]+);--u2:([^"]+)"/);
  const svg = (html.match(/<svg[\s\S]*<\/svg>/) || [''])[0].replace(/<svg /, `<svg width="${size * .55}" height="${size * .55}" `);
  return <div style={{width: size, height: size, borderRadius: size * .3, display: 'grid', placeItems: 'center', color: '#fff',
    background: `linear-gradient(140deg,${m?.[1] || '#0f766e'},${m?.[2] || '#14b8a6'})`, boxShadow: `0 ${size * .15}px ${size * .35}px -${size * .1}px ${m?.[1] || '#000'}`}}
    dangerouslySetInnerHTML={{__html: svg}} />;
};

const Gambar: React.FC<{d: DataTutorial; f: Frame; dur: number; masuk: boolean}> = ({d, f, dur, masuk}) => {
  const fr = useCurrentFrame();
  const op = masuk ? interpolate(fr, [0, 8], [0, 1], {extrapolateRight: 'clamp'}) : 1;
  const k = f.kotak;
  // jari: datang, ketuk (mengecil), riak
  const jariMasuk = interpolate(fr, [4, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const tekan = interpolate(fr, [26, 32, 40], [1, .8, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const riak = interpolate(fr, [30, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sorot = interpolate(fr, [6, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const denyut = 1 + .04 * Math.sin(fr / 6);
  return (
    <AbsoluteFill style={{opacity: op}}>
      <Img src={staticFile(`tutorial/${d.slug}/${f.img}`)} style={{width: HP_W, height: HP_H, objectFit: 'cover', objectPosition: 'top'}} />
      {k && f.jenis === 'sorot' && (
        <div style={{position: 'absolute', left: k.x * SKALA - 10, top: k.y * SKALA - 10, width: k.w * SKALA + 20, height: k.h * SKALA + 20, borderRadius: 22,
          boxShadow: `0 0 0 4000px rgba(10,12,20,${.55 * sorot}), 0 0 0 ${6 * sorot}px ${d.warna}`, transform: `scale(${denyut})`}} />
      )}
      {k && f.jenis === 'ketuk' && (<>
        <div style={{position: 'absolute', left: k.x * SKALA - 8, top: k.y * SKALA - 8, width: k.w * SKALA + 16, height: k.h * SKALA + 16, borderRadius: 20,
          border: `6px solid ${d.warna}`, opacity: sorot, transform: `scale(${denyut})`}} />
        <div style={{position: 'absolute', left: (k.x + k.w / 2) * SKALA - 60, top: (k.y + k.h / 2) * SKALA - 60, width: 120, height: 120, borderRadius: 99,
          border: `6px solid ${d.warna}`, opacity: (1 - riak) * (riak > 0 ? 1 : 0), transform: `scale(${.4 + riak * 1.4})`}} />
        <div style={{position: 'absolute', left: (k.x + k.w / 2) * SKALA - 36, top: (k.y + k.h / 2) * SKALA - 36 + (1 - jariMasuk) * 260, width: 72, height: 72, borderRadius: 99,
          background: 'rgba(255,255,255,.55)', border: '5px solid rgba(20,20,30,.75)', boxShadow: '0 8px 24px rgba(0,0,0,.35)', opacity: jariMasuk, transform: `scale(${tekan})`}} />
      </>)}
    </AbsoluteFill>
  );
};

export const Tutorial: React.FC<DataTutorial> = (d) => {
  const fr = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const {out, akhirLangkah} = jadwal(d);
  const aktif = out.find((o) => fr >= o.from && fr < o.from + o.dur);
  const langkah = aktif ? aktif.f.langkah : fr < INTRO ? -1 : d.bantu.length;
  const mulaiLangkah = out.find((o) => o.f.langkah === langkah)?.from ?? 0;
  const capIn = spring({frame: fr - mulaiLangkah, fps, config: {damping: 16}});
  // HP: naik saat intro selesai, turun saat outro
  const hpY = interpolate(fr, [INTRO - 20, INTRO, akhirLangkah, akhirLangkah + 18], [1400, 0, 0, 1400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const introOp = interpolate(fr, [0, 12, INTRO - 18, INTRO - 4], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
  const outroOp = interpolate(fr, [akhirLangkah + 6, akhirLangkah + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const volume = interpolate(fr, [0, 15, durationInFrames - 40, durationInFrames - 1], [0, .55, .55, 0], {extrapolateRight: 'clamp'});
  const n = d.bantu.length;

  return (
    <AbsoluteFill style={{fontFamily: font, background: `radial-gradient(1200px 900px at 50% 20%, ${d.warna}55, transparent 70%), linear-gradient(180deg,#0e1118,#151a26)`, color: '#fff'}}>
      <Audio src={staticFile('latar.mp3')} volume={volume} loop />

      {/* INTRO */}
      {fr < INTRO && (
        <AbsoluteFill style={{opacity: introOp, justifyContent: 'center', alignItems: 'center', padding: 90, textAlign: 'center', gap: 40}}>
          <div style={{transform: `scale(${spring({frame: fr, fps, config: {damping: 12}})})`}}><Ubin html={d.ubin} size={220} /></div>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: 6, color: '#cbd5e1'}}>CARA PAKAI</div>
          <div style={{fontSize: 96, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2}}>{d.judul}</div>
          <div style={{fontSize: 42, lineHeight: 1.4, color: '#cbd5e1', maxWidth: 880}}>{d.ringkas}</div>
        </AbsoluteFill>
      )}

      {/* TEKS LANGKAH */}
      {langkah >= 0 && langkah < n && (
        <div style={{position: 'absolute', top: 90, left: 70, right: 70, transform: `translateY(${(1 - capIn) * -40}px)`, opacity: capIn}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: 26}}>
            <Ubin html={d.ubin} size={76} />
            <div style={{fontSize: 38, fontWeight: 700, color: '#cbd5e1'}}>{d.judul}</div>
            <div style={{marginLeft: 'auto', fontSize: 36, fontWeight: 800, background: d.warna, padding: '10px 26px', borderRadius: 99}}>{langkah + 1}/{n}</div>
          </div>
          <div style={{fontSize: 50, fontWeight: 700, lineHeight: 1.32, letterSpacing: -.5}}><Tebal teks={d.bantu[langkah]} warna={d.warna} /></div>
        </div>
      )}

      {/* HP */}
      <div style={{position: 'absolute', left: (1080 - HP_W) / 2 - 18, bottom: 40, width: HP_W + 36, height: HP_H + 36, borderRadius: 78, background: '#05060a',
        padding: 18, boxShadow: '0 40px 90px rgba(0,0,0,.6), 0 0 0 3px #2a3142', transform: `translateY(${hpY}px)`}}>
        <div style={{position: 'relative', width: HP_W, height: HP_H, borderRadius: 60, overflow: 'hidden', background: '#fff'}}>
          {out.map((o, i) => (
            <Sequence key={i} from={o.from} durationInFrames={o.dur + (i < out.length - 1 ? 10 : 20)} layout="none">
              <Gambar d={d} f={o.f} dur={o.dur} masuk={i > 0 && o.f.jenis !== 'ketuk'} />
            </Sequence>
          ))}
        </div>
      </div>

      {/* OUTRO */}
      {fr >= akhirLangkah && (
        <AbsoluteFill style={{opacity: outroOp, justifyContent: 'center', alignItems: 'center', padding: 90, textAlign: 'center', gap: 36}}>
          <Ubin html={d.ubin} size={180} />
          <div style={{fontSize: 92, fontWeight: 800, letterSpacing: -2}}>Selesai! 🎉</div>
          <div style={{fontSize: 46, lineHeight: 1.4, color: '#e2e8f0', maxWidth: 900}}>{d.penutup ? <Tebal teks={d.penutup} warna={d.warna} /> : <>Masih bingung? Ketuk tombol <b style={{background: d.warna, padding: '0 14px', borderRadius: 12}}>?</b> di aplikasi untuk melihat cara pakai kapan saja.</>}</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
