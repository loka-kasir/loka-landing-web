import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from 'remotion';

import { FONT } from '../../src/components/site/videos/kit';

/**
 * Perkakas visual listing toko aplikasi (Play Store, App Store): latar biru
 * merek yang berlapis, bingkai HP/tablet 3D, potongan layar yang diperbesar
 * (callout), dan chip kaca. Semua layar adalah tangkapan asli aplikasi dari
 * emulator (1080×2400 HP, 2560×1600 tablet) di `remotion/public/store/`.
 */

export const store = (f: string) => staticFile(`store/${f}`);

/** Bahasa listing: menentukan teks dan folder tangkapan layar (`hp/` ↔ `hp-en/`). */
export type Lang = 'id' | 'en';
export const LangCtx = createContext<Lang>('id');
export const useLang = () => useContext(LangCtx);
/** `tr('Indonesia', 'English')` sesuai bahasa aktif. */
export const useTr = () => {
  const lang = useLang();
  return (id: string, en: string) => (lang === 'en' ? en : id);
};
export const localize = (lang: Lang, path: string) => (lang === 'en' ? path.replace(/^(hp|tab|rec|ip|ipad|iprec|mac)\//, '$1-en/') : path);

/** Perangkat sumber tangkapan layar: Android (Play) atau iOS Simulator (App Store). */
export type Dev = 'android' | 'ios';
export const DevCtx = createContext<Dev>('android');
export const useDev = () => useContext(DevCtx);
/** `hp/…` → `ip/…` dan `tab/…` → `ipad/…` untuk iOS (beranda HP iOS satu berkas saja). */
export const devPath = (dev: Dev, path: string) => (dev === 'ios' ? path.replace(/^hp\/beranda2\./, 'hp/beranda.').replace(/^hp\//, 'ip/').replace(/^tab\//, 'ipad/') : path);
export const IP_W = 1206;
export const IP_H = 2622;
export const IPAD_W = 2752;
export const IPAD_H = 2064;
export const rp = (lang: Lang, n: number) => `Rp${Math.round(n).toLocaleString(lang === 'en' ? 'en-US' : 'id-ID')}`;

export const P = {
  night: '#030b33',
  deep: '#06208a',
  brand: '#0d5df3',
  sky: '#5aa2ff',
  ice: '#dbe9ff',
  accent: '#ffc93c',
  accentSoft: '#ffe28a',
  ink: '#0b1020',
  ok: '#22c55e',
};

export const HP_W = 1080;
export const HP_H = 2400;
export const TAB_W = 2560;
export const TAB_H = 1600;

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/**
 * Latar biru merek berlapis: gradasi dalam, cahaya di belakang perangkat,
 * bola emas, sorot cahaya, lantai grid perspektif, dan butir halus.
 * `glow` = titik pusat cahaya (pecahan lebar/tinggi kanvas).
 */
export function LuxBg({ w, h, glow = [0.5, 0.7], t = 0, floor = true, children }: { w: number; h: number; glow?: [number, number]; t?: number; floor?: boolean; children?: ReactNode }) {
  const m = Math.max(w, h);
  const dx = Math.sin(t * 0.5) * m * 0.03;
  const dy = Math.cos(t * 0.4) * m * 0.02;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(162deg, ${P.night} 0%, ${P.deep} 34%, ${P.brand} 72%, #3f8cff 100%)`, overflow: 'hidden', fontFamily: FONT }}>
      <div style={{ position: 'absolute', left: w * glow[0] - m * 0.6 + dx, top: h * glow[1] - m * 0.6 + dy, width: m * 1.2, height: m * 1.2, borderRadius: '50%', background: 'radial-gradient(circle, rgba(140,200,255,0.55) 0%, rgba(90,162,255,0.22) 32%, transparent 62%)' }} />
      <div style={{ position: 'absolute', right: -m * 0.28 - dx, top: -m * 0.3 + dy, width: m * 0.85, height: m * 0.85, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,201,60,0.34), rgba(255,201,60,0.08) 40%, transparent 64%)' }} />
      <div style={{ position: 'absolute', left: -m * 0.3 + dx, bottom: -m * 0.35, width: m * 0.9, height: m * 0.9, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.32), transparent 62%)' }} />
      <AbsoluteFill style={{ background: `conic-gradient(from 200deg at 18% -10%, transparent 0deg, rgba(255,255,255,0.10) 18deg, transparent 40deg, rgba(255,255,255,0.07) 62deg, transparent 90deg)`, mixBlendMode: 'screen' }} />
      {floor && (
        <div style={{ position: 'absolute', left: -w * 0.5, right: -w * 0.5, bottom: -h * 0.05, height: h * 0.55, perspective: m * 0.9, maskImage: 'linear-gradient(to top, #000 10%, transparent 85%)', WebkitMaskImage: 'linear-gradient(to top, #000 10%, transparent 85%)' }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: 'rotateX(72deg)',
              transformOrigin: '50% 100%',
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.16) 2px, transparent 2px)',
              backgroundSize: `${m * 0.06}px ${m * 0.06}px`,
              backgroundPosition: `0 ${(t * m * 0.02) % (m * 0.06)}px`,
            }}
          />
        </div>
      )}
      <AbsoluteFill style={{ backgroundImage: NOISE, backgroundSize: '220px 220px', opacity: 0.07, mixBlendMode: 'overlay' }} />
      {children}
    </AbsoluteFill>
  );
}

type Rot = { x?: number; y?: number; z?: number };

function tilt(r: Rot, persp: number) {
  return `perspective(${persp}px) rotateX(${r.x ?? 0}deg) rotateY(${r.y ?? 0}deg) rotateZ(${r.z ?? 0}deg)`;
}

/** Isi layar: gambar atau video tangkapan asli, mengisi layar perangkat. */
export function Screen({ src, video, startFrom, poster }: { src?: string; video?: string; startFrom?: number; poster?: string }) {
  const lang = useLang();
  const dev = useDev();
  const at = (f: string) => store(localize(lang, devPath(dev, f)));
  const fill: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' };
  return (
    <>
      {poster && <Img src={at(poster)} style={fill} />}
      {video ? <OffthreadVideo src={at(video)} startFrom={startFrom} muted style={fill} /> : src ? <Img src={at(src)} style={fill} /> : null}
    </>
  );
}

/**
 * Bingkai ponsel modern (tepi titanium, kamera punch-hole, kilau kaca).
 * `w` = lebar luar; tinggi mengikuti rasio layar 1080×2400.
 */
export function Phone({ w, rot = {}, style, children, shadow = 1 }: { w: number; rot?: Rot; style?: CSSProperties; children: ReactNode; shadow?: number }) {
  const ios = useDev() === 'ios';
  const b = w * (ios ? 0.03 : 0.026);
  const sw = w - b * 2;
  const sh = ios ? (sw * IP_H) / IP_W : (sw * HP_H) / HP_W;
  const h = sh + b * 2;
  const ry = rot.y ?? 0;
  const edge = Math.max(2, w * 0.022);
  return (
    <div style={{ position: 'absolute', width: w, height: h, transform: tilt(rot, w * 6), transformStyle: 'preserve-3d', ...style }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: w * (ios ? 0.17 : 0.15),
          background: 'linear-gradient(140deg, #4a5262 0%, #161a22 22%, #0b0d12 50%, #2a303b 78%, #5b6475 100%)',
          boxShadow: [
            `${ry < 0 ? edge : -edge}px ${edge * 0.4}px 0 -1px #1b1f27`,
            `${ry < 0 ? edge * 1.6 : -edge * 1.6}px ${edge * 0.6}px 0 -2px #0c0e13`,
            `0 ${w * 0.12}px ${w * 0.22}px -${w * 0.06}px rgba(2,8,40,${0.62 * shadow})`,
            `0 ${w * 0.05}px ${w * 0.08}px -${w * 0.03}px rgba(0,0,0,${0.45 * shadow})`,
            'inset 0 0 0 1.5px rgba(255,255,255,0.18)',
          ].join(', '),
        }}
      />
      <div style={{ position: 'absolute', right: -w * 0.012, top: h * 0.2, width: w * 0.014, height: h * 0.09, borderRadius: 4, background: 'linear-gradient(90deg,#2a2f39,#596273)' }} />
      <div style={{ position: 'absolute', right: -w * 0.012, top: h * 0.32, width: w * 0.014, height: h * 0.05, borderRadius: 4, background: 'linear-gradient(90deg,#2a2f39,#596273)' }} />
      <div style={{ position: 'absolute', left: b, top: b, width: sw, height: sh, borderRadius: w * (ios ? 0.145 : 0.125), overflow: 'hidden', background: '#000' }}>
        {children}
        {ios ? (
          <div style={{ position: 'absolute', left: '50%', top: sw * 0.027, width: sw * 0.31, height: sw * 0.092, marginLeft: -sw * 0.155, borderRadius: sw, background: '#000' }} />
        ) : (
          <div style={{ position: 'absolute', left: '50%', top: sw * 0.022, width: sw * 0.034, height: sw * 0.034, marginLeft: -sw * 0.017, borderRadius: '50%', background: '#05070b', boxShadow: '0 0 0 2px #10131a' }} />
        )}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(118deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 26%, transparent 42%)', pointerEvents: 'none' }} />
      </div>
    </div>
  );
}

