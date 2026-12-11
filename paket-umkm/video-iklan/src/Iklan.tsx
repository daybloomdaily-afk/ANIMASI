import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {NASKAH, Naskah, jadwal, FPS} from './naskah';
import IKON from './ikon.json';

const OR = '#fb923c', MERAH = '#ef4444', HIJAU = '#22c55e';
const font = 'Inter, "Noto Color Emoji", sans-serif', fontD = '"Inter Display", Inter, "Noto Color Emoji", sans-serif';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const sp = (f: number, delay = 0, damping = 13) => spring({frame: f - delay, fps: FPS, config: {damping}});
const ik = (slug: string) => IKON.find((i) => i.slug === slug)!;
const HARIAN = ['kasir', 'stok', 'nota', 'utang', 'buku-kas', 'laundry', 'kos', 'servis'];

const LABEL: Record<string, string> = {kasir: 'Kasir', stok: 'Stok', nota: 'Nota', utang: 'Utang', 'buku-kas': 'Buku Kas', laundry: 'Laundry', kos: 'Kos', servis: 'Servis'};
type P = {f: number; d: number; terang: boolean};

// ---------- komponen dasar ----------
const Sorot: React.FC<{t: string; warna?: string}> = ({t, warna = OR}) => (
  <>{t.split('**').map((s, i) => i % 2 ? <span key={i} style={{color: warna}}>{s}</span> : <span key={i}>{s}</span>)}</>
);

const Ikon: React.FC<{slug: string; size: number; label?: boolean; abu?: boolean}> = ({slug, size, label, abu}) => {
  const i = ik(slug);
  const svg = i.svg.replace(/<svg /, `<svg width="${size * .55}" height="${size * .55}" `);
  return <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, filter: abu ? 'grayscale(1) opacity(.45)' : undefined}}>
    <div style={{width: size, height: size, borderRadius: size * .28, display: 'grid', placeItems: 'center', color: '#fff',
      background: `linear-gradient(140deg,${i.u1},${i.u2})`, boxShadow: `0 ${size * .12}px ${size * .3}px -${size * .1}px ${i.u1}`}}
      dangerouslySetInnerHTML={{__html: svg}} />
    {label && <div style={{fontSize: size * .26, fontWeight: 800, color: 'inherit', whiteSpace: 'nowrap'}}>{LABEL[slug] ?? i.judul.split(/ [&(]/)[0]}</div>}
  </div>;
};

const HP: React.FC<{src: string; w?: number; rot?: number; style?: React.CSSProperties}> = ({src, w = 380, rot = 0, style}) => (
  <div style={{width: w, height: w * 2.05, borderRadius: w * .12, background: '#05060a', padding: w * .035, boxShadow: '0 30px 80px rgba(0,0,0,.55), 0 0 0 3px #2a3142', transform: `rotate(${rot}deg)`, ...style}}>
    <div style={{width: '100%', height: '100%', borderRadius: w * .09, overflow: 'hidden', background: '#fff'}}>
      <Img src={staticFile(`iklan/${src}`)} style={{width: '100%', display: 'block'}} />
    </div>
  </div>
);

const Judul: React.FC<{f: number; t: string; size?: number; delay?: number; warna?: string; style?: React.CSSProperties}> = ({f, t, size = 110, delay = 0, warna, style}) => {
  const s = sp(f, delay, 12);
  return <div style={{fontFamily: fontD, fontWeight: 900, fontSize: size, lineHeight: .98, letterSpacing: -2, textTransform: 'uppercase', textAlign: 'center',
    transform: `scale(${.6 + .4 * s})`, opacity: s, color: warna, ...style}}><Sorot t={t} /></div>;
};

const Muncul: React.FC<{f: number; delay?: number; dari?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({f, delay = 0, dari = 60, children, style}) => {
  const s = sp(f, delay);
  return <div style={{opacity: s, transform: `translateY(${(1 - s) * dari}px) scale(${.85 + .15 * s})`, ...style}}>{children}</div>;
};

const Area: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 200, height: 960, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, ...style}}>{children}</div>
);

