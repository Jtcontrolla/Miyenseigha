'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { companies } from '@/data/companies';
import { useLenis } from '@/components/providers/SmoothScroll';
import RevealText from '@/components/ui/RevealText';

const FounderScene = dynamic(() => import('@/components/three/FounderScene'), { ssr: false });

export default function FounderHero() {
  const [hovered, setHovered] = useState(null);
  const lenis = useLenis();
  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.8 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };
  const current = companies.find((c) => c.id === hovered);

  return (
    <header className="relative overflow-hidden pt-40 md:pt-48">
      <div aria-hidden className="pointer-events-none absolute inset-0 transition-[background] duration-1000" style={{ background: `radial-gradient(60% 50% at 50% 70%, ${current?.theme.glow ?? 'rgba(123,92,255,0.18)'}, transparent 70%)` }} />
      <div className="shell relative">
        <RevealText as="h1" text="It started with an idea. Then came the building." immediate delay={0.5} className="t-display max-w-[15ch]" />
        <p className="t-lead mt-8 text-bone/75">The story so far — and the three companies it produced.</p>
      </div>

      <div className="relative mt-6 h-[46svh] min-h-[320px]">
        <FounderScene companies={companies} hovered={hovered} setHovered={setHovered} onSelect={go} />
      </div>

      <nav aria-label="Jump to a company" className="shell relative -mt-10 grid grid-cols-3 gap-2 pb-20 text-center">
        {companies.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => go(c.id)}
            onPointerEnter={() => setHovered(c.id)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(c.id)}
            onBlur={() => setHovered(null)}
            className={`rounded-full px-2 py-3 text-sm transition-colors duration-500 md:text-base ${hovered === c.id ? 'text-bone' : 'text-ash'}`}
          >
            <span className="block">{c.name}</span>
            <span className="mt-1 block text-xs text-smoke">{c.role}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
