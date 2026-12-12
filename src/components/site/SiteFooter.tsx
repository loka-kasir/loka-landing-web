import Image from 'next/image';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';

import { siteLinks, SUPPORT_EMAIL, WHATSAPP_DISPLAY, INSTAGRAM_HANDLE } from '@/data/site/links';
import { COMPANION_PRODUCTS_LIVE, companionProducts } from '@/data/site/products';
import type { Locale } from '@/data/localized';
import { Container, WhatsAppIcon } from './ui';

export default function SiteFooter({ locale }: { locale: Locale }) {
  const l = siteLinks(locale);
  const columns: { title: string; items: { label: string; href: string }[] }[] = [
    { title: 'Loka Kasir', items: [{ label: 'Fitur kasir', href: l.fitur }, { label: 'Harga', href: l.harga }, { label: 'Download aplikasi', href: l.download }, { label: 'Web Admin', href: l.webAdmin }] },
    ...(COMPANION_PRODUCTS_LIVE ? [{ title: 'Produk lain', items: companionProducts.map(p => ({ label: p.name, href: p.url })) }] : []),
    { title: 'Bantuan', items: [{ label: 'Panduan Pengguna', href: l.panduan }, { label: 'FAQ', href: l.faq }, { label: SUPPORT_EMAIL, href: l.email }, { label: `WA ${WHATSAPP_DISPLAY}`, href: l.whatsapp() }, { label: INSTAGRAM_HANDLE, href: l.instagram }] },
    { title: 'Lainnya', items: [{ label: 'Tentang Kami', href: l.tentang }, { label: 'Blog', href: l.blog }, { label: 'Syarat & Ketentuan', href: l.syarat }, { label: 'Kebijakan Privasi', href: l.privasi }, { label: 'Hapus Akun', href: l.hapusAkun }] },
  ];
  const linkEl = (item: { label: string; href: string }) =>
    /^(https?:|mailto:)/.test(item.href) ? (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline hover:underline-offset-4">{item.label}</a>
    ) : (
      <Link href={item.href} className="hover:text-white hover:underline hover:underline-offset-4">{item.label}</Link>
    );
  const social = [
    { label: 'Instagram', href: l.instagram, icon: <FaInstagram size={16} /> },
    { label: 'YouTube Loka Kasir', href: l.youtube, icon: <FaYoutube size={16} /> },
    { label: 'Email', href: l.email, icon: <Mail size={16} /> },
    { label: 'WhatsApp', href: l.whatsapp(), icon: <WhatsAppIcon size={16} /> },
  ];

  return (
    <footer className="overflow-hidden bg-night text-[#b4b7bf]">
      <Container className="flex flex-col gap-8 pt-12 pb-8 md:gap-12 md:pt-[72px] md:pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="flex max-w-[320px] flex-col gap-4">
            <Image src="/images/site/logo-white.svg" alt="Loka Kasir" width={124} height={37} className="h-[30px] w-auto self-start md:h-[37px]" />
            <p className="text-sm leading-relaxed md:text-[15px]">
              Aplikasi kasir untuk warung, toko, dan tempat makan. Catat penjualan, pantau stok, dan cocokkan kas setiap tutup shift.
            </p>
            <div className="flex gap-2.5">
              {social.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#3a3c44] text-white transition-colors hover:border-brand hover:bg-brand">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div className={`grid grid-cols-2 gap-x-5 gap-y-8 md:gap-6 ${COMPANION_PRODUCTS_LIVE ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
            {columns.map(col => (
              <div key={col.title} className="flex flex-col gap-3 text-sm md:w-[180px]">
                <p className="font-bold text-white">{col.title}</p>
                <ul className="flex flex-col gap-3">{col.items.map(item => <li key={item.label}>{linkEl(item)}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="h-px bg-[#2a2c33]" />
        <div className="flex justify-between text-[13px] text-mute">
          <span>© {new Date().getFullYear()} Loka Kasir</span>
          <span>Dibuat dengan cinta</span>
        </div>
      </Container>
      <div aria-hidden className="pointer-events-none -mb-[0.2em] overflow-hidden text-center leading-[0.8] select-none">
        <span className="footer-wordmark inline-block text-[30vw] font-extrabold tracking-[-0.06em] lg:text-[22vw] xl:text-[300px]">LOKA</span>
      </div>
    </footer>
  );
}
