import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { HomeCopy } from '@/data/site/home';
import { Container, SectionHeading } from '@/components/site/ui';

type Copy = HomeCopy['kas'];

/** Slip tutup kasir (HTML, bukan screenshot) supaya angkanya terbaca di ponsel. */
function ClosingSlip({ slip }: { slip: Copy['slip'] }) {
  return (
    <figure className="flex w-full max-w-[400px] flex-col gap-3">
      <div className="drop-shadow-[0_16px_24px_rgba(16,24,40,0.12)]">
        <div className="receipt-edge flex flex-col gap-4 bg-white px-6 pt-6 pb-9">
          <div>
            <p className="text-lg font-bold">{slip.title}</p>
            <p className="text-sm text-body">{slip.shift}</p>
          </div>
          <dl className="flex flex-col gap-2 text-sm tabular-nums">
            {slip.rows.map(r => (
              <div key={r.label} className="flex justify-between gap-4"><dt className="text-body">{r.label}</dt><dd>{r.value}</dd></div>
            ))}
            <div className="mt-2 flex justify-between gap-4 border-t border-dashed border-[#cdd2dc] pt-4 font-semibold"><dt>{slip.expected.label}</dt><dd>{slip.expected.value}</dd></div>
            <div className="flex justify-between gap-4 font-semibold"><dt>{slip.counted.label}</dt><dd>{slip.counted.value}</dd></div>
            <div className="mt-2 flex items-baseline justify-between gap-4 text-danger"><dt className="text-base font-bold">{slip.diff.label}</dt><dd className="text-3xl font-bold tracking-tight">{slip.diff.value}</dd></div>
          </dl>
        </div>
      </div>
      <figcaption className="text-center text-[13px] text-body">{slip.note}</figcaption>
    </figure>
  );
}

/** Pembuka masalah: selisih kas saat tutup toko, lalu pertanyaan pemilik lainnya. */
export default function KasSelisih({ copy, fitur }: { copy: Copy; fitur: string }) {
  return (
    <section id="selisih-kas" className="py-12 md:py-20">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_480px] lg:gap-16">
          <SectionHeading title={copy.title} desc={copy.desc} titleClassName="md:max-w-[600px]" />
          <div className="flex justify-center rounded-[20px] bg-tint px-5 py-8 md:py-10"><ClosingSlip slip={copy.slip} /></div>
        </div>
        <div className="flex flex-col gap-5 md:gap-6">
          <h3 className="text-xl font-bold md:text-2xl">{copy.moreTitle}</h3>
          <dl className="grid border-t border-line md:grid-cols-2 md:gap-x-16">
            {copy.questions.map(item => (
              <div key={item.q} className="border-b border-line py-5 md:py-6">
                <dt className="text-[17px] font-bold md:text-lg">{item.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-body">{item.a}</dd>
              </div>
            ))}
          </dl>
          <Link href={fitur} className="-my-3 py-3 inline-flex items-center gap-2 self-start text-sm font-semibold text-brand hover:underline">{copy.link}<ArrowRight size={16} aria-hidden /></Link>
        </div>
      </Container>
    </section>
  );
}