export const phoneH = (w: number, dev: Dev = 'android') => {
  const b = w * (dev === 'ios' ? 0.03 : 0.026);
  return dev === 'ios' ? ((w - b * 2) * IP_H) / IP_W + b * 2 : ((w - b * 2) * HP_H) / HP_W + b * 2;
};

/** Bingkai tablet mendatar (rasio layar 2560×1600). */
export function Tablet({ w, rot = {}, style, children, shadow = 1 }: { w: number; rot?: Rot; style?: CSSProperties; children: ReactNode; shadow?: number }) {
  const ios = useDev() === 'ios';
  const b = w * 0.02;
  const sw = w - b * 2;
  const sh = ios ? (sw * IPAD_H) / IPAD_W : (sw * TAB_H) / TAB_W;
  const h = sh + b * 2;
  const ry = rot.y ?? 0;
  const edge = Math.max(2, w * 0.009);
  return (
    <div style={{ position: 'absolute', width: w, height: h, transform: tilt(rot, w * 4), transformStyle: 'preserve-3d', ...style }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: w * 0.045,
          background: 'linear-gradient(140deg, #4a5262 0%, #161a22 22%, #0b0d12 50%, #2a303b 78%, #5b6475 100%)',
          boxShadow: [
            `${ry < 0 ? edge : -edge}px ${edge * 0.5}px 0 -1px #1b1f27`,
            `0 ${w * 0.06}px ${w * 0.12}px -${w * 0.03}px rgba(2,8,40,${0.6 * shadow})`,
            `0 ${w * 0.025}px ${w * 0.04}px -${w * 0.015}px rgba(0,0,0,${0.4 * shadow})`,
            'inset 0 0 0 1.5px rgba(255,255,255,0.18)',
          ].join(', '),
        }}
      />
      <div style={{ position: 'absolute', left: b, top: b, width: sw, height: sh, borderRadius: w * 0.028, overflow: 'hidden', background: '#000' }}>
        {children}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 30%, transparent 45%)', pointerEvents: 'none' }} />
      </div>
      <div style={{ position: 'absolute', left: '50%', top: b * 0.38, width: b * 0.34, height: b * 0.34, marginLeft: -b * 0.17, borderRadius: '50%', background: '#05070b' }} />
    </div>
  );
}

