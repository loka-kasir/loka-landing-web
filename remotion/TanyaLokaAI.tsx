import type { ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { C, FONT } from '../src/components/site/videos/kit';

/**
 * Reels 1080×1920: live chat Tanya Loka AI.
 *
 * Pertanyaan dan jawaban di CHAT disalin kata per kata dari percakapan asli di
 * Web Admin production (akun demo ritel, 17 Desember 2026). Hanya temponya yang
 * disesuaikan. Jangan mengubah isinya tanpa merekam ulang.
 *
 * Narasi: `CONCEPT=tanyaloka TEMPO=1.1 VOICE_ID=… python3 remotion/make-voice-elevenlabs.py`
 */
type Word = [string, number, number];
export type TanyaLokaProps = { vo?: { scenes: { dur: number; words: Word[] }[] } | null };

const VO_DIR = 'audio/vo/TanyaLokaAI';
const LEAD = 6;
const BASE = [90, 130, 175, 185, 120];
const BLUE = '#1B5AE8';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const WELCOME = 'Halo! Saya Tanya Loka, asisten AI Loka Kasir. Tanya cara pakai, kendala, atau angka toko Anda — saya baca sesuai hak akses akun ini.';
const CHAT: { q: string; a: string; wait: number; stream: number; title: [string, string] }[] = [
  { q: 'Omzet bulan ini berapa? Singkat aja', a: 'Omzet bulan ini (1–17 Desember 2026): **Rp428.500** dari **5 transaksi**.', wait: 22, stream: 24, title: ['Tanya omzet,', 'langsung dijawab'] },
  { q: '3 produk yang paling laku?', a: '3 produk terlaris:\n\n1. **Air Mineral 600 ml - sachet** — 7 terjual, Rp35.000\n2. **Mi Instan Goreng** — 6 terjual, Rp21.000\n3. **Kopi Sachet** — 5 terjual, Rp10.000\n\nAir mineral lagi naik (naik 600%), sedangkan mi instan turun sekitar 54% dibanding periode sebelumnya.', wait: 26, stream: 45, title: ['Produk terlaris?', 'Tinggal chat'] },
  { q: 'Kasih 1 ide biar omzet naik, singkat', a: 'Air mineral sachet paling laku (7 terjual) tapi omzetnya cuma Rp35.000 — coba bikin **paket "Air + Mi Instan"** dengan harga bundel sedikit lebih murah. Dua-duanya laris, jadi pembeli jadi beli dua barang sekaligus dan nilai per nota naik.', wait: 22, stream: 50, title: ['Minta ide,', 'dari data tokomu'] },
];
const TYPE_AT = 8;
const typeLen = (q: string) => Math.round(q.length * 0.75);

type Vo = TanyaLokaProps['vo'];
const lengths = (vo: Vo) => BASE.map((n, i) => Math.max(n, Math.ceil((vo?.scenes[i]?.dur ?? 0) * 30) + LEAD + 10));
const startOf = (l: number[], i: number) => l.slice(0, i).reduce((a, b) => a + b, 0);

export async function tanyaLokaCalculateMetadata({ props }: { props: TanyaLokaProps }) {
  let vo: Vo = null;
  try {
    const res = await fetch(staticFile(`${VO_DIR}/meta.json`));
    if (res.ok) vo = await res.json();
  } catch { /* tanpa narasi */ }
  return { durationInFrames: lengths(vo).reduce((a, b) => a + b, 0), props: { ...props, vo } };
}

function useSpring(from: number, damping = 14) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - from, fps, config: { damping, stiffness: 150 } });
}

/** Potong teks ber-**tebal** menjadi `n` huruf pertama yang terlihat. */
function Rich({ text, n = Infinity }: { text: string; n?: number }) {
  const out: ReactNode[] = [];
  let left = n;
  text.split('**').forEach((part, i) => {
    if (left <= 0) return;
    const s = Array.from(part).slice(0, left).join('');
    left -= Array.from(part).length;
    out.push(i % 2 ? <strong key={i} style={{ fontWeight: 800 }}>{s}</strong> : s);
  });
  return <>{out}</>;
}

const Spark = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M11 3l2.1 5.9L19 11l-5.9 2.1L11 19l-2.1-5.9L3 11l5.9-2.1zM19 2l.9 2.1L22 5l-2.1.9L19 8l-.9-2.1L16 5l2.1-.9z" /></svg>
);
const Send = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
);

