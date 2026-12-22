'use client';

import Image from 'next/image';
import { useEffect, useReducer, useRef, useState } from 'react';
import clsx from 'clsx';
import { CircleCheck, Minus, Plus, Square } from 'lucide-react';

import type { HomeCopy } from '@/data/site/home';
import { afterLoad, loadGsap, motionAllowed } from '@/lib/motion';

type Copy = HomeCopy['demo'];
type Cart = Record<string, number>;
type State = { cart: Cart; paid: boolean; receipt: Cart | null };
type Action = { type: 'add'; id: string; by: number } | { type: 'pay' } | { type: 'clear' };

export const DEMO_ID = 'demo-kasir';

const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');
const START: State = { cart: { kopi: 1, pisang: 1 }, paid: false, receipt: null };

function reducer(state: State, action: Action): State {
  if (action.type === 'clear') return { ...state, cart: {}, paid: false };
  if (action.type === 'pay') return Object.keys(state.cart).length ? { ...state, paid: true, receipt: state.cart } : state;
  // Setelah lunas, ketukan berikutnya membuka pesanan baru.
  const cart = state.paid ? {} : { ...state.cart };
  cart[action.id] = Math.max(0, (cart[action.id] ?? 0) + action.by);
  if (!cart[action.id]) delete cart[action.id];
  return { ...state, cart, paid: false };
}

/** Dua pesanan contoh yang diputar sekali, lalu demo diam menunggu pengunjung. */
const SCRIPT = [['mie', 'jeruk'], ['nasi', 'teh', 'teh']];

/**
 * Kasir mini di hero: menu → bayar → struk keluar dari printer. Berjalan sendiri
 * sebentar, dan berhenti begitu pengunjung mengetuknya. Tanpa JavaScript atau
 * dengan "kurangi gerakan" aktif, tampilannya tetap utuh. Tidak ada data yang dikirim.
 */
