import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT, Headline, QrGlyph } from '../src/components/site/videos/kit';

/**
 * Iklan Meta (Reels/Story 1080×1920), Konsep B: "Satu kasir, semua usaha".
 * Hook montase jenis usaha → kafe (QR meja → dapur) → toko (scan barcode, stok)
 * → gym & renang (check-in QR) → rental PS & biliar (timer meja) → multi outlet
 * & perangkat & offline → harga Rp59rb → ajakan trial.
 *
 * Interaksi manusia: foto asli (kasir kafe, pedagang buah, kasir berhijab) dan
 * ilustrasi tangan/orang yang bergerak (tangan memegang HP, jari mengetuk,
 * member gym berjalan & scan, tangan memegang stik PS).
 *
 * Narasi: `CONCEPT=satukasir TEMPO=1.12 VOICE_ID=… python3 remotion/make-voice-elevenlabs.py`
 * menulis public/audio/vo/IklanSatuKasir/<n>.mp3 + meta.json. Panjang adegan,
 * momen visual, dan caption per kata mengikuti waktu kata di meta.json.
 * Klaim mengikuti landing page (src/data/site/harga.ts, usaha.ts, home.ts).
 * Teks penting di y 250–1600 supaya tidak tertutup UI Instagram/Facebook.
 */

type Word = [string, number, number];
export type VoMeta = { scenes: { dur: number; words: Word[] }[] };
export type SatuKasirProps = { vo?: VoMeta | null };

const FPS = 30;
const BASE = [240, 200, 195, 200, 185, 300, 200, 170];
const VO_LEAD = 5;
const VO_TAIL = 8;
const VO_DIR = 'audio/vo/IklanSatuKasir';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const rp = (n: number) => `Rp${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
const bare = (w: string) => w.toLowerCase().replace(/[.,?!]/g, '');
const img = (f: string) => staticFile(`images/site/${f}`);

function sceneLengths(vo?: VoMeta | null) {
  return BASE.map((len, i) => {
    const d = vo?.scenes[i]?.dur;
    return d === undefined ? len : Math.ceil(d * FPS) + VO_LEAD + VO_TAIL;
  });
}
const startOf = (lens: number[], i: number) => lens.slice(0, i).reduce((a, b) => a + b, 0);

/** Frame (relatif adegan) saat kata `w` diucapkan; tanpa narasi pakai `fallback`. */
function cue(vo: VoMeta | null | undefined, scene: number, w: string, fallback: number) {
  const hit = vo?.scenes[scene]?.words.find(x => bare(x[0]) === w);
  return hit ? Math.round(hit[1] * FPS) + VO_LEAD : fallback;
}

export function satuKasirMeta({ vo }: SatuKasirProps) {
  const lens = sceneLengths(vo);
  return { width: 1080, height: 1920, durationInFrames: startOf(lens, lens.length) };
}

export async function satuKasirCalculateMetadata({ props }: { props: SatuKasirProps }) {
  let vo: VoMeta | null = null;
  try {
    const res = await fetch(staticFile(`${VO_DIR}/meta.json`));
    if (res.ok) vo = (await res.json()) as VoMeta;
  } catch {
    vo = null;
  }
  const next = { ...props, vo };
  return { durationInFrames: satuKasirMeta(next).durationInFrames, props: next };
}

// =====================================================================
// Perkakas gerak
// =====================================================================
function useSpring(from: number, config: { damping?: number; stiffness?: number; mass?: number } = {}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - from, fps, config: { damping: 14, stiffness: 150, ...config } });
}
/** Interpolasi titik-titik kunci {f, ...nilai} dengan ease halus. */
function keyed(frame: number, keys: { f: number; x: number; y: number }[]) {
  const fs = keys.map(k => k.f);
  const o = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  return { x: interpolate(frame, fs, keys.map(k => k.x), o), y: interpolate(frame, fs, keys.map(k => k.y), o) };
}

// =====================================================================
// Lapisan sinematik
// =====================================================================
function Atmosphere() {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 80% at 50% 0%, #10204a 0%, #070b18 60%)' }}>
      <div style={{ position: 'absolute', left: -320, top: -260, width: 1200, height: 1200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,93,243,0.5), transparent 62%)', transform: `translate(${Math.sin(t * 0.4) * 140}px, ${Math.cos(t * 0.35) * 90}px)` }} />
      <div style={{ position: 'absolute', right: -380, bottom: -200, width: 1200, height: 1200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,201,60,0.22), transparent 60%)', transform: `translate(${Math.cos(t * 0.5) * 100}px, ${Math.sin(t * 0.45) * 80}px)` }} />
      <Bokeh />
    </AbsoluteFill>
  );
}

/** Titik cahaya kabur yang melayang pelan, memberi kedalaman. */
function Bokeh() {
  const t = useCurrentFrame() / 30;
  const dots = [
    [120, 300, 90, 0.18], [880, 520, 140, 0.12], [300, 1500, 120, 0.14], [960, 1300, 80, 0.2], [540, 900, 200, 0.06], [180, 1100, 60, 0.22], [760, 180, 70, 0.16],
  ];
  return (
    <>
      {dots.map(([x, y, s, a], i) => (
        <div key={i} style={{ position: 'absolute', left: x - s / 2, top: y - s / 2 + Math.sin(t * 0.6 + i) * 30, width: s, height: s, borderRadius: '50%', background: i % 2 ? `rgba(255,201,60,${a})` : `rgba(120,170,255,${a})`, filter: 'blur(18px)' }} />
      ))}
    </>
  );
}

function Grain() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.22 }}>
      <svg width="1080" height="1920">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={frame % 12} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
}

function Vignette() {
  return <AbsoluteFill style={{ pointerEvents: 'none', background: 'radial-gradient(130% 90% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)' }} />;
}

/** Kilatan cahaya di pergantian adegan. */
function Flash({ at }: { at: number }) {
  const frame = useCurrentFrame();
  const a = interpolate(frame - at, [-4, 0, 10], [0, 0.55, 0], clamp);
  const x = interpolate(frame - at, [-4, 10], [-200, 1300], clamp);
  if (a <= 0) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', mixBlendMode: 'screen' }}>
      <div style={{ position: 'absolute', left: x - 500, top: -200, width: 1000, height: 2400, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, transparent, rgba(255,226,160,0.9), rgba(140,180,255,0.6), transparent)', opacity: a, filter: 'blur(30px)' }} />
    </AbsoluteFill>
  );
}

/** Pembungkus adegan: masuk dengan zoom-blur, keluar dengan dorongan ke depan. */
function Shot({ len, children }: { len: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 14], [0, 1], { ...clamp, easing: ease });
  const exit = interpolate(frame, [len - 10, len], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const scale = 1.08 - enter * 0.08 + exit * 0.1;
  const blur = (1 - enter) * 18 + exit * 16;
  return <AbsoluteFill style={{ fontFamily: FONT, color: '#fff', transform: `scale(${scale})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined, opacity: Math.min(enter * 1.6, 1 - exit * 0.9) }}>{children}</AbsoluteFill>;
}

/** Foto latar penuh, gerak kamera pelan, gradasi warna & kedalaman. */
function PhotoBg({ src, len, from = 1.16, to = 1.02, pan = [0, 0], blur = 0, dim = 0.55, position = 'center' }: { src: string; len: number; from?: number; to?: number; pan?: [number, number] | number[]; blur?: number; dim?: number; position?: string }) {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, len], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Img src={src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, transform: `scale(${from + (to - from) * p}) translate(${pan[0] * p}px, ${pan[1] * p}px)`, filter: `blur(${blur}px) saturate(1.1) contrast(1.05)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,11,24,${dim + 0.25}) 0%, rgba(7,11,24,${dim - 0.15}) 35%, rgba(7,11,24,${dim}) 70%, rgba(7,11,24,${dim + 0.3}) 100%)` }} />
      <AbsoluteFill style={{ background: 'linear-gradient(160deg, rgba(13,93,243,0.25), transparent 50%, rgba(255,160,60,0.12))', mixBlendMode: 'soft-light' }} />
    </AbsoluteFill>
  );
}

/** Judul adegan: label kecil + judul besar di zona aman atas. */
function Title({ kicker, text, from = 4, top = 250, color = '#fff' }: { kicker: string; text: string; from?: number; top?: number; color?: string }) {
  const pill = useSpring(from, { damping: 12 });
  return (
    <div style={{ position: 'absolute', left: 80, right: 80, top }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 30, fontWeight: 800, color: C.ink, background: C.accent, padding: '10px 24px', borderRadius: 999, transform: `scale(${pill})`, transformOrigin: 'left center', boxShadow: '0 12px 30px -10px rgba(255,201,60,0.6)' }}>{kicker}</span>
      <Headline text={text} from={from + 4} size={78} color={color} stagger={2} style={{ marginTop: 22, textShadow: '0 6px 30px rgba(0,0,0,0.45)' }} />
    </div>
  );
}

/** Kartu kaca (glassmorphism). */
function Glass({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ background: 'linear-gradient(150deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))', border: '1.5px solid rgba(255,255,255,0.28)', backdropFilter: 'blur(22px) saturate(1.4)', WebkitBackdropFilter: 'blur(22px) saturate(1.4)', borderRadius: 34, boxShadow: '0 40px 90px -30px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.35)', ...style }}>{children}</div>;
}