function Background() {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(165deg, #2a6bff 0%, #1448c5 48%, #0b2a7d 100%)' }}>
      <div style={{ position: 'absolute', left: -260 + Math.sin(t * 0.5) * 60, top: -240, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(140,180,255,.55), transparent 65%)' }} />
      <div style={{ position: 'absolute', right: -320, bottom: -120 + Math.cos(t * 0.4) * 60, width: 1000, height: 1000, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,201,60,.28), transparent 62%)' }} />
    </AbsoluteFill>
  );
}

function Title({ a, b }: { a: string; b: string }) {
  const s1 = useSpring(2);
  const s2 = useSpring(8);
  return (
    <div style={{ position: 'absolute', left: 70, right: 70, top: 232, textAlign: 'center', fontSize: 82, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-0.035em', color: '#fff' }}>
      <div style={{ opacity: s1, transform: `translateY(${(1 - s1) * 40}px)` }}>{a}</div>
      <div style={{ opacity: s2, transform: `translateY(${(1 - s2) * 40}px)`, color: C.accent }}>{b}</div>
    </div>
  );
}

const bubble = { maxWidth: '92%', padding: '22px 30px', borderRadius: 36, fontSize: 36, lineHeight: 1.45, whiteSpace: 'pre-line', overflowWrap: 'anywhere', flexShrink: 0 } as const;

/** Satu percakapan yang terus berjalan sepanjang adegan 1–3. `starts` = awal tiap tanya-jawab. */
function ChatPanel({ starts }: { starts: number[] }) {
  const frame = useCurrentFrame();
  const enter = useSpring(0, 16);
  let draft = '';
  let pressed = 0;
  const turns: ReactNode[] = [];
  let asked = 0;
  CHAT.forEach((c, i) => {
    const f = frame - starts[i] - TYPE_AT;
    const sent = typeLen(c.q) + 7;
    if (f < 0) return;
    if (f < sent) {
      draft = Array.from(c.q).slice(0, Math.floor(interpolate(f, [0, typeLen(c.q)], [0, c.q.length], clamp))).join('');
      pressed = interpolate(f, [sent - 5, sent - 2, sent], [0, 1, 0], clamp);
      return;
    }
    asked += 1;
    const af = f - sent - c.wait;
    const pop = interpolate(f - sent, [0, 8], [0, 1], { ...clamp, easing: ease });
    const total = Array.from(c.a.replaceAll('**', '')).length;
    const done = af > c.stream;
    turns.push(
      <div key={`q${i}`} style={{ ...bubble, alignSelf: 'flex-end', background: BLUE, color: '#fff', borderTopRightRadius: 10, opacity: pop, transform: `translateY(${(1 - pop) * 40}px)` }}>{c.q}</div>,
      <div key={`a${i}`} style={{ ...bubble, alignSelf: 'flex-start', background: '#fff', color: '#0B1026', border: `2px solid ${done ? '#9AB4F7' : '#E6E6F0'}`, borderTopLeftRadius: 10, opacity: pop }}>
        {af < 0 ? (
          <div style={{ display: 'flex', gap: 12, height: 52, alignItems: 'center' }}>
            {[0, 5, 10].map(d => <span key={d} style={{ width: 15, height: 15, borderRadius: '50%', background: '#8f97ad', transform: `translateY(${-Math.max(0, Math.sin((frame - d) / 4)) * 11}px)` }} />)}
          </div>
        ) : <Rich text={c.a} n={Math.ceil(interpolate(af, [0, c.stream], [1, total], clamp))} />}
      </div>,
    );
  });
  return (
    <div style={{ position: 'absolute', left: 60, top: 452, width: 960, height: 1000, borderRadius: 46, overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#fff', boxShadow: '0 60px 120px -30px rgba(3,12,50,.65)', transform: `translateY(${(1 - enter) * 500}px)`, opacity: enter }}>
      <div style={{ height: 106, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 20, padding: '0 32px', borderBottom: '2px solid #E6E6F0', color: '#0B1026' }}>
        <div style={{ width: 62, height: 62, borderRadius: '50%', background: BLUE, color: '#fff', display: 'grid', placeItems: 'center' }}><Spark size={38} /></div>
        <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.02em' }}>Tanya Loka</div>
        <div style={{ marginLeft: 'auto', padding: '8px 22px', borderRadius: 99, background: '#EEF1FF', color: BLUE, fontSize: 28, fontWeight: 800 }}>Live chat AI</div>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 24, padding: 30, background: '#F8F8FC' }}>
        <div style={{ ...bubble, alignSelf: 'flex-start', background: '#fff', color: '#0B1026', border: '2px solid #E6E6F0', borderTopLeftRadius: 10 }}>{WELCOME}</div>
        {turns}
      </div>
      <div style={{ flexShrink: 0, padding: '14px 28px 26px', borderTop: '2px solid #E6E6F0' }}>
        <div style={{ fontSize: 27, color: '#5A6480', marginBottom: 12 }}>Sisa {47 - asked} dari 50 pertanyaan AI bulan ini</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ flex: 1, height: 88, borderRadius: 26, border: `3px solid ${BLUE}`, display: 'flex', alignItems: 'center', padding: '0 26px', fontSize: 36, color: draft ? '#0B1026' : '#8a91a8', whiteSpace: 'nowrap', overflow: 'hidden' }}>
            {draft || 'Tulis pertanyaan Anda'}{draft && <span style={{ width: 3, height: 44, marginLeft: 4, background: BLUE }} />}
          </div>
          <div style={{ width: 88, height: 88, borderRadius: 26, background: BLUE, opacity: draft ? 1 : 0.45, display: 'grid', placeItems: 'center', transform: `scale(${1 - pressed * 0.16})` }}><Send /></div>
        </div>
      </div>
    </div>
  );
}

function Hook({ len }: { len: number }) {
  const frame = useCurrentFrame();
  const a = useSpring(0);
  const b = useSpring(8);
  const pill = useSpring(52, 11);
  const zoom = interpolate(frame, [0, len], [1.12, 1], clamp);
  const asks = ['Omzet bulan ini berapa?', 'Produk apa yang paling laku?', 'Cara refund gimana?'];
  const tap = interpolate(frame, [len - 22, len - 17, len - 10], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Img src={staticFile('images/site/foto-toko.webp')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(14px)', transform: `scale(${zoom * 1.06})` }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(8,24,80,.86) 0%, rgba(12,40,130,.62) 45%, rgba(6,16,58,.93) 100%)' }} />
      <div style={{ position: 'absolute', left: 70, right: 70, top: 290, fontSize: 132, lineHeight: 1.03, fontWeight: 800, letterSpacing: '-0.045em', color: '#fff' }}>
        <div style={{ transform: `translateY(${(1 - a) * 30}px)` }}>Sekarang,</div>
        <div style={{ transform: `translateY(${(1 - a) * 30}px)` }}>tokomu bisa</div>
        <div style={{ color: C.accent, transform: `scale(${0.85 + b * 0.15})`, transformOrigin: 'left center' }}>ditanya.</div>
      </div>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 800, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 26 }}>
        {asks.map((q, i) => {
          const s = spring({ frame: frame - 18 - i * 11, fps: 30, config: { damping: 13, stiffness: 150 } });
          return <div key={q} style={{ padding: '26px 38px', borderRadius: 40, borderTopRightRadius: 10, background: '#fff', color: '#0B1026', fontSize: 44, fontWeight: 700, transform: `translateX(${(1 - s) * 600}px)`, opacity: s }}>{q}</div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1235, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '30px 54px', borderRadius: 99, background: BLUE, border: '4px solid rgba(255,255,255,.9)', color: '#fff', fontSize: 56, fontWeight: 800, transform: `scale(${pill * (1 - tap * 0.09)})`, boxShadow: `0 0 ${50 + Math.sin(frame / 6) * 25}px rgba(90,150,255,.9)` }}><Spark size={58} />Tanya Loka AI</div>
      </div>
    </AbsoluteFill>
  );
}

