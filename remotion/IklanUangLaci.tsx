import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT, Headline } from '../src/components/site/videos/kit';

/**
 * Iklan Instagram "Uang laci kurang lagi?" (Konsep A), Reels 1080×1920.
 * Hook masalah → catat jualan & struk → cocokkan kas per shift → stok terpotong → ajakan trial.
 * Semua klaim mengikuti landing page (src/data/site/home.ts & harga.ts).
 *
 * Narasi ElevenLabs: `python3 remotion/make-voice-elevenlabs.py` menulis
 * public/audio/vo/IklanUangLaci/<n>.mp3 + meta.json (durasi & waktu per kata).
 * Dengan meta.json, adegan dipanjangkan mengikuti kalimat, momen visual
 * (ketuk menu, struk, selisih, peringatan stok) jatuh tepat di kata yang
 * diucapkan, dan caption tampil per kata. Tanpa meta.json: versi musik saja.
 * Teks penting dijaga di antara y 250–1600 supaya tidak tertutup UI Instagram.
 */

type Word = [string, number, number];
export type VoMeta = { scenes: { dur: number; words: Word[] }[] };
export type IklanProps = { vo?: VoMeta | null };

const FPS = 30;
const BASE = [90, 150, 120, 96, 120];
const VO_LEAD = 6; // narasi mulai sedikit setelah adegan muncul
const VO_TAIL = 14; // adegan ditahan sebentar setelah kalimat selesai
const VO_DIR = 'audio/vo/IklanUangLaci';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const rp = (n: number) => `${n < 0 ? '-' : ''}Rp${Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
const bare = (w: string) => w.toLowerCase().replace(/[.,?!]/g, '');

function sceneLengths(vo?: VoMeta | null) {
  return BASE.map((len, i) => {
    const d = vo?.scenes[i]?.dur;
    return d === undefined ? len : Math.max(len, Math.ceil(d * FPS) + VO_LEAD + VO_TAIL);
  });
}
const startOf = (lens: number[], i: number) => lens.slice(0, i).reduce((a, b) => a + b, 0);

/** Frame (relatif adegan) saat kata `w` diucapkan; tanpa narasi pakai `fallback`. */
function cue(vo: VoMeta | null | undefined, scene: number, w: string, fallback: number) {
  const hit = vo?.scenes[scene]?.words.find(x => bare(x[0]) === w);
  return hit ? Math.round(hit[1] * FPS) + VO_LEAD : fallback;
}

export function iklanMeta({ vo }: IklanProps) {
  const lens = sceneLengths(vo);
  return { width: 1080, height: 1920, durationInFrames: startOf(lens, lens.length) };
}

/** Membaca meta.json narasi saat studio/render; tanpa berkasnya jatuh ke versi musik. */
export async function iklanCalculateMetadata({ props }: { props: IklanProps }) {
  let vo: VoMeta | null = null;
  try {
    const res = await fetch(staticFile(`${VO_DIR}/meta.json`));
    if (res.ok) vo = (await res.json()) as VoMeta;
  } catch {
    vo = null;
  }
  const next = { ...props, vo };
  return { durationInFrames: iklanMeta(next).durationInFrames, props: next };
}

// ---------- Kerangka ----------
function Bg() {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(170deg, #0b1020 0%, #0a1a4a 55%, #0d5df3 130%)' }}>
      <div style={{ position: 'absolute', left: -300, top: -200, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(13,93,243,0.55), transparent 62%)', transform: `translate(${Math.sin(t * 0.5) * 120}px, ${Math.cos(t * 0.4) * 80}px)` }} />
      <div style={{ position: 'absolute', right: -360, bottom: -260, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,201,60,0.28), transparent 60%)', transform: `translate(${Math.cos(t * 0.6) * 90}px, ${Math.sin(t * 0.5) * 70}px)` }} />
    </AbsoluteFill>
  );
}

/** Judul adegan di atas + isi; keluar ke kiri di akhir adegan. */
function Scene({ len, step, title, children }: { len: number; step: string; title: string; children: ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tag = spring({ frame: frame - 2, fps, config: { damping: 12 } });
  const exit = interpolate(frame, [len - 9, len], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: '#fff', transform: `translateX(${-exit * 1080}px)` }}>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 250 }}>
        <span style={{ display: 'inline-block', fontSize: 30, fontWeight: 800, color: C.ink, background: C.accent, padding: '10px 22px', borderRadius: 999, transform: `scale(${tag})`, transformOrigin: 'left center' }}>{step}</span>
        <Headline text={title} from={4} size={74} color="#fff" stagger={2} style={{ marginTop: 20 }} />
      </div>
      {children}
    </AbsoluteFill>
  );
}

const PHONE = { left: 190, top: 580, width: 700, pad: 16 };

/** Bingkai HP; `punch` memberi hentakan kecil saat momen penting. */
function Phone({ children, height, punch = -999 }: { children: ReactNode; height: number; punch?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 140 } });
  const hit = interpolate(frame - punch, [0, 4, 14], [0, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: PHONE.left, top: PHONE.top, width: PHONE.width, height, borderRadius: 64, background: '#11131a', padding: PHONE.pad, boxShadow: '0 60px 120px -40px rgba(0,0,0,0.7), 0 0 0 3px rgba(255,255,255,0.12)', transform: `translateY(${(1 - enter) * 180}px) rotate(${(1 - enter) * 4}deg) scale(${1 + hit * 0.03})`, opacity: Math.min(1, enter * 1.4) }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 50, background: '#f5f7fb', overflow: 'hidden', color: C.ink, position: 'relative' }}>{children}</div>
    </div>
  );
}

function AppBar({ title, sub }: { title: string; sub: string }) {
  return (
    <div style={{ background: C.brand, color: '#fff', padding: '36px 34px 22px' }}>
      <div style={{ fontSize: 32, fontWeight: 800 }}>{title}</div>
      <div style={{ fontSize: 23, fontWeight: 600, opacity: 0.85, marginTop: 4 }}>{sub}</div>
    </div>
  );
}

/** Lingkaran jari yang mengetuk di titik (x, y) layar. */
function Tap({ at, x, y }: { at: number; x: number; y: number }) {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < -8 || t > 16) return null;
  const press = interpolate(t, [-8, 0, 4, 16], [0, 1, 0.85, 0], clamp);
  const ring = interpolate(t, [0, 16], [0, 1], clamp);
  return (
    <>
      <div style={{ position: 'absolute', left: x - 44, top: y - 44, width: 88, height: 88, borderRadius: '50%', background: 'rgba(255,255,255,0.75)', border: '4px solid rgba(13,93,243,0.6)', opacity: press, transform: `scale(${0.7 + press * 0.3})` }} />
      <div style={{ position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: '50%', border: `5px solid ${C.accent}`, opacity: 1 - ring, transform: `scale(${0.5 + ring})` }} />
    </>
  );
}

// ---------- Adegan 1: hook ----------
function Hook({ len, numAt }: { len: number; numAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, len], [1.1, 1], clamp);
  const out = interpolate(frame, [len - 10, len], [1, 0], clamp);
  const num = spring({ frame: frame - numAt, fps, config: { damping: 9 } });
  const shake = frame > numAt + 4 && frame < numAt + 22 ? Math.sin(frame * 2.2) * 12 : 0;
  const bills = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill style={{ fontFamily: FONT, alignItems: 'center', justifyContent: 'center', padding: 80, paddingBottom: 300, textAlign: 'center', opacity: out, transform: `scale(${zoom})` }}>
      {/* Uang "terbang" keluar dari laci. */}
      {bills.map(i => {
        const p = interpolate(frame - numAt - i * 4, [0, 40], [0, 1], clamp);
        return <div key={i} style={{ position: 'absolute', left: 540 + (i - 2) * 150, top: 1180, fontSize: 90, opacity: p > 0 ? 1 - p : 0, transform: `translate(${(i - 2) * 60 * p}px, ${-520 * p}px) rotate(${(i - 2) * 25 * p}deg)` }}>💸</div>;
      })}
      <Headline text="Tutup toko," from={2} size={112} color="#fff" style={{ justifyContent: 'center' }} />
      <Headline text="uang di laci kurang lagi?" from={10} size={112} color={C.accent} style={{ justifyContent: 'center', marginTop: 16 }} />
      <div style={{ marginTop: 70, fontSize: 104, fontWeight: 900, color: '#ff6b6b', background: 'rgba(255,107,107,0.12)', border: '4px solid rgba(255,107,107,0.6)', padding: '20px 52px', borderRadius: 32, transform: `scale(${num}) translateX(${shake}px)` }}>{rp(-85000)}</div>
    </AbsoluteFill>
  );
}

// ---------- Adegan 2: transaksi & struk ----------
const MENU = [
  { name: 'Kopi susu', price: 18000 },
  { name: 'Es teh', price: 5000 },
  { name: 'Mie ayam', price: 18000 },
  { name: 'Nasi goreng', price: 25000 },
  { name: 'Roti bakar', price: 12000 },
  { name: 'Air mineral', price: 5000 },
];
const PICKS = [0, 1, 2];
const CHECKOUT_H = 830;
const GRID = { top: PHONE.top + PHONE.pad + 118 + 20, gap: 16, card: 96, col: (PHONE.width - PHONE.pad * 2 - 40 - 16) / 2 };
const cardCenter = (i: number) => ({
  x: PHONE.left + PHONE.pad + 20 + (i % 2) * (GRID.col + GRID.gap) + GRID.col / 2,
  y: GRID.top + Math.floor(i / 2) * (GRID.card + GRID.gap) + GRID.card / 2,
});
const PAY_BTN = { x: 540, y: PHONE.top + CHECKOUT_H - PHONE.pad - 30 - 38 };

export type CheckoutCues = { taps: number[]; pay: number; receipt: number };

function Checkout({ len, cues }: { len: number; cues: CheckoutCues }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const added = PICKS.filter((_, k) => frame >= cues.taps[k]).map(i => MENU[i]);
  const total = added.reduce((s, m) => s + m.price, 0);
  const pay = frame >= cues.pay && frame < cues.pay + 6 ? 0.94 : 1;
  const receipt = spring({ frame: frame - cues.receipt, fps, config: { damping: 15 } });
  return (
    <Scene len={len} step="Kasir di HP" title="Catat jualan, struk langsung cetak">
      <Phone height={CHECKOUT_H} punch={cues.receipt}>
        <AppBar title="Kedai Loka" sub="Shift dibuka · Kasir: Rina" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: GRID.gap, padding: 20 }}>
          {MENU.map((m, i) => {
            const k = PICKS.indexOf(i);
            const at = k >= 0 ? cues.taps[k] : Infinity;
            const pressed = frame >= at && frame < at + 8;
            const done = frame >= at;
            return (
              <div key={m.name} style={{ height: GRID.card, boxSizing: 'border-box', background: done ? C.tint : '#fff', border: `3px solid ${done ? C.brand : '#e3e7ef'}`, borderRadius: 22, padding: '16px 20px', transform: `scale(${pressed ? 0.93 : 1})` }}>
                <div style={{ fontSize: 27, fontWeight: 800 }}>{m.name}</div>
                <div style={{ fontSize: 23, fontWeight: 600, color: C.body, marginTop: 4 }}>{rp(m.price)}</div>
              </div>
            );
          })}
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: '#fff', borderTop: '2px solid #e3e7ef', padding: '20px 30px 30px' }}>
          {added.map(m => (
            <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 25, fontWeight: 600, marginBottom: 6 }}>
              <span>1× {m.name}</span>
              <span>{rp(m.price)}</span>
            </div>
          ))}
          <div style={{ marginTop: 12, height: 76, display: 'flex', alignItems: 'center', justifyContent: 'center', background: frame >= cues.receipt ? '#1e9e5a' : C.brand, color: '#fff', borderRadius: 20, fontSize: 32, fontWeight: 800, transform: `scale(${pay})` }}>
            {frame >= cues.receipt ? 'Pembayaran selesai ✓' : total ? `Bayar ${rp(total)}` : 'Bayar'}
          </div>
        </div>
      </Phone>
      {PICKS.map((i, k) => <Tap key={i} at={cues.taps[k]} {...cardCenter(i)} />)}
      <Tap at={cues.pay} {...PAY_BTN} />
      {/* Struk keluar, menumpuk di kanan HP. */}
      <div style={{ position: 'absolute', right: 60, top: 820, width: 380, background: '#fff', color: C.ink, borderRadius: 10, padding: '28px 28px 34px', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 22, boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6)', transform: `translateY(${(1 - receipt) * 800}px) rotate(${3 - receipt}deg)`, opacity: frame >= cues.receipt ? 1 : 0 }}>
        <div style={{ textAlign: 'center', fontWeight: 800, fontSize: 26 }}>KEDAI LOKA</div>
        <div style={{ borderTop: '2px dashed #bbb', margin: '14px 0' }} />
        {PICKS.map(i => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{MENU[i].name}</span>
            <span>{rp(MENU[i].price)}</span>
          </div>
        ))}
        <div style={{ borderTop: '2px dashed #bbb', margin: '14px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
          <span>TOTAL</span>
          <span>{rp(PICKS.reduce((s, i) => s + MENU[i].price, 0))}</span>
        </div>
        <div style={{ textAlign: 'center', marginTop: 16, fontSize: 20 }}>Terima kasih, mampir lagi!</div>
      </div>
    </Scene>
  );
}

// ---------- Adegan 3: tutup shift ----------
function Shift({ len, diffAt }: { len: number; diffAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const row = (i: number) => spring({ frame: frame - 12 - i * 10, fps, config: { damping: 14 } });
  const diff = spring({ frame: frame - diffAt, fps, config: { damping: 9 } });
  const glow = interpolate(Math.sin((frame - diffAt) / 4), [-1, 1], [0.15, 0.5]);
  const rows = [
    { label: 'Penjualan tunai tercatat', value: 1250000 },
    { label: 'Uang dihitung di laci', value: 1165000 },
  ];
  return (
    <Scene len={len} step="Tutup shift" title="Cocokkan uang laci dengan catatan kasir">
      <Phone height={780} punch={diffAt}>
        <AppBar title="Tutup Shift" sub="Shift pagi · Kasir: Rina" />
        <div style={{ padding: 28 }}>
          {rows.map((r, i) => (
            <div key={r.label} style={{ background: '#fff', borderRadius: 22, padding: '22px 28px', marginBottom: 16, border: '2px solid #e3e7ef', opacity: row(i), transform: `translateY(${(1 - row(i)) * 40}px)` }}>
              <div style={{ fontSize: 25, fontWeight: 600, color: C.body }}>{r.label}</div>
              <div style={{ fontSize: 46, fontWeight: 900, marginTop: 4 }}>{rp(r.value)}</div>
            </div>
          ))}
          <div style={{ background: '#fff0f0', borderRadius: 22, padding: '22px 28px', border: '4px solid #ff6b6b', transform: `scale(${diff})`, boxShadow: `0 0 0 ${frame >= diffAt ? 10 : 0}px rgba(255,107,107,${glow})` }}>
            <div style={{ fontSize: 25, fontWeight: 700, color: '#c0392b' }}>Selisih kas</div>
            <div style={{ fontSize: 60, fontWeight: 900, color: '#c0392b', marginTop: 2 }}>{rp(-85000)}</div>
            <div style={{ fontSize: 23, fontWeight: 600, color: C.body, marginTop: 4 }}>Langsung kelihatan, per kasir, per shift</div>
          </div>
        </div>
      </Phone>
    </Scene>
  );
}

// ---------- Adegan 4: stok ----------
function Stock({ len, warnAt }: { len: number; warnAt: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Stok Es teh turun 7 → 3, selesai tepat sebelum peringatan.
  const step = Math.max(6, Math.floor((warnAt - 16) / 4));
  const sold = Math.min(4, Math.max(0, Math.floor((frame - 14) / step) + 1));
  const esTeh = 7 - sold;
  const warn = spring({ frame: frame - warnAt, fps, config: { damping: 10 } });
  const low = esTeh <= 3;
  const items = [
    { name: 'Kopi susu', stock: 42 },
    { name: 'Es teh', stock: esTeh, live: true },
    { name: 'Mie ayam', stock: 25 },
  ];
  return (
    <Scene len={len} step="Stok otomatis" title="Stok terpotong tiap ada yang terjual">
      <Phone height={720} punch={warnAt}>
        <AppBar title="Stok Produk" sub="Outlet: Kedai Loka" />
        <div style={{ padding: 28 }}>
          {items.map(it => {
            const tick = it.live ? interpolate((frame - 14) % step, [0, 5], [1.25, 1], clamp) : 1;
            return (
              <div key={it.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff', borderRadius: 22, padding: '24px 28px', marginBottom: 16, border: `${it.live && low ? 4 : 2}px solid ${it.live && low ? C.accent : '#e3e7ef'}` }}>
                <span style={{ fontSize: 32, fontWeight: 800 }}>{it.name}</span>
                <span style={{ fontSize: 46, fontWeight: 900, color: it.live && low ? '#d35400' : C.ink, transform: `scale(${it.live && sold < 4 ? tick : 1})` }}>{it.stock}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 8, background: '#fff6dc', border: `3px solid ${C.accent}`, borderRadius: 22, padding: '22px 26px', fontSize: 28, fontWeight: 800, transform: `scale(${warn})`, opacity: warn }}>
            ⚠️ Stok Es teh menipis, tinggal {esTeh}
          </div>
        </div>
      </Phone>
    </Scene>
  );
}

// ---------- Adegan 5: ajakan ----------
function Cta() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - 4, fps, config: { damping: 12 } });
  const pill = spring({ frame: frame - 28, fps, config: { damping: 11 } });
  const url = spring({ frame: frame - 40, fps, config: { damping: 14 } });
  const wipe = interpolate(frame, [0, 14], [0, 1], { ...clamp, easing: Easing.bezier(0.7, 0, 0.2, 1) });
  const pulse = 1 + Math.sin(frame / 5) * 0.025;
  return (
    <AbsoluteFill style={{ clipPath: `circle(${wipe * 160}% at 50% 50%)`, background: C.brand, fontFamily: FONT, color: '#fff', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingBottom: 260 }}>
      <AbsoluteFill style={{ background: 'radial-gradient(circle at 25% 15%, rgba(255,255,255,0.25), transparent 45%), radial-gradient(circle at 80% 90%, rgba(120,170,255,0.5), transparent 45%)' }} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 42, padding: '0 80px' }}>
        <Img src={staticFile('images/site/logo-white.svg')} style={{ height: 120, transform: `scale(${logo})` }} />
        <Headline text="Nggak perlu beli mesin kasir." from={10} size={80} color="#fff" style={{ justifyContent: 'center' }} />
        <div style={{ fontSize: 52, fontWeight: 900, padding: '28px 58px', borderRadius: 999, background: C.accent, color: C.ink, transform: `scale(${pill * pulse})`, boxShadow: '0 30px 60px -20px rgba(0,0,0,0.45)' }}>Coba gratis 14 hari</div>
        <div style={{ opacity: url, transform: `translateY(${(1 - url) * 30}px)`, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 60, fontWeight: 900, letterSpacing: '-0.02em' }}>lokakasir.id</div>
          <div style={{ fontSize: 34, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>Android · iPhone/iPad · Windows</div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ---------- Caption per kata ----------
/** Ejaan untuk TTS → tulisan di caption. */
const SPELL: { said: string[]; show: string }[] = [
  { said: ['delapan', 'puluh', 'lima', 'ribu'], show: 'Rp85.000' },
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

/** Kelompok 1–3 kata; berhenti setelah tanda baca. */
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
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1440, display: 'flex', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18, padding: '16px 30px', borderRadius: 26, background: 'rgba(8,12,28,0.78)', transform: `scale(${0.85 + pop * 0.15})`, fontFamily: FONT, fontSize: 62, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
        {page.map(([w, s], i) => {
          const on = t >= s - 0.03;
          const current = on && (i === page.length - 1 || t < page[i + 1][1] - 0.03);
          return <span key={i} style={{ color: current ? C.accent : on ? '#fff' : 'rgba(255,255,255,0.45)' }}>{w}</span>;
        })}
      </div>
    </div>
  );
}

// ---------- Efek suara ----------
function Sfx({ at, file, volume }: { at: number; file: string; volume: number }) {
  if (at < 0) return null;
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile(`audio/mixkit/${file}`)} volume={volume} />
    </Sequence>
  );
}

export default function IklanUangLaci({ vo }: IklanProps) {
  const { durationInFrames } = useVideoConfig();
  const lens = sceneLengths(vo);
  const at = (i: number) => startOf(lens, i);
  const numAt = cue(vo, 0, 'delapan', 34);
  const checkout: CheckoutCues = (() => {
    const k = cue(vo, 1, 'ketuk', 22);
    const pay = cue(vo, 1, 'bayar', 76);
    const gap = Math.max(8, Math.floor((pay - 6 - k) / 3));
    return { taps: [k, k + gap, k + gap * 2], pay, receipt: cue(vo, 1, 'struk', pay + 12) };
  })();
  const diffAt = cue(vo, 2, 'selisih', 50);
  const warnAt = cue(vo, 3, 'mau', 54);
  const voice = !!vo;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: '#0b1020' }}>
      <Bg />
      <Sequence from={at(0)} durationInFrames={lens[0]}><Hook len={lens[0]} numAt={numAt} /></Sequence>
      <Sequence from={at(1)} durationInFrames={lens[1]}><Checkout len={lens[1]} cues={checkout} /></Sequence>
      <Sequence from={at(2)} durationInFrames={lens[2]}><Shift len={lens[2]} diffAt={diffAt} /></Sequence>
      <Sequence from={at(3)} durationInFrames={lens[3]}><Stock len={lens[3]} warnAt={warnAt} /></Sequence>
      <Sequence from={at(4)} durationInFrames={lens[4]}><Cta /></Sequence>

      {vo?.scenes.map((sc, i) => (
        <Sequence key={`vo${i}`} from={at(i) + VO_LEAD} durationInFrames={lens[i] - VO_LEAD}>
          <Audio src={staticFile(`${VO_DIR}/${i}.mp3`)} volume={1} />
          <Captions words={sc.words} />
        </Sequence>
      ))}

      {/* Musik pelan di bawah narasi. */}
      <Audio src={staticFile('audio/loka-beat.m4a')} loop volume={f => interpolate(f, [0, 12, durationInFrames - 36, durationInFrames - 1], [0, voice ? 0.16 : 0.9, voice ? 0.16 : 0.9, 0], clamp)} />

      <Sfx at={at(0) + numAt} file="impact.mp3" volume={0.45} />
      {[1, 2, 3].map(i => <Sfx key={`w${i}`} at={at(i) - 8} file="whoosh.mp3" volume={0.3} />)}
      {checkout.taps.map((t, k) => <Sfx key={`t${k}`} at={at(1) + t} file="pop.mp3" volume={0.35} />)}
      <Sfx at={at(1) + checkout.pay} file="pop.mp3" volume={0.35} />
      <Sfx at={at(1) + checkout.receipt} file="ding.mp3" volume={0.4} />
      <Sfx at={at(2) + diffAt} file="impact.mp3" volume={0.35} />
      <Sfx at={at(3) + warnAt} file="ding.mp3" volume={0.4} />
      <Sfx at={at(4) - 8} file="whoosh-big.mp3" volume={0.35} />
      <Sfx at={at(4) + 6} file="logo-hit.mp3" volume={0.3} />
    </AbsoluteFill>
  );
}