// =====================================================================
// Manusia: tangan, jari, orang
// =====================================================================
const SKIN = 'linear-gradient(160deg, #e2a97f 0%, #c88a5f 55%, #a96f47 100%)';
const SKIN_SHADE = 'inset -10px -12px 22px rgba(90,40,10,0.28), inset 8px 8px 14px rgba(255,220,190,0.25)';

function Finger({ style }: { style: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', background: SKIN, boxShadow: SKIN_SHADE, borderRadius: 40, ...style }}>
      <div style={{ position: 'absolute', right: 8, top: '50%', width: 26, height: '56%', transform: 'translateY(-50%)', borderRadius: 14, background: 'linear-gradient(90deg, rgba(255,235,220,0.55), rgba(255,215,195,0.85))' }} />
    </div>
  );
}

/**
 * HP yang digenggam tangan. Jari kanan membungkus tepi kanan, jempol di tepi
 * kiri, telapak & lengan baju di bawah. (x, y) = pojok kiri atas HP.
 */
function HandPhone({ x, y, w = 420, h = 860, rot = 0, sleeve = '#1f2937', children, style }: { x: number; y: number; w?: number; h?: number; rot?: number; sleeve?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%', ...style }}>
      {/* Lengan baju & telapak di belakang HP */}
      <div style={{ position: 'absolute', left: w * 0.05, top: h + 120, width: w * 0.9, height: 900, background: `linear-gradient(90deg, ${sleeve}, #000 160%)`, borderRadius: '60px 60px 0 0', boxShadow: 'inset 0 20px 30px rgba(255,255,255,0.08)' }} />
      <div style={{ position: 'absolute', left: -34, top: h * 0.5, width: w + 68, height: h * 0.5 + 200, background: SKIN, boxShadow: SKIN_SHADE, borderRadius: '90px 90px 160px 160px' }} />
      {/* Badan HP */}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 58, background: 'linear-gradient(145deg, #2a2f3a, #0b0d12)', padding: 14, boxShadow: '0 50px 100px -30px rgba(0,0,0,0.8), 0 0 0 2px rgba(255,255,255,0.12), inset 0 0 0 2px rgba(255,255,255,0.06)' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: '#f5f7fb', color: C.ink }}>
          {children}
          <div style={{ position: 'absolute', left: '50%', top: 12, width: 110, height: 30, marginLeft: -55, borderRadius: 20, background: '#0b0d12' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,0.18), transparent 35%)', pointerEvents: 'none' }} />
        </div>
      </div>
      {/* Jari kanan membungkus tepi */}
      {[0, 1, 2, 3].map(i => (
        <Finger key={i} style={{ left: w - 22, top: h * 0.6 + i * 78, width: 84 - i * 6, height: 66 }} />
      ))}
      {/* Jempol */}
      <div style={{ position: 'absolute', left: -58, top: h * 0.82, width: 150, height: 68, background: SKIN, boxShadow: SKIN_SHADE, borderRadius: 40, transform: 'rotate(-32deg)', transformOrigin: '0% 50%' }} />
    </div>
  );
}

/**
 * Tangan yang menunjuk & mengetuk. Ujung telunjuk tepat di (x, y). `press`
 * 0..1 menekan jari. Lengan masuk dari kanan bawah.
 */
function PointingHand({ x, y, press = 0, sleeve = '#e5e7eb', angle = -18 }: { x: number; y: number; press?: number; sleeve?: string; angle?: number }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 0, height: 0, transform: `rotate(${angle}deg) scale(${1 - press * 0.06})`, transformOrigin: '0 0', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.45))' }}>
      {/* Lengan baju */}
      <div style={{ position: 'absolute', left: -90, top: 330, width: 230, height: 900, background: `linear-gradient(90deg, ${sleeve}, #9aa3b2)`, borderRadius: '50px 50px 0 0' }} />
      {/* Kepalan */}
      <div style={{ position: 'absolute', left: -96, top: 170, width: 210, height: 210, background: SKIN, boxShadow: SKIN_SHADE, borderRadius: '70px 70px 90px 90px' }} />
      {[0, 1, 2].map(i => (
        <div key={i} style={{ position: 'absolute', left: -8 + i * 0, top: 200 + i * 52, width: 120, height: 56, background: SKIN, boxShadow: SKIN_SHADE, borderRadius: 30 }} />
      ))}
      {/* Jempol */}
      <div style={{ position: 'absolute', left: -120, top: 200, width: 64, height: 150, background: SKIN, boxShadow: SKIN_SHADE, borderRadius: 34, transform: 'rotate(-18deg)' }} />
      {/* Telunjuk */}
      <div style={{ position: 'absolute', left: -36, top: -6, width: 72, height: 240, background: SKIN, boxShadow: SKIN_SHADE, borderRadius: 38 }}>
        <div style={{ position: 'absolute', left: 13, top: 10, width: 46, height: 52, borderRadius: '24px 24px 18px 18px', background: 'linear-gradient(180deg, rgba(255,240,228,0.9), rgba(255,210,190,0.7))' }} />
      </div>
    </div>
  );
}