function Cta() {
  const s = useSpring(0);
  const rows = ['Jawab dari data tokomu', 'Ikut hak akses tiap akun', 'Ada di aplikasi & Web Admin'];
  const frame = useCurrentFrame();
  const btn = useSpring(26, 11);
  return (
    <AbsoluteFill style={{ color: '#fff', textAlign: 'center' }}>
      <Img src={staticFile('images/site/logo-white.svg')} style={{ position: 'absolute', left: 390, top: 300, width: 300, opacity: s }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 470, fontSize: 124, lineHeight: 1.04, fontWeight: 800, letterSpacing: '-0.045em', transform: `scale(${0.85 + s * 0.15})` }}>Tanya Loka,<br /><span style={{ color: C.accent }}>sekarang AI.</span></div>
      <div style={{ position: 'absolute', left: 150, right: 150, top: 800, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {rows.map((r, i) => {
          const p = spring({ frame: frame - 12 - i * 8, fps: 30, config: { damping: 15 } });
          return <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '24px 34px', borderRadius: 30, background: 'rgba(255,255,255,.14)', fontSize: 44, fontWeight: 700, textAlign: 'left', opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}><span style={{ color: C.accent, display: 'flex' }}><Spark size={44} /></span>{r}</div>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1195, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
        <div style={{ padding: '30px 60px', borderRadius: 99, background: C.accent, color: '#0B1026', fontSize: 54, fontWeight: 800, transform: `scale(${btn * (1 + Math.sin(frame / 7) * 0.015)})` }}>Coba gratis 14 hari</div>
        <div style={{ fontSize: 54, fontWeight: 800 }}>lokakasir.id</div>
      </div>
      <div style={{ position: 'absolute', left: 110, right: 110, top: 1590, fontSize: 28, lineHeight: 1.4, color: 'rgba(255,255,255,.82)' }}>50 pertanyaan AI per pengguna per bulan. Perlu internet. Sebagian laporan perlu paket Pro.</div>
    </AbsoluteFill>
  );
}

const bare = (w: string) => w.toLowerCase().replace(/[.,?!]/g, '');
const SPELL: [string[], string][] = [[['ei', 'ai'], 'AI'], [['empat', 'belas'], '14'], [['loka', 'kasir', 'titik', 'i', 'd'], 'lokakasir.id']];
function Captions({ words }: { words: Word[] }) {
  const t = useCurrentFrame() / 30;
  const ws: Word[] = [];
  for (let i = 0; i < words.length;) {
    const r = SPELL.find(([said]) => said.every((s, k) => words[i + k] && bare(words[i + k][0]) === s));
    const k = r ? r[0].length : 1;
    const end = words[i + k - 1];
    ws.push([r ? r[1] + (r[1].includes('.id') ? '' : end[0].match(/[.,?!]+$/)?.[0] ?? '') : words[i][0], words[i][1], end[2]]);
    i += k;
  }
  const pages: Word[][] = [[]];
  ws.forEach((w, i) => {
    const p = pages[pages.length - 1];
    p.push(w);
    if ((p.length === 4 || /[.,?!]$/.test(w[0])) && i < ws.length - 1) pages.push([]);
  });
  const idx = pages.findIndex((p, i) => t >= p[0][1] - 0.05 && t < (pages[i + 1]?.[0][1] ?? p[p.length - 1][2] + 0.5) - 0.05);
  if (idx < 0) return null;
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, top: 1478, display: 'flex', justifyContent: 'center' }}>
      <div style={{ padding: '10px 28px', borderRadius: 24, background: 'rgba(5,14,50,.82)', fontSize: 50, fontWeight: 800, letterSpacing: '-0.02em', color: '#fff', textAlign: 'center' }}>
        {pages[idx].map(([w, s], i) => <span key={i} style={{ color: t >= s && t < (pages[idx][i + 1]?.[1] ?? Infinity) ? C.accent : '#fff' }}>{i ? ' ' : ''}{w}</span>)}
      </div>
    </div>
  );
}

