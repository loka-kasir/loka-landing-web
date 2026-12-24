import Link from 'next/link';
import clsx from 'clsx';
import { ArrowRight, ChevronDown, Store } from 'lucide-react';

import type { HomeCopy } from '@/data/site/home';
import { Container, WhatsAppIcon } from '@/components/site/ui';
import ClosingSlip from './ClosingSlip';

type Copy = HomeCopy['kas'];
type Answers = Copy['answers'];

/** Laci uang yang terbuka. Satu lembar yang hilang sama dengan selisih di slip. */
function CashDrawer({ gap }: { gap: string }) {
  const notes = [
    { label: '100', height: 'h-[104px] sm:h-[132px]', color: 'bg-[#f0a3aa]' },
    { label: '50', height: 'h-[88px] sm:h-[112px]', color: 'bg-[#9cc0fa]' },
    null,
    { label: '10', height: 'h-[96px] sm:h-[122px]', color: 'bg-[#c9b5ef]' },
    { label: '5', height: 'h-[80px] sm:h-[102px]', color: 'bg-[#e6c08a]' },
  ];
  return (
    <div aria-hidden className="relative">
      <div className="mx-3 flex h-[150px] items-end gap-2 rounded-t-[16px] bg-[#06296f] px-3 pt-4 sm:mx-5 sm:h-[184px] sm:gap-3 sm:px-5">
        {notes.map(n => n ? (
          <span key={n.label} className={clsx('relative flex-1 rounded-t-md', n.height, n.color)}>
            <span className="absolute inset-x-0 -top-1.5 h-3 rounded-t-md bg-inherit brightness-90" />
            <span className="absolute inset-x-1 top-3 rounded-sm border border-[#06296f]/40 py-1 text-center text-sm font-bold text-[#06296f] sm:inset-x-1.5 sm:text-lg">{n.label}</span>
          </span>
        ) : (
          <span key="gap" data-kas="gap" className="relative h-[100px] flex-[1.25] rounded-t-md border-2 border-b-0 border-dashed border-accent bg-accent/10 pt-3 text-center text-sm font-bold text-accent sm:h-[126px] sm:text-lg">{gap}</span>
        ))}
      </div>
      <div className="relative z-10 flex h-14 items-center justify-center rounded-t-[14px] bg-[#1c1c1e] shadow-[0_-10px_24px_-8px_rgba(3,16,48,0.6)] sm:h-[68px]"><span className="h-2.5 w-24 rounded-full bg-[#4a4d57]" /></div>
    </div>
  );
}

function Profit({ data }: { data: Answers['profit'] }) {
  return (
    <ul className="flex flex-col gap-4">
      {data.items.map(item => (
        <li key={item.name} className="flex flex-col gap-1.5">
          <span className="flex items-baseline justify-between gap-3"><span className="font-semibold">{item.name}</span><span className={clsx('font-bold tabular-nums', item.thin && 'text-danger')}>{item.profit}</span></span>
          <span className="h-2.5 overflow-hidden rounded-full bg-soft"><span className={clsx('block h-full rounded-full', item.thin ? 'bg-danger' : 'bg-brand')} style={{ width: `${item.margin}%` }} /></span>
          <span className={clsx('text-[13px]', item.thin ? 'font-semibold text-danger' : 'text-body')}>{data.margin} {item.margin}%{item.thin && `, ${data.thin}`}</span>
        </li>
      ))}
    </ul>
  );
}

function Debts({ data }: { data: Answers['debts'] }) {
  return (
    <div className="flex flex-col">
      <p className="flex items-baseline justify-between gap-3 pb-3"><span className="text-[13px] text-body">{data.label}</span><span className="text-2xl font-bold tracking-tight tabular-nums">{data.total}</span></p>
      <ul>
        {data.items.map(item => (
          <li key={item.name} className="flex items-center justify-between gap-3 border-t border-line py-2.5"><span className="flex flex-col"><span className="font-semibold">{item.name}</span><span className="text-[13px] text-body">{item.bills}</span></span><span className="font-semibold tabular-nums">{item.amount}</span></li>
        ))}
      </ul>
      <p className="flex items-center gap-2 border-t border-line pt-3 text-[13px] font-semibold text-whatsapp"><WhatsAppIcon size={16} />{data.remind}</p>
    </div>
  );
}

