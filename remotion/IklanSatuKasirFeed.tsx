import type { ReactNode } from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

import { C, FONT } from '../src/components/site/videos/kit';

/**
 * Iklan gambar Meta 4:5 (1080×1350) pendamping video "Iklan-SatuKasir-Reel".
 * Isinya sama dengan hook & penutup video: "Usaha kamu yang mana?" → kafe,
 * toko, gym, rental PS → "1 kasir untuk semua usaha" → "Coba gratis 14 hari".
 * Tiga gaya: `teks` (post teks polos), `foto` (foto candid + caption),
 * `app` (potongan layar aplikasi asli).
 * Render: `npx remotion still remotion/index.ts Iklan-SatuKasir-Feed-<gaya> out/<nama>.png`
 */
export const FEED_WIDTH = 1080;
export const FEED_HEIGHT = 1350;
export type FeedVariant = 'teks' | 'foto' | 'app';
export type FeedProps = { variant: FeedVariant };

const img = (f: string) => staticFile(`images/site/${f}`);
const PAPER = '#f7f5f0';

function Brand({ size = 40 }: { size?: number }) {
  return <Img src={img('logo-white.svg')} style={{ height: size, filter: 'brightness(0)', alignSelf: 'flex-start' }} />;
}

// ---------------------------------------------------------------------
// A. Post teks polos
// ---------------------------------------------------------------------
function Teks() {
  const line = { fontSize: 66, fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.035em' } as const;
  return (
    <AbsoluteFill style={{ background: PAPER, color: C.ink, padding: '96px 90px' }}>
      <div style={{ alignSelf: 'flex-start', height: 64, width: (64 * 517.3) / 155.74, background: C.brand, WebkitMaskImage: `url(${img('logo-white.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat' }} />
      <div style={{ ...line, marginTop: 64, fontSize: 92, lineHeight: 1.02, letterSpacing: '-0.045em' }}>
        Usaha kamu
        <br />
        yang mana?
      </div>
      <div style={{ marginTop: 56 }}>
        {['kafe', 'toko', 'gym', 'rental PS'].map(u => (
          <div key={u} style={line}>
            {u}? <span style={{ color: C.brand }}>bisa.</span>
          </div>
        ))}
      </div>
      <div style={{ ...line, marginTop: 56 }}>
        1 kasir untuk <span style={{ background: C.accent, padding: '0 10px', borderRadius: 8 }}>semua usaha.</span>
      </div>
      <div style={{ position: 'absolute', left: 90, right: 90, bottom: 96, paddingTop: 36, borderTop: `3px solid ${C.ink}` }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: C.ink }}>Coba gratis 14 hari →</div>
        <div style={{ marginTop: 6, fontSize: 64, fontWeight: 800, letterSpacing: '-0.035em', color: C.brand }}>lokakasir.id</div>
      </div>
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------
// B. Foto candid + caption
// ---------------------------------------------------------------------
function Foto() {
  return (
    <AbsoluteFill style={{ background: '#fff', color: C.ink }}>
      <div style={{ position: 'absolute', left: 64, right: 64, top: 64, fontSize: 80, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.045em' }}>Usaha kamu yang mana?</div>
      <Img src={img('foto-toko.webp')} style={{ position: 'absolute', left: 0, top: 240, width: 1080, height: 860, objectFit: 'cover', objectPosition: '62% 35%' }} />
      <div style={{ position: 'absolute', left: 64, right: 64, top: 1130, fontSize: 44, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.02em' }}>
        Kafe, toko, gym, rental PS. <b style={{ fontWeight: 800 }}>1 kasir untuk semua usaha.</b>
        <div style={{ marginTop: 14, fontSize: 36, color: C.brand, fontWeight: 800 }}>Coba gratis 14 hari → lokakasir.id</div>
      </div>
    </AbsoluteFill>
  );
}

// ---------------------------------------------------------------------
// C. Layar aplikasi asli
// ---------------------------------------------------------------------
const TILE_W = 456;
const TILE_H = 352;

/** Potongan screenshot: area mulai (x, y) selebar w piksel sumber, mengisi kotak. */
function Crop({ src, x, y, w, srcW = 1600 }: { src: string; x: number; y: number; w: number; srcW?: number }) {
  const s = TILE_W / w;
  return <Img src={img(src)} style={{ position: 'absolute', width: srcW * s, left: -x * s, top: -y * s, maxWidth: 'none' }} />;
}

function AppTile({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div style={{ position: 'relative', width: TILE_W, height: TILE_H, borderRadius: 20, overflow: 'hidden', background: '#fff', border: `2px solid ${C.line}` }}>{children}</div>
      <div style={{ marginTop: 12, fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em' }}>{label}</div>
    </div>
  );
}

function App() {
  return (
    <AbsoluteFill style={{ background: PAPER, color: C.ink, padding: '72px 64px' }}>
      <Brand size={38} />
      <div style={{ marginTop: 40, fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.045em' }}>Usaha kamu yang mana?</div>
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40, rowGap: 28 }}>
        <AppTile label="Kafe">
          <Crop src="app-transaksi.webp" x={360} y={300} w={760} />
        </AppTile>
        <AppTile label="Toko">
          <Crop src="app-produk.webp" x={330} y={330} w={900} />
        </AppTile>
        <AppTile label="Gym">
          <Crop src="app-gym.webp" x={340} y={260} w={900} />
        </AppTile>
        <AppTile label="Rental PS">
          <Crop src="app-rental-ps.webp" x={420} y={250} w={900} />
        </AppTile>
      </div>
      <div style={{ position: 'absolute', left: 64, right: 64, bottom: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.035em' }}>1 kasir untuk semua usaha.</div>
        <div style={{ padding: '18px 28px', borderRadius: 999, background: C.accent, fontSize: 30, fontWeight: 800 }}>Coba gratis 14 hari</div>
      </div>
    </AbsoluteFill>
  );
}

export default function IklanSatuKasirFeed({ variant }: FeedProps) {
  return <AbsoluteFill style={{ fontFamily: FONT }}>{variant === 'teks' ? <Teks /> : variant === 'foto' ? <Foto /> : <App />}</AbsoluteFill>;
}
