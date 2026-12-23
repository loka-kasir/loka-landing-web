import { Easing, interpolate, useCurrentFrame } from 'remotion';

/**
 * Tokoh garis gaya papan tulis (acuan: skill directing-stickman-videos, B1):
 * garis hitam tipis, dua jambul, mata oval rapat, tubuh satu garis.
 * Pose = titik sendi; pergantian pose diinterpolasi, kaki yang menapak diam.
 */
type P = [number, number];
export type Pose = { head: P; neck: P; hip: P; eL: P; hL: P; eR: P; hR: P; kL: P; fL: P; kR: P; fR: P };
export type Face = 'datar' | 'senyum' | 'girang' | 'kaget' | 'cemas' | 'pikir';

const legs = { kL: [-34, 250] as P, fL: [-52, 372] as P, kR: [38, 250] as P, fR: [54, 372] as P };
/** Titik asal (0,0) = pinggang atas; tinggi berdiri ±560. */
export const POSES = {
  berdiri: { head: [6, -186], neck: [0, -126], hip: [0, 120], eL: [-52, -30], hL: [-60, 60], eR: [50, -30], hR: [62, 60], ...legs },
  ambil: { head: [44, -166], neck: [26, -110], hip: [0, 120], eL: [40, -10], hL: [128, 34], eR: [92, -36], hR: [172, 16], ...legs },
  simpan: { head: [-2, -186], neck: [0, -126], hip: [0, 120], eL: [-58, -22], hL: [-22, 66], eR: [66, -20], hR: [30, 70], ...legs },
  kaget: { head: [-14, -190], neck: [-8, -130], hip: [0, 120], eL: [-84, -92], hL: [-72, -178], eR: [72, -92], hR: [58, -180], ...legs },
  pikir: { head: [12, -182], neck: [2, -126], hip: [0, 120], eL: [-44, -22], hL: [34, 6], eR: [70, -30], hR: [42, -116], ...legs },
  tunjuk: { head: [6, -188], neck: [0, -126], hip: [0, 120], eL: [-52, -26], hL: [-44, 64], eR: [62, -110], hR: [116, -206], ...legs },
  ulur: { head: [18, -182], neck: [8, -124], hip: [0, 120], eL: [-48, -28], hL: [-50, 62], eR: [84, -64], hR: [166, -72], ...legs },
  girang: { head: [0, -196], neck: [0, -134], hip: [0, 114], eL: [-78, -150], hL: [-108, -244], eR: [78, -150], hR: [108, -244], ...legs },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const INK = '#17181A';

function mix(a: Pose, b: Pose, t: number): Pose {
  const o = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach(k => { o[k] = [a[k][0] + (b[k][0] - a[k][0]) * t, a[k][1] + (b[k][1] - a[k][1]) * t]; });
  return o;
}

const MOUTH: Record<Face, string> = {
  datar: 'M-15 26 L15 25',
  senyum: 'M-20 20 Q0 40 21 18',
  girang: 'M-23 14 Q0 20 24 12 Q18 44 0 44 Q-19 44 -23 14Z',
  kaget: 'M-11 28 Q-12 14 0 13 Q12 14 11 29 Q10 45 0 45 Q-10 45 -11 28Z',
  cemas: 'M-20 34 Q-10 20 0 28 Q10 36 20 24',
  pikir: 'M-10 28 Q4 22 17 29',
};
const BROW: Record<Face, [string, string]> = {
  datar: ['M-28 -24 L-10 -26', 'M12 -26 L30 -24'],
  senyum: ['M-30 -24 Q-20 -33 -9 -27', 'M11 -27 Q22 -33 32 -24'],
  girang: ['M-31 -28 Q-20 -40 -8 -31', 'M10 -31 Q22 -40 33 -28'],
  kaget: ['M-31 -32 Q-20 -45 -8 -37', 'M10 -37 Q22 -45 33 -32'],
  cemas: ['M-32 -20 L-9 -32', 'M11 -32 L34 -20'],
  pikir: ['M-30 -24 L-9 -22', 'M11 -32 Q22 -39 33 -31'],
};

export type Beat = { f: number; pose: PoseName; face: Face; look?: number };

export function Stick({ x, y, scale = 1, flip = false, beats, hand }: { x: number; y: number; scale?: number; flip?: boolean; beats: Beat[]; hand?: (h: Pose, f: number) => React.ReactNode }) {
  const f = useCurrentFrame();
  let i = 0;
  beats.forEach((b, k) => { if (f >= b.f) i = k; });
  const cur = beats[i];
  const prev = beats[Math.max(0, i - 1)];
  const t = i ? interpolate(f, [cur.f, cur.f + 9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) }) : 1;
  const p = mix(POSES[prev.pose], POSES[cur.pose], t);
  const face = t > 0.35 ? cur.face : prev.face;
  const look = cur.look ?? 7;
  // Napas kecil: hanya badan atas, kaki tetap menapak.
  const br = Math.sin(f / 11) * 2.2;
  (['head', 'neck', 'eL', 'hL', 'eR', 'hR'] as const).forEach(k => { p[k] = [p[k][0], p[k][1] + br]; });
  const blink = f % 96 > 91 ? 0.15 : 1;
  const q = (a: P, b: P, c: P) => `M${a[0]} ${a[1]} Q${b[0] * 1.06 - (a[0] + c[0]) * 0.03} ${b[1]} ${c[0]} ${c[1]}`;
  const L = { fill: 'none', stroke: INK, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const sh: P = [p.neck[0] + 2, p.neck[1] + 22];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path {...L} d={`${q(p.hip, p.kL, p.fL)} M${p.hip[0]} ${p.hip[1]} L${p.kR[0]} ${p.kR[1]} L${p.fR[0]} ${p.fR[1]}`} />
      <ellipse cx={p.fL[0] - 13} cy={p.fL[1] + 4} rx={25} ry={10} fill="#FDFDFC" stroke={INK} strokeWidth={6} />
      <ellipse cx={p.fR[0] + 13} cy={p.fR[1] + 4} rx={25} ry={10} fill="#FDFDFC" stroke={INK} strokeWidth={6} />
      <path {...L} d={`M${p.neck[0]} ${p.neck[1]} Q${(p.neck[0] + p.hip[0]) / 2 - 7} ${(p.neck[1] + p.hip[1]) / 2} ${p.hip[0]} ${p.hip[1]}`} />
      <path {...L} d={q(sh, p.eL, p.hL)} />
      <circle cx={p.head[0]} cy={p.head[1]} r={62} fill="#FDFDFC" stroke={INK} strokeWidth={7} />
      <g transform={`translate(${p.head[0]} ${p.head[1]})`}>
        <path {...L} strokeWidth={6} d="M-4 -60 Q-12 -92 -42 -92 M6 -61 Q6 -88 -14 -104" />
        <g transform={`translate(${look} 0)`}>
          <ellipse cx={-14} cy={-4} rx={6.5} ry={12 * blink} fill={INK} />
          <ellipse cx={16} cy={-4} rx={6.5} ry={12 * blink} fill={INK} />
          <path {...L} strokeWidth={5.5} d={BROW[face].join(' ')} />
          <path {...L} strokeWidth={5.5} d={MOUTH[face]} fill={face === 'girang' || face === 'kaget' ? '#fff' : 'none'} />
        </g>
        {face === 'cemas' && <path d="M66 -34 q12 18 0 26 q-12 -8 0 -26Z" fill="#BFE0F5" stroke={INK} strokeWidth={4} />}
      </g>
      {hand?.(p, f)}
      <path {...L} d={q(sh, p.eR, p.hR)} />
      <circle cx={p.hL[0]} cy={p.hL[1]} r={13} fill="#FDFDFC" stroke={INK} strokeWidth={6} />
      <circle cx={p.hR[0]} cy={p.hR[1]} r={13} fill="#FDFDFC" stroke={INK} strokeWidth={6} />
    </g>
  );
}
