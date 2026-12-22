import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Globe } from 'lucide-react';

import type { Locale } from '@/data/localized';
import type { HomeCopy } from '@/data/site/home';
import { siteLinks } from '@/data/site/links';
import { getDownloadOptions } from '@/data/site/shared';
import { downloadHrefs, downloadIcon } from '@/components/site/sections';
import { Container, SectionHeading } from '@/components/site/ui';

/** Unduhan untuk semua perangkat, di samping gambar perangkat yang didukung. */
export default function PasangAplikasi({ locale, copy }: { locale: Locale; copy: HomeCopy['pasang'] }) {
  const hrefs = downloadHrefs(locale);
  return (
    <section id="download" className="bg-tint py-12 md:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
        <Image src="/images/site/hero-perangkat.webp" alt={copy.imageAlt} width={1400} height={1344} sizes="(min-width: 1024px) 520px, (min-width: 520px) 440px, calc(100vw - 40px)" className="order-2 mx-auto h-auto w-full max-w-[440px] mix-blend-multiply lg:order-1 lg:max-w-none" />
        <div className="order-1 flex flex-col gap-7 lg:order-2">
          <SectionHeading title={copy.title} desc={copy.desc} />
          <ul className="overflow-hidden rounded-[20px] bg-white shadow-[0_24px_48px_-32px_rgba(8,30,90,0.4)]">
            {getDownloadOptions().map(d => (
              <li key={d.key} className="border-line not-first:border-t">
                <a href={hrefs[d.key]} {...(/^https?:/.test(hrefs[d.key]) && { target: '_blank', rel: 'noopener noreferrer' })} className="group flex items-center gap-4 px-4 py-4 hover:bg-soft md:gap-5 md:px-6 md:py-5">
                  <span aria-hidden className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-brand text-white">{downloadIcon(d.key, 26)}</span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5"><span className="text-[17px] font-bold group-hover:text-brand md:text-lg">{d.title}</span><span className="text-sm leading-snug text-body">{copy.devices[d.key]}</span></span>
                  <ArrowRight size={20} aria-hidden className="shrink-0 text-brand" />
                </a>
              </li>
            ))}
          </ul>
          <p className="flex items-start gap-2.5 text-sm leading-relaxed text-body md:text-[15px]"><Globe size={18} aria-hidden className="mt-0.5 shrink-0 text-brand" /><span>{copy.owner} <Link href={siteLinks(locale).webAdmin} className="py-3 font-semibold text-brand hover:underline">{copy.ownerLink}</Link></span></p>
        </div>
      </Container>
    </section>
  );
}
