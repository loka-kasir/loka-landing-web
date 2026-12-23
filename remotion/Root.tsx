import { loadFont } from '@remotion/google-fonts/PlusJakartaSans';
import { Composition, Still } from 'remotion';

import InstagramReel, { REEL_FEATURES, reelMeta, type ReelProps } from './InstagramReel';
import Explainer, { EXPLAINER_IDS, explainerCalculateMetadata, explainerMeta, type ExplainerProps } from './Explainers';
import IklanSatuKasirFeed, { FEED_HEIGHT, FEED_WIDTH } from './IklanSatuKasirFeed';
import IklanSatuKasir, { satuKasirCalculateMetadata, satuKasirMeta, type SatuKasirProps } from './IklanSatuKasir';
import IklanUangLaci, { iklanCalculateMetadata, iklanMeta, type IklanProps } from './IklanUangLaci';
import TanyaLokaAI, { tanyaLokaCalculateMetadata, type TanyaLokaProps } from './TanyaLokaAI';
import { StoreCompositions } from './store/StoreCompositions';
import Update171, { U171_IDS, u171Metadata, type U171Props } from './Update171';
import WhatsNewReel, { WHATS_NEW_FEATURES, whatsNewMeta, type WhatsNewProps } from './WhatsNewReel';
import { FEATURE_VIDEOS, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from '../src/components/site/videos/registry';

// Di situs font datang dari next/font; saat render MP4 dimuat dari Google Fonts.
loadFont('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin'] });

/** Studio & render: `npm run video:studio` atau `npm run video:render -- <id>`. */
export const RemotionRoot = () => (
  <>
    {Object.entries(FEATURE_VIDEOS).map(([id, v]) => (
      <Composition key={id} id={id} component={v.component} durationInFrames={v.duration} fps={VIDEO_FPS} width={VIDEO_WIDTH} height={VIDEO_HEIGHT} />
    ))}
    {/* Instagram: rangkuman Reels 9:16, feed 4:5, dan satu Reels per fitur. */}
    {([
      { id: 'InstagramReel', props: { format: 'reel' } },
      { id: 'InstagramFeed', props: { format: 'feed' } },
      ...REEL_FEATURES.map(f => ({ id: `Reel-${f}`, props: { format: 'reel', only: f } })),
    ] as { id: string; props: ReelProps }[]).map(({ id, props }) => (
      <Composition key={id} id={id} component={InstagramReel} defaultProps={props} fps={VIDEO_FPS} {...reelMeta(props)} />
    ))}
    {/* Reels: live chat Tanya Loka AI (percakapan asli akun demo). */}
    <Composition id="TanyaLokaAI" component={TanyaLokaAI} defaultProps={{ vo: null } as TanyaLokaProps} fps={VIDEO_FPS} width={1080} height={1920} durationInFrames={1260} calculateMetadata={tanyaLokaCalculateMetadata} />
    {/* Reels pembaruan 1.71.0–1.71.3 (23–29 Des 2026). */}
    {U171_IDS.map(id => (
      <Composition key={id} id={`Update171-${id}`} component={Update171} defaultProps={{ id, vo: null } as U171Props} fps={VIDEO_FPS} width={1080} height={1920} durationInFrames={750} calculateMetadata={u171Metadata} />
    ))}
    {/* Update 1.40–1.46: rangkuman Reels 9:16, Threads/feed 4:5, dan satu Reels per fitur baru. */}
    {([
      { id: 'Update146-Reel', props: { format: 'reel' } },
      { id: 'Update146-Threads', props: { format: 'threads' } },
      ...WHATS_NEW_FEATURES.map(f => ({ id: `Update146-${f}`, props: { format: 'reel', only: f } })),
    ] as { id: string; props: WhatsNewProps }[]).map(({ id, props }) => (
      <Composition key={id} id={id} component={WhatsNewReel} defaultProps={props} fps={VIDEO_FPS} {...whatsNewMeta(props)} />
    ))}
    {/* Iklan berbayar Instagram, Konsep A: "Uang laci kurang lagi?" */}
    <Composition id="Iklan-UangLaci-Reel" component={IklanUangLaci} defaultProps={{} as IklanProps} fps={VIDEO_FPS} {...iklanMeta({})} calculateMetadata={iklanCalculateMetadata} />
    {/* Iklan berbayar Meta, Konsep B: "Satu kasir, semua usaha". */}
    <Composition id="Iklan-SatuKasir-Reel" component={IklanSatuKasir} defaultProps={{} as SatuKasirProps} fps={VIDEO_FPS} {...satuKasirMeta({})} calculateMetadata={satuKasirCalculateMetadata} />
    {/* Gambar 4:5 pendamping Konsep B untuk feed Instagram & Threads. */}
    {(['teks', 'foto', 'app'] as const).map(variant => (
      <Still key={variant} id={`Iklan-SatuKasir-Feed-${variant}`} component={IklanSatuKasirFeed} defaultProps={{ variant }} width={FEED_WIDTH} height={FEED_HEIGHT} />
    ))}
    {/* Tiga konten penjelas (satu fitur per video), Reels 9:16 dan Threads 4:5. */}
    {EXPLAINER_IDS.flatMap((ex, i) =>
      (['reel', 'threads'] as const).map(format => {
        const props: ExplainerProps = { id: ex, format, audio: 'voice' };
        const cid = `Konten${i + 1}-${ex}-${format === 'reel' ? 'Reel' : 'Threads'}`;
        return <Composition key={cid} id={cid} component={Explainer} defaultProps={props} fps={VIDEO_FPS} {...explainerMeta(props)} calculateMetadata={explainerCalculateMetadata} />;
      }),
    )}
    {/* Listing Play Store & App Store: screenshot HP/tablet, feature graphic, video promo. */}
    <StoreCompositions />
  </>
);
