import Image from 'next/image';
import clsx from 'clsx';
import { ChartColumn, Download, HeartHandshake, Minus, Package, Plus, Quote, ShoppingCart, TriangleAlert, Users, Utensils } from 'lucide-react';
import { FaAndroid, FaApple, FaGooglePlay, FaWindows } from 'react-icons/fa';
import type { ReactNode } from 'react';

import { siteLinks } from '@/data/site/links';
import { getDownloadOptions, TESTIMONIALS_ARE_DUMMY, testimonials, type DownloadOption, type FeatureCategory } from '@/data/site/shared';
import { getFaqs } from '@/data/faq';
import type { Locale } from '@/data/localized';
import { ButtonLink, Container, IconTile, SectionHeading, WhatsAppIcon } from './ui';

export const featureIcon = (name: FeatureCategory['icon'], size = 22): ReactNode =>
  ({
    cart: <ShoppingCart size={size} />,
    utensils: <Utensils size={size} />,
    package: <Package size={size} />,
    users: <Users size={size} />,
    heart: <HeartHandshake size={size} />,
    chart: <ChartColumn size={size} />,
  })[name];

export const downloadIcon = (key: DownloadOption['key'], size = 30) =>
  key === 'play' ? <FaGooglePlay size={size - 4} /> : key === 'ios' ? <FaApple size={size} /> : key === 'windows' ? <FaWindows size={size - 4} /> : <FaAndroid size={size} />;

/** Tujuan tiap unduhan. Windows dan APK lewat halaman panduannya dulu. */
export function downloadHrefs(locale: Locale): Record<DownloadOption['key'], string> {
  const l = siteLinks(locale);
  return { play: l.playStore, ios: l.appStore, windows: l.downloadWindows, apk: l.downloadAndroid };
}

/** Empat kartu unduhan: Google Play, App Store, Windows, APK. */
export function DownloadCards({ locale, bordered }: { locale: Locale; bordered?: boolean }) {
  const hrefs = downloadHrefs(locale);
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
      {getDownloadOptions().map(d => (
        <div key={d.key} className={clsx('flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-[0_24px_48px_-28px_rgba(8,30,90,0.45)] md:rounded-[20px] md:p-8', bordered && 'border border-line')}>
          <IconTile size="lg">{downloadIcon(d.key)}</IconTile>
          <div className="flex flex-col gap-2">
            <h3 className="text-[22px] font-bold">{d.title}</h3>
            <p className="text-[15px] leading-relaxed text-body">{d.desc}</p>
          </div>
          <ul className="flex flex-col gap-2.5 text-sm">
            {d.specs.map(s => (
              <li key={s} className="flex items-center gap-2.5">
                <span className="text-ok">✓</span>
                {s}
              </li>
            ))}
          </ul>
          <ButtonLink href={hrefs[d.key]} tone={d.primary ? 'primary' : 'secondary'} block icon={<Download size={18} />} className="mt-auto">
            {d.cta}
          </ButtonLink>
        </div>
      ))}
    </div>
  );
}

/** FAQ ringkas berbentuk akordion. Jawaban diambil dari data FAQ asli. */
export function FaqList({ locale, questions, openFirst = true }: { locale: Locale; questions?: string[]; openFirst?: boolean }) {
  const all = getFaqs(locale);
  // Pertanyaan pilihan ditulis dalam bahasa Indonesia; bahasa yang belum punya
  // padanannya jatuh ke jawaban Indonesia, bukan blok kosong.
  const fallback = getFaqs('id');
  const list = questions
    ? (questions.map(q => all.find(f => f.question === q) ?? fallback.find(f => f.question === q)).filter(Boolean) as typeof all)
    : all.slice(0, 6);
  return (
    <div className="border-t border-line">
      {list.map((f, i) => (
        <details key={f.question} open={openFirst && i === 0} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-base font-semibold hover:text-brand md:text-[17px] [&::-webkit-details-marker]:hidden">
            <span>{f.question}</span>
            <span aria-hidden className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink group-open:border-brand group-open:bg-brand group-open:text-white">
              <Plus size={15} className="group-open:hidden" />
              <Minus size={15} className="hidden group-open:block" />
            </span>
          </summary>
          <div className="pb-5 pr-11 text-[15px] leading-[1.7] whitespace-pre-line text-body">{f.answer}</div>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ locale, photo }: { locale: Locale; photo?: boolean }) {
  const l = siteLinks(locale);
  return (
    <section className="py-10 md:py-24">
      <Container>
        <div className="relative isolate flex flex-col overflow-hidden rounded-[20px] bg-ink md:flex-row md:items-stretch md:rounded-[28px]">
          <div className="flex flex-1 flex-col justify-center gap-4 p-6 md:gap-5 md:py-14 md:pl-16">
            <h2 className="text-2xl font-bold text-white md:text-[40px] md:leading-tight">{photo ? 'Mulai jualan lebih rapi hari ini' : 'Siap mencoba Loka Kasir?'}</h2>
            <p className="text-[15px] text-[#c9cbd1] md:text-[17px]">Gratis 14 hari untuk semua fitur Pro. Tidak ada komitmen.</p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <ButtonLink href={l.register} tone="accent" size="lg" className="w-full sm:w-auto">Coba Gratis 14 Hari</ButtonLink>
              <ButtonLink href={l.whatsapp('Halo tim Loka, saya mau tanya tentang Loka Kasir.')} tone="ghostDark" size="lg" icon={<WhatsAppIcon />} className="w-full sm:w-auto">Chat WhatsApp</ButtonLink>
            </div>
          </div>
          {photo && (
            <div className="relative hidden w-[480px] shrink-0 overflow-hidden md:block">
              <Image src="/images/site/foto-kasir-kafe.webp" alt="Kasir kedai kopi mencatat pesanan di meja kasir" fill sizes="480px" className="object-cover object-[40%_72%]" />
              <div aria-hidden className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/**
 * Testimoni. Selama datanya dummy, section ini hanya tampil di development
 * supaya testimoni palsu tidak pernah ikut terbit.
 */
export function Testimonials() {
  if (TESTIMONIALS_ARE_DUMMY && process.env.NODE_ENV === 'production') return null;
  return (
    <section className="bg-soft py-12 md:py-20">
      <Container className="flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading title="Kata pemilik usaha yang sudah pakai Loka" titleClassName="md:max-w-[640px]" />
          {TESTIMONIALS_ARE_DUMMY && (
            <p className="flex items-center gap-2 self-start rounded-lg bg-warn-soft px-3 py-2 text-[13px] font-semibold text-[#8a5a0b]">
              <TriangleAlert size={16} className="text-[#b7791f]" />
              Data dummy, ganti dengan testimoni asli sebelum rilis
            </p>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {testimonials.map(t => (
            <figure key={t.name} className="card flex flex-col gap-5 rounded-2xl p-6 md:p-7">
              <Quote size={28} className="text-brand" />
              <blockquote className="text-base leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3.5">
                {t.logo ? (
                  <Image src={t.logo} alt={`Logo ${t.business}`} width={48} height={48} className="h-12 w-12 shrink-0 rounded-full border border-line bg-white object-contain" />
                ) : (
                  <span aria-hidden className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint text-lg font-bold text-brand">{t.name.charAt(0)}</span>
                )}
                <span className="flex flex-col">
                  <span className="text-[15px] font-bold">{t.name}</span>
                  <span className="text-[13px] text-body">{t.business}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