export const tabletH = (w: number, dev: Dev = 'android') => {
  const b = w * 0.02;
  return dev === 'ios' ? ((w - b * 2) * IPAD_H) / IPAD_W + b * 2 : ((w - b * 2) * TAB_H) / TAB_W + b * 2;
};

/**
 * Potongan layar asli yang diperbesar, melayang di atas perangkat.
 * `box` = [x0, y0, x1, y1] dalam piksel sumber.
 */
export function Callout({ src, box, iosBox, w, srcW: srcWIn = HP_W, style, rot = 0, radius = 0.045 }: { src: string; box: [number, number, number, number]; iosBox?: [number, number, number, number]; w: number; srcW?: number; style?: CSSProperties; rot?: number; radius?: number }) {
  const lang = useLang();
  const dev = useDev();
  const ios = dev === 'ios';
  const srcW = ios ? (src.startsWith('tab/') ? IPAD_W : IP_W) : srcWIn;
  const [x0, y0, x1, y1] = ios && iosBox ? iosBox : box;
  const s = w / (x1 - x0);
  return (
    <div
      style={{
        position: 'absolute',
        width: w,
        height: (y1 - y0) * s,
        borderRadius: w * radius,
        overflow: 'hidden',
        background: '#fff',
        transform: `rotate(${rot}deg)`,
        boxShadow: `0 ${w * 0.08}px ${w * 0.16}px -${w * 0.04}px rgba(2,8,40,0.6), 0 0 0 ${Math.max(2, w * 0.006)}px rgba(255,255,255,0.85)`,
        ...style,
      }}
    >
      <Img src={store(localize(lang, devPath(dev, src)))} style={{ position: 'absolute', width: srcW * s, left: -x0 * s, top: -y0 * s, maxWidth: 'none' }} />
    </div>
  );
}