/** Riak sentuhan di titik ketuk. */
function Ripple({ at, x, y, color = C.accent }: { at: number; x: number; y: number; color?: string }) {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 22) return null;
  const r = interpolate(t, [0, 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <div style={{ position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: '50%', border: `6px solid ${color}`, opacity: 1 - r, transform: `scale(${0.3 + r * 1.2})` }} />;
}

/** Tangan yang bergerak di antara titik ketuk; mengembalikan elemen tangan + riak. */
function TapPath({ keys, sleeve, angle }: { keys: { f: number; x: number; y: number; tap?: boolean }[]; sleeve?: string; angle?: number }) {
  const frame = useCurrentFrame();
  const pos = keyed(frame, keys);
  const press = Math.max(0, ...keys.filter(k => k.tap).map(k => interpolate(frame - k.f, [-3, 0, 6], [0, 1, 0], clamp)));
  const enter = interpolate(frame, [keys[0].f - 14, keys[0].f], [1, 0], { ...clamp, easing: ease });
  return (
    <>
      {keys.filter(k => k.tap).map((k, i) => <Ripple key={i} at={k.f} x={k.x} y={k.y} />)}
      <PointingHand x={pos.x + enter * 300} y={pos.y + enter * 700} press={press} sleeve={sleeve} angle={angle} />
    </>
  );
}

/**
 * Member gym (ilustrasi datar). `walk` 0..1 posisi berjalan, `raise` 0..1
 * mengangkat HP ke pemindai. Ukuran asli 400×960.
 */
export function Member({ walk, raise, scale = 1, style }: { walk: number; raise: number; scale?: number; style?: CSSProperties }) {
  const frame = useCurrentFrame();
  const moving = walk > 0 && walk < 1;
  const step = moving ? Math.sin(frame / 3.2) : 0;
  const bob = moving ? Math.abs(Math.sin(frame / 3.2)) * -10 : Math.sin(frame / 20) * 3;
  const blink = frame % 90 > 86 ? 0.15 : 1;
  const armFront = interpolate(raise, [0, 1], [8 + step * 18, -78]);
  const fore = interpolate(raise, [0, 1], [0, -40]);
  const armBack = -step * 18;
  const skin = '#c98a5c';
  const skinD = '#a96f47';
  return (
    <svg width={400 * scale} height={960 * scale} viewBox="0 0 400 960" style={{ overflow: 'visible', ...style }}>
      <defs>
        <linearGradient id="shirt" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#2f7bff" /><stop offset="1" stopColor="#0a47c0" /></linearGradient>
        <linearGradient id="skinG" x1="0" x2="1"><stop offset="0" stopColor="#dea27a" /><stop offset="1" stopColor={skinD} /></linearGradient>
      </defs>
      <ellipse cx="200" cy="945" rx="130" ry="16" fill="rgba(0,0,0,0.35)" />
      <g transform={`translate(0 ${bob})`}>
        {/* Lengan belakang */}
        <g transform={`rotate(${armBack} 140 250)`}>
          <rect x="116" y="240" width="46" height="270" rx="23" fill={skinD} />
        </g>
        {/* Kaki */}
        <g transform={`rotate(${step * 22} 175 560)`}>
          <rect x="152" y="550" width="48" height="330" rx="24" fill={skinD} />
          <path d="M146 862 h66 a18 18 0 0 1 18 18 v12 h-96 v-14 a16 16 0 0 1 12 -16z" fill="#f8fafc" />
          <rect x="134" y="884" width="98" height="10" rx="5" fill={C.accent} />
        </g>
        <g transform={`rotate(${-step * 22} 225 560)`}>
          <rect x="200" y="550" width="48" height="330" rx="24" fill="url(#skinG)" />
          <path d="M196 862 h66 a18 18 0 0 1 18 18 v12 h-96 v-14 a16 16 0 0 1 12 -16z" fill="#fff" />
          <rect x="184" y="884" width="98" height="10" rx="5" fill={C.accent} />
        </g>
        {/* Celana */}
        <path d="M136 470 h128 l10 150 h-70 l-4 -60 l-4 60 h-70z" fill="#111827" />
        {/* Badan */}
        <path d="M118 240 q82 -36 164 0 l-8 250 h-148z" fill="url(#shirt)" />
        <path d="M150 230 q50 40 100 0" stroke="#fff" strokeWidth="6" fill="none" opacity="0.35" />
        <rect x="186" y="300" width="28" height="28" rx="6" fill="#fff" opacity="0.9" />
        {/* Leher & kepala */}
        <rect x="180" y="180" width="40" height="60" rx="16" fill={skinD} />
        <circle cx="200" cy="130" r="66" fill="url(#skinG)" />
        <path d="M134 128 q0 -80 70 -78 q64 2 62 74 q-20 -40 -66 -36 q-40 0 -66 40z" fill="#1c1917" />
        <ellipse cx="176" cy="138" rx="7" ry={8 * blink} fill="#1c1917" />
        <ellipse cx="224" cy="138" rx="7" ry={8 * blink} fill="#1c1917" />
        <path d="M180 166 q20 16 40 0" stroke="#7c2d12" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="160" cy="158" r="9" fill="#f87171" opacity="0.25" />
        <circle cx="240" cy="158" r="9" fill="#f87171" opacity="0.25" />
        {/* Lengan depan + HP */}
        <g transform={`rotate(${armFront} 262 250)`}>
          <rect x="240" y="240" width="46" height="150" rx="23" fill={skin} />
          <g transform={`rotate(${fore} 263 380)`}>
            <rect x="242" y="370" width="42" height="140" rx="21" fill={skin} />
            <g transform="translate(232 470)">
              <rect width="64" height="118" rx="12" fill="#0b0d12" />
              <rect x="5" y="6" width="54" height="106" rx="8" fill="#fff" />
              <g transform="translate(12 30)">{qrCells(40)}</g>
            </g>
            <circle cx="263" cy="505" r="22" fill={skin} />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** QR kecil di dalam SVG. */
function qrCells(size: number) {
  const n = 7;
  const s = size / n;
  const cells: ReactNode[] = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const corner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      if (corner || (r * 7 + c * 3) % 5 < 2) cells.push(<rect key={`${r}-${c}`} x={c * s} y={r * s} width={s} height={s} fill={C.ink} />);
    }
  return cells;
}

/** Dua tangan memegang stik PS; jempol bergerak di analog. */
export function Controller({ scale = 1, style }: { scale?: number; style?: CSSProperties }) {
  const frame = useCurrentFrame();
  const lx = Math.sin(frame / 5) * 7;
  const ly = Math.cos(frame / 7) * 5;
  const rx = Math.cos(frame / 4) * 6;
  const press = frame % 24 < 4 ? 3 : 0;
  return (
    <svg width={760 * scale} height={520 * scale} viewBox="0 0 760 520" style={{ overflow: 'visible', ...style }}>
      <defs>
        <linearGradient id="pad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f8fafc" /><stop offset="1" stopColor="#c7ccd6" /></linearGradient>
        <linearGradient id="skinC" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#e2a97f" /><stop offset="1" stopColor="#a96f47" /></linearGradient>
        <radialGradient id="lb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#7fb0ff" /><stop offset="1" stopColor="#0d5df3" stopOpacity="0" /></radialGradient>
      </defs>
      {/* Lengan */}
      <path d="M40 520 q20 -160 120 -210 l60 60 q-80 60 -90 150z" fill="#1f2937" />
      <path d="M720 520 q-20 -160 -120 -210 l-60 60 q80 60 90 150z" fill="#1f2937" />
      {/* Telapak di belakang pegangan */}
      <ellipse cx="170" cy="330" rx="110" ry="120" fill="url(#skinC)" />
      <ellipse cx="590" cy="330" rx="110" ry="120" fill="url(#skinC)" />
      {/* Badan stik */}
      <path d="M180 120 h400 q90 0 120 110 l40 170 q14 70 -50 80 q-50 6 -80 -50 l-50 -90 h-260 l-50 90 q-30 56 -80 50 q-64 -10 -50 -80 l40 -170 q30 -110 120 -110z" fill="url(#pad)" stroke="#9aa3b2" strokeWidth="3" />
      <rect x="300" y="150" width="160" height="80" rx="20" fill="#1f2937" />
      <rect x="320" y="226" width="120" height="6" rx="3" fill="url(#lb)" />
      {/* D-pad & tombol */}
      <g fill="#374151" transform="translate(190 220)">
        <rect x="-14" y="-44" width="28" height="88" rx="6" />
        <rect x="-44" y="-14" width="88" height="28" rx="6" />
      </g>
      {[[570, 180, '#22c55e'], [610, 220, '#ef4444'], [530, 220, '#3b82f6'], [570, 260, '#f472b6']].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={(y as number) + (i === 1 ? press : 0)} r="18" fill="#111827" stroke={c as string} strokeWidth="4" />
      ))}
      {/* Analog */}
      <circle cx="300" cy="300" r="42" fill="#111827" />
      <circle cx="460" cy="300" r="42" fill="#111827" />
      <circle cx={300 + lx} cy={300 + ly} r="30" fill="#374151" />
      <circle cx={460 + rx} cy={300} r="30" fill="#374151" />
      {/* Jempol */}
      <g transform={`translate(${lx} ${ly})`}>
        <path d="M180 360 q40 -90 120 -66 q24 10 4 30 q-50 30 -80 80z" fill="url(#skinC)" />
        <ellipse cx="288" cy="304" rx="20" ry="16" fill="#f5d0b5" opacity="0.8" />
      </g>
      <g transform={`translate(${rx} 0)`}>
        <path d="M580 360 q-40 -90 -120 -66 q-24 10 -4 30 q50 30 80 80z" fill="url(#skinC)" />
        <ellipse cx="472" cy="304" rx="20" ry="16" fill="#f5d0b5" opacity="0.8" />
      </g>
      {/* Jari di pegangan bawah */}
      {[0, 1, 2].map(i => <rect key={`l${i}`} x={90 + i * 8} y={380 + i * 34} width="120" height="34" rx="17" fill="url(#skinC)" />)}
      {[0, 1, 2].map(i => <rect key={`r${i}`} x={550 - i * 8} y={380 + i * 34} width="120" height="34" rx="17" fill="url(#skinC)" />)}
    </svg>
  );
}

// =====================================================================
// Adegan 0: hook montase jenis usaha
// =====================================================================
type TileSpec = { label: string; x: number; y: number; at: number; tilt: number; render: (len: number) => ReactNode };

function Tile({ spec, len, gather }: { spec: TileSpec; len: number; gather: number }) {
  const frame = useCurrentFrame();
  const pop = useSpring(spec.at, { damping: 13, stiffness: 170 });
  const jiggle = Math.sin((frame - spec.at) / 6 + spec.x) * 1.4;
  const cx = 540 - (spec.x + 230);
  const cy = 860 - (spec.y + 260);
  const g = gather;
  return (
    <div style={{ position: 'absolute', left: spec.x, top: spec.y, width: 460, height: 520, borderRadius: 40, overflow: 'hidden', background: '#0e1630', boxShadow: '0 40px 80px -30px rgba(0,0,0,0.8), 0 0 0 2px rgba(255,255,255,0.14)', transform: `translate(${cx * g}px, ${cy * g}px) scale(${pop * (1 - g * 0.75)}) rotate(${(1 - pop) * spec.tilt * 3 + spec.tilt * (1 - g) + jiggle * (1 - g)}deg)`, opacity: Math.min(1, pop * 2) * (1 - g), filter: g > 0 ? `blur(${g * 10}px)` : undefined }}>
      {spec.render(len)}
      <div style={{ position: 'absolute', left: 24, bottom: 24, padding: '12px 26px', borderRadius: 999, background: 'rgba(7,11,24,0.72)', backdropFilter: 'blur(10px)', fontSize: 40, fontWeight: 900, letterSpacing: '-0.02em', border: '1.5px solid rgba(255,255,255,0.2)' }}>{spec.label}</div>
    </div>
  );
}

function TilePhoto({ src, len, position }: { src: string; len: number; position?: string }) {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, len], [1.25, 1.05], clamp);
  return <Img src={src} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, transform: `scale(${z})` }} />;
}

