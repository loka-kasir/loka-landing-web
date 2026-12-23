import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

import { FONT } from '../src/components/site/videos/kit';
import { Stick } from './Stick';

/**
 * Reels pembaruan 1.71.0–1.71.3 (23–29 Des 2026). Layar aplikasi adalah tangkapan
 * asli 1.71.3 dan dashboard web dengan data uji; gerak kamera, ketukan, dan
 * tokoh garis digambar di sini. Dua video lain (struk, rekap) dibuat di HyperFrames:
 * loka-admin-web/output/social/2026-12-video-1.71.
 */
export type U171Id = 'booking' | 'laci' | 'stok' | 'laporan' | 'kasbon' | 'tanya';
export const U171_IDS: U171Id[] = ['booking', 'laci', 'stok', 'laporan', 'kasbon', 'tanya'];
type Word = [string, number, number];
type Vo = { scenes: { dur: number; words: Word[] }[] } | null;
export type U171Props = { id: U171Id; vo: Vo };

const GAP = 9;
const TAIL = 24;
const lens = (vo: Vo) => (vo?.scenes ?? []).map((s, i, a) => Math.ceil(s.dur * 30) + GAP + (i === a.length - 1 ? TAIL : 0));
const sum = (l: number[], i: number) => l.slice(0, i).reduce((a, b) => a + b, 0);

export async function u171Metadata({ props }: { props: U171Props }) {
  const r = await fetch(staticFile(`audio/vo/Update171/${props.id}/meta.json`));
  const vo: Vo = await r.json();
  return { durationInFrames: lens(vo).reduce((a, b) => a + b, 0), props: { ...props, vo } };
}

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const out = Easing.bezier(0.22, 1, 0.36, 1);
const move = Easing.bezier(0.65, 0, 0.2, 1);
const BLUE = '#1B5AE8';
const YEL = '#FFC933';
const INK = '#0B1026';
const HAND = '"Chalkboard", "Chalkboard SE", "Comic Neue", cursive';
const src = (f: string) => staticFile(`update171/${f}`);
const Wd = createContext<Word[]>([]);

/** Frame saat kata (awalan) diucapkan di adegan ini. */
function useWord() {
  const ws = useContext(Wd);
  return (w: string, n = 0) => {
    const m = ws.filter(x => x[0].toLowerCase().startsWith(w.toLowerCase()))[n];
    if (!m) throw new Error(`Kata tidak ada: ${w}`);
    return Math.round(m[1] * 30);
  };
}
function usePop(at: number, damping = 13) {
  const f = useCurrentFrame();
  return spring({ frame: f - at, fps: 30, config: { damping, stiffness: 170, mass: 0.8 } });
}

// ---------- Layar asli dengan kamera ----------
type View = [x: number, y: number, w: number];
type Shot = { at: number; img: string; w: 1080 | 1170; v: View; to?: View; tap?: [number, number, number]; hl?: [number, number, number, number, number]; slide?: boolean };

function Screen({ shots, box, dark }: { shots: Shot[]; box: [number, number, number, number]; dark?: boolean }) {
  const f = useCurrentFrame();
  const [bx, by, bw, bh] = box;
  const e = usePop(-2, 18);
  let k = 0;
  shots.forEach((s, i) => { if (f >= s.at) k = i; });
  const draw = (i: number) => {
    const s = shots[i];
    const end = shots[i + 1]?.at ?? s.at + 90;
    const t = s.to ? interpolate(f, [s.at + 4, Math.min(end - 4, s.at + 34)], [0, 1], { ...clamp, easing: move }) : 0;
    const v = s.v.map((n, j) => n + ((s.to ?? s.v)[j] - n) * t);
    const z = bw / v[2];
    const X = (x: number) => (x - v[0]) * z;
    const Y = (y: number) => (y - v[1]) * z;
    const inn = i ? interpolate(f, [s.at, s.at + 7], [0, 1], { ...clamp, easing: out }) : 1;
    const tp = s.tap ? interpolate(f, [s.tap[2] - 3, s.tap[2], s.tap[2] + 12], [0, 0.5, 1], clamp) : 0;
    const hp = s.hl ? interpolate(f, [s.hl[4], s.hl[4] + 9], [0, 1], { ...clamp, easing: out }) : 0;
    return (
      <div key={i} style={{ position: 'absolute', inset: 0, opacity: s.slide ? 1 : inn, transform: s.slide ? `translateY(${(1 - inn) * 60}%)` : undefined }}>
        <Img src={src(s.img + '.jpg')} style={{ position: 'absolute', left: X(0), top: Y(0), width: s.w * z }} />
        {s.hl && hp > 0 && <div style={{ position: 'absolute', left: X(s.hl[0]) - 8, top: Y(s.hl[1]) - 8, width: s.hl[2] * z + 16, height: s.hl[3] * z + 16, borderRadius: 26, border: `8px solid ${YEL}`, boxShadow: '0 0 0 3px rgba(11,16,38,.55)', opacity: hp, transform: `scale(${1.12 - hp * 0.12})` }} />}
        {s.tap && tp > 0 && tp < 1 && <div style={{ position: 'absolute', left: X(s.tap[0]) - 60, top: Y(s.tap[1]) - 60, width: 120, height: 120, borderRadius: 99, background: 'rgba(255,201,51,.5)', border: `6px solid ${YEL}`, boxShadow: '0 0 0 3px rgba(11,16,38,.4)', opacity: 1 - Math.max(0, tp - 0.5) * 2, transform: `scale(${0.5 + tp * 0.7})` }} />}
      </div>
    );
  };
  return (
    <div style={{ position: 'absolute', left: bx - 10, top: by - 10, width: bw + 20, height: bh + 20, borderRadius: 58, background: dark ? '#2B3352' : '#0B1026', opacity: e, transform: `translateY(${(1 - e) * 90}px)` }}>
      <div style={{ position: 'absolute', inset: 10, borderRadius: 48, overflow: 'hidden', background: '#fff' }}>
        {k > 0 && f < shots[k].at + 9 && draw(k - 1)}
        {draw(k)}
      </div>
    </div>
  );
}