/** Chip kaca berisi ikon dan teks. */
export function Chip({ icon, text, size = 34, tone = 'glass', style }: { icon?: ReactNode; text: ReactNode; size?: number; tone?: 'glass' | 'white' | 'accent'; style?: CSSProperties }) {
  const palette = {
    glass: { background: 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))', color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)', iconBg: 'rgba(255,255,255,0.18)', iconFg: '#fff' },
    white: { background: '#fff', color: P.ink, border: '1.5px solid rgba(255,255,255,1)', iconBg: '#eaf1ff', iconFg: P.brand },
    accent: { background: `linear-gradient(135deg, ${P.accentSoft}, ${P.accent})`, color: P.ink, border: '1.5px solid rgba(255,255,255,0.6)', iconBg: 'rgba(255,255,255,0.55)', iconFg: P.ink },
  }[tone];
  return (
    <div
      style={{
        position: 'absolute',
        display: 'inline-flex',
        alignItems: 'center',
        gap: size * 0.4,
        padding: `${size * 0.36}px ${size * 0.7}px ${size * 0.36}px ${icon ? size * 0.36 : size * 0.7}px`,
        borderRadius: 999,
        fontSize: size,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
        background: palette.background,
        color: palette.color,
        border: palette.border,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        boxShadow: `0 ${size * 0.5}px ${size * 1.2}px -${size * 0.3}px rgba(2,8,40,0.5)`,
        ...style,
      }}
    >
      {icon && (
        <span style={{ width: size * 1.45, height: size * 1.45, borderRadius: '50%', background: palette.iconBg, color: palette.iconFg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {icon}
        </span>
      )}
      {text}
    </div>
  );
}

/** Kartu foto menu melayang: foto, nama, harga — seperti petak di layar kasir. */
export function MenuCard({ photo, name, price, w, style, rot = 0, badge }: { photo: string; name: string; price: string; w: number; style?: CSSProperties; rot?: number; badge?: number }) {
  return (
    <div style={{ position: 'absolute', width: w, borderRadius: w * 0.11, background: '#fff', padding: w * 0.05, transform: `rotate(${rot}deg)`, boxShadow: `0 ${w * 0.12}px ${w * 0.24}px -${w * 0.06}px rgba(2,8,40,0.6)`, fontFamily: FONT, ...style }}>
      <div style={{ position: 'relative', width: '100%', aspectRatio: '1', borderRadius: w * 0.08, overflow: 'hidden' }}>
        <Img src={store(`foto/${photo}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {badge != null && (
          <div style={{ position: 'absolute', right: w * 0.04, top: w * 0.04, width: w * 0.17, height: w * 0.17, borderRadius: '50%', background: P.brand, color: '#fff', fontSize: w * 0.1, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 3px #fff' }}>{badge}</div>
        )}
      </div>
      <div style={{ marginTop: w * 0.05, fontSize: w * 0.085, fontWeight: 700, color: P.ink, lineHeight: 1.2 }}>{name}</div>
      <div style={{ marginTop: w * 0.015, fontSize: w * 0.085, fontWeight: 800, color: P.brand }}>{price}</div>
    </div>
  );
}

/** Judul dua baris: baris pertama putih, baris kedua emas berkilau. */
export function Title({ kicker, a, b, sub, size, align = 'center', style, subWidth }: { kicker?: string; a: string; b: string; sub?: string; size: number; align?: 'center' | 'left'; style?: CSSProperties; subWidth?: number }) {
  return (
    <div style={{ position: 'absolute', textAlign: align, color: '#fff', fontFamily: FONT, display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', ...style }}>
      {kicker && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.18, padding: `${size * 0.13}px ${size * 0.32}px`, borderRadius: 999, background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.28)', fontSize: size * 0.3, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: size * 0.32, color: P.ice }}>
          <span style={{ width: size * 0.14, height: size * 0.14, borderRadius: '50%', background: P.accent, boxShadow: `0 0 ${size * 0.2}px ${P.accent}` }} />
          {kicker}
        </div>
      )}
      <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.04em', textShadow: '0 6px 30px rgba(2,8,40,0.35)' }}>{a}</div>
      <div
        style={{
          fontSize: size,
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: '-0.04em',
          backgroundImage: `linear-gradient(100deg, #fff3c4 0%, ${P.accent} 45%, #ffb020 100%)`,
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          paddingBottom: size * 0.06,
        }}
      >
        {b}
      </div>
      {sub && <div style={{ marginTop: size * 0.28, fontSize: size * 0.36, fontWeight: 500, lineHeight: 1.4, color: 'rgba(235,243,255,0.88)', maxWidth: subWidth }}>{sub}</div>}
    </div>
  );
}

/** Ikon aplikasi Loka (sama dengan ikon di Play Store). */
export function AppIcon({ size, style }: { size: number; style?: CSSProperties }) {
  return <Img src={store('app-icon.png')} style={{ position: 'absolute', width: size, height: size, borderRadius: size * 0.24, boxShadow: `0 ${size * 0.2}px ${size * 0.5}px -${size * 0.15}px rgba(2,8,40,0.6), 0 0 0 ${Math.max(2, size * 0.03)}px rgba(255,255,255,0.25)`, ...style }} />;
}

export function Wordmark({ h, style }: { h: number; style?: CSSProperties }) {
  return <Img src={staticFile('images/site/logo-white.svg')} style={{ position: 'absolute', height: h, ...style }} />;
}

/** Bingkai MacBook: layar 16:10 (tangkapan jendela 1920×1200) dan alas aluminium. */
export function Laptop({ w, rot = {}, style, children }: { w: number; rot?: Rot; style?: CSSProperties; children: ReactNode }) {
  const b = w * 0.018;
  const sw = w - b * 2;
  const sh = (sw * 1200) / 1920;
  const lid = sh + b * 2 + w * 0.012;
  return (
    <div style={{ position: 'absolute', width: w, height: lid + w * 0.035, transform: tilt(rot, w * 4), transformStyle: 'preserve-3d', ...style }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: lid, borderRadius: `${w * 0.028}px ${w * 0.028}px ${w * 0.006}px ${w * 0.006}px`, background: '#0b0d12', boxShadow: `0 ${w * 0.06}px ${w * 0.12}px -${w * 0.03}px rgba(2,8,40,0.6), inset 0 0 0 ${Math.max(2, w * 0.002)}px #3a404c` }} />
      <div style={{ position: 'absolute', left: b, top: b, width: sw, height: sh, borderRadius: w * 0.008, overflow: 'hidden', background: '#000' }}>
        {children}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 30%, transparent 45%)' }} />
      </div>
      <div style={{ position: 'absolute', left: '50%', top: b * 0.25, width: w * 0.09, height: b * 0.55, marginLeft: -w * 0.045, borderRadius: w, background: '#000' }} />
      <div style={{ position: 'absolute', left: -w * 0.06, top: lid - 2, width: w * 1.12, height: w * 0.028, borderRadius: `0 0 ${w * 0.03}px ${w * 0.03}px`, background: 'linear-gradient(180deg, #d9dde4 0%, #b4bac5 55%, #8a909c 100%)', boxShadow: `0 ${w * 0.03}px ${w * 0.05}px -${w * 0.02}px rgba(2,8,40,0.55)` }} />
      <div style={{ position: 'absolute', left: '50%', top: lid - 2, width: w * 0.16, height: w * 0.008, marginLeft: -w * 0.08, borderRadius: `0 0 ${w * 0.01}px ${w * 0.01}px`, background: '#9ba1ad' }} />
    </div>
  );
}
export const laptopH = (w: number) => ((w - w * 0.036) * 1200) / 1920 + w * 0.036 + w * 0.012 + w * 0.035;