export default function HeroKasir({ copy }: { copy: Copy }) {
  const [{ cart, paid, receipt }, dispatch] = useReducer(reducer, START);
  const [playing, setPlaying] = useState(false);
  // Efek pop baru aktif setelah ada ketukan, bukan saat halaman dibuka.
  const [live, setLive] = useState(false);
  const [mine, setMine] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const finger = useRef<HTMLSpanElement>(null);
  const stop = useRef<() => void>(() => {});

  const linesOf = (c: Cart) => copy.products.filter(p => c[p.id]).map(p => ({ ...p, qty: c[p.id] }));
  const lines = linesOf(cart);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const receiptLines = linesOf(receipt ?? {});
  const receiptTotal = receiptLines.reduce((s, l) => s + l.qty * l.price, 0);

  useEffect(() => {
    const root = stage.current;
    const dot = finger.current;
    if (!root || !dot || !motionAllowed()) return;
    let stopped = false;
    let cleanup = () => {};
    stop.current = () => { stopped = true; cleanup(); setPlaying(false); };

    const cancelLoad = afterLoad(async () => {
      const gsap = await loadGsap();
      if (stopped) return;

      const find = (key: string) => [...root.querySelectorAll<HTMLElement>(`[data-tap="${key}"]`)].find(el => el.offsetParent);
      const centre = (key: string) => {
        const box = root.getBoundingClientRect();
        const el = find(key)?.getBoundingClientRect();
        return el ? { x: el.left - box.left + el.width / 2, y: el.top - box.top + el.height * 0.55 } : { x: 0, y: 0 };
      };

      const ctx = gsap.context(() => {
        gsap.set(dot, { xPercent: -50, yPercent: -50, ...centre('jeruk'), y: root.offsetHeight * 0.95 });
        const tl = gsap.timeline({ paused: true, onComplete: () => stop.current() });

        const tap = (key: string, action: Action) => {
          tl.to(dot, { x: () => centre(key).x, y: () => centre(key).y, duration: 0.6, ease: 'power2.inOut' }, '+=0.25')
            .to(dot, { scale: 0.7, duration: 0.1, ease: 'power2.out' })
            .call(() => {
              setLive(true);
              dispatch(action);
              const el = find(key);
              if (el) gsap.fromTo(el, { scale: 0.96 }, { scale: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform' });
            })
            .to(dot, { scale: 1, duration: 0.2, ease: 'power2.out' });
        };

        tl.to(dot, { autoAlpha: 1, duration: 0.25 }, 0.4);
        SCRIPT.forEach((order, i) => {
          if (i) tl.to({}, { duration: 2.6 }).to(dot, { autoAlpha: 1, duration: 0.2 });
          order.forEach(id => tap(id, { type: 'add', id, by: 1 }));
          tap('pay', { type: 'pay' });
          tl.to(dot, { autoAlpha: 0, duration: 0.2 }, '+=0.1');
        });
        tl.to({}, { duration: 1.4 });

        const io = new IntersectionObserver(([e]) => {
          setPlaying(e.isIntersecting);
          if (e.isIntersecting) tl.play(); else tl.pause();
        }, { threshold: 0.5 });
        io.observe(root);
        return () => io.disconnect();
      }, root);
      cleanup = () => { cleanup = () => {}; ctx.revert(); };
    });

    return () => { cancelLoad(); stopped = true; cleanup(); };
  }, []);

  const takeOver = () => { stop.current(); setLive(true); setMine(true); };
  const add = (id: string, by: number) => dispatch({ type: 'add', id, by });
  const pop = live && 'demo-pop';

  return (
    <div
      ref={stage}
      id={DEMO_ID}
      role="group"
      aria-label={copy.label}
      tabIndex={-1}
      // Klik, bukan pointerdown: menggulir halaman di atas demo tidak boleh menghentikannya.
      onClickCapture={takeOver}
      onFocusCapture={e => {
        if (e.target === stage.current) { takeOver(); dispatch({ type: 'clear' }); }
        else if (e.target.matches(':focus-visible')) takeOver();
      }}
      className="group/demo relative mx-auto w-full max-w-[640px] scroll-mt-28 outline-none"
    >
      <div className="rounded-[24px] bg-[#1c1c1e] p-2 shadow-[0_32px_64px_-28px_rgba(16,24,40,0.5)] ring-brand/30 group-focus/demo:ring-8 sm:rounded-[28px] sm:p-3">
        <div className="flex flex-col overflow-hidden rounded-[17px] bg-white sm:h-[392px] sm:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-3 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold sm:text-base">{copy.shop}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-ok-soft px-2.5 py-1 text-[11px] font-semibold text-ok"><span className="h-1.5 w-1.5 rounded-full bg-ok" />{copy.open}</span>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2 sm:grid-rows-2 sm:gap-2.5">
              {copy.products.map(p => {
                const q = paid ? 0 : (cart[p.id] ?? 0);
                return (
                  <button
                    key={p.id}
                    type="button"
                    data-tap={p.id}
                    onClick={() => add(p.id, 1)}
                    aria-label={`${copy.add} ${p.name}, ${rupiah(p.price)}`}
                    className={clsx('relative flex min-w-0 flex-col overflow-hidden rounded-xl border bg-white text-left active:scale-[0.97]', q ? 'border-brand ring-1 ring-brand' : 'border-line hover:border-[#b9c6de]')}
                  >
                    <span className="relative block aspect-[4/3] w-full bg-soft sm:aspect-auto sm:min-h-0 sm:flex-1">
                      <Image src={p.image} alt="" fill sizes="140px" loading="eager" className="object-cover" />
                    </span>
                    <span className="flex flex-col gap-0.5 px-2 py-1.5">
                      <span className="truncate text-xs font-semibold lg:max-xl:text-[11px]">{p.name}</span>
                      <span className="text-[11px] font-semibold text-brand tabular-nums sm:text-xs">{rupiah(p.price)}</span>
                    </span>
                    {q > 0 && <span key={q} className={clsx('absolute top-1.5 right-1.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-brand px-1 text-xs font-bold text-white', pop)}>{q}</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex min-h-[96px] flex-col bg-soft p-3 sm:w-[212px] sm:shrink-0 sm:p-4 lg:max-xl:w-[188px] lg:max-xl:p-3">
            {paid ? (
              <div className="flex flex-col items-start gap-2 sm:gap-1.5">
                <p className={clsx('flex items-center gap-1.5 text-sm font-bold text-ok', pop)}><CircleCheck size={18} aria-hidden /><span className="sm:hidden">{copy.paidShort}</span><span className="hidden sm:inline">{copy.paid}</span></p>
                <p className="hidden text-2xl font-bold tracking-tight tabular-nums sm:block">{rupiah(total)}</p>
                <button type="button" onClick={() => dispatch({ type: 'clear' })} className="min-h-9 rounded-[10px] border border-line bg-white px-3 text-[13px] font-semibold hover:border-[#cdd2dc]">{copy.again}</button>
              </div>
            ) : (
              <>
                <p className="hidden pb-3 text-sm font-bold sm:block">{copy.order} <span className="tabular-nums">({count})</span></p>
                <ul className="-mr-2 hidden min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pr-2 sm:flex">
                  {!lines.length && <li className="text-[13px] leading-relaxed text-body">{copy.empty}</li>}
                  {lines.map(l => (
                    <li key={l.id} className={clsx('flex items-center justify-between gap-2', live && 'demo-line')}>
                      <span className="min-w-0 text-xs">
                        <span className="block truncate font-semibold">{l.name}</span>
                        <span className="text-body tabular-nums">{l.qty} x {l.price.toLocaleString('id-ID')}</span>
                      </span>
                      <span className="flex shrink-0 gap-1">
                        <button type="button" aria-label={`${copy.remove} ${l.name}`} onClick={() => add(l.id, -1)} className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-white hover:border-[#cdd2dc]"><Minus size={13} aria-hidden /></button>
                        <button type="button" aria-label={`${copy.add} ${l.name}`} onClick={() => add(l.id, 1)} className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark"><Plus size={13} aria-hidden /></button>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between gap-4 sm:mt-3 sm:flex-col sm:items-stretch sm:gap-3 sm:border-t sm:border-line sm:pt-3">
                  <p className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-body sm:text-sm">{copy.total}<span className="tabular-nums sm:hidden"> ({count} {copy.items})</span></span>
                    <span key={total} className={clsx('origin-left text-xl font-bold tabular-nums sm:origin-right sm:text-base', pop)}>{rupiah(total)}</span>
                  </p>
                  <button type="button" data-tap="pay" disabled={!count} onClick={() => dispatch({ type: 'pay' })} className="min-h-11 rounded-[10px] bg-brand px-8 text-sm font-semibold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-line disabled:text-body">{copy.pay}</button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 pl-1 sm:pl-3">
        <div className="flex min-h-[140px] max-w-[300px] flex-col items-start pt-4 sm:min-h-[96px] text-[13px] leading-relaxed text-body">
          <p>{playing ? copy.hintAuto : copy.hint}</p>
          {playing && <button type="button" className="-ml-2 inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap px-2 font-semibold text-brand hover:underline"><Square size={11} fill="currentColor" aria-hidden />{copy.stop}</button>}
        </div>
        <Printer on={paid}>
          <div aria-hidden className="demo-paper receipt-edge flex flex-col gap-1 bg-white px-2 pt-3 pb-5 font-mono text-[10.5px] leading-snug tracking-tighter sm:px-3 sm:tracking-normal sm:text-[11px]" data-state={paid ? 'out' : receipt ? 'torn' : 'idle'}>
            <span className="text-center font-bold">{copy.shop.toUpperCase()}</span>
            {receiptLines.map(l => <span key={l.id} className="flex justify-between gap-2"><span className="truncate">{l.qty}x {l.name}</span><span>{(l.qty * l.price).toLocaleString('id-ID')}</span></span>)}
            <span className="mt-1 flex justify-between border-t border-dashed border-[#cdd2dc] pt-1.5 font-bold"><span>{copy.total}</span><span>{receiptTotal.toLocaleString('id-ID')}</span></span>
            <span className="flex justify-between"><span>{copy.cash}</span><span>{receiptTotal.toLocaleString('id-ID')}</span></span>
            <span className="pt-1 text-center">{copy.thanks}</span>
          </div>
        </Printer>
      </div>

      <span ref={finger} aria-hidden className="pointer-events-none invisible absolute top-0 left-0 z-20 h-10 w-10 rounded-full border-2 border-white bg-ink/35 shadow-[0_4px_14px_rgba(16,24,40,0.35)]" />
      <p aria-live="polite" className="sr-only">{mine && paid ? `${copy.paid}, ${rupiah(total)}` : ''}</p>
    </div>
  );
}

/** Printer thermal: kertas naik dari celahnya, di depan layar tablet. */
function Printer({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <div className="relative -mt-3 mr-3 w-[186px] shrink-0 sm:mr-4 sm:w-[224px] lg:max-xl:w-[200px]">
      <div className="pointer-events-none absolute inset-x-2.5 bottom-[calc(100%-9px)] z-10 flex h-[280px] items-end overflow-hidden px-1.5 drop-shadow-[0_2px_6px_rgba(16,24,40,0.22)] [&>*]:w-full">{children}</div>
      <div aria-hidden className="relative h-[74px] rounded-[14px] border border-[#d5dae5] bg-gradient-to-b from-white to-[#e4e8f0] shadow-[0_20px_32px_-16px_rgba(16,24,40,0.4)] sm:h-[84px]">
        <span className="absolute inset-x-2.5 top-1.5 h-[7px] rounded-full bg-ink" />
        <span className="absolute inset-x-0 bottom-0 h-7 rounded-b-[13px] border-t border-[#d5dae5] bg-[#dde2ec]" />
        <span className={clsx('absolute right-4 bottom-2.5 h-2 w-2 rounded-full', on ? 'bg-ok' : 'bg-brand')} />
        <span className="absolute bottom-2.5 left-4 h-2 w-8 rounded-full bg-[#b9c1d0]" />
      </div>
    </div>
  );
}