function Radar({ data }: { data: Answers['radar'] }) {
  return (
    <ul className="flex flex-col gap-3">
      {data.items.map(item => (
        <li key={item.name} className="grid grid-cols-[64px_1fr_auto] items-center gap-3">
          <span className="font-semibold">{item.name}</span>
          <span className="flex h-7 items-center gap-1">{Array.from({ length: item.voids }, (_, i) => <span key={i} className={clsx('h-5 w-2 rounded-sm sm:w-2.5', item.high ? 'bg-danger' : 'bg-[#b9c6de]')} />)}</span>
          <span className={clsx('text-[13px] tabular-nums', item.high ? 'font-bold text-danger' : 'text-body')}>{item.voids} {data.unit}</span>
        </li>
      ))}
      <li className="rounded-xl bg-danger-soft px-3.5 py-2.5 text-[13px] leading-relaxed font-semibold text-danger">{data.finding}</li>
    </ul>
  );
}

function Branch({ data }: { data: Answers['branch'] }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="flex items-center gap-2 self-start rounded-[10px] border border-line px-3 py-2 text-sm font-semibold"><Store size={16} aria-hidden className="text-brand" />{data.outlet}<ChevronDown size={16} aria-hidden className="text-mute" /></span>
      <p className="flex flex-col"><span className="text-[13px] text-body">{data.label}</span><span className="text-[32px] leading-tight font-bold tracking-tight tabular-nums">{data.total}</span><span className="text-[13px] text-body">{data.count}</span></p>
      <span aria-hidden className="flex h-16 items-end gap-1.5">{data.hours.map((h, i) => <span key={i} className={clsx('flex-1 rounded-t', h === 100 ? 'bg-brand' : 'bg-[#b7ccf9]')} style={{ height: `${h}%` }} />)}</span>
    </div>
  );
}

/** Pembuka masalah: selisih kas saat tutup toko, lalu pertanyaan pemilik lainnya. */
export default function KasSelisih({ copy, fitur }: { copy: Copy; fitur: string }) {
  const visuals = {
    profit: <Profit data={copy.answers.profit} />,
    debts: <Debts data={copy.answers.debts} />,
    radar: <Radar data={copy.answers.radar} />,
    branch: <Branch data={copy.answers.branch} />,
  };
  return (
    <section id="selisih-kas" className="py-12 md:py-20">
      <Container className="flex flex-col gap-12 md:gap-20">
        <div data-kas="panel" className="grid overflow-hidden rounded-[24px] bg-brand text-white md:rounded-[32px] lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
          <div className="order-1 flex flex-col gap-4 px-6 pt-9 md:px-12 md:pt-14 lg:pr-4">
            <h2 className="text-[28px] leading-[1.2] font-bold tracking-[-0.02em] md:text-[44px]">{copy.title}</h2>
            <p className="max-w-[540px] text-base leading-relaxed text-[#e3ecff] md:text-lg">{copy.desc}</p>
          </div>
          <div className="order-2 flex items-center justify-center px-5 py-9 md:px-10 md:py-12 lg:row-span-2 lg:pl-0"><ClosingSlip slip={copy.slip} /></div>
          <div className="order-3 self-end px-5 md:px-12 lg:pt-10 lg:pr-4"><CashDrawer gap={copy.gap} /></div>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          <h3 className="text-2xl font-bold tracking-[-0.015em] md:text-[32px]">{copy.moreTitle}</h3>
          <div className="grid gap-4 md:gap-6 md:grid-cols-2">
            {copy.questions.map(item => (
              <article key={item.q} className="flex flex-col gap-6 rounded-[24px] bg-soft p-5 md:p-6 lg:p-8">
                <div className="flex flex-col gap-2.5">
                  <h4 className="text-xl leading-snug font-bold md:text-2xl">{item.q}</h4>
                  <p className="text-[15px] leading-relaxed text-body">{item.a}</p>
                </div>
                <div className="flex flex-1 flex-col justify-center rounded-2xl bg-white p-5 lg:p-6 text-[15px] shadow-[0_16px_32px_-20px_rgba(16,24,40,0.28)]">{visuals[item.visual as keyof typeof visuals]}</div>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <Link href={fitur} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">{copy.link}<ArrowRight size={16} aria-hidden /></Link>
            <p className="text-[13px] text-body">{copy.answers.note}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
