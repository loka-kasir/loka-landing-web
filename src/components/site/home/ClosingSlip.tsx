'use client';

import { useEffect, useRef } from 'react';

import type { HomeCopy } from '@/data/site/home';
import { afterLoad, loadGsap, motionAllowed } from '@/lib/motion';

type Slip = HomeCopy['kas']['slip'];

const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const parse = (value: string) => Number(value.replace(/[^\d-]/g, ''));

/**
 * Slip tutup kasir (HTML, bukan screenshot) supaya angkanya terbaca di ponsel.
 * Saat masuk layar, isinya dihitung sekali: tiap baris menambah kas diharapkan,
 * kasir mengetik uang di laci, lalu selisihnya muncul.
 */
export default function ClosingSlip({ slip }: { slip: Slip }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !motionAllowed()) return;
    let gone = false;
    let cleanup = () => {};

    const cancelLoad = afterLoad(async () => {
      const gsap = await loadGsap();
      // Slip yang sudah terlihat dibiarkan utuh; menghapus lalu mengisinya lagi terasa rusak.
      if (gone || el.getBoundingClientRect().top < window.innerHeight) return;

      const one = (name: string) => el.querySelector<HTMLElement>(`[data-slip="${name}"]`)!;
      const rows = [...el.querySelectorAll<HTMLElement>('[data-slip="row"]')];
      const expected = one('expected');
      const counted = one('counted');
      const diff = one('diff');
      // Lembar yang hilang di laci muncul bersamaan dengan selisihnya.
      const gap = el.closest('[data-kas="panel"]')?.querySelector<HTMLElement>('[data-kas="gap"]');
      const write = (node: HTMLElement, text: string) => () => { node.textContent = text; };

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ paused: true, defaults: { duration: 0.32, ease: 'power3.out' } });
        gsap.set(rows, { autoAlpha: 0, x: -14 });
        gsap.set(diff, { autoAlpha: 0, y: 14 });
        if (gap) gsap.set(gap, { autoAlpha: 0, y: 24 });
        expected.textContent = rupiah(0);
        counted.textContent = 'Rp';

        let sum = 0;
        rows.forEach((row, i) => {
          sum += parse(slip.rows[i].value);
          tl.to(row, { autoAlpha: 1, x: 0 }, i ? '+=0.22' : 0.15)
            .call(write(expected, rupiah(sum)), undefined, '>-0.1')
            .fromTo(expected, { scale: 1.08 }, { scale: 1, duration: 0.24, immediateRender: false }, '<');
        });

        // Uang di laci diketik angka demi angka, seperti di layar Tutup Kasir.
        const digits = String(parse(slip.counted.value));
        [...digits].forEach((_, i) => tl.call(write(counted, rupiah(Number(digits.slice(0, i + 1)))), undefined, i ? '+=0.11' : '+=0.45'));

        tl.to(diff, { autoAlpha: 1, y: 0, duration: 0.45 }, '+=0.55');
        if (gap) tl.to(gap, { autoAlpha: 1, y: 0, duration: 0.45 }, '<0.1');

        const io = new IntersectionObserver(([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          tl.play();
        }, { threshold: 0.6 });
        io.observe(el);
        return () => io.disconnect();
      }, el);

      cleanup = () => {
        ctx.revert();
        expected.textContent = slip.expected.value;
        counted.textContent = slip.counted.value;
      };
    });

    return () => { gone = true; cancelLoad(); cleanup(); };
  }, [slip]);

  return (
    <figure ref={root} className="text-ink flex w-full max-w-[400px] flex-col gap-3">
      <div className="drop-shadow-[0_16px_24px_rgba(16,24,40,0.12)]">
        <div className="receipt-edge flex flex-col gap-4 bg-white px-6 pt-6 pb-9">
          <div>
            <p className="text-lg font-bold">{slip.title}</p>
            <p className="text-sm text-body">{slip.shift}</p>
          </div>
          <dl className="flex flex-col gap-2 text-sm tabular-nums">
            {slip.rows.map(r => (
              <div key={r.label} data-slip="row" className="flex justify-between gap-4"><dt className="text-body">{r.label}</dt><dd>{r.value}</dd></div>
            ))}
            <div className="mt-2 flex justify-between gap-4 border-t border-dashed border-[#cdd2dc] pt-4 font-semibold"><dt>{slip.expected.label}</dt><dd data-slip="expected" className="origin-right">{slip.expected.value}</dd></div>
            <div className="flex justify-between gap-4 font-semibold"><dt>{slip.counted.label}</dt><dd data-slip="counted">{slip.counted.value}</dd></div>
            <div data-slip="diff" className="mt-2 flex items-baseline justify-between gap-4 text-danger"><dt className="text-base font-bold">{slip.diff.label}</dt><dd className="text-3xl font-bold tracking-tight">{slip.diff.value}</dd></div>
          </dl>
        </div>
      </div>
      <figcaption className="text-center text-[13px] text-[#e3ecff]">{slip.note}</figcaption>
    </figure>
  );
}
