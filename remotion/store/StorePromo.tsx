import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Car, ChefHat, CloudOff, Coffee, Dumbbell, Gamepad2, Printer, QrCode, RefreshCw, Scissors, Store, Trophy, Wallet, WashingMachine } from 'lucide-react';

import { AppIcon, Callout, Chip, devPath, DevCtx, HP_H, HP_W, IP_H, IP_W, LangCtx, localize, useDev, LuxBg, MenuCard, P, Phone, phoneH, rp, store, TAB_H, TAB_W, Tablet, tabletH, useLang, useTr, Wordmark, type Lang } from './StoreKit';
import { FONT } from '../../src/components/site/videos/kit';

/**
 * Video listing toko aplikasi dari rekaman layar asli (emulator):
 * - `Play-Promo` 1920×1080 untuk YouTube → kolom "Video promosi" Play Console
 *   (tampil paling depan di carousel, feature graphic jadi thumbnail).
 * - `AppStore-Preview` 886×1920 (app preview iPhone 6.5"/6.9", ≤ 30 detik).
 *
 * Waktu ketukan (detik video) diukur dari log `input tap` saat merekam,
 * dicocokkan dengan perubahan frame pertama (scene detection ffmpeg).
 */

const FPS = 30;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

type Tap = { t: number; x: number; y: number };

// Rekaman HP 1080×2400 dan tablet 2560×1600, detik video.
const REC = {
  kasir: { file: 'rec/kasir.mp4', len: 13.8, taps: [[2.4, 180, 1060], [3.35, 540, 1600], [4.3, 540, 1060], [5.04, 540, 1060], [6.0, 900, 1060], [7.47, 905, 2040], [9.74, 706, 2240], [11.81, 283, 824], [13.49, 521, 2240]] },
  dapur: { file: 'rec/dapur.mp4', len: 10.9, taps: [[2.23, 879, 790], [3.31, 330, 1164], [4.99, 505, 367], [6.86, 569, 1194], [8.54, 847, 367]] },
  laporan: { file: 'rec/laporan.mp4', len: 13.9, taps: [[5.32, 929, 1254], [7.6, 332, 1390]] },
  tabKasir: { file: 'rec/tab-kasir.mp4', len: 6.4, taps: [[2.35, 580, 597], [3.24, 916, 597], [4.1, 1593, 1109], [4.78, 1593, 1109], [5.66, 1593, 597]] },
} as const;

// Rekaman versi English (aplikasi berbahasa Inggris, build 1.70). `kasir` gabungan 3 potongan.
const REC_EN: Record<keyof typeof REC, { file: string; len: number; taps: readonly (readonly number[])[] }> = {
  kasir: { file: 'rec-en/kasir.mp4', len: 11.5, taps: [[2.25, 540, 1000], [3.21, 200, 1000], [4.16, 880, 1550], [4.93, 880, 1550], [5.89, 200, 1550], [7.19, 796, 2240], [8.1, 282, 1165], [9.78, 540, 2240]] },
  dapur: { file: 'rec-en/dapur.mp4', len: 11.06, taps: [[2.25, 856, 802], [3.31, 301, 1291], [4.98, 540, 360], [7.23, 880, 360], [9.49, 540, 360]] },
  laporan: { file: 'rec-en/laporan.mp4', len: 13.43, taps: [[5.34, 929, 1665], [7.6, 540, 1396]] },
  tabKasir: { file: 'rec-en/tab-kasir.mp4', len: 9.5, taps: [[2.22, 580, 597], [3.09, 916, 597], [3.98, 1593, 1109], [4.71, 1593, 1109], [5.59, 1593, 597], [6.46, 1254, 1109]] },
};
// Rekaman iOS Simulator (iPhone 17 Pro), koordinat ketukan dalam point 402×874. `kasir` gabungan 3 potongan.
type RecSet = Record<keyof typeof REC, { file: string; len: number; taps: readonly (readonly number[])[] }>;
const REC_IOS: RecSet = {
  kasir: { file: 'iprec/kasir.mp4', len: 14.2, taps: [[2.47, 74, 400], [3.64, 201, 400], [4.81, 328, 600], [6.07, 328, 600], [7.23, 74, 600], [8.66, 296, 804], [10.33, 105, 449], [12.2, 257, 804]] },
  dapur: { file: 'iprec/dapur.mp4', len: 12.9, taps: [[2.57, 319, 314], [3.83, 112, 545], [5.69, 201, 148], [8.16, 328, 148], [10.63, 201, 148]] },
  laporan: { file: 'iprec/laporan.mp4', len: 15.7, taps: [[6.19, 346, 630], [8.9, 201, 528]] },
  tabKasir: REC_EN.tabKasir,
};
const REC_IOS_EN: RecSet = {
  kasir: { file: 'iprec-en/kasir.mp4', len: 14.63, taps: [[2.49, 74, 400], [3.66, 201, 400], [4.83, 328, 600], [6.29, 328, 600], [7.47, 74, 600], [8.72, 296, 804], [9.53, 105, 449], [11.39, 257, 804]] },
  dapur: { file: 'iprec-en/dapur.mp4', len: 11.13, taps: [[2.67, 319, 314], [3.95, 112, 409], [5.83, 201, 148], [8.3, 328, 148], [10.77, 201, 148]] },
  laporan: { file: 'iprec-en/laporan.mp4', len: 16.13, taps: [[6.23, 346, 630], [8.93, 201, 528]] },
  tabKasir: REC_EN.tabKasir,
};
const recsFor = (lang: Lang, dev: 'android' | 'ios' = 'android'): RecSet => (dev === 'ios' ? (lang === 'en' ? REC_IOS_EN : REC_IOS) : lang === 'en' ? REC_EN : REC);
const taps = (k: keyof typeof REC, lang: Lang = 'id', dev: 'android' | 'ios' = 'android'): Tap[] => recsFor(lang, dev)[k].taps.map(([t, x, y]) => ({ t, x, y }));
/** Detik video saat layar "Pembayaran Berhasil" muncul di rekaman kasir. */
const PAID_AT = { id: 13.62, en: 9.85 };

