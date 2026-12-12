'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Meta Pixel (Facebook/Instagram Ads). Aktif hanya bila NEXT_PUBLIC_META_PIXEL_ID diisi.
 *
 * - PageView di muatan pertama dan setiap pindah halaman (navigasi klien).
 * - Konversi dibaca dari klik tautan, jadi semua tombol ikut terhitung tanpa
 *   memasang onClick satu per satu (termasuk tombol di server component):
 *     app.lokakasir.id/register          → Lead (standar, dipakai untuk optimasi iklan)
 *     Play Store / App Store / MS Store / APK / installer Windows → AppDownloadClick (custom)
 *     wa.me                              → Contact (standar)
 */

type Fbq = (cmd: 'init' | 'track' | 'trackCustom', name: string, params?: Record<string, unknown>) => void;

const fbq = (...args: Parameters<Fbq>) => (window as Window & { fbq?: Fbq }).fbq?.(...args);

function conversionFor(href: string): [cmd: 'track' | 'trackCustom', name: string, params?: Record<string, unknown>] | null {
  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (url.hostname === 'app.lokakasir.id' && url.pathname.startsWith('/register')) {
    return ['track', 'Lead', { content_name: 'register' }];
  }
  const store =
    url.hostname === 'play.google.com' ? 'android'
    : url.hostname === 'apps.apple.com' ? 'ios'
    : url.hostname === 'apps.microsoft.com' ? 'windows'
    : /\.(apk|exe)$/i.test(url.pathname) ? (url.pathname.endsWith('.apk') ? 'android-apk' : 'windows')
    : null;
  if (store) return ['trackCustom', 'AppDownloadClick', { platform: store }];
  if (url.hostname === 'wa.me') return ['track', 'Contact', { channel: 'whatsapp' }];
  return null;
}

export default function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();
  const first = useRef(true);

  // PageView pertama dikirim oleh skrip init; sesudahnya tiap ganti path.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    fbq('track', 'PageView');
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!a) return;
      const hit = conversionFor(a.getAttribute('href') ?? '');
      if (hit) fbq(...hit);
    };
    // capture: tetap tercatat walau komponen lain menghentikan propagasi.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', ${JSON.stringify(pixelId)});
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${encodeURIComponent(pixelId)}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
