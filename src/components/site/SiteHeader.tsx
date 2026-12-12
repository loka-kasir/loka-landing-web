'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ArrowRight, ChevronRight, FileText, Menu, X } from 'lucide-react';
import { FaAndroid, FaApple, FaGooglePlay, FaWindows } from 'react-icons/fa';

import { siteLinks } from '@/data/site/links';
import { COMPANION_PRODUCTS_LIVE } from '@/data/site/products';
import type { Locale } from '@/data/localized';
import { trackDownloadClick, trackGuidePdfClick, trackSignUpClick } from '@/utils/analytics';
import { ButtonLink } from './ui';

export default function SiteHeader({ locale }: { locale: Locale }) {
  const links = siteLinks(locale);
  const pathname = usePathname();
  const isHome = pathname === links.home || pathname === `/${locale}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  // Tinggi banner promo: header menempel dengan `top` negatif sebesar ini, jadi
  // banner ikut tergulir pergi dan hanya bar navigasi yang tetap di atas.
  const [bannerH, setBannerH] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(96);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > bannerH + 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [bannerH]);
  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBannerH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const nav = [
    { label: 'Fitur', href: links.fitur },
    { label: 'Jenis Usaha', href: links.jenisUsaha },
    { label: 'Harga', href: links.harga },
    ...(COMPANION_PRODUCTS_LIVE ? [{ label: 'Produk lain', href: links.produkLain }] : []),
    { label: 'FAQ', href: links.faq },
  ];
  const downloads = [
    { icon: <FaGooglePlay size={20} />, title: 'Google Play', sub: 'HP & tablet Android', href: links.playStore, platform: 'android' as const },
    { icon: <FaApple size={20} />, title: 'App Store', sub: 'iPhone & iPad', href: links.appStore, platform: 'ios' as const },
    { icon: <FaWindows size={20} />, title: 'Windows', sub: 'PC & laptop kasir', href: links.downloadWindows, platform: 'windows' as const },
    { icon: <FaAndroid size={20} />, title: 'File APK', sub: 'Perangkat POS tanpa Play Store', href: links.downloadAndroid, platform: 'android-apk' as const },
  ];
  // Ikon toko yang tampil langsung di header desktop: Play Store, App Store, Windows.
  const storeIcons = downloads.filter(d => d.platform !== 'android-apk').map(d => ({ ...d, icon: d.platform === 'android' ? <FaGooglePlay size={17} /> : d.platform === 'ios' ? <FaApple size={19} /> : <FaWindows size={17} /> }));
  // Panduan Pengguna PDF: diunduh langsung, bukan halaman — dan dicatat sebagai
  // unduhan panduan, bukan unduhan aplikasi.
  const guidePdf = (compact = false) => (
    <a
      href={links.panduanPdf}
      download
      className={clsx('flex items-center gap-3.5 rounded-[10px] p-3 transition-colors', compact ? 'bg-soft' : 'hover:bg-soft')}
      onClick={() => trackGuidePdfClick(compact ? 'mobile-menu' : 'header')}
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-tint text-brand"><FileText size={20} aria-hidden /></span>
      <span className="flex flex-col">
        <span className="text-[15px] font-semibold text-ink">Panduan Pengguna (PDF)</span>
        <span className="text-[13px] text-body">Cara pakai langkah demi langkah</span>
      </span>
    </a>
  );

  const isActive = (href: string) => !href.includes('#') && href !== links.home && pathname?.startsWith(href);

  // Tutup menu saat berpindah halaman (disesuaikan saat render, bukan di effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }
  // Kunci scroll di <html>, bukan <body>: overflow di body menjadikannya
  // kontainer scroll sendiri sehingga header `sticky` ikut hilang dari layar.
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = menuOpen ? 'hidden' : '';
    return () => { root.style.overflow = ''; };
  }, [menuOpen]);

  const downloadLink = (d: (typeof downloads)[number], compact = false) => {
    const external = d.href.startsWith('http');
    const inner = (
      <>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-tint text-brand">{d.icon}</span>
        <span className="flex flex-col">
          <span className="text-[15px] font-semibold text-ink">{d.title}</span>
          <span className="text-[13px] text-body">{d.sub}</span>
        </span>
      </>
    );
    const cls = clsx('flex items-center gap-3.5 rounded-[10px] p-3 transition-colors', compact ? 'bg-soft' : 'hover:bg-soft');
    const onClick = () => trackDownloadClick('header', d.platform);
    return external ? (
      <a key={d.title} href={d.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>{inner}</a>
    ) : (
      <Link key={d.title} href={d.href} className={cls} onClick={onClick}>{inner}</Link>
    );
  };

  return (
    <header ref={headerRef} className="sticky z-40" style={{ top: -bannerH }}>
      <div ref={bannerRef} className={isHome && COMPANION_PRODUCTS_LIVE ? 'bg-accent text-ink' : 'bg-ink px-5 py-2.5 text-center text-xs text-white md:text-[13px]'}>
        {isHome && COMPANION_PRODUCTS_LIVE ? (
          <a href="#produk-lain" onClick={() => setMenuOpen(false)} className="group mx-auto flex min-h-11 w-fit items-center gap-2.5 px-4 py-2 text-[13px] leading-snug sm:gap-3 sm:text-sm">
            <span className="rounded bg-ink px-1.5 py-1 text-[10px] font-extrabold tracking-widest text-white uppercase">Baru</span>
            <span className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
              <span><strong>HRIS</strong> untuk tim &amp; gaji</span>
              <span aria-hidden className="hidden sm:inline">·</span>
              <span><strong>Billing</strong> untuk rental PS &amp; PC</span>
            </span>
            <span className="hidden border-l border-ink/30 pl-3 font-bold group-hover:underline sm:inline">Lihat produk</span>
            <ArrowRight size={16} aria-hidden className="shrink-0" />
          </a>
        ) : (
          <>
            Gratis 14 hari semua fitur Pro, dihitung sejak transaksi pertama.{' '}
            <a href={links.register} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent hover:underline" onClick={() => trackSignUpClick('announcement')}>
              Daftar sekarang →
            </a>
          </>
        )}
      </div>

      <div
        className={clsx(
          'border-b bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/85',
          scrolled ? 'border-line shadow-[0_8px_24px_-16px_rgba(16,24,40,0.2)]' : 'border-line/70',
        )}
      >
        <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between px-5 md:h-[76px]">
          <Link href={links.home} aria-label="Loka Kasir, beranda" className="shrink-0">
            <Image src="/images/site/logo.svg" alt="Loka Kasir" width={124} height={37} priority className="h-[30px] w-auto md:h-[34px]" />
          </Link>

          <nav aria-label="Menu utama" className="hidden lg:block">
            <ul className="flex items-center gap-5 text-[15px] font-medium xl:gap-6">
              {nav.map(item => (
                <li key={item.label}>
                  <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className={clsx('transition-colors hover:text-brand', isActive(item.href) ? 'font-bold text-brand' : 'text-ink')}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* Download tampil langsung (tanpa dropdown): label ke /download + ikon tiap toko. */}
              <li className="flex items-center gap-2 border-l border-line pl-5 xl:pl-8">
                <Link href={links.download} aria-current={pathname?.includes('/download') ? 'page' : undefined} className={clsx('mr-1 transition-colors hover:text-brand', pathname?.includes('/download') ? 'font-bold text-brand' : 'text-ink')}>
                  Download
                </Link>
                {storeIcons.map(d => {
                  const external = d.href.startsWith('http');
                  const cls = 'inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-tint text-brand transition-colors hover:bg-brand hover:text-white';
                  const onClick = () => trackDownloadClick('header', d.platform);
                  const label = `Download Loka Kasir di ${d.title}`;
                  return external ? (
                    <a key={d.title} href={d.href} target="_blank" rel="noopener noreferrer" aria-label={label} title={d.title} className={cls} onClick={onClick}>{d.icon}</a>
                  ) : (
                    <Link key={d.title} href={d.href} aria-label={label} title={d.title} className={cls} onClick={onClick}>{d.icon}</Link>
                  );
                })}
                {/* Panduan Pengguna PDF: diunduh langsung, dipisah garis dari ikon toko. */}
                <span aria-hidden className="h-6 w-px bg-line" />
                <a
                  href={links.panduanPdf}
                  download
                  aria-label="Download Panduan Pengguna (PDF)"
                  title="Download Panduan Pengguna (PDF)"
                  className="inline-flex h-9 w-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-tint text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white xl:w-auto xl:px-3"
                  onClick={() => trackGuidePdfClick('header')}
                >
                  <FileText size={16} aria-hidden />
                  {/* Label teks hanya di layar lebar; di bawah xl header tidak muat. */}
                  <span className="hidden xl:inline">Panduan Pengguna</span>
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <ButtonLink href={links.login} tone="secondary" size="sm" className="hidden lg:inline-flex">Masuk</ButtonLink>
            <ButtonLink href={links.register} size="sm" onClick={() => trackSignUpClick('header')}>Coba Gratis</ButtonLink>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-line lg:hidden"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              onClick={() => {
                // Menu dibuka tepat di bawah header, berapa pun posisi banner saat itu.
                setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 96);
                setMenuOpen(v => !v);
              }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-y-auto bg-white lg:hidden">
          <nav aria-label="Menu mobile" className="px-5 py-3">
            {nav.map(item => (
              <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined} className="flex items-center justify-between border-b border-line py-4 text-lg font-semibold">
                {item.label}<ChevronRight size={18} aria-hidden className="text-mute" />
              </Link>
            ))}
            <Link href={links.download} onClick={() => setMenuOpen(false)} className="flex items-center justify-between pt-5 pb-3 text-lg font-semibold">
              Download<ChevronRight size={18} aria-hidden className="text-mute" />
            </Link>
            <div className="flex flex-col gap-1 pb-3">{downloads.map(d => downloadLink(d, true))}{guidePdf(true)}</div>
            <div className="border-b border-line" />
          </nav>
          <div className="mt-auto flex flex-col gap-2.5 px-5 pb-8">
            <ButtonLink href={links.register} block onClick={() => trackSignUpClick('mobile-menu')}>Coba Gratis 14 Hari</ButtonLink>
            <ButtonLink href={links.login} tone="secondary" block>Masuk</ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
