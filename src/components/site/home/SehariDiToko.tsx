import Image from 'next/image';

import type { HomeCopy } from '@/data/site/home';
import { Container, SectionHeading } from '@/components/site/ui';

/** Alur satu hari toko dengan layar aplikasi asli, urut menurut jam. */
export default function SehariDiToko({ copy }: { copy: HomeCopy['sehari'] }) {
  return (
    <section id="sehari-di-toko" className="bg-soft py-12 md:py-20">
      <Container className="flex flex-col gap-8 md:gap-12">
        <SectionHeading title={copy.title} />
        <ol className="flex flex-col gap-10 md:gap-12">
          {copy.steps.map(step => (
            <li key={step.time} className="grid gap-4 border-t border-line pt-6 md:grid-cols-[1fr_1.1fr] md:gap-12 md:pt-8 lg:grid-cols-[120px_1fr_540px]">
              <p className="text-2xl font-bold text-brand tabular-nums md:col-span-2 lg:col-span-1 lg:text-[28px] lg:leading-tight">{step.time}</p>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl leading-snug font-bold md:text-2xl">{step.title}</h3>
                <p className="max-w-[440px] text-base leading-relaxed text-body">{step.desc}</p>
              </div>
              <Image src={step.image} alt={step.alt} width={1600} height={1051} sizes="(min-width: 1024px) 540px, (min-width: 768px) 50vw, calc(100vw - 40px)" className="h-auto w-full rounded-xl border border-line md:rounded-2xl" />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
