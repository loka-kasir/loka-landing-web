import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ArrowRight } from 'lucide-react';

import { LOCALES, OG_LOCALE, localePath, type Locale } from '@/data/localized';
import { getHomeCopy } from '@/data/site/home';
import { getHomeShareMetadata, siteDetails } from '@/data/siteDetails';
import { siteLinks } from '@/data/site/links';
import type { BusinessSlug } from '@/data/site/usaha';
import { Container, SectionHeading } from '@/components/site/ui';
import { businessIcons } from '@/components/site/usaha/businessIcons';
import { CtaBand, FaqList, Testimonials } from '@/components/site/sections';
import DemoKasir from '@/components/site/home/DemoKasir';
import Hero from '@/components/site/home/Hero';
import KasSelisih from '@/components/site/home/KasSelisih';
import MulaiPakai from '@/components/site/home/MulaiPakai';
import SehariDiToko from '@/components/site/home/SehariDiToko';
import ProBusinesses from '@/components/site/home/ProBusinesses';

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!(LOCALES as readonly string[]).includes(raw)) notFound();
  const locale = raw as Locale;
  const { title, description, image } = getHomeShareMetadata(locale);

  return {
    openGraph: {
      title,
      description,
      url: new URL(localePath(locale), siteDetails.siteUrl),
      siteName: siteDetails.siteName,
      locale: OG_LOCALE[locale],
      type: 'website',
      images: [{ ...image, type: 'image/jpeg' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!(LOCALES as readonly string[]).includes(raw)) notFound();
  const locale = raw as Locale;
  const c = getHomeCopy(locale);
  const l = siteLinks(locale);
  return (
    <>
      <Hero locale={locale} copy={c.hero} register={l.register} harga={l.harga} />

      <Suspense fallback={null}>
        <ProBusinesses locale={locale} />
      </Suspense>

      <KasSelisih copy={c.kas} fitur={l.fitur} />
      <SehariDiToko copy={c.sehari} />

      <section id="demo-kasir" className="py-12 md:py-16">
        <Container><DemoKasir copy={c.demo} /></Container>
      </section>

      <section id="jenis-usaha" className="bg-soft py-12 md:py-16">
        <Container className="flex flex-col gap-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading title={c.business.title} titleClassName="md:max-w-[640px]" />
            <Link href={l.fitur} className="-my-3 py-3 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand hover:underline md:self-end">{c.business.more}<ArrowRight size={16} aria-hidden /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {c.business.items.map(b => {
              const BusinessIcon = businessIcons[b.slug as BusinessSlug];
              return (
              <Link key={b.slug} href={l.usaha(b.slug)} className="card group flex h-full items-center gap-3.5 rounded-2xl p-2.5 lg:flex-col lg:items-stretch lg:gap-0 lg:overflow-hidden lg:rounded-[18px] lg:p-0">
                <span className="shrink-0 overflow-hidden rounded-[10px] lg:rounded-none">
                  <Image src={b.image} alt="" width={564} height={380} className="h-[88px] w-[88px] object-cover lg:h-[150px] lg:w-full" sizes="(min-width: 1024px) 282px, 88px" />
                </span>
                <span className="flex flex-1 flex-col gap-1.5 lg:gap-2.5 lg:p-[22px]">
                  <span className="flex items-center gap-2 font-bold group-hover:text-brand lg:text-lg"><BusinessIcon size={24} className="shrink-0 text-brand" /><span className="flex-1 leading-snug">{b.title}</span><ArrowRight size={16} aria-hidden className="shrink-0 text-brand" /></span>
                  <span className="text-[13px] leading-snug text-body lg:text-sm lg:leading-relaxed">{b.desc}</span>
                </span>
              </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <Testimonials />
      <MulaiPakai locale={locale} copy={c.mulai} />

      <section id="tanya-jawab" className="bg-soft py-12 md:py-20">
        <Container className="grid gap-6 lg:grid-cols-[380px_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <SectionHeading title={c.faq.title} />
            <Link href={l.faq} className="-my-3 py-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline">{c.faq.more}<ArrowRight size={16} aria-hidden /></Link>
          </div>
          <FaqList locale={locale} questions={c.faq.questions} openFirst={false} />
        </Container>
      </section>

      <CtaBand locale={locale} photo />
    </>
  );
}