const Gelembung: React.FC<{f: number; t: string; delay: number; kanan?: boolean}> = ({f, t, delay, kanan}) => (
  <Muncul f={f} delay={delay} dari={40} style={{alignSelf: kanan ? 'flex-end' : 'flex-start', display: 'flex', gap: 18, alignItems: 'flex-start', flexDirection: kanan ? 'row-reverse' : 'row'}}>
    <div style={{width: 72, height: 72, borderRadius: 99, background: '#64748b', display: 'grid', placeItems: 'center', fontSize: 40}}>👤</div>
    <div style={{background: '#fff', color: '#111827', borderRadius: 30, padding: '22px 32px', fontSize: 44, fontWeight: 600, maxWidth: 720, boxShadow: '0 10px 30px rgba(0,0,0,.3)'}}>{t}</div>
  </Muncul>
);

const Grid: React.FC<{f: number; n: number; kolom?: number; size?: number; delay?: number; label?: boolean}> = ({f, n, kolom = 6, size = 120, delay = 0, label}) => {
  const urut = [...HARIAN, ...IKON.map((i) => i.slug).filter((s) => !HARIAN.includes(s))].slice(0, n);
  return <div style={{display: 'grid', gridTemplateColumns: `repeat(${kolom}, ${size}px)`, gap: label ? 26 : 18, justifyContent: 'center'}}>
    {urut.map((s, i) => {const k = sp(f, delay + i * 1.5, 11); return <div key={s} style={{transform: `scale(${k})`, opacity: k}}><Ikon slug={s} size={size} label={label} /></div>;})}
  </div>;
};

const Hitung: React.FC<{f: number; ke: number; delay?: number; lama?: number}> = ({f, ke, delay = 0, lama = 40}) =>
  <>{Math.round(interpolate(f, [delay, delay + lama], [0, ke], {...cl, easing: Easing.out(Easing.cubic)}))}</>;

const Cap: React.FC<{f: number; d: number; t: string}> = ({f, d, t}) => {
  if (!t) return null;
  // kata muncul bertahap mengikuti perkiraan suara
  const kata = t.split(' ');
  const tampil = Math.ceil(interpolate(f, [2, d * .8], [0, kata.length], cl));
  let tebal = false;
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1210, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: 'rgba(8,12,22,.88)', borderRadius: 28, padding: '24px 34px', fontSize: 54, fontWeight: 800, lineHeight: 1.22, color: '#fff', textAlign: 'center', letterSpacing: -.5}}>
      {kata.map((w, i) => {
        const mulai = w.startsWith('**'); if (mulai) tebal = true;
        const on = tebal; if (w.replace(/[.,!?…:]+$/, '').endsWith('**')) tebal = false;
        return <span key={i} style={{color: on ? OR : '#fff', opacity: i < tampil ? 1 : .18}}>{w.replace(/\*\*/g, '')}{' '}</span>;
      })}
    </div>
  </div>;
};

const Merek: React.FC<{terang: boolean}> = ({terang}) => (
  <div style={{position: 'absolute', top: 70, left: 60, display: 'flex', alignItems: 'center', gap: 14, fontSize: 32, fontWeight: 800, color: terang ? '#0f172a' : '#fff', opacity: .9}}>
    <Img src={staticFile('iklan/logo.png')} style={{width: 56, height: 56, borderRadius: 12}} />Usaha Digital
  </div>
);

const Silang: React.FC<{f: number; delay: number; children: React.ReactNode}> = ({f, delay, children}) => {
  const g = interpolate(f, [delay, delay + 10], [0, 1], cl);
  return <div style={{position: 'relative', display: 'inline-block'}}>{children}
    <div style={{position: 'absolute', left: -20, top: '50%', height: 18, width: `calc(${g * 100}% + ${g * 40}px)`, background: MERAH, borderRadius: 9, transform: 'rotate(-4deg)'}} /></div>;
};