function Hook({ len, vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const at = { kafe: cue(vo, 0, 'kafe', 6), toko: cue(vo, 0, 'toko', 30), gym: cue(vo, 0, 'gym', 54), ps: cue(vo, 0, 'pe', 92), beda: cue(vo, 0, 'usahanya', 116), kasir: cue(vo, 0, 'kasirnya', 160), satu: cue(vo, 0, 'satu', 192), loka: cue(vo, 0, 'loka', 212) };
  const gather = interpolate(frame, [at.kasir, at.kasir + 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const one = useSpring(at.satu - 4, { damping: 10, stiffness: 120 });
  const logo = useSpring(at.loka, { damping: 12 });
  const ring = interpolate(frame - at.satu, [0, 30], [0, 1], clamp);
  const tiles: TileSpec[] = [
    { label: '☕ Kafe', x: 60, y: 330, at: at.kafe, tilt: -3, render: l => <TilePhoto src={img('foto-kafe.webp')} len={l} /> },
    { label: '🛒 Toko', x: 560, y: 360, at: at.toko, tilt: 3, render: l => <TilePhoto src={img('foto-toko.webp')} len={l} position="60% 30%" /> },
    {
      label: '🏋️ Gym', x: 60, y: 880, at: at.gym, tilt: 2, render: () => (
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 30%, #2a4fae, #0b1430 70%)', alignItems: 'center', justifyContent: 'flex-end' }}>
          <Member walk={0} raise={0} scale={0.48} style={{ marginBottom: 30 }} />
        </AbsoluteFill>
      ),
    },
    {
      label: '🎮 Rental PS', x: 560, y: 910, at: at.ps, tilt: -2, render: () => (
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 20%, #6d28d9, #120a2c 70%)', alignItems: 'center', justifyContent: 'center' }}>
          <Controller scale={0.55} style={{ marginTop: 60 }} />
        </AbsoluteFill>
      ),
    },
  ];
  return (
    <>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 210, opacity: 1 - gather }}>
        <Headline text="Usaha kamu yang mana?" from={2} size={72} color="#fff" stagger={2} />
      </div>
      {tiles.map(t => <Tile key={t.label} spec={t} len={len} gather={gather} />)}
      {/* Menyatu jadi satu kasir */}
      {frame >= at.kasir && (
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingBottom: 260 }}>
          <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', border: `6px solid ${C.accent}`, opacity: (1 - ring) * 0.8, transform: `scale(${0.4 + ring * 1.4})` }} />
          <div style={{ fontSize: 420, fontWeight: 900, lineHeight: 1, letterSpacing: '-0.06em', background: 'linear-gradient(180deg, #fff 20%, #ffc93c)', WebkitBackgroundClip: 'text', color: 'transparent', transform: `scale(${one}) translateY(${-logo * 120}px)`, filter: 'drop-shadow(0 30px 60px rgba(13,93,243,0.7))' }}>1</div>
          <div style={{ marginTop: -40, fontSize: 64, fontWeight: 900, letterSpacing: '-0.03em', opacity: one, transform: `translateY(${-logo * 120}px)` }}>kasir untuk semua usaha</div>
          <Img src={img('logo-white.svg')} style={{ height: 110, marginTop: 40, opacity: logo, transform: `scale(${0.6 + logo * 0.4}) translateY(${-logo * 60}px)` }} />
        </AbsoluteFill>
      )}
    </>
  );
}

// =====================================================================
// Adegan 1: kafe, QR meja → kasir & dapur
// =====================================================================
function Cafe({ len, vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const qr = cue(vo, 1, 'kiu', 64);
  const order = cue(vo, 1, 'pesanan', 110);
  const kasir = cue(vo, 1, 'kasir', 150);
  const dapur = cue(vo, 1, 'dapur', 180);
  const phoneIn = useSpring(8, { damping: 16, stiffness: 120 });
  const scanned = frame >= qr + 14;
  const tapItem = qr + 22;
  const tapOrder = order - 6;
  const fly = interpolate(frame, [order, kasir], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tablet = useSpring(order - 14, { damping: 15 });
  const kds = useSpring(dapur - 4, { damping: 12 });
  const beam = ((frame - qr) % 24) / 24;
  // Lintasan pesanan: dari tombol di HP (kiri bawah) melengkung ke tablet kasir (kanan atas).
  const fx = interpolate(fly, [0, 1], [300, 780]);
  const fy = interpolate(fly, [0, 1], [1260, 690]) - Math.sin(fly * Math.PI) * 220;
  return (
    <>
      <PhotoBg src={img('foto-kasir-kafe.webp')} len={len} pan={[-60, 0]} dim={0.5} blur={3} />
      <Title kicker="☕ Kafe & resto" text="Pesan dari meja, langsung ke dapur" />
      {/* Tablet kasir */}
      <div style={{ position: 'absolute', left: 560, top: 560, width: 460, transform: `perspective(1400px) rotateY(-16deg) translateX(${(1 - tablet) * 500}px)`, opacity: tablet }}>
        <Glass style={{ padding: 26 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, fontWeight: 800 }}>
            <span>🧾 Kasir</span>
            <span style={{ fontSize: 20, padding: '6px 14px', borderRadius: 999, background: frame >= kasir ? C.ok : 'rgba(255,255,255,0.2)' }}>{frame >= kasir ? '1 pesanan baru' : 'Menunggu'}</span>
          </div>
          <div style={{ marginTop: 18, background: '#fff', color: C.ink, borderRadius: 20, padding: '18px 20px', transform: `scale(${frame >= kasir ? interpolate(frame - kasir, [0, 6, 14], [0.8, 1.05, 1], clamp) : 0})` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.body }}>Meja 7 · QR order</div>
            <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>2× Kopi susu</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.brand, marginTop: 4 }}>{rp(36000)}</div>
          </div>
        </Glass>
      </div>
      {/* Layar dapur */}
      <div style={{ position: 'absolute', left: 560, top: 950, width: 460, transform: `perspective(1400px) rotateY(-16deg) scale(${kds})`, opacity: kds, transformOrigin: 'right center' }}>
        <Glass style={{ padding: 24, background: 'linear-gradient(150deg, rgba(22,163,74,0.35), rgba(255,255,255,0.06))' }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>👨‍🍳 Layar dapur</div>
          <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
            {['Menunggu', 'Dibuat', 'Siap'].map((s, i) => (
              <div key={s} style={{ flex: 1, textAlign: 'center', padding: '12px 0', borderRadius: 14, fontSize: 20, fontWeight: 800, background: i === Math.min(2, Math.floor(Math.max(0, frame - dapur) / 14)) ? C.accent : 'rgba(255,255,255,0.14)', color: i === Math.min(2, Math.floor(Math.max(0, frame - dapur) / 14)) ? C.ink : '#fff' }}>{s}</div>
            ))}
          </div>
        </Glass>
      </div>
      {/* HP pelanggan digenggam */}
      <HandPhone x={70} y={560 + (1 - phoneIn) * 900} w={400} h={800} rot={-6 + (1 - phoneIn) * 10} sleeve="#7c2d12">
        {!scanned ? (
          <AbsoluteFill style={{ background: '#0b0d12', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ color: '#fff', fontSize: 26, fontWeight: 700, position: 'absolute', top: 80 }}>Scan QR meja</div>
            <div style={{ position: 'relative', padding: 26, background: '#fff', borderRadius: 24 }}>
              <QrGlyph size={220} seed={11} />
              {frame >= qr && <div style={{ position: 'absolute', left: 0, right: 0, top: 26 + beam * 220, height: 6, background: C.accent, boxShadow: `0 0 24px ${C.accent}` }} />}
            </div>
            {[0, 1, 2, 3].map(i => <div key={i} style={{ position: 'absolute', width: 70, height: 70, borderColor: C.accent, borderStyle: 'solid', borderWidth: 0, ...[{ left: 50, top: 210, borderLeftWidth: 8, borderTopWidth: 8 }, { right: 50, top: 210, borderRightWidth: 8, borderTopWidth: 8 }, { left: 50, top: 520, borderLeftWidth: 8, borderBottomWidth: 8 }, { right: 50, top: 520, borderRightWidth: 8, borderBottomWidth: 8 }][i] }} />)}
          </AbsoluteFill>
        ) : (
          <div style={{ paddingTop: 70 }}>
            <div style={{ padding: '0 26px', fontSize: 30, fontWeight: 900 }}>Kedai Loka</div>
            <div style={{ padding: '4px 26px 14px', fontSize: 20, fontWeight: 600, color: C.body }}>Meja 7 · pesan dari HP</div>
            {[['Kopi susu', 18000, '☕'], ['Croissant', 22000, '🥐'], ['Es teh', 8000, '🧋']].map(([n, p, e], i) => {
              const picked = i === 0 && frame >= tapItem;
              return (
                <div key={n as string} style={{ margin: '0 20px 12px', display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 18, background: picked ? C.tint : '#fff', border: `3px solid ${picked ? C.brand : '#e6e8ee'}` }}>
                  <div style={{ fontSize: 40 }}>{e}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 24, fontWeight: 800 }}>{n}</div>
                    <div style={{ fontSize: 20, color: C.body, fontWeight: 600 }}>{rp(p as number)}</div>
                  </div>
                  {picked && <div style={{ fontSize: 22, fontWeight: 900, color: C.brand }}>2×</div>}
                </div>
              );
            })}
            <div style={{ position: 'absolute', left: 20, right: 20, bottom: 30, height: 80, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900, color: '#fff', background: frame >= order ? C.ok : C.brand }}>{frame >= order ? 'Terkirim ✓' : `Pesan · ${rp(36000)}`}</div>
          </div>
        )}
      </HandPhone>
      {/* Pesanan terbang ke kasir */}
      {fly > 0 && fly < 1 && (
        <div style={{ position: 'absolute', left: fx - 90, top: fy - 50, width: 180, height: 100, borderRadius: 22, background: '#fff', color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 26, fontWeight: 900, boxShadow: `0 0 0 4px ${C.accent}, 0 30px 60px -10px rgba(0,0,0,0.6)`, transform: `rotate(${(fly - 0.5) * 30}deg) scale(${1 - fly * 0.3})` }}>☕ Meja 7</div>
      )}
      <TapPath sleeve="#e2e8f0" keys={[
        { f: tapItem - 12, x: 330, y: 900 },
        { f: tapItem, x: 300, y: 830, tap: true },
        { f: tapOrder - 10, x: 300, y: 1230 },
        { f: tapOrder, x: 290, y: 1290, tap: true },
        { f: tapOrder + 30, x: 520, y: 1700 },
      ]} />
    </>
  );
}