const Title = ({ a, b, color = '#fff', mark = YEL, at = 0, bAt = 5, top = 236, size = 84 }: { a: string; b?: string; color?: string; mark?: string; at?: number; bAt?: number; top?: number; size?: number }) => {
  const p = usePop(at - 6, 18);
  const q = usePop(bAt, 18);
  return (
    <div style={{ position: 'absolute', left: 90, right: 90, top, fontSize: size, lineHeight: 1.08, fontWeight: 800, letterSpacing: '-0.04em', color }}>
      <div style={{ opacity: Math.max(p, at === 0 ? 1 : 0), transform: `translateY(${(1 - p) * 26}px)` }}>{a}</div>
      {b && <div style={{ opacity: q, transform: `translateY(${(1 - q) * 26}px)`, color: mark }}>{b}</div>}
    </div>
  );
};
const Note = ({ children, color = 'rgba(255,255,255,.8)', top = 1404 }: { children: ReactNode; color?: string; top?: number }) => <div style={{ position: 'absolute', left: 90, right: 90, top, textAlign: 'center', fontSize: 30, lineHeight: 1.35, fontWeight: 500, color }}>{children}</div>;
const BOX: [number, number, number, number] = [90, 470, 900, 800];

// ---------- 1. Booking unit online ----------
function Booking({ i }: { i: number }) {
  const w = useWord();
  if (i === 0) {
    const penuh = w('penuh');
    return <><Title a="Udah jauh-jauh ke rental PS." b="Eh, penuh." bAt={penuh - 4} size={98} top={250} />{[1, 2, 3, 4].map((n, k) => <Unit key={n} n={n} at={18 + k * 11} last={penuh} />)}</>;
  }
  if (i === 1) return <><Title a="Sekarang booking dulu" b="dari HP" bAt={w('dari')} /><Screen box={BOX} shots={[{ at: 0, img: 'web-unit', w: 1170, v: [0, 230, 1170], to: [540, 780, 620], tap: [780, 1258, w('HP') + 4] }]} /></>;
  if (i === 2) return <><Title a="Pilih unit, jam," b="isi nama" bAt={w('isi')} /><Screen box={BOX} shots={[
    { at: 0, img: 'web-book2', w: 1170, v: [30, 640, 1110], tap: [850, 880, 8] },
    { at: w('pilih', 1), img: 'web-book3', w: 1170, v: [30, 1560, 1110], tap: [710, 2150, w('jamnya') + 4] },
    { at: w('isi') - 2, img: 'web-book4', w: 1170, v: [30, 1065, 1110], tap: [585, 1930, w('Beres')] },
  ]} /></>;
  if (i === 3) return <><Title a="Langsung masuk ke kasir," b="tandanya Online" bAt={w('tandanya')} size={74} /><Screen box={BOX} shots={[
    { at: 0, img: 'web-book6', w: 1170, v: [30, 280, 1110] },
    { at: w('masuk'), img: 'ps-res', w: 1080, v: [0, 384, 1080], to: [10, 470, 820], hl: [40, 619, 770, 188, w('tandanya')], slide: true },
  ]} /></>;
  if (i === 4) return <><Title a="Nyalakan, lalu" b="tempel QR-nya" bAt={w('tempel')} /><Sequence durationInFrames={w('lalu')} layout="none"><Screen box={BOX} shots={[{ at: 0, img: 'ps-qr5', w: 1080, v: [20, 1060, 1040] }, { at: 24, img: 'ps-qr6', w: 1080, v: [20, 1060, 1040], hl: [40, 1420, 1000, 330, w('Unit')] }]} /></Sequence><Sequence from={w('lalu')} layout="none"><Pintu /></Sequence><Note>Booking online ada di paket Pro.</Note></>;
  return <Cta line="Rental PS, biliar, sampai lapangan." />;
}
function Unit({ n, at, last }: { n: number; at: number; last: number }) {
  const p = usePop(at, 11);
  const f = useCurrentFrame();
  const shake = f > last ? Math.sin((f - last) * 1.6) * Math.max(0, 12 - (f - last)) : 0;
  const col = (n - 1) % 2;
  const row = n > 2 ? 1 : 0;
  return (
    <div style={{ position: 'absolute', left: 90 + col * 460, top: 620 + row * 325, width: 440, height: 300, borderRadius: 40, background: '#1C2E77', transform: `translateX(${shake}px)`, padding: 36, boxSizing: 'border-box', color: '#fff' }}>
      <svg width="150" height="110" viewBox="0 0 24 18" fill="none" stroke="#8FB0FF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 2h10a4 4 0 0 1 4 3.5l.9 7.2A3 3 0 0 1 19 16c-1 0-1.6-.5-2.2-1.1L15 13H9l-1.8 1.9C6.6 15.5 6 16 5 16a3 3 0 0 1-2.9-3.3L3 5.5A4 4 0 0 1 7 2ZM6.5 7.5h4M8.5 5.5v4" /><circle cx="15" cy="8.5" r="1" fill="#8FB0FF" stroke="none" /><circle cx="17.5" cy="6" r="1" fill="#8FB0FF" stroke="none" /></svg>
      <div style={{ fontSize: 50, fontWeight: 800, marginTop: 14 }}>PS {n}</div>
      <div style={{ position: 'absolute', right: 26, top: 26, padding: '12px 24px', borderRadius: 99, background: '#E5484D', fontSize: 34, fontWeight: 800, transform: `scale(${p})` }}>Dipakai</div>
    </div>
  );
}
function Pintu() {
  const p = usePop(0, 11);
  return (
    <div style={{ position: 'absolute', left: 90, top: 470, width: 900, height: 800, borderRadius: 48, background: '#7A4B2A', overflow: 'hidden' }}>
      {[0, 1].map(k => <div key={k} style={{ position: 'absolute', left: 60, right: 60, top: 40 + k * 405, height: 360, borderRadius: 18, border: '10px solid #5F3819' }} />)}
      <div style={{ position: 'absolute', right: 34, top: 440, width: 34, height: 130, borderRadius: 20, background: '#E8C66A' }} />
      <div style={{ position: 'absolute', left: 195, top: 70, width: 510, padding: '40px 0 36px', borderRadius: 22, background: '#fff', textAlign: 'center', color: INK, transform: `translateY(${(1 - p) * -500}px) rotate(${(1 - p) * -14 - 2}deg)`, boxShadow: '0 18px 40px rgba(0,0,0,.35)' }}>
        <div style={{ fontSize: 34, fontWeight: 600 }}>Zona Main Kemang</div>
        <div style={{ fontSize: 50, fontWeight: 800, color: BLUE, marginBottom: 26 }}>Cek Unit Kosong</div>
        <Img src={src('qr-lokakasir.svg')} style={{ width: 340, height: 340 }} />
        <div style={{ fontSize: 28, marginTop: 24, padding: '0 50px', lineHeight: 1.35 }}>Scan untuk melihat unit yang kosong sekarang</div>
      </div>
    </div>
  );
}

