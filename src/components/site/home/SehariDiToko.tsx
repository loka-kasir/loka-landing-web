'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { BatteryFull, Pause, Play, Wifi } from 'lucide-react';

import type { HomeCopy } from '@/data/site/home';
import { Container, SectionHeading } from '@/components/site/ui';
import { motionAllowed } from '@/lib/motion';

type Copy = HomeCopy['sehari'];
type Step = Copy['steps'][number] & { video?: string };

/** Langit di belakang HP mengikuti jamnya: pagi, siang, sore, malam. */
const SKY: Record<string, { panel: string; orb: string }> = {
  '07.00': { panel: 'bg-[#ffefc8]', orb: 'translate-x-[4%] translate-y-[150%] bg-accent' },
  '12.00': { panel: 'bg-[#cfe0ff]', orb: 'translate-x-[24%] translate-y-[14%] bg-accent' },
  '15.00': { panel: 'bg-[#ffe2a0]', orb: 'translate-x-[250%] translate-y-[60%] bg-[#ffb52e]' },
  '21.00': { panel: 'bg-[#14224a]', orb: 'translate-x-[256%] translate-y-[14%] scale-75 bg-[#e6ecfb]' },
};

/**
 * HP dengan layar aplikasi asli. `steps` bisa lebih dari satu (desktop, layarnya
 * berganti) atau satu saja (ponsel, satu gambar per langkah).
 */
