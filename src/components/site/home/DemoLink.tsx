'use client';

import type { ReactNode } from 'react';

import { DEMO_ID } from './HeroKasir';

/** Tombol "Coba demo kasir": menggulir ke demo di hero lalu menyerahkan kendalinya. */
export default function DemoLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href={`#${DEMO_ID}`}
      className={className}
      onClick={e => {
        const demo = document.getElementById(DEMO_ID);
        if (!demo) return;
        e.preventDefault();
        const box = demo.getBoundingClientRect();
        if (box.top < 0 || box.bottom > window.innerHeight) demo.scrollIntoView({ block: 'start' });
        demo.focus({ preventScroll: true });
      }}
    >
      {children}
    </a>
  );
}