// ---------- 4. Stok habis ----------
function Stok({ i }: { i: number }) {
  const w = useWord();
  const t = { color: INK, mark: '#D0342C' };
  if (i === 0) return <><Title {...t} a="Ada di rak." b="Habis di kasir." bAt={w('tapi')} size={104} top={228} /><Screen box={BOX} shots={[{ at: 0, img: 'st1', w: 1080, v: [0, 1140, 1080], to: [560, 1450, 520], hl: [724, 1476, 312, 516, w('habis')] }]} /></>;
  if (i === 1) return <><Title {...t} a="Pembeli nunggu." b="Kasir bingung." bAt={w('kasirnya')} size={92} /><Screen box={BOX} shots={[{ at: 0, img: 'st1', w: 1080, v: [560, 1450, 520], to: [0, 1140, 1080], hl: [724, 1476, 312, 516, 0] }]} /></>;
  if (i === 2) return <><Title {...t} mark={BLUE} a="Ketuk lagi," b="Catat stok masuk" bAt={w('Catat')} /><Screen box={BOX} shots={[{ at: 0, img: 'st1', w: 1080, v: [0, 1140, 1080], tap: [880, 1660, w('lagi')] }, { at: w('produknya') + 6, img: 'st2', w: 1080, v: [0, 1290, 1080], hl: [50, 1852, 980, 131, w('Catat') - 4], tap: [540, 1918, w('masuk')] }]} /></>;
  if (i === 3) return <><Title {...t} mark={BLUE} a="Isi jumlah, simpan," b="langsung bisa dijual" bAt={w('langsung')} /><Screen box={BOX} shots={[
    { at: 0, img: 'st3', w: 1080, v: [0, 830, 1080], hl: [50, 1590, 980, 140, w('jumlahnya')] },
    { at: w('simpan') - 3, img: 'st3', w: 1080, v: [0, 1330, 1080], tap: [540, 2075, w('simpan') + 6] },
    { at: w('langsung') - 4, img: 'st6', w: 1080, v: [0, 1140, 1080], hl: [384, 1312, 312, 520, w('bisa')] },
  ]} /></>;
  if (i === 4) return <><Title {...t} mark={BLUE} a="Diisi dari web atau HP lain?" b="Masuk sendiri." bAt={w('masuk')} size={74} /><Sinkron web={w('web')} hp={w('HP')} masuk={w('masuk')} /><Note color="rgba(11,16,38,.72)">Kasir mengambil stok terbaru tiap 2 menit<br />selama aplikasi terbuka dan ada internet.</Note></>;
  return <Cta line="Stok rapi, antrean jalan terus." />;
}
function Sinkron({ web, hp, masuk }: { web: number; hp: number; masuk: number }) {
  const f = useCurrentFrame();
  const a = usePop(web - 4);
  const b = usePop(hp - 4);
  const c = usePop(masuk + 8, 10);
  const go = interpolate(f, [masuk - 14, masuk + 10], [0, 1], { ...clamp, easing: move });
  const card = (x: number, p: number, name: string, wide: boolean) => (
    <div style={{ position: 'absolute', left: x, top: 500, width: 420, height: 300, borderRadius: 36, background: '#fff', border: `5px solid ${INK}`, boxSizing: 'border-box', transform: `scale(${p})`, textAlign: 'center', color: INK }}>
      <div style={{ margin: '34px auto 0', width: wide ? 190 : 104, height: 126, borderRadius: 16, border: `7px solid ${BLUE}`, fontSize: 34, fontWeight: 800, color: BLUE, lineHeight: '112px', boxSizing: 'border-box' }}>+24</div>
      <div style={{ fontSize: 40, fontWeight: 800, marginTop: 26 }}>{name}</div>
    </div>
  );
  return (
    <>
      {card(90, a, 'Dashboard web', true)}{card(570, b, 'HP lain', false)}
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1080} height={1400} fill="none" stroke={BLUE} strokeWidth={10} strokeLinecap="round">
        {['M300 815 C300 900 470 880 500 935', 'M780 815 C780 900 610 880 580 935'].map(d => <path key={d} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - go} opacity={go > 0 ? 1 : 0} />)}
      </svg>
      <div style={{ position: 'absolute', left: 190, top: 950, width: 700, height: 280, borderRadius: 40, background: BLUE, color: '#fff', display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box' }}>
        <div style={{ width: 220, height: 168, borderRadius: 26, overflow: 'hidden', position: 'relative', background: '#fff' }}><Img src={src('st5.jpg')} style={{ position: 'absolute', width: 1080 * 0.7, left: -382 * 0.7, top: -1310 * 0.7 }} /></div>
        <div><div style={{ fontSize: 38, fontWeight: 600 }}>Minyak Goreng 2 l</div><div style={{ fontSize: 80, fontWeight: 800, letterSpacing: '-0.03em', transform: `scale(${c > 0 ? 0.9 + c * 0.1 : 1})`, transformOrigin: 'left' }}>Stok: {f > masuk + 8 ? 24 : 0}</div></div>
      </div>
    </>
  );
}