const Centang: React.FC<{f: number; delay: number; t: string; ok?: boolean; warna?: string}> = ({f, delay, t, ok = true, warna}) => (
  <Muncul f={f} delay={delay} dari={30} style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 54, fontWeight: 800, color: warna}}>
    <div style={{width: 70, height: 70, borderRadius: 99, background: ok ? HIJAU : MERAH, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 44}}>{ok ? '✓' : '✕'}</div>{t}
  </Muncul>
);

const SebelumSesudah: React.FC<{f: number}> = ({f}) => {
  const ganti = interpolate(f, [24, 36], [0, 1], cl);
  return <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
    <Muncul f={f}><div style={{textAlign: 'center', fontSize: 34, fontWeight: 800, marginBottom: 16, opacity: .7}}>Sebelum</div><HP src="sebelum.png" w={330} rot={-4} style={{filter: `grayscale(${ganti * .8})`}} /></Muncul>
    <div style={{fontSize: 80, color: OR, opacity: ganti, transform: `translateX(${(1 - ganti) * -30}px)`}}>➜</div>
    <Muncul f={f} delay={26}><div style={{textAlign: 'center', fontSize: 34, fontWeight: 800, marginBottom: 16, color: OR}}>Merekmu ✨</div><HP src="sesudah-depan.png" w={330} rot={4} style={{boxShadow: `0 30px 80px rgba(0,0,0,.55), 0 0 0 4px ${OR}`}} /></Muncul>
  </div>;
};

const HARI = [['07.00', 'Stok', 'hari-stok.png'], ['12.00', 'Kasir', 'hari-kasir.png'], ['16.00', 'Utang', 'hari-utang.png'], ['21.00', 'Buku Kas', 'hari-kas.png']];
const SehariHP: React.FC<{f: number; d: number}> = ({f, d}) => {
  const k = Math.min(3, Math.floor(interpolate(f, [8, d - 10], [0, 4], cl)));
  return <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
    <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
      {HARI.map(([jam, nama], i) => <div key={jam} style={{display: 'flex', gap: 20, alignItems: 'center', fontSize: 50, fontWeight: 800, opacity: i <= k ? 1 : .25, transform: `scale(${i === k ? 1.08 : 1})`, transformOrigin: 'left'}}>
        <span style={{fontFamily: 'JetBrains Mono', color: OR, fontSize: 42}}>{jam}</span>{nama}</div>)}
    </div>
    <div style={{position: 'relative'}}>
      {HARI.map(([jam, , src], i) => <div key={jam} style={{position: i ? 'absolute' : 'relative', top: 0, left: 0, opacity: i <= k ? 1 : 0, transform: `translateY(${i === k ? (1 - sp(f, 8 + i * ((d - 18) / 4))) * 40 : 0}px)`}}><HP src={src} w={360} /></div>)}
    </div>
  </div>;
};

const CTA: React.FC<P> = ({f, terang}) => {
  const denyut = 1 + .04 * Math.sin(f / 5);
  const coret = interpolate(f, [18, 28], [0, 1], cl);
  return <Area style={{top: 160, height: 1300, gap: 34}}>
    <Muncul f={f}><Img src={staticFile('iklan/logo.png')} style={{width: 150, height: 150, borderRadius: 32}} /></Muncul>
    <Judul f={f} delay={4} size={92} t="45 Aplikasi UMKM **siap jual** atas namamu" style={{maxWidth: 960}} />
    <Muncul f={f} delay={12} style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
      <span style={{position: 'relative', fontSize: 64, fontWeight: 800, opacity: .55}}>Rp199rb<span style={{position: 'absolute', left: -8, top: '52%', height: 8, width: `${coret * 110}%`, background: MERAH, borderRadius: 4}} /></span>
      <span style={{fontFamily: fontD, fontSize: 150, fontWeight: 900, color: OR, letterSpacing: -4}}>Rp99rb</span>
    </Muncul>
    <Muncul f={f} delay={18} style={{fontSize: 40, fontWeight: 700, opacity: .8}}>sekali bayar · tanpa biaya bulanan · s.d. 31 Des</Muncul>
    <Muncul f={f} delay={24}><div style={{marginTop: 20, background: OR, color: '#1a0d05', borderRadius: 999, padding: '34px 80px', fontFamily: fontD, fontWeight: 900, fontSize: 70, transform: `scale(${denyut})`, boxShadow: `0 0 0 ${10 + 8 * Math.sin(f / 5)}px ${OR}33`}}>Pesan Sekarang 👉</div></Muncul>
    <Muncul f={f} delay={30} style={{fontSize: 36, fontWeight: 700, opacity: .7, color: terang ? '#334155' : '#cbd5e1'}}>Lihat daftar lengkap 45 aplikasinya</Muncul>
  </Area>;
};