/** Riak ketukan di atas layar: lingkaran putih + cincin biru. */
function Ripples({ list, from, rate, srcW, srcH }: { list: Tap[]; from: number; rate: number; srcW: number; srcH: number }) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {list.map((tp, i) => {
        const at = ((tp.t - from) / rate) * FPS;
        const d = frame - at;
        if (d < -6 || d > 22) return null;
        const press = d < 0 ? 1 - Math.abs(d) / 6 : Math.max(0, 1 - d / 6);
        const ring = Math.max(0, d) / 22;
        return (
          <div key={i} style={{ position: 'absolute', left: `${(tp.x / srcW) * 100}%`, top: `${(tp.y / srcH) * 100}%`, width: 0, height: 0 }}>
            <div style={{ position: 'absolute', width: 150, height: 150, left: -75, top: -75, borderRadius: '50%', border: `8px solid ${P.brand}`, transform: `scale(${0.3 + ring * 1.1})`, opacity: d >= 0 ? 1 - ring : 0 }} />
            <div style={{ position: 'absolute', width: 96, height: 96, left: -48, top: -48, borderRadius: '50%', background: 'rgba(255,255,255,0.75)', border: '5px solid rgba(11,16,32,0.55)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', transform: `scale(${1 - press * 0.25})`, opacity: d < 16 ? 1 : 1 - (d - 16) / 6 }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

/** Isi layar dari rekaman; setelah rekaman habis, tahan di gambar terakhir. */
function RecScreen({ k, from, rate, hold, srcW = HP_W, srcH = HP_H, ripples = true }: { k: keyof typeof REC; from: number; rate: number; hold: string; srcW?: number; srcH?: number; ripples?: boolean }) {
  const frame = useCurrentFrame();
  const lang = useLang();
  const dev = useDev();
  const r = recsFor(lang, dev)[k];
  const endAt = Math.floor(((r.len - from) / rate) * FPS) - 2;
  const fill: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
  return (
    <AbsoluteFill>
      {frame < endAt ? <OffthreadVideo src={store(r.file)} startFrom={Math.round(from * FPS)} playbackRate={rate} muted style={fill} /> : <Img src={store(localize(lang, devPath(dev, hold)))} style={fill} />}
      {ripples && <Ripples list={taps(k, lang, dev)} from={from} rate={rate} srcW={srcW} srcH={srcH} />}
    </AbsoluteFill>
  );
}

/** Masuk/keluar adegan: zoom + blur + fade; isi tetap bergerak pelan. */
function Scene({ len, children, inDur = 12, outDur = 10 }: { len: number; children: ReactNode; inDur?: number; outDur?: number }) {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [0, inDur], [0, 1], { ...clamp, easing: ease });
  const b = interpolate(frame, [len - outDur, len], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ opacity: Math.min(a, 1 - b), transform: `scale(${1.06 - a * 0.06 + b * 0.08})`, filter: `blur(${(1 - a) * 14 + b * 18}px)` }}>
      {children}
    </AbsoluteFill>
  );
}

/** Judul kinetik: kata naik satu per satu. Baris kedua emas. */
function Kinetic({ a, b, size, from = 0, align = 'left', style }: { a: string; b?: string; size: number; from?: number; align?: 'left' | 'center'; style?: CSSProperties }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const line = (text: string, start: number, gold: boolean) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: align === 'center' ? 'center' : 'flex-start', columnGap: size * 0.26 }}>
      {text.split(' ').map((w, i) => {
        const p = spring({ frame: frame - start - i * 3, fps, config: { damping: 16, stiffness: 150 } });
        return (
          <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingBottom: size * 0.1, marginBottom: -size * 0.1 }}>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${(1 - p) * 115}%) rotate(${(1 - p) * 7}deg)`,
                ...(gold ? { backgroundImage: `linear-gradient(100deg, #fff3c4 0%, ${P.accent} 45%, #ffb020 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } : { color: '#fff' }),
              }}
            >
              {w}
            </span>
          </span>
        );
      })}
    </div>
  );
  return (
    <div style={{ position: 'absolute', fontFamily: FONT, fontSize: size, fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.04em', textAlign: align, textShadow: '0 8px 40px rgba(2,8,40,0.35)', ...style }}>
      {line(a, from, false)}
      {b && line(b, from + a.split(' ').length * 3 + 2, true)}
    </div>
  );
}

function Pop({ at, children, from = 'left' }: { at: number; children: ReactNode; from?: 'left' | 'center' }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - at, fps, config: { damping: 12, stiffness: 170 } });
  return <div style={{ position: 'absolute', inset: 0, transform: `scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 1.6), transformOrigin: from === 'left' ? '0% 50%' : '50% 50%' }}>{children}</div>;
}

const ic = (Icon: typeof Coffee, s: number) => <Icon size={s} strokeWidth={2.4} />;

const PHOTOS = ['es-kopi-susu-gula-aren', 'nasi-goreng-spesial', 'cappuccino', 'ayam-goreng-crispy', 'iced-latte', 'mie-ayam-bakso', 'es-jeruk-segar', 'soto-ayam-lamongan', 'iced-lemon-tea', 'mie-goreng-jawa', 'croissant-butter', 'bakso-kuah-urat', 'pisang-goreng-keju', 'martabak-manis', 'roti-bun-keju', 'donat-gula'];

// =====================================================================
// PLAY PROMO 1920×1080
// =====================================================================

type Word = [string, number, number];
export type VoMeta = { voice: string; model: string; scenes: { dur: number; words: Word[] }[] };
export type PromoProps = { vo?: VoMeta | null; lang?: Lang };

const KEYS = ['hook', 'kasir', 'struk', 'dapur', 'laporan', 'multi', 'usaha', 'outro'] as const;
type Key = (typeof KEYS)[number];
// Panjang dasar (frame); dengan narasi, adegan diperpanjang sampai kalimatnya selesai.
const BASE: Record<Key, number> = { hook: 78, kasir: 232, struk: 70, dapur: 138, laporan: 150, multi: 136, usaha: 66, outro: 110 };
const X = 10; // tumpang tindih antar adegan
const VO_LEAD = 8;
const VO_TAIL = 14;
const voDir = (lang: Lang = 'id') => (lang === 'en' ? 'audio/vo/StorePromoEN' : 'audio/vo/StorePromo');

function promoLens(vo?: VoMeta | null) {
  return KEYS.map((k, i) => {
    const d = vo?.scenes[i]?.dur;
    return d === undefined ? BASE[k] : Math.max(BASE[k], Math.ceil(d * FPS) + VO_LEAD + VO_TAIL);
  });
}
const promoStarts = (lens: number[]) => lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b - X, 0));
export const promoFrames = (vo?: VoMeta | null) => {
  const lens = promoLens(vo);
  return promoStarts(lens)[lens.length - 1] + lens[lens.length - 1];
};

export async function promoCalculateMetadata({ props }: { props: PromoProps }) {
  let vo: VoMeta | null = null;
  try {
    const res = await fetch(staticFile(`${voDir(props.lang)}/meta.json`));
    if (res.ok) vo = (await res.json()) as VoMeta;
  } catch {
    vo = null;
  }
  return { durationInFrames: promoFrames(vo), props: { ...props, vo } };
}

function Hook({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const t = frame / FPS;
  const cols = 8;
  return (
    <Scene len={len} inDur={1}>
      <LuxBg w={1920} h={1080} t={t} glow={[0.5, 0.5]} floor={false}>
        <AbsoluteFill style={{ perspective: 1800 }}>
          <div style={{ position: 'absolute', left: -160, top: -220, width: 2240, height: 1500, transform: `rotateX(28deg) rotateZ(-10deg) translateY(${-frame * 2.2}px)`, transformStyle: 'preserve-3d' }}>
            {Array.from({ length: 32 }).map((_, i) => {
              const c = i % cols;
              const r = Math.floor(i / cols);
              const p = spring({ frame: frame - (c + r) * 1.5, fps: FPS, config: { damping: 18, stiffness: 90 } });
              return (
                <Img
                  key={i}
                  src={store(`foto/${PHOTOS[(i * 5) % PHOTOS.length]}.jpg`)}
                  style={{ position: 'absolute', left: c * 280, top: r * 330 + (c % 2) * 120, width: 250, height: 300, objectFit: 'cover', borderRadius: 28, opacity: p * 0.9, transform: `translateZ(${(1 - p) * -600}px) scale(${0.7 + p * 0.3})`, boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)' }}
                />
              );
            })}
          </div>
        </AbsoluteFill>
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, rgba(3,11,51,0.88) 0%, rgba(3,11,51,0.62) 45%, rgba(3,11,51,0.2) 80%)' }} />
        <Kinetic a={tr('Usaha makin ramai?', 'Business getting busier?')} b={tr('Kasirnya harus secepat ini.', 'Your checkout, this fast.')} size={104} from={8} align="center" style={{ left: 0, right: 0, top: 360 }} />
      </LuxBg>
    </Scene>
  );
}

function SideText({ kicker, a, b, chips }: { kicker: string; a: string; b: string; chips?: { at: number; node: ReactNode }[] }) {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [4, 18], [0, 1], { ...clamp, easing: ease });
  return (
    <>
      <div style={{ position: 'absolute', left: 130, top: 250, opacity: k, transform: `translateX(${(1 - k) * -30}px)`, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '10px 22px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', border: '1.5px solid rgba(255,255,255,0.28)', color: P.ice, fontFamily: FONT, fontSize: 26, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
        <span style={{ width: 12, height: 12, borderRadius: '50%', background: P.accent, boxShadow: `0 0 16px ${P.accent}` }} />
        {kicker}
      </div>
      <Kinetic a={a} b={b} size={92} from={8} style={{ left: 130, top: 330, width: 820 }} />
      {chips?.map((c, i) => (
        <Pop key={i} at={c.at}>
          {c.node}
        </Pop>
      ))}
    </>
  );
}

function Kasir({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const t = frame / FPS;
  const rot = interpolate(frame, [0, len], [-20, -8], clamp);
  const pw = 520;
  const rise = spring({ frame: frame - 2, fps: FPS, config: { damping: 18, stiffness: 80 } });
  return (
    <Scene len={len}>
      <LuxBg w={1920} h={1080} t={t + 3} glow={[0.68, 0.55]}>
        <SideText
          kicker={tr('Kasir', 'Checkout')}
          a={tr('Pilih menu. Tap.', 'Pick. Tap.')}
          b={tr('Langsung bayar.', 'Get paid.')}
          chips={[
            { at: 60, node: <Chip icon={ic(Wallet, 28)} text={tr('Tunai · QRIS · Transfer', 'Cash · QRIS · Transfer')} size={32} tone="white" style={{ left: 130, top: 610 }} /> },
            { at: 90, node: <Chip icon={ic(CloudOff, 28)} text={tr('Tetap jalan saat offline', 'Works offline')} size={32} tone="accent" style={{ left: 130, top: 710 }} /> },
          ]}
        />
        <Phone w={pw} rot={{ y: rot, x: 6, z: -2 }} style={{ left: 1130, top: 1080 - phoneH(pw) * 0.78 + (1 - rise) * 500 }}>
          <RecScreen k="kasir" from={1.6} rate={1.6} hold="hp/sukses.png" />
        </Phone>
        <MenuCard photo="es-kopi-susu-gula-aren" name="Es Kopi Susu Gula Aren" price="Rp22.000" w={220} rot={-8} style={{ left: 930, top: 330 + Math.sin(t * 1.4) * 10, opacity: rise }} />
        <MenuCard photo="cappuccino" name="Cappuccino" price="Rp26.000" w={200} rot={8} style={{ left: 1640, top: 560 + Math.cos(t * 1.2) * 12, opacity: rise }} />
      </LuxBg>
    </Scene>
  );
}

function Struk({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const t = frame / FPS;
  const reveal = interpolate(frame, [6, 46], [0, 1], { ...clamp, easing: ease });
  const rw = 520;
  const rh = (rw * (1560 - 230)) / (2500 - 1500);
  return (
    <Scene len={len}>
      <LuxBg w={1920} h={1080} t={t + 11} glow={[0.62, 0.5]}>
        <SideText
          kicker={tr('Struk', 'Receipts')}
          a={tr('Struk instan.', 'Instant receipts.')}
          b={tr('Cetak / kirim WA.', 'Print or WhatsApp.')}
          chips={[{ at: 26, node: <Chip icon={ic(Printer, 28)} text={tr('Printer Bluetooth 58/80 mm', 'Bluetooth printer 58/80 mm')} size={32} tone="white" style={{ left: 130, top: 610 }} /> }]}
        />
        <div style={{ position: 'absolute', left: 1180, top: 120, width: rw + 80, height: 40, borderRadius: 20, background: 'linear-gradient(180deg,#1b2030,#0b0d14)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }} />
        <div style={{ position: 'absolute', left: 1220, top: 140, width: rw, height: rh * reveal, overflow: 'hidden' }}>
          <Callout src="tab/struk.png" box={[1500, 230, 2500, 1560]} srcW={TAB_W} w={rw} radius={0.01} style={{ left: 0, bottom: 0, top: 'auto' }} />
        </div>
      </LuxBg>
    </Scene>
  );
}

function Dapur({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const t = frame / FPS;
  const rot = interpolate(frame, [0, len], [-16, -8], clamp);
  const pw = 520;
  return (
    <Scene len={len}>
      <LuxBg w={1920} h={1080} t={t + 14} glow={[0.7, 0.5]}>
        <Tablet w={880} rot={{ y: 22, x: 6, z: 1 }} style={{ left: 1000, top: 300, opacity: 0.95 }} shadow={0.8}>
          <Img src={store(localize(useLang(), 'tab/dapur.png'))} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Tablet>
        <SideText
          kicker={tr('Meja & Dapur', 'Tables & Kitchen')}
          a={tr('Pesanan langsung', 'Orders go straight')}
          b={tr('masuk dapur.', 'to the kitchen.')}
          chips={[
            { at: 40, node: <Chip icon={ic(ChefHat, 28)} text={tr('Masuk → Dimasak → Siap', 'Incoming → Cooking → Ready')} size={32} tone="accent" style={{ left: 130, top: 610 }} /> },
            { at: 70, node: <Chip icon={ic(QrCode, 28)} text={tr('Tamu pesan dari QR meja', 'Guests order via table QR')} size={32} style={{ left: 130, top: 710 }} /> },
          ]}
        />
        <Phone w={pw} rot={{ y: rot, x: 6, z: -2 }} style={{ left: 1300, top: 1080 - phoneH(pw) * 0.78 }}>
          <RecScreen k="dapur" from={1.7} rate={1.3} hold="hp/kds-masak.png" />
        </Phone>
      </LuxBg>
    </Scene>
  );
}

function Laporan({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const rot = interpolate(frame, [0, len], [-18, -8], clamp);
  const pw = 540;
  const lang = useLang();
  const tr = useTr();
  const n = interpolate(frame, [14, 70], [0, lang === 'en' ? 3537000 : 3302000], { ...clamp, easing: Easing.out(Easing.cubic) });
  const k = spring({ frame: frame - 10, fps: FPS, config: { damping: 14 } });
  return (
    <Scene len={len}>
      <LuxBg w={1920} h={1080} t={t + 19} glow={[0.68, 0.55]}>
        <SideText kicker={tr('Laporan', 'Reports')} a={tr('Omzet & laba,', 'Revenue & profit,')} b={tr('real-time.', 'in real time.')} />
        <div style={{ position: 'absolute', left: 130, top: 600, padding: '26px 36px', borderRadius: 32, background: '#fff', boxShadow: '0 40px 80px -30px rgba(2,8,40,0.7)', transform: `scale(${0.7 + k * 0.3}) rotate(-2deg)`, opacity: Math.min(1, k * 1.5), transformOrigin: '0 50%', fontFamily: FONT }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#5a5f6b' }}>{tr('Omzet hari ini', "Today's revenue")}</div>
          <div style={{ fontSize: 76, fontWeight: 800, color: P.ink, letterSpacing: '-0.03em' }}>{rp(lang, n)}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: '#16a34a' }}>{tr('58 transaksi · laba kotor Rp2.084.000', '60 transactions · gross profit Rp2,235,000')}</div>
        </div>
        <Phone w={pw} rot={{ y: rot, x: 6, z: -2 }} style={{ left: 1200, top: 1080 - phoneH(pw) * 0.78 }}>
          <RecScreen k="laporan" from={1.4} rate={1.5} hold="hp/lap-penjualan2.png" />
        </Phone>
        <Pop at={70} from="center">
          <Callout src="hp/jamramai.png" box={[40, 880, 1040, 1200]} w={460} rot={3} style={{ left: 1430, top: 760 }} />
        </Pop>
      </LuxBg>
    </Scene>
  );
}

function Multi({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const t = frame / FPS;
  const tw = 1120;
  const rot = interpolate(frame, [0, len], [-22, -12], clamp);
  return (
    <Scene len={len}>
      <LuxBg w={1920} h={1080} t={t + 24} glow={[0.62, 0.55]}>
        <SideText
          kicker={tr('HP · Tablet · Layar dapur', 'Phone · Tablet · Kitchen screen')}
          a={tr('HP & tablet,', 'Phone & tablet,')}
          b={tr('satu data.', 'always in sync.')}
          chips={[
            { at: 40, node: <Chip icon={ic(RefreshCw, 28)} text={tr('Sinkron otomatis', 'Auto sync')} size={32} tone="white" style={{ left: 130, top: 610 }} /> },
            { at: 64, node: <Chip icon={ic(CloudOff, 28)} text={tr('Internet putus? Tetap jualan', 'Internet down? Keep selling')} size={32} tone="accent" style={{ left: 130, top: 710 }} /> },
          ]}
        />
        <Tablet w={tw} rot={{ y: rot, x: 6, z: -1 }} style={{ left: 820, top: (1080 - tabletH(tw)) / 2 + 30 }}>
          <RecScreen k="tabKasir" from={1.8} rate={1} hold="tab/kasir-cart.png" srcW={TAB_W} srcH={TAB_H} />
        </Tablet>
        <Phone w={300} rot={{ y: 14, x: 4, z: 3 }} style={{ left: 740, top: 470 }}>
          <Img src={store(localize(useLang(), 'hp/kasir-cart.png'))} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Phone>
      </LuxBg>
    </Scene>
  );
}

const USAHA: [typeof Coffee, string, string][] = [
  [Coffee, 'Kafe & Resto', 'Cafés & Restaurants'],
  [Store, 'Warung & Toko', 'Shops & Stalls'],
  [Scissors, 'Salon & Jasa', 'Salons & Services'],
  [WashingMachine, 'Laundry', 'Laundry'],
  [Gamepad2, 'Rental PS', 'PlayStation Rental'],
  [Car, 'Rental Mobil', 'Car Rental'],
  [Dumbbell, 'Gym & Member', 'Gyms & Members'],
  [Trophy, 'Sewa Lapangan', 'Court Rental'],
];

function Usaha({ w, h, len }: { w: number; h: number; len: number }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const portrait = h > w;
  const cols = portrait ? 2 : 4;
  const cw = portrait ? 400 : 400;
  return (
    <Scene len={len}>
      <LuxBg w={w} h={h} t={frame / FPS + 30} glow={[0.5, 0.5]} floor={false}>
        <Kinetic a={tr('Satu aplikasi,', 'One app,')} b={tr('semua jenis usaha.', 'every kind of business.')} size={portrait ? 92 : 96} from={2} align="center" style={{ left: 0, right: 0, top: portrait ? 380 : 170 }} />
        {USAHA.map(([I, idLabel, enLabel], i) => {
          const label = tr(idLabel, enLabel);
          const c = i % cols;
          const r = Math.floor(i / cols);
          const left = (w - cols * cw - (cols - 1) * 30) / 2 + c * (cw + 30);
          const top = (portrait ? 760 : 520) + r * 130;
          return (
            <Pop key={label} at={10 + i * 3} from="center">
              <Chip icon={ic(I, 30)} text={label} size={36} tone={i % 3 === 0 ? 'white' : i % 3 === 1 ? 'glass' : 'accent'} style={{ left, top, width: cw, justifyContent: 'flex-start', boxSizing: 'border-box' }} />
            </Pop>
          );
        })}
      </LuxBg>
    </Scene>
  );
}

function Outro({ w, h, len, pill = 'Android · iPhone · iPad · Windows' }: { w: number; h: number; len: number; pill?: string }) {
  const frame = useCurrentFrame();
  const tr = useTr();
  const portrait = h > w;
  const icon = spring({ frame: frame - 4, fps: FPS, config: { damping: 11, stiffness: 140 } });
  const sub = interpolate(frame, [30, 46], [0, 1], { ...clamp, easing: ease });
  const s = portrait ? 1 : 1;
  const iconSize = 170 * s;
  const cy = portrait ? 640 : 250;
  return (
    <Scene len={len} outDur={1}>
      <LuxBg w={w} h={h} t={frame / FPS + 34} glow={[0.5, 0.45]} floor={!portrait}>
        <div style={{ position: 'absolute', left: (w - iconSize) / 2, top: cy, width: iconSize, height: iconSize, transform: `scale(${icon}) rotate(${(1 - icon) * -20}deg)` }}>
          <AppIcon size={iconSize} style={{ left: 0, top: 0 }} />
        </div>
        <Kinetic a="Loka Kasir" b={tr('Kasir lengkap untuk UMKM', 'The complete POS for small business')} size={portrait ? 84 : 96} from={14} align="center" style={{ left: 40, right: 40, top: cy + iconSize + 50 }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: cy + iconSize + (portrait ? 420 : 300), display: 'flex', justifyContent: 'center', opacity: sub, transform: `translateY(${(1 - sub) * 20}px)` }}>
          <div style={{ padding: '18px 40px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff', fontFamily: FONT, fontSize: portrait ? 36 : 38, fontWeight: 700 }}>{pill}</div>
        </div>
        <Wordmark h={portrait ? 54 : 50} style={{ left: (w - (portrait ? 54 : 50) * 3.32) / 2, top: h - (portrait ? 240 : 130), opacity: sub }} />
      </LuxBg>
    </Scene>
  );
}

function Music({ total, duck = false }: { total: number; duck?: boolean }) {
  const v = duck ? 0.2 : 0.85;
  return <Audio src={staticFile('audio/loka-beat.m4a')} loop volume={f => interpolate(f, [0, 10, total - 30, total - 1], [0, v, v, 0], clamp)} />;
}

/** Efek suara ElevenLabs (remotion/make-sfx-elevenlabs.py). */
function El({ at, name, volume = 0.5 }: { at: number; name: string; volume?: number }) {
  if (at < 0) return null;
  return (
    <Sequence from={Math.round(at)} layout="none">
      <Audio src={staticFile(`audio/sfx/${name}.mp3`)} volume={volume} />
    </Sequence>
  );
}

// Ejaan untuk TTS → tulisan di caption.
const SPELL: { said: string[]; show: string }[] = [
  { said: ['kiu', 'ar', 'is'], show: 'QRIS' },
  { said: ['ha', 'pe'], show: 'HP' },
  { said: ['u', 'em', 'ka', 'em'], show: 'UMKM' },
];
const bare = (w: string) => w.toLowerCase().replace(/[.,?!]/g, '');

function captionWords(words: Word[]): Word[] {
  const out: Word[] = [];
  for (let i = 0; i < words.length; ) {
    const rule = SPELL.find(r => r.said.every((x, k) => words[i + k] && bare(words[i + k][0]) === x));
    if (rule) {
      const last = words[i + rule.said.length - 1];
      out.push([rule.show + (last[0].match(/[.,?!]+$/)?.[0] ?? ''), words[i][1], last[2]]);
      i += rule.said.length;
    } else out.push(words[i++]);
  }
  return out;
}

/** Caption per kata di bawah layar (untuk penonton tanpa suara). */
function Captions({ words, w, h, left = false }: { words: Word[]; w: number; h: number; left?: boolean }) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const ws = captionWords(words);
  const pages: Word[][] = [];
  let cur: Word[] = [];
  for (const x of ws) {
    cur.push(x);
    if (cur.length === 4 || /[.,?!]$/.test(x[0])) {
      pages.push(cur);
      cur = [];
    }
  }
  if (cur.length) pages.push(cur);
  const idx = pages.findIndex((p, i) => t >= p[0][1] - 0.05 && t < (pages[i + 1]?.[0][1] ?? p[p.length - 1][2] + 0.5) - 0.05);
  if (idx < 0) return null;
  const page = pages[idx];
  const pop = spring({ frame: frame - Math.round(page[0][1] * FPS), fps: FPS, config: { damping: 13, stiffness: 220 } });
  const portrait = h > w;
  return (
    <div style={{ position: 'absolute', left: left ? 130 : 40, right: left ? 'auto' : 40, width: left ? 880 : undefined, top: portrait ? h - 330 : h - 160, display: 'flex', justifyContent: left ? 'flex-start' : 'center', zIndex: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 14, padding: '12px 28px', borderRadius: 22, background: 'rgba(3,8,30,0.78)', border: '1.5px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(12px)', transform: `scale(${0.88 + pop * 0.12})`, transformOrigin: left ? '0% 50%' : '50% 50%', fontFamily: FONT, fontSize: portrait ? 52 : 44, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
        {page.map(([x, st], i) => {
          const on = t >= st - 0.03;
          const now = on && (i === page.length - 1 || t < page[i + 1][1] - 0.03);
          return (
            <span key={i} style={{ color: now ? P.accent : on ? '#fff' : 'rgba(255,255,255,0.45)' }}>
              {x}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function PlayPromo({ vo, lang = 'id' }: PromoProps) {
  const lens = promoLens(vo);
  const starts = promoStarts(lens);
  const total = promoFrames(vo);
  const S = (k: Key) => starts[KEYS.indexOf(k)];
  const len = (k: Key) => lens[KEYS.indexOf(k)];
  /** Frame absolut saat kata `w` diucapkan di adegan `k`; tanpa narasi pakai `fb`. */
  const cue = (k: Key, w: string, fb: number) => {
    const hit = vo?.scenes[KEYS.indexOf(k)]?.words.find(x => bare(x[0]) === w);
    return S(k) + (hit ? Math.round(hit[1] * FPS) + VO_LEAD : fb);
  };
  const nodes: Record<Key, ReactNode> = {
    hook: <Hook len={len('hook')} />,
    kasir: <Kasir len={len('kasir')} />,
    struk: <Struk len={len('struk')} />,
    dapur: <Dapur len={len('dapur')} />,
    laporan: <Laporan len={len('laporan')} />,
    multi: <Multi len={len('multi')} />,
    usaha: <Usaha w={1920} h={1080} len={len('usaha')} />,
    outro: <Outro w={1920} h={1080} len={len('outro')} />,
  };
  const recAt = (k: Key, rec: keyof typeof REC, from: number, rate: number) => taps(rec, lang).map(tp => S(k) + ((tp.t - from) / rate) * FPS);
  const en = lang === 'en';
  return (
    <LangCtx.Provider value={lang}>
    <AbsoluteFill style={{ background: P.night }}>
      {KEYS.map(k => (
        <Sequence key={k} from={S(k)} durationInFrames={len(k)}>
          {nodes[k]}
        </Sequence>
      ))}
      {vo?.scenes.map((sc, i) => (
        <Sequence key={`vo${i}`} from={starts[i] + VO_LEAD} durationInFrames={lens[i] - VO_LEAD}>
          <Audio src={staticFile(`${voDir(lang)}/${i}.mp3`)} volume={1} />
          <Captions words={sc.words} w={1920} h={1080} left={i >= 1 && i <= 5} />
        </Sequence>
      ))}
      <Music total={total} duck={!!vo} />

      {/* Transisi */}
      <El at={0} name="riser" volume={0.45} />
      {KEYS.slice(1).map(k => (
        <El key={k} at={S(k) - 8} name={k === 'outro' ? 'whoosh-big' : 'whoosh'} volume={0.3} />
      ))}
      <El at={cue('hook', en ? 'checkout' : 'kasirnya', 40)} name="whoosh-big" volume={0.25} />
      {/* Kasir: ketukan rekaman + bayar berhasil */}
      {recAt('kasir', 'kasir', 1.6, 1.6).map((f, i) => (
        <El key={`k${i}`} at={f} name="tap" volume={0.4} />
      ))}
      <El at={S('kasir') + ((PAID_AT[lang] - 1.6) / 1.6) * FPS} name="success" volume={0.55} />
      <El at={S('kasir') + 60} name="pop" volume={0.3} />
      <El at={S('kasir') + 90} name="pop" volume={0.3} />
      {/* Struk */}
      <El at={S('struk') + 6} name="printer" volume={0.5} />
      <El at={S('struk') + 26} name="pop" volume={0.3} />
      {/* Dapur */}
      {recAt('dapur', 'dapur', 1.7, 1.3).map((f, i) => (
        <El key={`d${i}`} at={f} name="tap" volume={0.35} />
      ))}
      <El at={cue('dapur', en ? 'kitchen' : 'dapur.', 60)} name="kitchen-bell" volume={0.45} />
      {/* Laporan */}
      <El at={S('laporan') + 14} name="counter" volume={0.4} />
      <El at={S('laporan') + 70} name="pop" volume={0.3} />
      {/* Multi perangkat */}
      {recAt('multi', 'tabKasir', 1.8, 1).map((f, i) => (
        <El key={`m${i}`} at={f} name="tap" volume={0.3} />
      ))}
      <El at={cue('multi', en ? 'sync.' : 'nyambung.', 40)} name="sync" volume={0.45} />
      <El at={S('multi') + 64} name="pop" volume={0.3} />
      {/* Semua usaha */}
      {(en ? ['cafés,', 'shops,', 'salons,', 'rentals,', 'gyms.'] : ['kafe,', 'warung,', 'salon,', 'rental,', 'gym.']).map((w, i) => (
        <El key={w} at={cue('usaha', w, 10 + i * 6)} name="pop" volume={0.3} />
      ))}
      {/* Penutup */}
      <El at={S('outro') + 2} name="logo" volume={0.5} />
    </AbsoluteFill>
    </LangCtx.Provider>
  );
}

// =====================================================================
// APP STORE PREVIEW 886×1920 (≤ 30 detik) — layar penuh + teks
// =====================================================================

const A = { kasir: 250, dapur: 160, laporan: 170, usaha: 66, outro: 100 };
export const PREVIEW_FRAMES = Object.values(A).reduce((a, b) => a + b, 0) - X * (Object.keys(A).length - 1);

/** Status bar iOS di atas rekaman Android (rekaman tanpa bingkai perangkat). */
function IosBar() {
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 92, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 64px', fontFamily: '-apple-system, "SF Pro Text", "Plus Jakarta Sans", sans-serif', zIndex: 3 }}>
      <span style={{ fontSize: 34, fontWeight: 700, color: P.ink }}>9:41</span>
      <svg viewBox="0 0 70 14" style={{ width: 150 }}>
        <g fill={P.ink}>
          <rect x="0" y="9" width="3" height="4" rx="1" />
          <rect x="5" y="6.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="4" width="3" height="9" rx="1" />
          <rect x="15" y="1.5" width="3" height="11.5" rx="1" />
          <path d="M31 3.2c3 0 5.7 1.1 7.8 3l-1.5 1.6C35.6 6.3 33.4 5.4 31 5.4s-4.6.9-6.3 2.4l-1.5-1.6c2.1-1.9 4.8-3 7.8-3zm0 4.2c1.8 0 3.4.7 4.7 1.8l-1.6 1.6c-.8-.7-1.9-1.2-3.1-1.2s-2.3.5-3.1 1.2l-1.6-1.6c1.3-1.1 2.9-1.8 4.7-1.8zm0 4.1 1.6 1.6L31 14.7l-1.6-1.6 1.6-1.6z" />
          <rect x="45" y="2" width="21" height="10.5" rx="3" fill="none" stroke={P.ink} strokeOpacity="0.45" />
          <rect x="47" y="4" width="17" height="6.5" rx="1.6" />
        </g>
      </svg>
    </div>
  );
}

/** Rekaman layar penuh dengan keterangan di bagian atas (pita biru merek). */
function FullRec({ len, k, from, rate, hold, cap, sub }: { len: number; k: keyof typeof REC; from: number; rate: number; hold: string; cap: string; sub: string }) {
  const frame = useCurrentFrame();
  const ios = useDev() === 'ios';
  const sh = ios ? (886 * IP_H) / IP_W : (886 * HP_H) / HP_W;
  const top = 1920 - sh * 0.78;
  const capP = spring({ frame: frame - 2, fps: FPS, config: { damping: 16 } });
  return (
    <Scene len={len}>
      <LuxBg w={886} h={1920} t={frame / FPS} glow={[0.5, 0.3]} floor={false}>
        <div style={{ position: 'absolute', left: 50, right: 50, top: 120, textAlign: 'center', fontFamily: FONT, opacity: capP, transform: `translateY(${(1 - capP) * 30}px)` }}>
          <div style={{ fontSize: 66, fontWeight: 800, color: '#fff', letterSpacing: '-0.035em', lineHeight: 1.08 }}>{cap}</div>
          <div style={{ marginTop: 18, fontSize: 34, fontWeight: 600, color: P.accent }}>{sub}</div>
        </div>
        <div style={{ position: 'absolute', left: 36, top, width: 886 - 72, height: (sh * (886 - 72)) / 886, borderRadius: 56, overflow: 'hidden', boxShadow: '0 -20px 80px rgba(2,8,40,0.5), 0 0 0 4px rgba(255,255,255,0.25)' }}>
          <div style={{ position: 'absolute', inset: 0, transform: 'scale(1)', containerType: 'inline-size' }}>
            <RecScreen k={k} from={from} rate={rate} hold={hold} srcW={ios ? 402 : HP_W} srcH={ios ? 874 : HP_H} />
            {!ios && (
              <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: `${(100 / 2400) * 100}%`, overflow: 'hidden' }}>
                <div style={{ transform: `scale(${(886 - 72) / 1080})`, transformOrigin: '0 0', width: 1080, position: 'relative', height: 100 }}>
                  <IosBar />
                </div>
              </div>
            )}
          </div>
        </div>
      </LuxBg>
    </Scene>
  );
}

export function AppStorePreview({ lang = 'id' }: { lang?: Lang }) {
  const en = lang === 'en';
  const tr = (id: string, e: string) => (en ? e : id);
  const order: [keyof typeof A, () => ReactNode][] = [
    ['kasir', () => <FullRec len={A.kasir} k="kasir" from={1.6} rate={1.55} hold="hp/sukses.png" cap={tr('Pilih menu, tap, bayar', 'Pick, tap, get paid')} sub={tr('Tunai · QRIS · Transfer', 'Cash · QRIS · Transfer')} />],
    ['dapur', () => <FullRec len={A.dapur} k="dapur" from={1.7} rate={1.25} hold="hp/kds-masak.png" cap={tr('Pesanan langsung ke dapur', 'Orders go straight to the kitchen')} sub={tr('Masuk → Dimasak → Siap', 'Incoming → Cooking → Ready')} />],
    ['laporan', () => <FullRec len={A.laporan} k="laporan" from={1.4} rate={1.45} hold="hp/lap-penjualan2.png" cap={tr('Omzet & laporan real-time', 'Real-time revenue & reports')} sub={tr('Menu terlaris · jam ramai', 'Best sellers · peak hours')} />],
    ['usaha', () => <Usaha w={886} h={1920} len={A.usaha} />],
    ['outro', () => <Outro w={886} h={1920} len={A.outro} pill="iPhone · iPad · Mac" />],
  ];
  let at = 0;
  return (
    <LangCtx.Provider value={lang}>
    <DevCtx.Provider value="ios">
    <AbsoluteFill style={{ background: P.night }}>
      {order.map(([k, node]) => {
        const from = at;
        at += A[k] - X;
        return (
          <Sequence key={k} from={from} durationInFrames={A[k]}>
            {node()}
          </Sequence>
        );
      })}
      <Music total={PREVIEW_FRAMES} />
      {(() => {
        const st = (k: keyof typeof A) => (Object.keys(A) as (keyof typeof A)[]).slice(0, Object.keys(A).indexOf(k)).reduce((x, y) => x + A[y] - X, 0);
        const at = (k: keyof typeof A, rec: keyof typeof REC, from: number, rate: number) => taps(rec, lang, 'ios').map(tp => st(k) + ((tp.t - from) / rate) * FPS);
        return (
          <>
            {(Object.keys(A) as (keyof typeof A)[]).slice(1).map(k => (
              <El key={k} at={st(k) - 8} name="whoosh" volume={0.3} />
            ))}
            {at('kasir', 'kasir', 1.6, 1.55).map((f, i) => (
              <El key={`k${i}`} at={f} name="tap" volume={0.4} />
            ))}
            <El at={(((en ? 11.5 : 12.3) - 1.6) / 1.55) * FPS} name="success" volume={0.55} />
            {at('dapur', 'dapur', 1.7, 1.25).map((f, i) => (
              <El key={`d${i}`} at={f} name="tap" volume={0.35} />
            ))}
            <El at={st('dapur') + 20} name="kitchen-bell" volume={0.4} />
            {at('laporan', 'laporan', 1.4, 1.45).map((f, i) => (
              <El key={`l${i}`} at={f} name="tap" volume={0.35} />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
              <El key={`u${i}`} at={st('usaha') + 10 + i * 3} name="pop" volume={0.2} />
            ))}
            <El at={st('outro') + 2} name="logo" volume={0.5} />
          </>
        );
      })()}
    </AbsoluteFill>
    </DevCtx.Provider>
    </LangCtx.Provider>
  );
}

// =====================================================================
// MAC APP PREVIEW 1920×1080 (≤ 30 detik) — rekaman jendela aplikasi macOS asli
// =====================================================================

// Rekaman jendela 1920×1200; koordinat klik dalam point jendela.
const REC_MAC = {
  kasir: { file: 'macrec/kasir.mp4', len: 20.5, taps: [[2.57, 72, 266], [5.28, 1644, 88], [6.49, 264, 194], [7.5, 414, 194], [8.51, 1306, 194], [9.42, 1306, 194], [10.43, 562, 194], [12.04, 1824, 1170], [15.0, 1752, 190], [16.82, 1340, 1163]] },
  dapur: { file: 'macrec/dapur.mp4', len: 11.63, taps: [[2.53, 770, 770], [4.74, 70, 1128], [7.55, 226, 431], [9.36, 1180, 283]] },
  laporan: { file: 'macrec/laporan.mp4', len: 9.1, taps: [[2.47, 80, 710], [5.08, 330, 334]] },
} as const;
const REC_MAC_EN: Record<keyof typeof REC_MAC, { file: string; len: number; taps: readonly (readonly number[])[] }> = {
  kasir: { file: 'macrec-en/kasir.mp4', len: 19.7, taps: [[2.57, 80, 266], [5.28, 1644, 88], [6.5, 264, 194], [7.51, 414, 194], [8.53, 1158, 194], [9.45, 1158, 194], [10.47, 562, 194], [12.08, 1824, 1170], [14.21, 1750, 191], [16.0, 1340, 1163]] },
  dapur: { file: 'macrec-en/dapur.mp4', len: 12.03, taps: [[2.53, 770, 770], [4.74, 70, 1128], [7.56, 226, 431], [9.38, 1180, 283]] },
  laporan: { file: 'macrec-en/laporan.mp4', len: 11.03, taps: [[2.47, 80, 710], [5.08, 330, 334]] },
};
const macRecs = (lang: Lang) => (lang === 'en' ? REC_MAC_EN : REC_MAC);
const M = { kasir: 360, dapur: 220, laporan: 180, usaha: 66, outro: 100 };
export const MAC_PREVIEW_FRAMES = Object.values(M).reduce((a, b) => a + b, 0) - X * (Object.keys(M).length - 1);

function MacRec({ len, k, from, rate, hold, cap, sub }: { len: number; k: keyof typeof REC_MAC; from: number; rate: number; hold: string; cap: string; sub: string }) {
  const frame = useCurrentFrame();
  const lang = useLang();
  const r = macRecs(lang)[k];
  const endAt = Math.floor(((r.len - from) / rate) * FPS) - 2;
  const capP = spring({ frame: frame - 2, fps: FPS, config: { damping: 16 } });
  const ww = 1480;
  const wh = (ww * 1200) / 1920;
  const fill: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' };
  return (
    <Scene len={len}>
      <LuxBg w={1920} h={1080} t={frame / FPS} glow={[0.5, 0.6]} floor={false}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center', fontFamily: FONT, opacity: capP, transform: `translateY(${(1 - capP) * 24}px)` }}>
          <span style={{ fontSize: 54, fontWeight: 800, color: '#fff', letterSpacing: '-0.035em' }}>{cap}</span>
          <span style={{ marginLeft: 22, fontSize: 32, fontWeight: 700, color: P.accent }}>{sub}</span>
        </div>
        <div style={{ position: 'absolute', left: (1920 - ww) / 2, top: 130, width: ww, height: wh, borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 100px -20px rgba(2,8,40,0.7), 0 0 0 2px rgba(255,255,255,0.2)' }}>
          {frame < endAt ? <OffthreadVideo src={store(r.file)} startFrom={Math.round(from * FPS)} playbackRate={rate} muted style={fill} /> : <Img src={store(localize(lang, hold))} style={fill} />}
          <Ripples list={r.taps.map(([t, x, y]) => ({ t, x, y }))} from={from} rate={rate} srcW={1920} srcH={1200} />
        </div>
      </LuxBg>
    </Scene>
  );
}

export function MacPreview({ lang = 'id' }: { lang?: Lang }) {
  const tr = (id: string, e: string) => (lang === 'en' ? e : id);
  const order: [keyof typeof M, () => ReactNode][] = [
    ['kasir', () => <MacRec len={M.kasir} k="kasir" from={2.0} rate={1.5} hold="mac/kasir-cart.png" cap={tr('Kasir lengkap di Mac', 'A complete POS on your Mac')} sub={tr('Klik menu, bayar, struk jadi', 'Click, pay, receipt done')} />],
    ['dapur', () => <MacRec len={M.dapur} k="dapur" from={2.0} rate={1.3} hold="mac/dapur.png" cap={tr('Pesanan langsung ke dapur', 'Orders go straight to the kitchen')} sub={tr('Masuk → Dimasak → Siap', 'Incoming → Cooking → Ready')} />],
    ['laporan', () => <MacRec len={M.laporan} k="laporan" from={1.8} rate={1.2} hold="mac/lap-penjualan.png" cap={tr('Laporan siap dibaca', 'Reports ready to read')} sub={tr('Omzet · menu terlaris · jam ramai', 'Revenue · best sellers · peak hours')} />],
    ['usaha', () => <Usaha w={1920} h={1080} len={M.usaha} />],
    ['outro', () => <Outro w={1920} h={1080} len={M.outro} pill="Mac · iPhone · iPad" />],
  ];
  let at = 0;
  const starts: Record<string, number> = {};
  return (
    <LangCtx.Provider value={lang}>
      <AbsoluteFill style={{ background: P.night }}>
        {order.map(([k, node]) => {
          const from = at;
          starts[k] = from;
          at += M[k] - X;
          return (
            <Sequence key={k} from={from} durationInFrames={M[k]}>
              {node()}
            </Sequence>
          );
        })}
        <Music total={MAC_PREVIEW_FRAMES} />
        {(['dapur', 'laporan', 'usaha', 'outro'] as const).map(k => (
          <El key={k} at={starts[k] - 8} name="whoosh" volume={0.3} />
        ))}
        {(['kasir', 'dapur', 'laporan'] as const).flatMap(k => {
          const cfg = { kasir: [2.0, 1.5], dapur: [2.0, 1.3], laporan: [1.8, 1.2] }[k];
          return macRecs(lang)[k].taps.map(([t], i) => <El key={`${k}${i}`} at={starts[k] + ((t - cfg[0]) / cfg[1]) * FPS} name="tap" volume={0.35} />);
        })}
        <El at={(((lang === 'en' ? 16.2 : 17.0) - 2.0) / 1.5) * FPS} name="success" volume={0.55} />
        <El at={starts.outro + 2} name="logo" volume={0.5} />
      </AbsoluteFill>
    </LangCtx.Provider>
  );
}