// ---------- 5. Laporan akhir tahun ----------
const ROWS = [['01 Des, 09.45', 'Mi Instan Goreng', 'QRIS', '3.500'], ['01 Des, 09.45', 'Keripik Pisang', 'QRIS', '12.000'], ['01 Des, 10.41', 'Minyak Goreng 2 L', 'QRIS', '72.000'], ['01 Des, 11.23', 'Kopi Sachet', 'Cash', '4.000'], ['01 Des, 11.23', 'Beras Premium 5 Kg', 'Cash', '78.000'], ['01 Des, 11.23', 'Telur Ayam 1 Kg', 'Cash', '29.000']];
function Laporan({ i }: { i: number }) {
  const w = useWord();
  const t = { color: INK, mark: BLUE };
  const nt = 'rgba(11,16,38,.7)';
  if (i === 0) return <><Title {...t} a="Akhir tahun." b="Sudah lihat angkanya?" bAt={w('waktunya')} size={86} /><Screen box={BOX} shots={[{ at: 0, img: 'wr3', w: 1170, v: [20, 1330, 1130], to: [20, 1360, 1020] }]} /></>;
  if (i === 1) return <><Title {...t} a="Buka dashboard web," b="pilih tanggalnya" bAt={w('pilih')} /><Screen box={BOX} shots={[{ at: 0, img: 'wr1', w: 1170, v: [20, 1240, 1130], to: [20, 1380, 1000], tap: [600, 2079, w('pilih') + 4] }, { at: w('tanggalnya') - 4, img: 'wr3', w: 1170, v: [20, 820, 1130], hl: [32, 1140, 1110, 150, w('tanggalnya') + 4] }]} /><Note color={nt}>app.lokakasir.id · Laporan Penjualan ada di paket Pro.</Note></>;
  if (i === 2) return <><Title {...t} a="Total dan tren" b="langsung ikut" bAt={w('langsung')} /><Screen box={BOX} shots={[{ at: 0, img: 'wr3', w: 1170, v: [20, 820, 1130], to: [20, 1340, 1090], hl: [70, 1545, 900, 80, 26] }]} /></>;
  if (i === 3) return <><Title {...t} a="Unduh ke Excel" b="atau PDF" bAt={w('atau')} /><Screen box={BOX} shots={[{ at: 0, img: 'ws3', w: 1170, v: [10, 1010, 1130], to: [50, 1190, 860], hl: [122, 1432, 510, 122, w('Excel')] }, { at: w('pe') - 1, img: 'ws3', w: 1170, v: [50, 1190, 860], hl: [122, 1563, 510, 122, w('pe')] }]} /></>;
  if (i === 4) return <><Title {...t} a="Rincian per barang," b="plus cara bayarnya" bAt={w('lengkap')} /><Tabel mark={w('cara')} /><Note color={nt}>Isi berkas hasil unduhan, toko contoh.</Note></>;
  return <Cta line="Laporannya sudah siap, tinggal unduh." />;
}
function Tabel({ mark }: { mark: number }) {
  const f = useCurrentFrame();
  const hl = interpolate(f, [mark, mark + 9], [0, 1], clamp);
  const cols = [218, 344, 140, 158];
  const cell = (k: number): CSSProperties => ({ width: cols[k], padding: '0 16px', boxSizing: 'border-box', textAlign: k === 3 ? 'right' : 'left', whiteSpace: 'nowrap' });
  return (
    <div style={{ position: 'absolute', left: 90, top: 500, width: 900, borderRadius: 36, overflow: 'hidden', background: '#fff', border: `5px solid ${INK}`, boxSizing: 'border-box', color: INK }}>
      <div style={{ background: '#1D7044', color: '#fff', fontSize: 31, fontWeight: 700, padding: '24px 30px' }}>rincian-item-2026-12-01-2026-12-23.xlsx</div>
      <div style={{ padding: '0 15px', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 15 + cols[0] + cols[1], width: cols[2], top: 0, bottom: 0, background: YEL, opacity: hl * 0.55 }} />
        {[['Waktu', 'Barang', 'Bayar', 'Total'], ...ROWS].map((r, n) => {
          const p = n ? interpolate(f, [4 + n * 5, 12 + n * 5], [0, 1], { ...clamp, easing: out }) : 1;
          return <div key={n} style={{ position: 'relative', display: 'flex', alignItems: 'center', height: 96, fontSize: 30, fontWeight: n ? 500 : 800, borderBottom: n < 6 ? '2px solid #D9DEEA' : 'none', opacity: p, transform: `translateX(${(1 - p) * 30}px)` }}>{r.map((c, k) => <div key={k} style={cell(k)}>{c}</div>)}</div>;
        })}
      </div>
    </div>
  );
}

// ---------- Papan tulis (stickman) ----------
const Paper = () => <AbsoluteFill style={{ background: '#FDFDFC', backgroundImage: 'linear-gradient(rgba(76,90,105,.05) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(76,90,105,.05) 1.5px, transparent 1.5px)', backgroundSize: '90px 90px' }} />;
const S = { fill: 'none', stroke: '#17181A', strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
function Tulis({ children, x, y, size = 84, color = '#17181A', at = 0, line, rot = 0, w = 900 }: { children: ReactNode; x: number; y: number; size?: number; color?: string; at?: number; line?: boolean; rot?: number; w?: number }) {
  const f = useCurrentFrame();
  const p = at <= 0 ? 1 : spring({ frame: f - at, fps: 30, config: { damping: 12, stiffness: 190 } });
  const l = interpolate(f, [at + 7, at + 18], [0, 1], { ...clamp, easing: out });
  return <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: HAND, fontWeight: 700, fontSize: size, lineHeight: 1.12, color, opacity: Math.min(1, p * 1.6), transform: `rotate(${rot}deg) scale(${0.8 + p * 0.2})`, transformOrigin: 'left center' }}>{children}{line && <svg width="100%" height="18" viewBox="0 0 100 4" preserveAspectRatio="none" style={{ display: 'block', marginTop: 2, clipPath: `inset(-10px ${(1 - l) * 100}% -10px -10px)` }}><path d="M1 2.6 Q50 0.8 99 2" fill="none" stroke="#E23B32" strokeWidth={8} vectorEffect="non-scaling-stroke" strokeLinecap="round" /></svg>}</div>;
}
const Svg = ({ children }: { children: ReactNode }) => <svg style={{ position: 'absolute', inset: 0 }} width={1080} height={1920}>{children}</svg>;
const Meja = ({ x, y, w = 430 }: { x: number; y: number; w?: number }) => <g transform={`translate(${x} ${y})`}><path {...S} d={`M36 20 V300 M66 20 V300 M${w - 66} 20 V300 M${w - 36} 20 V300`} /><rect {...S} fill="#fff" x={0} y={0} width={w} height={30} rx={4} /></g>;
/** Laci uang terbuka; `n` = jumlah lembar uang yang tersisa. */
const Laci = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect {...S} fill="#fff" x={0} y={-118} width={320} height={118} rx={10} />
    <path {...S} d="M20 -84 H300 M118 -84 V-20 M212 -84 V-20" strokeWidth={4} />
    {Array.from({ length: n }, (_, k) => <g key={k} transform={`translate(${28 + (k % 3) * 94} ${-104 - Math.floor(k / 3) * 14})`}><rect {...S} strokeWidth={4.5} fill="#CFE8CF" width={78} height={44} rx={5} /><circle {...S} strokeWidth={3.5} cx={39} cy={22} r={10} /></g>)}
    <rect {...S} fill="#F2F3F5" x={-12} y={-46} width={344} height={52} rx={8} /><circle {...S} strokeWidth={5} cx={160} cy={-20} r={11} />
  </g>
);
const Uang = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[2, 1, 0].map(k => <g key={k} transform={`translate(${k * 5} ${-k * 7})`}><rect {...S} strokeWidth={4.5} fill="#CFE8CF" x={-46} y={-26} width={92} height={52} rx={6} /><circle {...S} strokeWidth={3.5} cx={0} cy={0} r={12} /></g>)}</g>;
const SBOX: [number, number, number, number] = [110, 420, 860, 600];

