/**
 * Pemuatan GSAP untuk beranda. Pustakanya diunduh terpisah setelah halaman
 * selesai dimuat, jadi judul dan tombol tidak pernah menunggunya.
 */
type Gsap = typeof import('gsap').gsap;

let pending: Promise<Gsap> | undefined;

export const loadGsap = (): Promise<Gsap> => (pending ??= import('gsap').then(m => m.gsap));

/** Animasi dilewati bila sistem meminta gerakan dikurangi atau mode hemat data aktif. */
export function motionAllowed() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData;
}

/** Jalankan setelah halaman selesai dimuat dan browser senggang. Mengembalikan pembatalnya. */
export function afterLoad(run: () => void) {
  let cancelled = false;
  const go = () => { if (!cancelled) run(); };
  // Safari belum punya requestIdleCallback.
  const idle = () => { if ('requestIdleCallback' in window) window.requestIdleCallback(go, { timeout: 1500 }); else setTimeout(go, 200); };
  if (document.readyState === 'complete') idle();
  else window.addEventListener('load', idle, { once: true });
  return () => { cancelled = true; window.removeEventListener('load', idle); };
}