// =====================================================================
// Adegan 2: toko, scan barcode & stok
// =====================================================================
function Barcode({ w, h }: { w: number; h: number }) {
  const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 4, 1, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2];
  const total = bars.reduce((a, b) => a + b, 0) + bars.length;
  const u = w / total;
  let x = 0;
  return (
    <svg width={w} height={h}>
      {bars.map((b, i) => {
        const r = <rect key={i} x={x} y={0} width={b * u} height={h} fill={C.ink} />;
        x += (b + 1) * u;
        return r;
      })}
    </svg>
  );
}

function Shop({ len, vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const scan = cue(vo, 2, 'barcode', 52);
  const stok = cue(vo, 2, 'stok', 74);
  const notif = cue(vo, 2, 'dikabari', 132);
  const phone = useSpring(6, { damping: 16, stiffness: 110 });
  const product = useSpring(14, { damping: 14 });
  const laser = interpolate(frame, [scan - 16, scan], [0, 1], clamp);
  const hit = frame >= scan;
  const stock = frame < stok ? 12 : frame < stok + 20 ? 12 - Math.floor((frame - stok) / 10) : 10;
  const n = useSpring(notif, { damping: 13 });
  return (
    <>
      <PhotoBg src={img('foto-toko.webp')} len={len} from={1.2} to={1.05} pan={[40, 30]} position="62% 30%" dim={0.45} />
      <Title kicker="🛒 Toko & ritel" text="Scan barcode, stok terpotong sendiri" />
      {/* Notifikasi stok menipis */}
      <div style={{ position: 'absolute', left: 80, right: 80, top: 560, transform: `translateY(${(1 - n) * -120}px) scale(${0.9 + n * 0.1})`, opacity: n }}>
        <Glass style={{ padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 20, background: 'linear-gradient(150deg, rgba(255,201,60,0.4), rgba(255,255,255,0.08))' }}>
          <div style={{ width: 70, height: 70, borderRadius: 20, background: C.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🔔</div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, opacity: 0.85 }}>Loka Kasir · sekarang</div>
            <div style={{ fontSize: 30, fontWeight: 900 }}>Stok Minyak 2L tinggal 3</div>
          </div>
        </Glass>
      </div>
      {/* Kemasan produk dengan barcode */}
      <div style={{ position: 'absolute', left: 600, top: 780, width: 360, height: 470, borderRadius: 30, background: 'linear-gradient(160deg, #fff7e0, #ffd977)', color: C.ink, boxShadow: '0 40px 80px -20px rgba(0,0,0,0.7)', transform: `perspective(1200px) rotateY(-18deg) rotate(4deg) translateY(${(1 - product) * 600}px)`, padding: 30, boxSizing: 'border-box' }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: '#a16207' }}>GULA PASIR</div>
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: '-0.03em' }}>1 kg</div>
        <div style={{ position: 'absolute', left: 30, right: 30, bottom: 30, background: '#fff', borderRadius: 14, padding: 16 }}>
          <Barcode w={268} h={110} />
          <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 20, textAlign: 'center', marginTop: 6 }}>8 991234 567890</div>
        </div>
      </div>
      {/* Sinar laser dari HP ke barcode */}
      {laser > 0 && !hit && <div style={{ position: 'absolute', left: 470, top: 1120, width: 200 * laser + 120, height: 8, background: '#ff3b3b', boxShadow: '0 0 30px #ff3b3b, 0 0 60px #ff3b3b', transform: 'rotate(4deg)', transformOrigin: 'left center', opacity: 0.9 }} />}
      {hit && frame < scan + 8 && <AbsoluteFill style={{ background: 'rgba(34,197,94,0.18)' }} />}
      <HandPhone x={90} y={720 + (1 - phone) * 900} w={400} h={780} rot={8} sleeve="#334155">
        <div style={{ paddingTop: 66 }}>
          <div style={{ padding: '0 24px', fontSize: 28, fontWeight: 900 }}>Toko Berkah</div>
          <div style={{ margin: 20, height: 190, borderRadius: 22, background: '#0b0d12', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ color: hit ? '#4ade80' : '#fff', fontSize: 24, fontWeight: 800 }}>{hit ? '✓ Terbaca' : '▮▯▮▮▯▮ Arahkan ke barcode'}</div>
            <div style={{ position: 'absolute', left: 20, right: 20, top: 92, height: 4, background: '#ff3b3b', boxShadow: '0 0 16px #ff3b3b', opacity: hit ? 0 : 0.5 + Math.sin(frame / 2) * 0.4 }} />
          </div>
          <div style={{ margin: '0 20px', padding: 18, borderRadius: 20, background: '#fff', border: `3px solid ${hit ? C.brand : '#e6e8ee'}`, transform: `scale(${hit ? interpolate(frame - scan, [0, 5, 12], [0.85, 1.04, 1], clamp) : 1})`, opacity: hit ? 1 : 0.35 }}>
            <div style={{ fontSize: 24, fontWeight: 800 }}>Gula pasir 1 kg</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: C.body, fontWeight: 600, marginTop: 4 }}><span>1× · {rp(17500)}</span><span style={{ color: C.brand, fontWeight: 800 }}>{hit ? 'Masuk keranjang' : ''}</span></div>
          </div>
          <div style={{ margin: '16px 20px', padding: 18, borderRadius: 20, background: frame >= stok ? '#fff6dc' : '#fff', border: `3px solid ${frame >= stok ? C.accent : '#e6e8ee'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.body }}>Stok gula</div>
            <div style={{ fontSize: 48, fontWeight: 900, color: frame >= stok ? '#b45309' : C.ink, transform: `scale(${frame >= stok && frame < stok + 24 ? 1 + Math.sin((frame - stok) / 3) * 0.08 : 1})` }}>{stock}</div>
          </div>
        </div>
      </HandPhone>
    </>
  );
}

// =====================================================================
// Adegan 3: gym & les renang, check-in QR
// =====================================================================
function Gym({ vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const renang = cue(vo, 3, 'renang', 34);
  const scan = cue(vo, 3, 'kiu', 88);
  const ok = cue(vo, 3, 'cek-in', 112);
  const masa = cue(vo, 3, 'masa', 138);
  const walk = interpolate(frame, [4, scan - 24], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const raise = interpolate(frame, [scan - 20, scan - 4], [0, 1], { ...clamp, easing: ease });
  const kiosk = useSpring(10, { damping: 15 });
  const success = useSpring(ok - 4, { damping: 11 });
  const ringP = interpolate(frame, [masa, masa + 40], [0, 18 / 30], { ...clamp, easing: Easing.out(Easing.cubic) });
  const swim = useSpring(renang, { damping: 13 });
  const beam = frame >= scan - 6 && frame < ok;
  const wave = frame / 6;
  return (
    <>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, #0b1430 0%, #13265e 60%, #0b1430 100%)' }}>
        {/* Lantai gym dengan garis perspektif */}
        <div style={{ position: 'absolute', left: -200, right: -200, top: 1260, height: 700, background: 'linear-gradient(180deg, #1b2c63, #0b1430)', transform: 'perspective(600px) rotateX(55deg)', transformOrigin: 'top', backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 4px, transparent 4px 140px)' }} />
        <div style={{ position: 'absolute', left: 60, top: 520, fontSize: 240, opacity: 0.06, fontWeight: 900, letterSpacing: '-0.05em' }}>GYM</div>
      </AbsoluteFill>
      <Title kicker="🏋️ Gym & les renang" text="Check-in pakai QR, masa aktif otomatis" />
      {/* Kios check-in */}
      <div style={{ position: 'absolute', left: 620, top: 640, width: 380, transform: `translateX(${(1 - kiosk) * 500}px)` }}>
        <div style={{ height: 520, borderRadius: 40, background: 'linear-gradient(145deg, #2a2f3a, #0b0d12)', padding: 14, boxShadow: '0 50px 100px -30px rgba(0,0,0,0.8), 0 0 0 2px rgba(255,255,255,0.12)' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 28, overflow: 'hidden', background: frame >= ok ? '#ecfdf5' : '#f5f7fb', color: C.ink, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            {frame < ok ? (
              <>
                <div style={{ fontSize: 26, fontWeight: 800, color: C.body }}>Check-in member</div>
                <div style={{ marginTop: 20, width: 200, height: 200, borderRadius: 24, border: `6px dashed ${beam ? C.ok : C.brand}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80 }}>📷</div>
                <div style={{ marginTop: 18, fontSize: 22, fontWeight: 700, color: C.brand }}>Arahkan QR ke kamera</div>
              </>
            ) : (
              <div style={{ transform: `scale(${success})` }}>
                <div style={{ width: 120, height: 120, margin: '0 auto', borderRadius: '50%', background: C.ok, color: '#fff', fontSize: 70, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${12 + Math.sin(frame / 4) * 6}px rgba(22,163,74,0.2)` }}>✓</div>
                <div style={{ fontSize: 34, fontWeight: 900, marginTop: 18 }}>Halo, Dimas!</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.body, marginTop: 6 }}>Check-in 07:12 · Paket Bulanan</div>
              </div>
            )}
          </div>
        </div>
        <div style={{ width: 40, height: 360, margin: '0 auto', background: 'linear-gradient(90deg, #374151, #111827)' }} />
        {beam && <div style={{ position: 'absolute', left: -170, top: 250, width: 200, height: 160, background: 'linear-gradient(90deg, rgba(34,197,94,0.0), rgba(34,197,94,0.45))', clipPath: 'polygon(0 45%, 100% 0, 100% 100%, 0 55%)' }} />}
      </div>
      {/* Member berjalan masuk lalu scan */}
      <div style={{ position: 'absolute', left: interpolate(walk, [0, 1], [-420, 130]), top: 560 }}>
        <Member walk={walk} raise={raise} scale={0.92} />
      </div>
      {/* Masa aktif */}
      {frame >= masa - 4 && (
        <div style={{ position: 'absolute', left: 80, top: 1160, transform: `scale(${spring({ frame: frame - masa + 4, fps: 30, config: { damping: 13 } })})`, transformOrigin: 'left center' }}>
          <Glass style={{ padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 22 }}>
            <svg width="110" height="110" viewBox="0 0 110 110">
              <circle cx="55" cy="55" r="46" stroke="rgba(255,255,255,0.2)" strokeWidth="12" fill="none" />
              <circle cx="55" cy="55" r="46" stroke={C.accent} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={`${ringP * 289} 289`} transform="rotate(-90 55 55)" />
              <text x="55" y="64" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">{Math.round(ringP * 30)}</text>
            </svg>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, opacity: 0.85 }}>Masa aktif tersisa</div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>{Math.round(ringP * 30)} hari</div>
            </div>
          </Glass>
        </div>
      )}
      {/* Les renang: absen murid */}
      <div style={{ position: 'absolute', right: 60, top: 1190, transform: `scale(${swim}) rotate(${(1 - swim) * 10}deg)`, opacity: swim, transformOrigin: 'right center' }}>
        <Glass style={{ padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 14, background: 'linear-gradient(150deg, rgba(56,189,248,0.45), rgba(255,255,255,0.06))', overflow: 'hidden', position: 'relative' }}>
          <div style={{ fontSize: 40 }}>🏊</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, opacity: 0.85 }}>Les renang · absen</div>
            <div style={{ fontSize: 26, fontWeight: 900 }}>Nadia ✓ 5/8 sesi</div>
          </div>
          <svg width="300" height="30" style={{ position: 'absolute', left: 0, bottom: -6, opacity: 0.4 }}>
            <path d={`M0 15 ${Array.from({ length: 16 }, (_, i) => `Q ${i * 20 + 10} ${15 + Math.sin(wave + i) * 10} ${i * 20 + 20} 15`).join(' ')}`} stroke="#bae6fd" strokeWidth="4" fill="none" />
          </svg>
        </Glass>
      </div>
    </>
  );
}

// =====================================================================
// Adegan 4: rental PS & biliar, timer per meja
// =====================================================================
function Rental({ vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const biliar = cue(vo, 4, 'biliar', 44);
  const timer = cue(vo, 4, 'timer', 74);
  const tagih = cue(vo, 4, 'tagihannya', 132);
  const tv = useSpring(4, { damping: 16 });
  const pad = useSpring(10, { damping: 15, stiffness: 110 });
  const grid = useSpring(timer - 6, { damping: 14 });
  const bill = useSpring(tagih, { damping: 11 });
  const t = Math.max(0, frame - timer);
  const secs = 3600 + 12 * 60 + t * 37; // dipercepat supaya terlihat jalan
  const hms = (s: number) => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
  const road = (frame * 18) % 200;
  const tables = [
    { name: 'PS-01', base: 2700, rate: 8000 },
    { name: 'PS-02', base: 1500, rate: 8000 },
    { name: 'PS-03', base: 4320, rate: 10000, focus: true },
    { name: 'Biliar 1', base: 3000, rate: 30000, pool: true },
  ];
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(90% 60% at 50% 35%, #3b1d8f 0%, #120a2c 65%, #07040f 100%)' }} />
      <Title kicker="🎮 Rental PS & biliar" text="Timer per meja, tagihan langsung jadi" />
      {/* TV dengan permainan balap abstrak */}
      <div style={{ position: 'absolute', left: 90, top: 560, width: 900, height: 470, borderRadius: 26, background: '#05060a', padding: 14, boxShadow: '0 0 120px rgba(124,58,237,0.55), 0 0 0 3px #1f2937', transform: `scale(${0.85 + tv * 0.15})`, opacity: tv }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 16, overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #ff7a59 0%, #ffb35c 35%, #3b1d8f 36%, #1a103d 100%)' }}>
          <div style={{ position: 'absolute', left: '50%', top: 150, width: 0, height: 0, borderLeft: '420px solid transparent', borderRight: '420px solid transparent', borderBottom: '300px solid #2a2a3a', transform: 'translateX(-50%)' }} />
          {[0, 1, 2, 3].map(i => {
            const p = ((road + i * 50) % 200) / 200;
            return <div key={i} style={{ position: 'absolute', left: '50%', top: 160 + p * p * 280, width: 8 + p * 30, height: 10 + p * 50, marginLeft: -(4 + p * 15), background: '#fde68a', opacity: p }} />;
          })}
          <div style={{ position: 'absolute', left: 340 + Math.sin(frame / 8) * 60, top: 330, fontSize: 90, transform: `rotate(${Math.cos(frame / 8) * 6}deg)` }}>🏎️</div>
          <div style={{ position: 'absolute', right: 20, top: 16, fontSize: 24, fontWeight: 900, fontFamily: 'ui-monospace, Menlo, monospace', color: '#fff', textShadow: '0 2px 8px #000' }}>LAP 2/3</div>
        </div>
      </div>
      {/* Grid meja dengan timer */}
      <div style={{ position: 'absolute', left: 80, right: 80, top: 1050, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, transform: `translateY(${(1 - grid) * 80}px)`, opacity: grid }}>
        {tables.map(tb => {
          const s = tb.base + t * 37;
          const cost = Math.ceil(s / 3600 * tb.rate / 1000) * 1000;
          const done = tb.focus && frame >= tagih;
          return (
            <Glass key={tb.name} style={{ padding: '16px 20px', borderRadius: 24, background: tb.focus ? 'linear-gradient(150deg, rgba(255,201,60,0.38), rgba(255,255,255,0.06))' : undefined, border: tb.focus ? `2px solid ${C.accent}` : undefined, transform: done ? `scale(${1 + bill * 0.04})` : undefined }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, fontWeight: 800 }}>
                <span>{tb.pool ? '🎱' : '🎮'} {tb.name}</span>
                <span style={{ color: tb.pool && frame < biliar ? 'rgba(255,255,255,0.4)' : '#4ade80' }}>● main</span>
              </div>
              <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 40, fontWeight: 800, marginTop: 4 }}>{done ? hms(secs) : hms(s)}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: done ? C.accent : 'rgba(255,255,255,0.8)' }}>{done ? 'Selesai ✓' : rp(cost)}</div>
            </Glass>
          );
        })}
      </div>
      {/* Tangan memegang stik */}
      <div style={{ position: 'absolute', left: 160, top: 1330, transform: `translateY(${(1 - pad) * 500}px)`, opacity: frame >= tagih + 6 ? interpolate(frame - tagih - 6, [0, 10], [1, 0], clamp) : 1 }}>
        <Controller scale={1} />
      </div>
      {/* Struk tagihan muncul */}
      {frame >= tagih && (
        <div style={{ position: 'absolute', left: 230, top: 880, width: 620, transform: `translateY(${(1 - bill) * 200}px) scale(${0.9 + bill * 0.1})`, opacity: bill }}>
          <div style={{ background: '#fff', color: C.ink, borderRadius: 24, padding: '20px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 30px 80px -20px rgba(0,0,0,0.8)' }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.body }}>PS-03 · selesai main</div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>{rp(Math.ceil(secs / 3600 * 10000 / 1000) * 1000)}</div>
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#fff', background: C.ok, padding: '14px 24px', borderRadius: 16 }}>Bayar ✓</div>
          </div>
        </div>
      )}
    </>
  );
}

// =====================================================================
// Adegan 5: multi outlet, perangkat, offline
// =====================================================================
function Outlets({ vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const dash = cue(vo, 5, 'pantau', 56);
  const pakai = cue(vo, 5, 'pakai', 124);
  const devs = [cue(vo, 5, 'ha', 132), cue(vo, 5, 'tablet', 162), cue(vo, 5, 'terminal', 178), cue(vo, 5, 'komputer', 212)];
  const net = cue(vo, 5, 'internet', 244);
  const jual = cue(vo, 5, 'tetap', 278);
  const panel = useSpring(dash - 20, { damping: 16, stiffness: 110 });
  const toDev = interpolate(frame, [pakai - 8, pakai + 12], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const devImg = useSpring(pakai - 2, { damping: 15 });
  const off = useSpring(net, { damping: 11 });
  const online = useSpring(jual + 4, { damping: 12 });
  const outlets = [
    { n: 'Kedai Loka · Kemang', v: 4250000, c: '#60a5fa' },
    { n: 'Cabang Depok', v: 3120000, c: '#fbbf24' },
    { n: 'Cabang Bekasi', v: 2740000, c: '#34d399' },
  ];
  const grow = interpolate(frame, [dash, dash + 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const tilt = Math.sin(frame / 40) * 3;
  const offline = frame >= net && frame < jual + 4;
  const trx = frame >= net ? Math.min(3, Math.floor((frame - net) / 10) + 1) : 0;
  return (
    <>
      <Title kicker="🏬 Multi outlet" text={frame < pakai ? 'Semua cabang, satu dasbor' : 'Pakai perangkat yang sudah ada'} from={frame < pakai ? 4 : pakai} />
      {/* Dasbor Web Admin */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: 560, transform: `perspective(1600px) rotateX(${14 - panel * 6}deg) rotateY(${-12 + tilt}deg) translateY(${(1 - panel) * 300 - toDev * 700}px) scale(${1 - toDev * 0.4})`, opacity: panel * (1 - toDev) }}>
        <Glass style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, opacity: 0.8 }}>Web Admin · hari ini</div>
              <div style={{ fontSize: 58, fontWeight: 900, letterSpacing: '-0.03em' }}>{rp(Math.round(10110000 * grow / 1000) * 1000)}</div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, padding: '10px 18px', borderRadius: 999, background: 'rgba(34,197,94,0.25)', color: '#86efac' }}>▲ 12%</div>
          </div>
          {outlets.map((o, i) => (
            <div key={o.n} style={{ marginTop: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 800 }}>
                <span>📍 {o.n}</span>
                <span>{rp(Math.round(o.v * grow / 1000) * 1000)}</span>
              </div>
              <div style={{ marginTop: 10, height: 18, borderRadius: 9, background: 'rgba(255,255,255,0.12)' }}>
                <div style={{ width: `${(o.v / 4250000) * 100 * interpolate(frame, [dash + i * 6, dash + 30 + i * 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) })}%`, height: '100%', borderRadius: 9, background: `linear-gradient(90deg, ${o.c}, #fff)`, boxShadow: `0 0 20px ${o.c}` }} />
              </div>
            </div>
          ))}
        </Glass>
      </div>
      {/* Perangkat */}
      {frame >= pakai - 4 && (
        <div style={{ position: 'absolute', left: 70, right: 70, top: 580, transform: `translateY(${(1 - devImg) * 500}px)`, opacity: devImg }}>
          <div style={{ borderRadius: 40, overflow: 'hidden', background: '#e9eef8', boxShadow: '0 50px 100px -30px rgba(0,0,0,0.8)', height: 760, position: 'relative' }}>
            <Img src={img('hero-perangkat.webp')} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 - devImg * 0.06})`, filter: offline ? 'saturate(0.6)' : undefined }} />
            {/* Badge offline / online */}
            {frame >= net && (
              <div style={{ position: 'absolute', left: 30, top: 30, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', borderRadius: 999, fontSize: 28, fontWeight: 900, background: frame >= jual + 4 ? C.ok : '#f59e0b', color: '#fff', transform: `scale(${frame >= jual + 4 ? online : off})`, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)' }}>
                <svg width="38" height="30" viewBox="0 0 38 30">
                  <path d="M2 10 q17 -14 34 0 M8 16 q11 -9 22 0 M14 22 q5 -4 10 0" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <circle cx="19" cy="27" r="3" fill="#fff" />
                  {frame < jual + 4 && <line x1="4" y1="2" x2="34" y2="28" stroke="#fff" strokeWidth="4" strokeLinecap="round" />}
                </svg>
                {frame >= jual + 4 ? 'Tersinkron ✓' : 'Offline, tetap jualan'}
              </div>
            )}
            {Array.from({ length: trx }, (_, i) => (
              <div key={i} style={{ position: 'absolute', right: 30, top: 30 + i * 70, padding: '12px 20px', borderRadius: 18, background: '#fff', color: C.ink, fontSize: 22, fontWeight: 800, boxShadow: '0 16px 30px -10px rgba(0,0,0,0.4)', transform: `translateX(${interpolate(frame - net - i * 10, [0, 8], [200, 0], clamp)}px)` }}>🧾 Transaksi #{1042 + i} tersimpan</div>
            ))}
          </div>
          {/* Chip perangkat */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 26, justifyContent: 'center' }}>
            {['📱 HP', '💻 Tablet', '🖥️ Terminal kasir', '🖱️ Komputer'].map((d, i) => {
              const p = spring({ frame: frame - devs[i], fps: 30, config: { damping: 11 } });
              return <div key={d} style={{ padding: '14px 26px', borderRadius: 999, fontSize: 32, fontWeight: 900, background: frame >= devs[i] && frame < devs[i] + 20 ? C.accent : 'rgba(255,255,255,0.14)', color: frame >= devs[i] && frame < devs[i] + 20 ? C.ink : '#fff', border: '1.5px solid rgba(255,255,255,0.25)', transform: `scale(${p})` }}>{d}</div>;
            })}
          </div>
        </div>
      )}
    </>
  );
}

// =====================================================================
// Adegan 6: harga
// =====================================================================
function Price({ vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const lima = cue(vo, 6, 'lima', 50);
  const bulan = cue(vo, 6, 'sebulan', 80);
  const trx = cue(vo, 6, 'transaksi', 130);
  const kar = cue(vo, 6, 'karyawan', 180);
  const big = useSpring(lima - 6, { damping: 10, stiffness: 110 });
  const n = interpolate(frame, [lima - 6, lima + 20], [0, 59000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const per = useSpring(bulan, { damping: 13 });
  const shine = interpolate((frame - lima) % 60, [0, 30], [-300, 900], clamp);
  const rows = [
    { t: 'Biaya per transaksi', at: trx },
    { t: 'Biaya per karyawan', at: kar },
    { t: 'Biaya setup', at: kar + 18 },
  ];
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(80% 50% at 50% 40%, rgba(13,93,243,0.6), transparent 70%)' }} />
      <Title kicker="💸 Harga" text="Semua fitur, satu harga" />
      <AbsoluteFill style={{ alignItems: 'center', top: 560, textAlign: 'center' }}>
        <div style={{ position: 'relative', fontSize: 200, fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1, transform: `scale(${big})`, background: 'linear-gradient(180deg, #ffffff 10%, #ffd86b 70%, #ffb020)', WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 20px 50px rgba(255,201,60,0.45))', overflow: 'hidden' }}>
          {rp(n)}
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: shine, width: 120, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)', transform: 'skewX(-20deg)', mixBlendMode: 'overlay' }} />
        </div>
        <div style={{ marginTop: 12, fontSize: 48, fontWeight: 800, opacity: per, transform: `translateY(${(1 - per) * 30}px)` }}>per bulan · semua fitur Pro</div>
        <div style={{ marginTop: 50, display: 'flex', flexDirection: 'column', gap: 18, width: 820 }}>
          {rows.map(r => {
            const show = spring({ frame: frame - r.at + 14, fps: 30, config: { damping: 15, stiffness: 150 } });
            const strike = interpolate(frame, [r.at, r.at + 10], [0, 1], { ...clamp, easing: ease });
            const stamp = spring({ frame: frame - r.at - 6, fps: 30, config: { damping: 9 } });
            return (
              <Glass key={r.t} style={{ padding: '22px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transform: `translateX(${(1 - show) * -600}px)`, opacity: show }}>
                <span style={{ position: 'relative', fontSize: 38, fontWeight: 800, opacity: 1 - strike * 0.45 }}>
                  {r.t}
                  <span style={{ position: 'absolute', left: 0, top: '52%', height: 6, width: `${strike * 100}%`, background: '#ff6b6b', borderRadius: 3 }} />
                </span>
                <span style={{ fontSize: 40, fontWeight: 900, color: '#4ade80', transform: `scale(${stamp}) rotate(${(1 - stamp) * -20}deg)` }}>Rp0</span>
              </Glass>
            );
          })}
        </div>
        <div style={{ marginTop: 26, fontSize: 26, fontWeight: 600, opacity: per * 0.8 }}>Harga sudah termasuk PPN</div>
      </AbsoluteFill>
    </>
  );
}

// =====================================================================
// Adegan 7: ajakan, dengan kasir asli
// =====================================================================
function Cta({ vo }: { len: number; vo?: VoMeta | null }) {
  const frame = useCurrentFrame();
  const unduh = cue(vo, 7, 'unduh', 64);
  const url = cue(vo, 7, 'loka', 92);
  const photo = useSpring(2, { damping: 18, stiffness: 90 });
  const logo = useSpring(6, { damping: 12 });
  const pill = useSpring(14, { damping: 10 });
  const site = useSpring(url - 4, { damping: 12 });
  const pulse = 1 + Math.sin(frame / 5) * 0.025;
  const wipe = interpolate(frame, [0, 16], [0, 1], { ...clamp, easing: Easing.bezier(0.7, 0, 0.2, 1) });
  return (
    <AbsoluteFill style={{ clipPath: `circle(${wipe * 160}% at 50% 60%)`, background: 'linear-gradient(180deg, #0d5df3 0%, #142a57 45%, #1b2a48 100%)' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.25), transparent 40%)' }} />
      {/* Kasir asli memegang terminal, berbaur ke latar */}
      <Img src={img('hero-kasir-hijab.png')} style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: 1340, objectFit: 'cover', objectPosition: 'center top', transform: `translateY(${(1 - photo) * 300}px) scale(${1.04 - photo * 0.04})`, WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 18%)', maskImage: 'linear-gradient(180deg, transparent 0%, #000 18%)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, transparent 70%, rgba(7,11,24,0.6) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, textAlign: 'center' }}>
        <Img src={img('logo-white.svg')} style={{ height: 96, transform: `scale(${logo})` }} />
        <div style={{ position: 'relative', fontSize: 58, fontWeight: 900, padding: '26px 56px', borderRadius: 999, background: C.accent, color: C.ink, transform: `scale(${pill * pulse})`, boxShadow: '0 30px 60px -20px rgba(0,0,0,0.5)' }}>Coba gratis 14 hari</div>
        <div style={{ fontSize: 30, fontWeight: 700, opacity: pill, textShadow: '0 4px 20px rgba(0,0,0,0.6)' }}>Dihitung sejak transaksi pertama</div>
        <div style={{ marginTop: 6, transform: `scale(${0.8 + site * 0.2})`, opacity: site }}>
          <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: '-0.02em', textShadow: '0 6px 30px rgba(0,0,0,0.5)' }}>lokakasir.id</div>
          <div style={{ fontSize: 26, fontWeight: 700, opacity: 0.9 }}>Android · iPhone/iPad · Windows</div>
        </div>
      </div>
      <Ripple at={unduh} x={540} y={398} color="#fff" />
    </AbsoluteFill>
  );
}

// =====================================================================
// Caption per kata
// =====================================================================
/** Ejaan untuk TTS → tulisan di caption. */
const SPELL: { said: string[]; show: string }[] = [
  { said: ['pe', 'es'], show: 'PS' },
  { said: ['kiu', 'ar'], show: 'QR' },
  { said: ['sken'], show: 'scan' },
  { said: ['cek-in'], show: 'check-in' },
  { said: ['ha', 'pe'], show: 'HP' },
  { said: ['dasbor'], show: 'dashboard' },
  { said: ['lima', 'puluh', 'sembilan', 'ribu'], show: 'Rp59 ribu' },
  { said: ['empat', 'belas'], show: '14' },
  { said: ['loka', 'kasir', 'titik', 'i', 'd'], show: 'lokakasir.id' },
];

function captionWords(words: Word[]): Word[] {
  const out: Word[] = [];
  for (let i = 0; i < words.length; ) {
    const rule = SPELL.find(r => r.said.every((s, k) => words[i + k] && bare(words[i + k][0]) === s));
    if (rule) {
      const last = words[i + rule.said.length - 1];
      const tail = rule.show === 'lokakasir.id' ? '' : (last[0].match(/[.,?!]+$/)?.[0] ?? '');
      out.push([rule.show + tail, words[i][1], last[2]]);
      i += rule.said.length;
    } else {
      out.push(words[i++]);
    }
  }
  return out;
}

function pages(words: Word[]) {
  const res: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length === 3 || /[.,?!]$/.test(w[0])) {
      res.push(cur);
      cur = [];
    }
  }
  if (cur.length) res.push(cur);
  return res;
}

function Captions({ words }: { words: Word[] }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ps = pages(captionWords(words));
  const idx = ps.findIndex((p, i) => t >= p[0][1] - 0.05 && t < (ps[i + 1]?.[0][1] ?? p[p.length - 1][2] + 0.4) - 0.05);
  if (idx < 0) return null;
  const page = ps[idx];
  const pop = spring({ frame: frame - Math.round(page[0][1] * fps), fps, config: { damping: 13, stiffness: 220 } });
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1470, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18, padding: '14px 30px', borderRadius: 26, background: 'rgba(8,12,28,0.8)', border: '1.5px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', transform: `scale(${0.85 + pop * 0.15})`, fontFamily: FONT, fontSize: 60, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
        {page.map(([w, s], i) => {
          const on = t >= s - 0.03;
          const current = on && (i === page.length - 1 || t < page[i + 1][1] - 0.03);
          return <span key={i} style={{ color: current ? C.accent : on ? '#fff' : 'rgba(255,255,255,0.45)' }}>{w}</span>;
        })}
      </div>
    </div>
  );
}

// =====================================================================
// Komposisi
// =====================================================================
function Sfx({ at, file, volume }: { at: number; file: string; volume: number }) {
  if (at < 0) return null;
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile(`audio/mixkit/${file}`)} volume={volume} />
    </Sequence>
  );
}

const SCENES = [Hook, Cafe, Shop, Gym, Rental, Outlets, Price, Cta];

export default function IklanSatuKasir({ vo }: SatuKasirProps) {
  const { durationInFrames } = useVideoConfig();
  const lens = sceneLengths(vo);
  const at = (i: number) => startOf(lens, i);
  const voice = !!vo;
  const c = (s: number, w: string, f: number) => at(s) + cue(vo, s, w, f);
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: '#070b18' }}>
      <Atmosphere />
      {SCENES.map((S, i) => (
        <Sequence key={i} from={at(i)} durationInFrames={lens[i]}>
          <Shot len={lens[i]}><S len={lens[i]} vo={vo} /></Shot>
        </Sequence>
      ))}
      {vo?.scenes.map((sc, i) => (
        <Sequence key={`vo${i}`} from={at(i) + VO_LEAD} durationInFrames={lens[i] - VO_LEAD}>
          <Audio src={staticFile(`${VO_DIR}/${i}.mp3`)} volume={1} />
          <Captions words={sc.words} />
        </Sequence>
      ))}
      {lens.slice(1).map((_, i) => <Flash key={i} at={at(i + 1)} />)}
      <Vignette />
      <Grain />

      <Audio src={staticFile('audio/loka-beat.m4a')} loop volume={f => interpolate(f, [0, 12, durationInFrames - 36, durationInFrames - 1], [0, voice ? 0.15 : 0.9, voice ? 0.15 : 0.9, 0], clamp)} />

      {/* Hook */}
      {[['kafe', 6], ['toko', 30], ['gym', 54], ['pe', 92]].map(([w, f]) => <Sfx key={w as string} at={c(0, w as string, f as number)} file="pop.mp3" volume={0.4} />)}
      <Sfx at={c(0, 'kasirnya', 160)} file="whoosh-big.mp3" volume={0.35} />
      <Sfx at={c(0, 'satu', 192) - 4} file="impact.mp3" volume={0.45} />
      <Sfx at={c(0, 'loka', 212)} file="logo-hit.mp3" volume={0.3} />
      {lens.slice(1).map((_, i) => <Sfx key={`w${i}`} at={at(i + 1) - 8} file="whoosh.mp3" volume={0.28} />)}
      {/* Kafe */}
      <Sfx at={c(1, 'kiu', 64) + 14} file="ding.mp3" volume={0.3} />
      <Sfx at={c(1, 'kiu', 64) + 22} file="pop.mp3" volume={0.35} />
      <Sfx at={c(1, 'pesanan', 110) - 6} file="pop.mp3" volume={0.35} />
      <Sfx at={c(1, 'kasir', 150)} file="ding.mp3" volume={0.4} />
      <Sfx at={c(1, 'dapur', 180)} file="tick.mp3" volume={0.4} />
      {/* Toko */}
      <Sfx at={c(2, 'barcode', 52)} file="ding.mp3" volume={0.45} />
      <Sfx at={c(2, 'stok', 74)} file="tick.mp3" volume={0.35} />
      <Sfx at={c(2, 'dikabari', 132)} file="ding.mp3" volume={0.4} />
      {/* Gym */}
      <Sfx at={c(3, 'renang', 34)} file="pop.mp3" volume={0.3} />
      <Sfx at={c(3, 'cek-in', 112)} file="ding.mp3" volume={0.45} />
      {/* Rental */}
      <Sfx at={c(4, 'timer', 74)} file="tick.mp3" volume={0.35} />
      <Sfx at={c(4, 'tagihannya', 132)} file="ding.mp3" volume={0.45} />
      {/* Outlet */}
      <Sfx at={c(5, 'pantau', 56)} file="pop.mp3" volume={0.3} />
      {[['ha', 132], ['tablet', 162], ['terminal', 178], ['komputer', 212]].map(([w, f]) => <Sfx key={w as string} at={c(5, w as string, f as number)} file="pop.mp3" volume={0.32} />)}
      <Sfx at={c(5, 'internet', 244)} file="impact.mp3" volume={0.3} />
      <Sfx at={c(5, 'tetap', 278) + 4} file="ding.mp3" volume={0.4} />
      {/* Harga */}
      <Sfx at={c(6, 'lima', 50) - 6} file="impact.mp3" volume={0.45} />
      <Sfx at={c(6, 'transaksi', 130)} file="pop.mp3" volume={0.4} />
      <Sfx at={c(6, 'karyawan', 180)} file="pop.mp3" volume={0.4} />
      <Sfx at={c(6, 'karyawan', 180) + 18} file="pop.mp3" volume={0.35} />
      {/* CTA */}
      <Sfx at={at(7) + 6} file="logo-hit.mp3" volume={0.3} />
      <Sfx at={c(7, 'unduh', 64)} file="pop.mp3" volume={0.4} />
    </AbsoluteFill>
  );
}