function LaciVid({ i }: { i: number }) {
  const w = useWord();
  const f = useCurrentFrame();
  if (i === 0) {
    const a = w('diambil');
    return <><Paper /><Tulis x={90} y={236} size={104}>TUTUP TOKO.</Tulis><Tulis x={90} y={364} size={62} color="#595F5A" at={w('uang')}>uang laci diambil...</Tulis>
      <Svg><Meja x={520} y={950} /><Laci x={575} y={950} n={f > a ? 2 : 8} /><Stick x={350} y={878} scale={1.12} beats={[{ f: 0, pose: 'berdiri', face: 'senyum' }, { f: w('laci') - 6, pose: 'ambil', face: 'datar', look: 12 }, { f: w('buat'), pose: 'simpan', face: 'senyum', look: 4 }]} hand={(p, g) => (g > a ? <Uang x={p.hR[0] + 6} y={p.hR[1] - 12} r={-14} s={0.95} /> : null)} /></Svg></>;
  }
  if (i === 1) return <><Paper /><Tulis x={90} y={240} size={76}>BESOKNYA DIHITUNG...</Tulis><Tulis x={90} y={342} size={118} color="#E23B32" at={w('kurang') - 2} line w={560}>KURANG?!</Tulis>
    <Svg><Meja x={520} y={950} /><Laci x={575} y={950} n={2} /><Stick x={350} y={878} scale={1.12} beats={[{ f: 0, pose: 'ambil', face: 'datar', look: 12 }, { f: w('Lho'), pose: 'kaget', face: 'kaget', look: 10 }, { f: w('kurang') + 12, pose: 'kaget', face: 'cemas', look: 10 }]} /></Svg></>;
  if (i === 2) {
    const np = spring({ frame: f - w('Cuma'), fps: 30, config: { damping: 11 } });
    return <><Paper /><Tulis x={90} y={236} size={104}>BUKAN HILANG.</Tulis><Tulis x={90} y={366} size={86} color="#E23B32" at={w('lupa')} line w={760}>LUPA DICATAT.</Tulis>
      <Svg><g transform={`translate(740 900) scale(${np}) rotate(${4 - np})`}><path {...S} fill="#FFF3B8" d="M-170 -210 H170 V160 L120 210 H-170Z" /><path {...S} strokeWidth={4} d="M170 160 L120 164 L120 210" /><text x={0} y={-130} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={48}>KAS KELUAR</text><path {...S} strokeWidth={4} stroke="#A9A48A" strokeDasharray="14 12" d="M-126 -60 H126 M-126 10 H126 M-126 80 H90" /></g>
        <Stick x={320} y={878} scale={1.12} beats={[{ f: 0, pose: 'pikir', face: 'pikir', look: 9 }, { f: w('lupa') + 6, pose: 'tunjuk', face: 'cemas', look: 10 }]} /></Svg></>;
  }
  if (i === 3) return <><Paper /><Tulis x={90} y={232} size={72}>SEBELUM TUTUP KASIR,</Tulis><Tulis x={90} y={318} size={72} color="#E23B32" at={w('Setor') - 3}>SETOR DULU.</Tulis><Screen box={SBOX} shots={[
    { at: 0, img: 'tk1', w: 1080, v: [0, 130, 1080], to: [0, 230, 1080], hl: [40, 326, 1000, 154, w('Setor') - 3], tap: [540, 403, w('laci') + 8] },
    { at: w('Isi') - 3, img: 'd4', w: 1080, v: [20, 1370, 1040], hl: [50, 1462, 980, 130, w('jumlahnya')] },
    { at: w('pilih') - 2, img: 'd4', w: 1080, v: [20, 1370, 1040], to: [20, 1580, 1040], hl: [50, 1696, 980, 130, w('akunnya') - 2] },
  ]} /><Svg><Stick x={260} y={1218} scale={0.36} beats={[{ f: 0, pose: 'tunjuk', face: 'senyum', look: 8 }]} /></Svg><Tulis x={360} y={1160} size={48} color="#595F5A" at={w('akunnya')} w={640}>Saldo akunnya ikut bertambah.</Tulis></>;
  if (i === 4) return <><Paper /><Tulis x={90} y={232} size={72}>HITUNG SISANYA...</Tulis><Tulis x={90} y={318} size={78} color="#1E8A4C" at={w('kas')}>KAS SESUAI!</Tulis><Screen box={SBOX} shots={[
    { at: 0, img: 'tk1', w: 1080, v: [20, 480, 1040], hl: [624, 846, 406, 84, 2] },
    { at: w('ikut'), img: 'd5', w: 1080, v: [20, 480, 1040], hl: [624, 846, 406, 84, w('menyesuaikan')] },
    { at: w('sisanya') + 4, img: 'd7', w: 1080, v: [20, 480, 1040], hl: [40, 846, 560, 84, w('kas')] },
  ]} /><Svg><Stick x={540} y={1206} scale={0.36} beats={[{ f: 0, pose: 'pikir', face: 'pikir' }, { f: w('kas'), pose: 'girang', face: 'girang', look: 0 }]} /></Svg></>;
  return <CtaPapan line="Laci cocok, tidur tenang." />;
}

