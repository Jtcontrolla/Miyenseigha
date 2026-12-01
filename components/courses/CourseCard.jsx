'use client';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SampleTag } from '@/components/ui/ProjectVisual';

// Course with a cover that tilts toward the pointer, like a physical box in your hand.
// The buy button only exists when a real checkout URL is set.
export default function CourseCard({ course: c }) {
  const cover = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = cover.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cover.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(0)`;
    cover.current.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
    cover.current.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
  };
  const reset = () => {
    if (cover.current) cover.current.style.transform = 'perspective(900px) rotateY(0) rotateX(0)';
  };

  const meta = [c.level, c.format, c.duration].filter(Boolean);

  return (
    <article className="flex flex-col">
      <div onPointerMove={onMove} onPointerLeave={reset} className="relative">
        <div
          ref={cover}
          className="relative aspect-[4/5] overflow-hidden rounded-[6px] transition-transform duration-500 ease-[var(--ease-out)] will-change-transform"
          style={{ background: `radial-gradient(120% 80% at 0% 0%, ${c.accent}66, transparent 55%), linear-gradient(160deg, #17171d, #050506)` }}
        >
          {c.cover ? (
            <Image src={c.cover.src} alt={c.cover.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-7">
              <span className="text-sm text-bone/70">MIYENSEIGHA<span style={{ color: c.accent }}>.</span> Courses</span>
              <p className="text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1] tracking-[-0.035em]">{c.title}</p>
            </div>
          )}
          {/* moving sheen */}
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light" style={{ background: 'radial-gradient(40% 40% at var(--gx,30%) var(--gy,20%), rgba(255,255,255,.45), transparent 70%)' }} />
          {c.placeholder && <SampleTag className="absolute right-4 top-4" />}
        </div>
      </div>

      <div className="mt-7 flex flex-1 flex-col">
        {meta.length > 0 && <p className="text-sm text-ash">{meta.join(', ')}</p>}
        <h2 className="t-h3 mt-2">{c.title}</h2>
        <p className="mt-3 text-bone/70">{c.description}</p>
        {c.outcomes?.length > 0 && (
          <ul className="mt-6 space-y-2.5" aria-label="What you’ll learn">
            {c.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-bone/85">
                <Check className="mt-1 size-4 shrink-0" style={{ color: c.accent }} aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex items-center justify-between gap-4 pt-8">
          {c.price ? <span className="t-h3">{c.price}</span> : <span />}
          {c.checkoutUrl || c.url ? (
            <a href={c.checkoutUrl ?? c.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {c.checkoutUrl ? 'Buy course' : 'View course'} <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ) : (
            <Link href={`/hire?service=mentorship&course=${c.slug}`} className="btn btn-line">
              Ask about this course
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