const Sfx = ({ at, file, volume }: { at: number; file: string; volume: number }) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none"><Audio src={staticFile(`audio/mixkit/${file}`)} volume={volume} /></Sequence>
);

export default function TanyaLokaAI({ vo }: TanyaLokaProps) {
  const { durationInFrames } = useVideoConfig();
  const l = lengths(vo);
  const at = (i: number) => startOf(l, i);
  const starts = CHAT.map((_, i) => at(i + 1) - at(1));
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: '#0b2a7d' }}>
      <Background />
      <Sequence durationInFrames={l[0]}><Hook len={l[0]} /></Sequence>
      {CHAT.map((c, i) => <Sequence key={i} from={at(i + 1)} durationInFrames={l[i + 1]}><Title a={c.title[0]} b={c.title[1]} /></Sequence>)}
      <Sequence from={at(1)} durationInFrames={at(4) - at(1)}>
        <ChatPanel starts={starts} />
        <div style={{ position: 'absolute', left: 60, right: 60, top: 1590, textAlign: 'center', fontSize: 28, lineHeight: 1.4, color: 'rgba(255,255,255,.85)' }}>Percakapan asli di akun demo, 17 Desember 2026.<br />Tempo disesuaikan agar terbaca.</div>
      </Sequence>
      <Sequence from={at(4)}><Cta /></Sequence>
      {vo?.scenes.map((s, i) => (
        <Sequence key={i} from={at(i) + LEAD} durationInFrames={l[i] - LEAD}>
          <Audio src={staticFile(`${VO_DIR}/${i}.mp3`)} />
          <Captions words={s.words} />
        </Sequence>
      ))}
      <Audio src={staticFile('audio/loka-beat.m4a')} loop volume={f => interpolate(f, [0, 10, durationInFrames - 36, durationInFrames - 1], [0, vo ? 0.15 : 0.8, vo ? 0.15 : 0.8, 0], clamp)} />
      <Sfx at={0} file="impact.mp3" volume={0.35} />
      {[18, 29, 40].map(f => <Sfx key={f} at={f} file="pop.mp3" volume={0.3} />)}
      <Sfx at={at(1) - 5} file="whoosh.mp3" volume={0.3} />
      {CHAT.map((c, i) => {
        const sent = at(i + 1) + TYPE_AT + typeLen(c.q) + 7;
        return <Sequence key={i} layout="none"><Sfx at={sent} file="pop.mp3" volume={0.35} /><Sfx at={sent + c.wait} file="ding.mp3" volume={0.3} /></Sequence>;
      })}
      <Sfx at={at(4) - 4} file="whoosh-big.mp3" volume={0.3} />
      <Sfx at={at(4) + 4} file="logo-hit.mp3" volume={0.25} />
    </AbsoluteFill>
  );
}