const Kalender = ({ x, y, a, sub, r = 0 }: { x: number; y: number; a: string; sub: string; r?: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect {...S} fill="#fff" x={-130} y={-120} width={260} height={250} rx={14} /><path d="M-127 -52 V-104 Q-127 -117 -114 -117 H114 Q127 -117 127 -104 V-52Z" fill="#E23B32" /><path {...S} d="M-130 -52 H130 M-70 -140 V-98 M70 -140 V-98" /><text x={0} y={-68} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={36} fill="#fff">{sub}</text><text x={0} y={76} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={112} fill="#17181A">{a}</text></g>;
const Botol = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path {...S} fill="#FFE07A" d="M-34 70 V-30 Q-34 -56 -14 -64 V-88 H14 V-64 Q34 -56 34 -30 V70 Q34 78 26 78 H-26 Q-34 78 -34 70Z" /><rect {...S} strokeWidth={5} fill="#E23B32" x={-18} y={-106} width={36} height={20} rx={4} /><rect {...S} strokeWidth={4} fill="#fff" x={-34} y={-14} width={68} height={48} /></g>;
const Hp = ({ x, y, on }: { x: number; y: number; on: boolean }) => <g transform={`translate(${x} ${y}) rotate(8)`}><rect {...S} fill={on ? '#D6F0DE' : '#fff'} x={-38} y={-66} width={76} height={132} rx={13} />{on && <path {...S} stroke="#1E8A4C" strokeWidth={9} d="M-18 0 L-4 16 L20 -16" />}</g>;

function Kasbon({ i }: { i: number }) {
  const w = useWord();
  const f = useCurrentFrame();
  const pop = (at: number) => spring({ frame: f - at, fps: 30, config: { damping: 11, stiffness: 170 } });
  const Budi = <text x={300} y={1355} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={46} fill="#595F5A">Budi</text>;
  if (i === 0) return <><Paper /><Tulis x={90} y={250} size={86}>KEMARIN: KASBON.</Tulis><Svg><Kalender x={800} y={620} a="22" sub="DES" r={3} />
    <Stick x={300} y={888} scale={1.1} beats={[{ f: 0, pose: 'ulur', face: 'senyum', look: 10 }]} hand={p => <Botol x={p.hR[0] + 6} y={p.hR[1] - 50} r={6} />} />{Budi}
    <g transform={`translate(770 1010) scale(${pop(w('kasbon'))}) rotate(-4)`}><path {...S} fill="#FFF3B8" d="M-180 -130 H180 V96 L140 136 H-180Z" /><text textAnchor="middle" y={-56} fontFamily={HAND} fontWeight={700} fontSize={46} fill="#595F5A">Minyak goreng</text><text textAnchor="middle" y={40} fontFamily={HAND} fontWeight={700} fontSize={66} fill="#E23B32">Rp36.000</text></g></Svg></>;
  if (i === 1) return <><Paper /><Tulis x={90} y={250} size={82}>HARI INI: DIBAYAR.</Tulis><Svg><Kalender x={800} y={620} a={f > 5 ? '23' : '22'} sub="DES" r={f < 9 ? 3 - f : -2} />
    <Stick x={300} y={888} scale={1.1} beats={[{ f: 0, pose: 'simpan', face: 'datar', look: 10 }, { f: w('bayar') - 4, pose: 'ulur', face: 'girang', look: 10 }]} hand={(p, g) => (g > 6 ? <Hp x={p.hR[0] + 12} y={p.hR[1] - 54} on={g > w('transfer')} /> : null)} />{Budi}
    <g transform={`translate(770 1010) scale(${pop(w('transfer'))}) rotate(3)`}><rect {...S} stroke="#1E8A4C" fill="#EAF7EE" x={-190} y={-100} width={380} height={200} rx={24} /><text textAnchor="middle" y={-20} fontFamily={HAND} fontWeight={700} fontSize={48} fill="#1E8A4C">TRANSFER</text><text textAnchor="middle" y={60} fontFamily={HAND} fontWeight={700} fontSize={68}>Rp36.000</text></g></Svg></>;
  if (i === 2) return <><Paper /><Tulis x={90} y={236} size={92}>DICATAT DI MANA?</Tulis><Svg>
    {([['Penjualan hari ini?', 540, w('uangnya'), -3], ['Kas masuk?', 690, w('dicatat'), 3]] as const).map(([t, y, at, r]) => <g key={t} transform={`translate(700 ${y}) scale(${pop(at)}) rotate(${r})`}><rect {...S} fill="#fff" x={-250} y={-58} width={500} height={116} rx={58} /><text textAnchor="middle" y={18} fontFamily={HAND} fontWeight={700} fontSize={50}>{t}</text></g>)}
    <text x={700} y={960} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={230} fill="#E23B32" opacity={pop(w('mana'))}>?</text>
    <Stick x={300} y={888} scale={1.1} beats={[{ f: 0, pose: 'pikir', face: 'pikir', look: 9 }, { f: w('mana'), pose: 'kaget', face: 'cemas', look: 8 }]} /><text x={300} y={1355} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={46} fill="#595F5A">Kasir</text></Svg></>;
  if (i === 3) return <><Paper /><Tulis x={90} y={232} size={72}>SEKARANG ADA</Tulis><Tulis x={90} y={318} size={78} color="#1E8A4C" at={w('barisnya')} w={900}>BARISNYA SENDIRI.</Tulis><Screen box={[110, 440, 860, 600]} shots={[{ at: 0, img: 'rk2', w: 1080, v: [0, 780, 1080], to: [14, 1130, 1050], hl: [26, 1440, 1028, 106, w('Pelunasan')] }]} /><Svg><Stick x={540} y={1222} scale={0.35} beats={[{ f: 0, pose: 'pikir', face: 'pikir' }, { f: w('Pelunasan'), pose: 'tunjuk', face: 'girang' }]} /></Svg></>;
  if (i === 4) return <><Paper /><Tulis x={90} y={232} size={70}>TIDAK TERCAMPUR,</Tulis><Tulis x={90} y={318} size={76} color="#1E8A4C" at={w('hitungan')}>LACI TETAP PAS.</Tulis><Screen box={[110, 440, 860, 600]} shots={[{ at: 0, img: 'rk2', w: 1080, v: [14, 1130, 1050], hl: [26, 1322, 1028, 100, w('penjualan')] }, { at: w('hitungan') - 5, img: 'rk2', w: 1080, v: [14, 1200, 1050], hl: [26, 1780, 1028, 78, w('laci')] }]} /><Svg><Stick x={540} y={1222} scale={0.35} beats={[{ f: 0, pose: 'berdiri', face: 'senyum' }, { f: w('pas'), pose: 'girang', face: 'girang', look: 0 }]} /></Svg></>;
  return <CtaPapan line="Mulai versi 1.71.3." />;
}

// ---------- 3. Tanya Loka di Beranda (25 Des, menggantikan `struk`) ----------
function Tanya({ i }: { i: number }) {
  const w = useWord();
  const t = { color: INK, mark: '#0B7A43' };
  if (i === 0) return <><Title {...t} a="Lagi libur." b="Kepikiran toko." bAt={w('kepikiran')} size={104} top={228} /><Libur at={w('kepikiran')} /></>;
  if (i === 1) return <><Title {...t} a="Buka Beranda," b="ada Tanya Loka" bAt={w('Tanya')} /><Screen box={BOX} shots={[{ at: 0, img: 'tl0', w: 1080, v: [0, 130, 1080] }, { at: w('Beranda'), img: 'tl0', w: 1080, v: [0, 130, 1080], to: [0, 1210, 1080], hl: [40, 1524, 1000, 566, w('Tanya')] }]} /></>;
  if (i === 2) return <><Title {...t} a="Penjualan hari ini?" b="Langsung dijawab." bAt={w('langsung')} /><Screen box={BOX} shots={[{ at: 0, img: 'tl0', w: 1080, v: [20, 1500, 700], tap: [244, 1904, w('Penjualan') + 6] }, { at: w('Jawabannya') - 4, img: 'tl3', w: 1080, v: [40, 1170, 1030], hl: [130, 1332, 910, 328, w('langsung')] }]} /></>;
  if (i === 3) return <><Title {...t} a="Mau bandingkan?" b="Kalau kemarin?" bAt={w('Kalau')} /><Screen box={BOX} shots={[{ at: 0, img: 'tl3', w: 1080, v: [40, 1170, 1030], tap: [652, 1746, w('Ketuk') + 3] }, { at: w('Kalau') - 3, img: 'tl4', w: 1080, v: [40, 1090, 1030], hl: [130, 1510, 910, 148, w('kemarin') + 4] }]} /></>;
  if (i === 4) return <><Title {...t} a="Stok menipis?" b="Bisa ditanya juga." bAt={w('juga')} /><Screen box={BOX} shots={[{ at: 0, img: 'tl2', w: 1080, v: [40, 1260, 1030], hl: [130, 1624, 910, 329, w('menipis')] }]} /></>;
  return <Cta line="Tokomu bisa ditanya dari mana saja." />;
}
/** Tokoh garis bersantai, lalu balon pikiran berisi toko muncul. */
function Libur({ at }: { at: number }) {
  const f = useCurrentFrame();
  const p = (d: number) => spring({ frame: f - at - d, fps: 30, config: { damping: 12, stiffness: 170 } });
  return (
    <Svg>
      <circle cx={170} cy={580} r={50} fill={YEL} stroke="#17181A" strokeWidth={6} />
      <path {...S} d={Array.from({ length: 8 }, (_, k) => { const a = (k * Math.PI) / 4 + f / 90; return `M${170 + Math.cos(a) * 68} ${580 + Math.sin(a) * 68} L${170 + Math.cos(a) * 88} ${580 + Math.sin(a) * 88}`; }).join(' ')} />
      <path {...S} d="M90 1262 H990" />
      <Stick x={365} y={868} scale={1.02} beats={[{ f: 0, pose: 'berdiri', face: 'senyum' }, { f: at, pose: 'pikir', face: 'pikir', look: 9 }]} />
      {([[466, 690, 12, 0], [506, 660, 18, 3]] as const).map(([x, y, r, d]) => <circle key={x} {...S} fill="#fff" cx={x} cy={y} r={r * p(d)} opacity={p(d) > 0.02 ? 1 : 0} />)}
      <g transform={`translate(745 760) scale(${p(6)})`}>
        <ellipse {...S} fill="#fff" cx={0} cy={0} rx={232} ry={190} />
        <rect {...S} fill="#FFF3D6" x={-120} y={-30} width={240} height={130} />
        <path {...S} fill="#fff" d="M-140 -30 L-116 -96 H116 L140 -30Z" />
        {[-1, 0, 1].map(k => <path key={k} d={`M${k * 88 - 22} -30 L${k * 74 - 18} -93 H${k * 74 + 18} L${k * 88 + 22} -30Z`} fill="#E23B32" />)}
        <path {...S} d="M-140 -30 L-116 -96 H116 L140 -30Z" />
        <rect {...S} fill="#BFE0F5" x={-96} y={0} width={104} height={56} /><rect {...S} fill="#8A5A34" x={34} y={0} width={58} height={100} />
      </g>
    </Svg>
  );
}

// ---------- Penutup ----------
function Cta({ line }: { line: string }) {
  const w = useWord();
  const a = usePop(0, 15);
  const b = usePop(w('Coba') - 3, 11);
  return (
    <AbsoluteFill style={{ background: BLUE, color: '#fff', textAlign: 'center' }}>
      <Img src={staticFile('store/app-icon.png')} style={{ position: 'absolute', left: 430, top: 360, width: 220, borderRadius: 50, border: '6px solid #fff', transform: `scale(${a})` }} />
      <div style={{ position: 'absolute', left: 90, right: 90, top: 620, fontSize: 128, fontWeight: 800, letterSpacing: '-0.045em' }}>Loka Kasir</div>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 786, fontSize: 46, fontWeight: 500, lineHeight: 1.3 }}>{line}</div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 940, display: 'flex', justifyContent: 'center' }}><div style={{ padding: '32px 62px', borderRadius: 99, background: YEL, color: INK, fontSize: 58, fontWeight: 800, transform: `scale(${b})` }}>Coba gratis 14 hari</div></div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1110, fontSize: 58, fontWeight: 800, opacity: b }}>lokakasir.id</div>
    </AbsoluteFill>
  );
}
function CtaPapan({ line }: { line: string }) {
  const w = useWord();
  const a = usePop(0, 15);
  return (
    <><Paper />
      <Img src={staticFile('store/app-icon.png')} style={{ position: 'absolute', left: 110, top: 270, width: 170, borderRadius: 38, transform: `scale(${a})` }} />
      <Tulis x={310} y={286} size={108} w={700}>Loka Kasir</Tulis><Tulis x={110} y={478} size={56} color="#595F5A">{line}</Tulis>
      <Svg><Stick x={300} y={900} scale={1.06} beats={[{ f: 0, pose: 'berdiri', face: 'senyum' }, { f: w('Coba') - 4, pose: 'ulur', face: 'girang', look: 11 }]} /></Svg>
      <Tulis x={510} y={690} size={84} color="#E23B32" at={w('Coba') - 2} line w={460}>COBA GRATIS<br />14 HARI</Tulis><Tulis x={510} y={1040} size={66} at={w('empat')} w={500}>lokakasir.id</Tulis>
    </>
  );
}

