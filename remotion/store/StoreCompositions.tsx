import { Composition, Still } from 'remotion';

import { AppStorePreview, MAC_PREVIEW_FRAMES, MacPreview, PlayPromo, PREVIEW_FRAMES, promoCalculateMetadata, promoFrames, type PromoProps } from './StorePromo';

import { FeatureGraphic, MAC_SHOTS, MacShot, PHONE_SHOTS, PhoneShot, StoreHeader, TABLET_SHOTS, TabletShot } from './StoreShots';

/** Komposisi listing Play Store & App Store (gambar diam + video). */
export const StoreCompositions = () => (
  <>
    {PHONE_SHOTS.map(n => (
      <Still key={`hp${n}`} id={`Play-HP-${n}`} component={PhoneShot} defaultProps={{ n }} width={1080} height={1920} />
    ))}
    {PHONE_SHOTS.map(n => (
      <Still key={`ip${n}`} id={`AppStore-iPhone-${n}`} component={PhoneShot} defaultProps={{ n, ios: true }} width={1206} height={2622} />
    ))}
    {TABLET_SHOTS.map(n => (
      <Still key={`tab${n}`} id={`Play-Tablet-${n}`} component={TabletShot} defaultProps={{ n, w: 1920, h: 1080 }} width={1920} height={1080} />
    ))}
    {TABLET_SHOTS.map(n => (
      <Still key={`ipad${n}`} id={`AppStore-iPad-${n}`} component={TabletShot} defaultProps={{ n, w: 2752, h: 2064, ios: true }} width={2752} height={2064} />
    ))}
    {/* App Store English: layar iOS Simulator berbahasa Inggris. */}
    {PHONE_SHOTS.map(n => (
      <Still key={`ipen${n}`} id={`AppStore-iPhone-en-${n}`} component={PhoneShot} defaultProps={{ n, ios: true, lang: 'en' as const }} width={1206} height={2622} />
    ))}
    {TABLET_SHOTS.map(n => (
      <Still key={`ipaden${n}`} id={`AppStore-iPad-en-${n}`} component={TabletShot} defaultProps={{ n, w: 2752, h: 2064, ios: true, lang: 'en' as const }} width={2752} height={2064} />
    ))}
    {MAC_SHOTS.map(n => (
      <Still key={`mac${n}`} id={`AppStore-Mac-${n}`} component={MacShot} defaultProps={{ n }} width={2880} height={1800} />
    ))}
    {MAC_SHOTS.map(n => (
      <Still key={`macen${n}`} id={`AppStore-Mac-en-${n}`} component={MacShot} defaultProps={{ n, lang: 'en' as const }} width={2880} height={1800} />
    ))}
    <Composition id="Play-Promo" component={PlayPromo} defaultProps={{ vo: null } as PromoProps} width={1920} height={1080} fps={30} durationInFrames={promoFrames(null)} calculateMetadata={promoCalculateMetadata} />
    <Composition id="Play-Promo-en" component={PlayPromo} defaultProps={{ vo: null, lang: 'en' } as PromoProps} width={1920} height={1080} fps={30} durationInFrames={promoFrames(null)} calculateMetadata={promoCalculateMetadata} />
    <Composition id="AppStore-Preview" component={AppStorePreview} width={886} height={1920} fps={30} durationInFrames={PREVIEW_FRAMES} />
    <Composition id="AppStore-MacPreview" component={MacPreview} width={1920} height={1080} fps={30} durationInFrames={MAC_PREVIEW_FRAMES} />
    <Composition id="AppStore-MacPreview-en" component={MacPreview} defaultProps={{ lang: 'en' as const }} width={1920} height={1080} fps={30} durationInFrames={MAC_PREVIEW_FRAMES} />
    <Composition id="AppStore-Preview-en" component={AppStorePreview} defaultProps={{ lang: 'en' as const }} width={886} height={1920} fps={30} durationInFrames={PREVIEW_FRAMES} />
    <Still id="Play-Feature" component={FeatureGraphic} width={1024} height={500} />
    {/* App Store: header produk & gambar hasil pencarian. */}
    {(['id', 'en'] as const).flatMap(lang => [
      <Still key={`hdr${lang}`} id={`AppStore-Header${lang === 'en' ? '-en' : ''}`} component={StoreHeader} defaultProps={{ w: 3840, h: 1646, lang }} width={3840} height={1646} />,
      <Still key={`srch${lang}`} id={`AppStore-Search${lang === 'en' ? '-en' : ''}`} component={StoreHeader} defaultProps={{ w: 1920, h: 1280, lang }} width={1920} height={1280} />,
    ])}
    {/* Listing English (en-US): layar aplikasi berbahasa Inggris. */}
    {PHONE_SHOTS.map(n => (
      <Still key={`hpen${n}`} id={`Play-HP-en-${n}`} component={PhoneShot} defaultProps={{ n, lang: 'en' as const }} width={1080} height={1920} />
    ))}
    {TABLET_SHOTS.map(n => (
      <Still key={`taben${n}`} id={`Play-Tablet-en-${n}`} component={TabletShot} defaultProps={{ n, w: 1920, h: 1080, lang: 'en' as const }} width={1920} height={1080} />
    ))}
    <Still id="Play-Feature-en" component={FeatureGraphic} defaultProps={{ lang: 'en' as const }} width={1024} height={500} />
  </>
);