function Stage({ steps, current, labels, className }: { steps: Step[]; current: number; labels: { play: string; pause: string }; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const step = steps[current];
  const source = step.video;
  const sky = SKY[step.time];

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // Diunduh utuh sebagai blob saat dibutuhkan: Safari menolak video dari server
  // yang tidak melayani permintaan sebagian (Range).
  const play = async (from?: number) => {
    const el = video.current;
    if (!el || !source) return;
    if (!el.src) {
      const res = await fetch(source);
      if (!res.ok) return;
      const blob = await res.blob();
      if (video.current !== el || el.src) return;
      el.src = URL.createObjectURL(blob);
    }
    if (from !== undefined) el.currentTime = from;
    // Browser boleh menolak putar otomatis; gambar diamnya tetap tampil.
    await el.play().catch(() => {});
  };
  const playRef = useRef(play);
  useEffect(() => { playRef.current = play; });

  // Rekaman diputar sekali tiap langkahnya terbaca, lalu berhenti di layar terakhir.
  const shouldPlay = visible && Boolean(source);
  const wanted = useRef(false);
  useEffect(() => {
    const el = video.current;
    wanted.current = shouldPlay && motionAllowed();
    if (wanted.current) playRef.current(0).then(() => { if (!wanted.current) el?.pause(); });
    else el?.pause();
  }, [shouldPlay]);

  useEffect(() => {
    const el = video.current;
    return () => { if (el?.src) URL.revokeObjectURL(el.src); };
  }, []);

  return (
    <div ref={root} className={clsx('relative isolate overflow-hidden rounded-[24px] duration-700 motion-safe:transition-colors lg:rounded-[32px]', sky.panel, className)}>
      <span aria-hidden className={clsx('absolute top-0 left-0 -z-10 aspect-square w-[27%] rounded-full duration-700 ease-out motion-safe:transition', sky.orb)} />
      <div className="phone absolute top-7 left-1/2 -translate-x-1/2 rounded-[38px] bg-[#1c1c1e] p-2 shadow-[0_30px_60px_-20px_rgba(16,24,40,0.45)] lg:top-10 lg:rounded-[46px] lg:p-2.5">
        <div className="overflow-hidden rounded-[30px] bg-white lg:rounded-[36px]">
          <div aria-hidden className="relative z-10 flex h-8 items-center justify-between bg-white px-5 text-[13px] font-semibold tabular-nums lg:h-9 lg:px-6 lg:text-sm">
            {step.time}
            <span className="flex items-center gap-1.5 text-ink/70"><Wifi size={15} /><BatteryFull size={18} /></span>
          </div>
          <div className="relative aspect-[1080/2272] w-full">
            {steps.map((s, i) => {
              const on = i === current;
              return (
                <div key={s.time} aria-hidden={!on} className={clsx('absolute inset-0 duration-300 motion-safe:transition-opacity', on ? 'opacity-100' : 'opacity-0', s.shift && 'max-lg:-translate-y-[17.4%]')}>
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 340px, 272px" className="object-cover" />
                  {s.video && <video ref={video} muted playsInline preload="none" tabIndex={-1} aria-hidden onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="absolute inset-0 h-full w-full object-cover" />}
                  {s.mark && (
                    <span
                      aria-hidden
                      style={{ left: `${s.mark.x}%`, top: `${s.mark.y}%`, width: `${s.mark.w}%`, height: `${s.mark.h}%` }}
                      className={clsx('absolute rounded-xl border-[3px] border-accent shadow-[0_6px_20px_rgba(16,24,40,0.18)] duration-300 ease-out motion-safe:transition', on && visible ? 'scale-100 opacity-100 delay-300' : 'motion-safe:scale-[1.08] motion-safe:opacity-0')}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {source && (
        <button
          type="button"
          onClick={() => { const el = video.current; if (!el) return; if (playing) el.pause(); else void play(el.ended ? 0 : undefined); }}
          className="absolute bottom-3 left-3 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white text-sm max-lg:w-11 lg:px-4 font-semibold shadow-[0_8px_20px_-8px_rgba(16,24,40,0.4)] hover:bg-soft lg:bottom-5 lg:left-5"
        >
          {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          <span className="max-lg:sr-only">{playing ? labels.pause : labels.play}</span>
        </button>
      )}
    </div>
  );
}

/**
 * Alur satu hari toko. Desktop: satu HP menempel di kanan, layarnya mengikuti
 * langkah yang sedang dibaca (`sticky` biasa, scroll tidak dibajak). Ponsel:
 * tiap langkah punya HP sendiri.
 */
export default function SehariDiToko({ copy }: { copy: Copy }) {
  const steps: Step[] = copy.steps;
  const list = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    // Langkah yang melintasi garis tengah layar adalah langkah yang sedang dibaca.
    const io = new IntersectionObserver(entries => {
      const hit = entries.find(e => e.isIntersecting);
      if (hit) setCurrent(items.indexOf(hit.target));
    }, { rootMargin: '-50% 0px -49.9% 0px' });
    items.forEach(item => io.observe(item));
    return () => io.disconnect();
  }, []);

  return (
    <section id="sehari-di-toko" className="bg-soft py-12 md:py-20">
      <Container className="flex flex-col gap-8 lg:gap-6">
        <SectionHeading title={copy.title} />
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
          <ol ref={list} className="grid gap-12 md:grid-cols-2 md:gap-x-6 lg:block lg:pb-24">
            {steps.map((step, i) => {
              const on = i === current;
              return (
                <li key={step.time} className="flex flex-col gap-3 lg:min-h-[440px] lg:justify-center">
                  <p className={clsx('text-[32px] leading-none font-bold tracking-[-0.03em] text-brand tabular-nums lg:text-5xl lg:motion-safe:transition-colors', !on && 'lg:text-mute')}>{step.time}</p>
                  <h3 className={clsx('text-xl leading-snug font-bold md:text-2xl lg:text-[28px] lg:motion-safe:transition-colors', !on && 'lg:text-mute')}>{step.title}</h3>
                  <p className={clsx('max-w-[440px] text-base leading-relaxed text-body lg:motion-safe:transition-colors', !on && 'lg:text-mute')}>{step.desc}</p>
                  <Stage steps={[step]} current={0} labels={copy.video} className="mt-3 h-[430px] md:mt-auto lg:hidden" />
                </li>
              );
            })}
          </ol>
          <div className="hidden lg:block">
            <Stage steps={steps} current={current} labels={copy.video} className="sticky top-28 h-[min(660px,calc(100vh-9rem))]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