// ---------- Teks narasi ----------
const SAID: [string[], string][] = [[['pe', 'es'], 'PS'], [['pe', 'de', 'ef'], 'PDF'], [['empat', 'belas'], '14'], [['tiga', 'puluh', 'enam', 'ribu'], 'Rp36.000']];
const bare = (s: string) => s.toLowerCase().replace(/[.,?!]/g, '');
function Captions({ words, papan }: { words: Word[]; papan: boolean }) {
  const t = useCurrentFrame() / 30;
  const ws: Word[] = [];
  for (let i = 0; i < words.length;) {
    const r = SAID.find(([s]) => s.every((x, k) => words[i + k] && bare(words[i + k][0]) === x));
    const n = r ? r[0].length : 1;
    const e = words[i + n - 1];
    ws.push([r ? r[1] + (e[0].match(/[.,?!]+$/)?.[0] ?? '') : words[i][0], words[i][1], e[2]]);
    i += n;
  }
  // Potong di tanda baca; frasa panjang dibagi rata, maks. ±24 huruf per layar.
  const len = (p: Word[]) => p.map(x => x[0]).join(' ').length;
  const pages: Word[][] = [];
  let ph: Word[] = [];
  ws.forEach((x, i) => {
    ph.push(x);
    if (!/[.,?!]$/.test(x[0]) && i < ws.length - 1) return;
    const parts = Math.ceil(len(ph) / 24);
    const goal = len(ph) / parts;
    let cur: Word[] = [];
    let left = parts;
    ph.forEach((y, j) => {
      if (cur.length && left > 1 && len([...cur, y]) > goal + 2) { pages.push(cur); cur = []; left--; }
      cur.push(y);
      if (j === ph.length - 1) pages.push(cur);
    });
    ph = [];
  });
  const k = pages.findIndex((p, i) => t >= p[0][1] - 0.06 && t < (pages[i + 1]?.[0][1] ?? p[p.length - 1][2] + 0.6) - 0.06);
  if (k < 0) return null;
  const txt = pages[k];
  if (papan) return <div style={{ position: 'absolute', left: 60, right: 60, top: 1408, textAlign: 'center', fontFamily: HAND, fontWeight: 400, fontSize: 58, color: '#454A46' }}>{txt.map(x => x[0]).join(' ')}</div>;
  return <div style={{ position: 'absolute', left: 60, right: 60, top: 1300, display: 'flex', justifyContent: 'center' }}><div style={{ padding: '10px 30px 14px', borderRadius: 24, background: INK, fontSize: 52, fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>{txt.map(([x, s], i) => <span key={i} style={{ color: t >= s && t < (txt[i + 1]?.[1] ?? 99) ? YEL : '#fff' }}>{i ? ' ' : ''}{x}</span>)}</div></div>;
}

const SCENE = { booking: Booking, laci: LaciVid, stok: Stok, laporan: Laporan, kasbon: Kasbon, tanya: Tanya };
const BG: Record<U171Id, string> = { booking: '#101F5C', stok: '#FFE9B8', laporan: '#DCE8FF', laci: '#FDFDFC', kasbon: '#FDFDFC', tanya: '#D5F0E0' };
/** Efek suara: [adegan, kata, berkas, volume]. */
const SFX: Record<U171Id, [number, string, string, number][]> = {
  booking: [[0, 'penuh', 'impact.mp3', 0.3], [1, 'HP', 'tick.mp3', 0.5], [2, 'jamnya', 'tick.mp3', 0.5], [2, 'Beres', 'tick.mp3', 0.5], [3, 'tandanya', 'ding.mp3', 0.3], [4, 'Unit', 'tick.mp3', 0.45], [4, 'tempel', 'pop.mp3', 0.4], [5, 'Coba', 'pop.mp3', 0.35]],
  laci: [[0, 'diambil', 'whoosh.mp3', 0.25], [1, 'kurang', 'impact.mp3', 0.28], [2, 'lupa', 'pop.mp3', 0.35], [3, 'laci', 'tick.mp3', 0.5], [3, 'akunnya', 'tick.mp3', 0.5], [4, 'kas', 'ding.mp3', 0.35], [5, 'Coba', 'pop.mp3', 0.35]],
  stok: [[0, 'habis', 'impact.mp3', 0.28], [2, 'lagi', 'tick.mp3', 0.5], [2, 'masuk', 'tick.mp3', 0.5], [3, 'simpan', 'tick.mp3', 0.5], [3, 'bisa', 'ding.mp3', 0.3], [4, 'masuk', 'whoosh.mp3', 0.25], [4, 'sendiri', 'pop.mp3', 0.4], [5, 'Coba', 'pop.mp3', 0.35]],
  laporan: [[1, 'pilih', 'tick.mp3', 0.5], [2, 'langsung', 'whoosh.mp3', 0.2], [3, 'Excel', 'tick.mp3', 0.5], [3, 'pe', 'tick.mp3', 0.5], [4, 'cara', 'pop.mp3', 0.35], [5, 'Coba', 'pop.mp3', 0.35]],
  tanya: [[0, 'kepikiran', 'pop.mp3', 0.4], [1, 'Tanya', 'pop.mp3', 0.35], [2, 'Penjualan', 'tick.mp3', 0.5], [2, 'langsung', 'ding.mp3', 0.3], [3, 'Ketuk', 'tick.mp3', 0.5], [4, 'menipis', 'pop.mp3', 0.4], [5, 'Coba', 'pop.mp3', 0.35]],
  kasbon: [[0, 'kasbon', 'pop.mp3', 0.4], [1, 'transfer', 'ding.mp3', 0.35], [2, 'mana', 'impact.mp3', 0.22], [3, 'Pelunasan', 'pop.mp3', 0.4], [4, 'pas', 'ding.mp3', 0.3], [5, 'Coba', 'pop.mp3', 0.35]],
};

export default function Update171({ id, vo }: U171Props) {
  const { durationInFrames: d } = useVideoConfig();
  if (!vo) return null;
  const l = lens(vo);
  const S1 = SCENE[id];
  const papan = id === 'laci' || id === 'kasbon';
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: BG[id] }}>
      {vo.scenes.map((s, i) => (
        <Sequence key={i} from={sum(l, i)} durationInFrames={l[i]}>
          <Wd.Provider value={s.words}><S1 i={i} /></Wd.Provider>
          <Audio src={staticFile(`audio/vo/Update171/${id}/${i}.mp3`)} />
          <Captions words={s.words} papan={papan} />
        </Sequence>
      ))}
      <Audio src={staticFile('audio/loka-beat.m4a')} loop volume={f => interpolate(f, [0, 8, d - 30, d - 1], [0, 0.13, 0.13, 0], clamp)} />
      {SFX[id].map(([i, word, file, v], k) => {
        const m = vo.scenes[i].words.find(x => x[0].toLowerCase().startsWith(word.toLowerCase()));
        return m && <Sequence key={k} from={sum(l, i) + Math.round(m[1] * 30)} layout="none"><Audio src={staticFile(`audio/mixkit/${file}`)} volume={v} /></Sequence>;
      })}
    </AbsoluteFill>
  );
}
