import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Gamepad2, Play, Users } from 'lucide-react';

import type { Locale } from '@/data/localized';
import type { HomeCopy } from '@/data/site/home';
import { COMPANION_PRODUCTS_LIVE, companionProducts } from '@/data/site/products';
import { ButtonLink, buttonClass, Container } from '@/components/site/ui';
import { CocokkanKasIcon, JualanOfflineIcon, StokTerpotongIcon, type Icon } from '@/components/site/icons';
import { downloadHrefs, downloadIcon } from '@/components/site/sections';
import DemoLink from './DemoLink';
import HeroKasir from './HeroKasir';
import { ProBusinessProof } from './ProBusinesses';

const benefitIcons: Record<string, Icon> = { offline: JualanOfflineIcon, stok: StokTerpotongIcon, kas: CocokkanKasIcon };
const productIcons = { hris: Users, billing: Gamepad2, accounting: BookOpen };

export default function Hero({ locale, copy, demo, register, harga }: { locale: Locale; copy: HomeCopy['hero']; demo: HomeCopy['demo']; register: string; harga: string }) {
  const hrefs = downloadHrefs(locale);
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-white to-soft pt-10 pb-8 md:py-12">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-10">
          <div className="flex flex-col items-start gap-5 md:gap-6">
            <div className="flex min-h-11 items-center">
              <Suspense fallback={null}>
                <ProBusinessProof locale={locale} fallback={null} />
              </Suspense>
            </div>
            <h1 className="text-[clamp(30px,10vw,40px)] leading-[1.08] font-bold tracking-[-0.045em] sm:text-6xl lg:text-[46px] xl:text-[60px]">
              {copy.titleA}{' '}
              <span className="relative block w-fit text-brand">
                {copy.titleB}
                <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.32em] w-full text-accent">
                  <path d="M3 15 C 80 4, 200 2, 297 9" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="max-w-[510px] leading-relaxed text-body md:text-lg">{copy.desc}</p>
            <div className="flex w-full flex-col gap-2.5 sm:flex-row">
              <ButtonLink href={register} size="lg">{copy.primary}</ButtonLink>
              <DemoLink className={buttonClass('secondary', 'lg')}><Play size={16} aria-hidden />{copy.secondary}</DemoLink>
            </div>
            <p className="text-sm leading-relaxed text-body">
              {copy.trialNote}{' '}
              <Link href={harga} className="-my-3 py-3 inline-flex items-center gap-1 font-semibold text-brand hover:underline">{copy.pricing} <ArrowRight size={14} aria-hidden /></Link>
            </p>
            <ul aria-label={copy.devicesLabel} className="-ml-2 flex flex-wrap sm:-ml-2.5 sm:gap-x-1">
              {copy.devices.map(d => {
                const href = hrefs[d.key as keyof typeof hrefs];
                return (
                  <li key={d.key}>
                    <a href={href} {...(/^https?:/.test(href) && { target: '_blank', rel: 'noopener noreferrer' })} className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-2 text-[13px] font-semibold sm:gap-2 sm:px-2.5 sm:text-sm hover:bg-tint hover:text-brand">
                      <span aria-hidden className="text-brand">{downloadIcon(d.key as keyof typeof hrefs, 20)}</span>{d.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            {COMPANION_PRODUCTS_LIVE && (
            <nav id="produk-lain" aria-labelledby="produk-lain-title" className="w-full max-w-[510px]">
              <h2 id="produk-lain-title" className="mb-2 text-sm font-bold text-ink">{copy.productsLabel}</h2>
              <ul className="grid grid-cols-[1fr_1fr_1.12fr] gap-1.5 sm:gap-2">
                {companionProducts.map(product => {
                  const Icon = productIcons[product.key];
                  return (
                    <li key={product.key} id={`loka-kasir-${product.key}`} className="min-w-0">
                      <a href={product.url} className="group flex h-full flex-col rounded-xl border border-brand/20 bg-white px-2 py-2.5 hover:border-brand hover:bg-tint sm:px-3.5">
                        <span className="mb-2 flex items-center justify-between text-brand">
                          <Icon size={20} aria-hidden /><ArrowUpRight size={14} aria-hidden />
                        </span>
                        <span className="text-sm font-bold tracking-tight text-ink group-hover:text-brand sm:text-base">{product.shortName}</span>
                        <span className="text-xs leading-snug text-body">{product.use}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            )}
          </div>
          <HeroKasir copy={demo} />
        </div>
        <dl className="mt-8 grid gap-5 border-t border-line pt-6 md:mt-10 md:grid-cols-3 md:gap-8">
          {copy.benefits.map(benefit => {
            const BenefitIcon = benefitIcons[benefit.icon];
            return (
              <div key={benefit.title} className="relative pl-12">
                <dt className="font-bold">
                  <BenefitIcon size={32} className="absolute top-0 left-0 text-brand" />
                  {benefit.title}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-body">{benefit.desc}</dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
