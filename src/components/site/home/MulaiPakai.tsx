import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { Locale } from '@/data/localized';
import type { HomeCopy } from '@/data/site/home';
import { siteLinks } from '@/data/site/links';
import { fetchPrices, formatPrice } from '@/lib/pricing';
import { ButtonLink, CheckItem, Container, SectionHeading, WhatsAppIcon } from '@/components/site/ui';

const rupiah = (amount: number) => formatPrice(amount, 'IDR', 'ID').replace(/^Rp\s+/, 'Rp');

/**
 * Harga dan cara mulai. Angka bulanan dibaca dari `/subscription-prices`, sama
 * seperti halaman harga; saat API gagal dipakai harga bawaan yang sama.
 */
export default async function MulaiPakai({ locale, copy }: { locale: Locale; copy: HomeCopy['mulai'] }) {
  const l = siteLinks(locale);
  const prices = await fetchPrices('ID', { signal: AbortSignal.timeout(5000) });
  const monthly = prices?.find(p => p.plan === 'pro')?.charge_amount ?? 59000;
  // Dibulatkan ke ribuan DI ATAS harga harian, supaya "kurang dari" selalu benar.
  const perDay = (Math.floor(monthly / 30 / 1000) + 1) * 1000;

  return (
    <section id="mulai" className="py-12 md:py-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_480px] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading title={`${copy.titleA} ${rupiah(perDay)} ${copy.titleB}`} desc={`${rupiah(monthly)} ${copy.desc}`} titleClassName="md:max-w-[600px]" />
          <ul className="flex flex-col gap-3">{copy.items.map(item => <CheckItem key={item}>{item}</CheckItem>)}</ul>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href={l.register} size="lg">{copy.primary}</ButtonLink>
            <Link href={l.harga} className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-brand hover:underline">{copy.pricing}<ArrowRight size={16} aria-hidden /></Link>
          </div>
          <p className="text-[13px] text-body">{copy.note}</p>
        </div>

        <div className="flex flex-col gap-6 rounded-[20px] bg-tint p-6 md:p-8">
          <h3 className="text-xl leading-snug font-bold md:text-2xl">{copy.stepsTitle}</h3>
          <ol className="flex flex-col gap-5">
            {copy.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span aria-hidden className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white tabular-nums">{i + 1}</span>
                <div className="flex flex-col gap-1 pt-1">
                  <p className="font-bold">{step.title}</p>
                  <p className="text-[15px] leading-relaxed text-body">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <ButtonLink href={l.whatsapp(copy.helpMessage)} tone="secondary" icon={<WhatsAppIcon />} className="mt-auto whitespace-normal">{copy.help}</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