// ---------- adegan per video (urutan = baris naskah) ----------
const ADEGAN: Record<string, React.FC<P>[]> = {
  'V1-AturanPakaiHarian': [
    ({f}) => <Area style={{padding: '0 60px', gap: 30, alignItems: 'stretch'}}>
      <Muncul f={f} style={{fontSize: 36, fontWeight: 800, color: '#94a3b8', textAlign: 'center'}}>💬 Komentar di iklan paket aplikasi</Muncul>
      <Gelembung f={f} delay={6} t="Isinya apa aja kak?" />
      <Gelembung f={f} delay={16} t="Ada biaya bulanan nggak?" kanan />
      <Gelembung f={f} delay={26} t="Cara pakainya gimana? 🤔" />
      <Gelembung f={f} delay={36} t="Udah beli, nggak kepake 😩" kanan />
    </Area>,
    ({f}) => {const cap = sp(f, 16, 9); return <Area>
      <div style={{position: 'relative'}}><Grid f={f} n={18} kolom={6} size={110} />
        <div style={{position: 'absolute', inset: 0, background: 'rgba(5,11,22,.55)', opacity: interpolate(f, [12, 20], [0, 1], cl)}} />
        <div style={{position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) rotate(-10deg) scale(${2.2 - 1.2 * cap})`, opacity: cap, border: `12px solid ${MERAH}`, color: MERAH, borderRadius: 24, padding: '14px 40px', fontFamily: fontD, fontWeight: 900, fontSize: 110, whiteSpace: 'nowrap', background: 'rgba(5,11,22,.6)'}}>NGGAK KEPAKE</div>
      </div></Area>;},
    ({f}) => <Area>
      <Muncul f={f} style={{fontSize: 44, fontWeight: 800, color: '#94a3b8'}}>Masalahnya BUKAN…</Muncul>
      <Muncul f={f} delay={6}><Silang f={f} delay={22}><div style={{fontFamily: fontD, fontWeight: 900, fontSize: 200, letterSpacing: -6}}>100+</div></Silang></Muncul>
      <Muncul f={f} delay={10} style={{fontSize: 70, fontWeight: 900}}>aplikasi di 1 paket</Muncul>
    </Area>,
    ({f, d}) => {const geser = interpolate(f, [14, d * .7], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)}); const hilang = interpolate(f, [d * .65, d * .75], [1, 0], cl);
      return <Area style={{gap: 30}}>
        <Muncul f={f} style={{fontSize: 52, fontWeight: 800, background: '#1e293b', padding: '14px 34px', borderRadius: 99}}>Dibuka: <span style={{color: OR}}>1x</span></Muncul>
        <div style={{position: 'relative', width: 800, height: 600}}>
          <div style={{position: 'absolute', left: 60 + geser * 470, top: 40 + geser * 300 - Math.sin(geser * Math.PI) * 200, transform: `scale(${1 - geser * .5}) rotate(${geser * 40}deg)`, opacity: hilang}}><Ikon slug="prompt-ai" size={200} /></div>
          <div style={{position: 'absolute', right: 40, bottom: 10, fontSize: 220, transform: `scale(${1 + .15 * Math.max(0, 1 - Math.abs(f - d * .72) / 6)})`}}>🗑️</div>
        </div></Area>;},
    ({f, d}) => <Area><SehariHP f={f} d={d} /></Area>,
    ({f}) => <Area style={{gap: 50}}>
      <Muncul f={f} style={{background: OR, color: '#1a0d05', fontFamily: fontD, fontWeight: 900, fontSize: 76, padding: '18px 44px', borderRadius: 24, textTransform: 'uppercase'}}>Aturan Pakai Harian</Muncul>
      <Grid f={f} n={30} kolom={6} size={110} delay={8} />
      <Muncul f={f} delay={20} style={{fontFamily: fontD, fontSize: 90, fontWeight: 900}}><span style={{color: OR}}><Hitung f={f} ke={45} delay={10} /></span> aplikasi harian</Muncul>
    </Area>,
    ({f}) => <Area><SebelumSesudah f={f} /></Area>,
    CTA,
  ],
  'V2-DuaPembeli': [
    ({f}) => <Area style={{flexDirection: 'row', gap: 120}}>
      {['A', 'B'].map((x, i) => <Muncul key={x} f={f} delay={i * 8} style={{textAlign: 'center'}}>
        <div style={{fontSize: 260}}>🧑‍💻</div><div style={{fontSize: 110, marginTop: -40}}>📦</div>
        <div style={{marginTop: 20, fontFamily: fontD, fontSize: 70, fontWeight: 900, background: i ? OR : '#475569', color: i ? '#1a0d05' : '#fff', borderRadius: 20, padding: '6px 40px'}}>{i ? 'Orang B' : 'Orang A'}</div>
      </Muncul>)}
    </Area>,
    ({f}) => <Area>
      <Muncul f={f} style={{fontFamily: fontD, fontSize: 64, fontWeight: 900, background: '#475569', borderRadius: 18, padding: '6px 36px'}}>Orang A · 100+ tools</Muncul>
      <div style={{position: 'relative', width: 900, height: 620}}>
        {IKON.slice(0, 22).map((x, i) => {const s = sp(f, i, 10); const a = i * 2.4; return <div key={x.slug} style={{position: 'absolute', left: 390 + Math.cos(a) * (120 + i * 14) + Math.sin(f / 10 + i) * 8, top: 250 + Math.sin(a) * (90 + i * 10), transform: `scale(${s}) rotate(${Math.sin(i) * 25}deg)`, opacity: s}}><Ikon slug={x.slug} size={100} abu /></div>;})}
        <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 240, fontWeight: 900, color: '#94a3b8', opacity: sp(f, 26), transform: `rotate(${Math.sin(f / 6) * 6}deg)`}}>???</div>
      </div></Area>,
    ({f}) => <Area>
      <Muncul f={f} style={{fontFamily: fontD, fontSize: 64, fontWeight: 900, background: OR, color: '#1a0d05', borderRadius: 18, padding: '6px 36px'}}>Orang B · aplikasi harian</Muncul>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 260px)', gap: 50, color: '#fff'}}>
        {['kasir', 'stok', 'nota', 'utang'].map((s, i) => <Muncul key={s} f={f} delay={6 + i * 6}><Ikon slug={s} size={200} label /></Muncul>)}
      </div></Area>,
    ({f}) => <Area style={{padding: '0 60px', alignItems: 'stretch', gap: 40}}>
      <Muncul f={f} style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: '#94a3b8'}}>🏪 Ke warung sebelah…</Muncul>
      <Muncul f={f} delay={8} style={{alignSelf: 'flex-end', background: '#dcf8c6', color: '#0f172a', borderRadius: '36px 36px 6px 36px', padding: '34px 44px', fontSize: 58, fontWeight: 700, maxWidth: 860, lineHeight: 1.25, boxShadow: '0 12px 30px rgba(0,0,0,.35)'}}>
        "Bu, ini buat catat jualan & <b>utang pelanggan</b>, tiap hari. Di HP aja." 📱</Muncul>
      <Muncul f={f} delay={20} style={{alignSelf: 'center'}}><HP src="hari-utang.png" w={300} rot={-3} /></Muncul>
    </Area>,
    ({f}) => <Area>
      <Muncul f={f}><HP src="hari-kasir.png" w={360} /></Muncul>
      <Muncul f={f} delay={10} style={{position: 'absolute', top: 120, right: 130, fontSize: 150}}>💡</Muncul>
      <Muncul f={f} delay={16} style={{position: 'absolute', bottom: 60, background: HIJAU, color: '#fff', fontFamily: fontD, fontWeight: 900, fontSize: 64, padding: '14px 40px', borderRadius: 99}}>✓ Langsung kebayang</Muncul>
    </Area>,
    ({f}) => <Area style={{flexDirection: 'row', gap: 40, alignItems: 'stretch', padding: '120px 60px'}}>
      {[0, 1].map((i) => <Muncul key={i} f={f} delay={i * 12} style={{flex: 1, borderRadius: 40, padding: 40, background: i ? `${OR}22` : '#1e293b', border: `4px solid ${i ? OR : '#475569'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, textAlign: 'center'}}>
        <div style={{fontFamily: fontD, fontSize: 60, fontWeight: 900}}>{i ? 'Orang B' : 'Orang A'}</div>
        <div style={{fontSize: 160}}>{i ? '✅' : '❌'}</div>
        <div style={{fontSize: 52, fontWeight: 800, lineHeight: 1.2}}>{i ? 'Dipakai tiap hari' : 'Banyak, tapi bingung buat apa'}</div>
      </Muncul>)}
    </Area>,
    ({f}) => <Area style={{gap: 50}}>
      <Grid f={f} n={24} kolom={6} size={110} />
      <Muncul f={f} delay={20} style={{fontFamily: fontD, fontSize: 96, fontWeight: 900}}><span style={{color: OR}}><Hitung f={f} ke={45} delay={6} /></span> aplikasi harian</Muncul>
      <Muncul f={f} delay={28} style={{fontSize: 46, fontWeight: 800, background: '#1e293b', borderRadius: 99, padding: '14px 36px'}}>✨ atas nama merekmu sendiri</Muncul>
    </Area>,
    CTA,
  ],
  'V3-BukuTulis': [
    ({f}) => <Area style={{flexDirection: 'row', gap: 40}}>
      {[['🏪', 'Warung'], ['🧺', 'Laundry'], ['🏠', 'Kos-kosan']].map(([e, t], i) => <Muncul key={t} f={f} delay={i * 8} style={{background: '#fff', borderRadius: 40, padding: '50px 30px', width: 290, textAlign: 'center', boxShadow: '0 20px 50px rgba(15,23,42,.15)'}}>
        <div style={{fontSize: 150}}>{e}</div><div style={{fontSize: 50, fontWeight: 900, marginTop: 10}}>{t}</div></Muncul>)}
    </Area>,
    ({f}) => <Area>
      <Muncul f={f} style={{width: 760, height: 900, borderRadius: 20, background: 'repeating-linear-gradient(#fffdf5 0 78px, #93c5fd 78px 81px)', boxShadow: '0 30px 70px rgba(15,23,42,.25)', borderLeft: `6px solid ${MERAH}`, padding: '90px 50px 0 70px', transform: 'rotate(-3deg)', fontFamily: '"DejaVu Serif", serif', fontStyle: 'italic', color: '#1e3a8a', fontSize: 52, lineHeight: '81px'}}>
        {['Utang Bu Ani — 300rb', 'Mas Joko — 85rb (bon)', 'Gas 3kg sisa 2 tbg', 'Kas hari ini: 455rb ??', 'Beras… lupa catat'].map((t, i) =>
          <div key={i} style={{opacity: interpolate(f, [6 + i * 7, 12 + i * 7], [0, 1], cl), textDecoration: i === 3 ? 'line-through' : undefined}}>{t}</div>)}
      </Muncul></Area>,
    ({f}) => <Area>
      <div style={{position: 'relative', width: 900, height: 900}}>
        <div style={{position: 'absolute', left: 30, top: 160, transform: `rotate(-8deg) translateX(${-interpolate(f, [8, 24], [0, 120], cl)}px)`, opacity: .6, width: 380, height: 520, background: 'repeating-linear-gradient(#fffdf5 0 50px, #93c5fd 50px 52px)', borderRadius: 14, boxShadow: '0 20px 40px rgba(0,0,0,.2)'}} />
        <Muncul f={f} delay={8} style={{position: 'absolute', right: 60, top: 20}}><HP src="hari-kas.png" w={400} rot={4} /></Muncul>
      </div></Area>,
    ({f}) => <Area style={{alignItems: 'flex-start', padding: '0 120px', gap: 46}}>
      <Muncul f={f}><Silang f={f} delay={10}><div style={{fontSize: 64, fontWeight: 900, color: '#64748b'}}>Aplikasi canggih</div></Silang></Muncul>
      <Centang f={f} delay={22} t="Simpel" warna="#0f172a" />
      <Centang f={f} delay={34} t="Jalan tanpa internet" warna="#0f172a" />
      <Centang f={f} delay={46} t="Tanpa bayar bulanan" warna="#0f172a" />
    </Area>,
    ({f}) => <Area>
      <Muncul f={f} style={{fontSize: 260}}>💡</Muncul>
      <Judul f={f} delay={6} size={150} t="**Peluang**" />
      <Muncul f={f} delay={14} style={{fontSize: 50, fontWeight: 800, color: '#475569'}}>buat kamu</Muncul>
    </Area>,
    ({f}) => <Area style={{gap: 50}}>
      <Grid f={f} n={30} kolom={6} size={110} />
      <Muncul f={f} delay={20} style={{fontFamily: fontD, fontSize: 92, fontWeight: 900, color: '#0f172a'}}><span style={{color: '#ea580c'}}><Hitung f={f} ke={45} delay={6} /></span> aplikasi harian</Muncul>
    </Area>,
    ({f}) => <Area style={{gap: 50}}>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 230px)', gap: 36, color: '#0f172a'}}>
        {['laundry', 'kos', 'servis', 'kasir', 'utang', 'buku-kas'].map((s, i) => <Muncul key={s} f={f} delay={i * 5}><Ikon slug={s} size={160} label /></Muncul>)}
      </div>
      <Muncul f={f} delay={34} style={{background: '#0f172a', color: '#fff', borderRadius: 99, padding: '18px 44px', fontSize: 52, fontWeight: 900}}>🎬 + 48 video tutorial</Muncul>
    </Area>,
    CTA,
  ],
  'V4-PayungKemarau': [
    ({f}) => <Area>
      <div style={{position: 'relative', width: 900, height: 900}}>
        <div style={{position: 'absolute', right: 40, top: 0, fontSize: 300, transform: `rotate(${f * 1.5}deg) scale(${sp(f)})`}}>☀️</div>
        <Muncul f={f} delay={8} style={{position: 'absolute', left: 120, top: 280, fontSize: 420}}>☂️</Muncul>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 20, height: 120, background: 'linear-gradient(#b45309,#78350f)', borderRadius: 20, opacity: .8}} />
      </div></Area>,
    ({f}) => <Area>
      <Muncul f={f} style={{position: 'relative', fontSize: 360, filter: 'saturate(.5)'}}>☂️
        <div style={{position: 'absolute', right: -40, top: 60, fontSize: 60, background: '#fef3c7', color: '#78350f', fontWeight: 900, padding: '10px 26px', borderRadius: 14, transform: 'rotate(12deg)'}}>Bagus!</div></Muncul>
      <Muncul f={f} delay={14} style={{fontFamily: fontD, fontSize: 80, fontWeight: 900, color: '#94a3b8'}}>…tapi sepi 🦗</Muncul>
    </Area>,
    ({f}) => <Area>
      <Muncul f={f} style={{fontSize: 300}}>💧</Muncul>
      <div style={{display: 'flex', gap: 16}}>
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((h, i) => <Muncul key={h} f={f} delay={10 + i * 4} style={{width: 120, borderRadius: 20, background: '#1e293b', textAlign: 'center', padding: '16px 0'}}>
          <div style={{fontSize: 32, fontWeight: 800, color: '#94a3b8'}}>{h}</div><div style={{fontSize: 56, color: HIJAU}}>✓</div></Muncul>)}
      </div></Area>,
    ({f}) => <Area>
      <div style={{position: 'relative', width: 1000, height: 900}}>
        {['hari-stok.png', 'hari-kasir.png', 'nota.png', 'hari-utang.png'].map((s, i) => <Muncul key={s} f={f} delay={i * 7} style={{position: 'absolute', left: 20 + i * 185, top: 60 + Math.abs(1.5 - i) * 40}}><HP src={s} w={300} rot={(i - 1.5) * 6} /></Muncul>)}
      </div></Area>,
    ({f}) => <Area><Judul f={f} size={140} t="Gampang **ditawarkan**" style={{maxWidth: 950}} /><Muncul f={f} delay={10} style={{fontSize: 180}}>🤝</Muncul></Area>,
    ({f}) => <Area><SebelumSesudah f={f} /></Area>,
    ({f}) => <Area style={{alignItems: 'flex-start', padding: '0 120px', gap: 50}}>
      <Centang f={f} delay={0} t="Jalan tanpa internet" />
      <Centang f={f} delay={12} t="Tanpa biaya bulanan" />
      <Centang f={f} delay={24} t="Ada admin WA" />
      <Centang f={f} delay={36} t="48 video tutorial" />
    </Area>,
    CTA,
  ],
};

export const Iklan: React.FC<{id: string}> = ({id}) => {
  const fr = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const n = NASKAH.find((x) => x.id === id) as Naskah;
  const {out} = jadwal(n);
  const terang = n.tema === 'terang';
  const vol = interpolate(fr, [0, 10, durationInFrames - 30, durationInFrames - 1], [0, .35, .35, 0], cl);
  const bg = terang ? 'radial-gradient(1100px 800px at 50% 30%, #ffedd5, transparent 70%), #f3f4f6'
    : 'radial-gradient(1000px 900px at 85% 95%, #7c2d1255, transparent 70%), linear-gradient(160deg,#0a1628 0%,#050b16 70%)';
  // garis progres tipis di atas
  return <AbsoluteFill style={{fontFamily: font, background: bg, color: terang ? '#0f172a' : '#fff'}}>
    <Audio src={staticFile('latar.mp3')} volume={vol} loop />
    {out.map((o, i) => {const A = ADEGAN[id][i]; return (
      <Sequence key={i} from={o.from} durationInFrames={o.dur}>
        <AdeganWrap A={A} d={o.dur} terang={terang} cap={n.baris[i].cap ?? n.baris[i].vo} />
      </Sequence>);})}
    <Merek terang={terang} />
    <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(fr / durationInFrames) * 100}%`, background: OR}} />
  </AbsoluteFill>;
};

const AdeganWrap: React.FC<{A: React.FC<P>; d: number; terang: boolean; cap: string}> = ({A, d, terang, cap}) => {
  const f = useCurrentFrame();
  const masuk = interpolate(f, [0, 6], [0, 1], cl);
  return <AbsoluteFill style={{opacity: masuk}}>
    <A f={f} d={d} terang={terang} />
    <Cap f={f} d={d} t={cap} />
  </AbsoluteFill>;
};
