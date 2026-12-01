'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { disciplines } from '@/data/services';
import RevealText from '@/components/ui/RevealText';

// Capability index: hovering a row dims the others and lights its arrow in that discipline's colour.
export default function WhatIDo() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative border-t hairline py-[var(--section)]" aria-labelledby="whatido-title">
      <div className="shell">
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
          <RevealText text="What I do" id="whatido-title" className="t-display md:col-span-7" />
          <p className="t-lead md:col-span-4 md:col-start-9">Six disciplines that feed each other. Each one links to the work behind it.</p>
        </div>

        <ul onPointerLeave={() => setActive(null)}>
          {disciplines.map((d, i) => {
            const href = d.href ?? `/portfolio?category=${d.category}`;
            const dim = active !== null && active !== i;
            return (
              <li key={d.id} className="border-b hairline first:border-t">
                <Link
                  href={href}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  className="group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 py-6 transition-opacity duration-500 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-x-4 md:grid-cols-[4rem_1.1fr_1fr_auto] md:py-9"
                  style={{ opacity: dim ? 0.35 : 1 }}
                >
                  <span className="text-sm tabular-nums text-ash">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[clamp(1.6rem,4.6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.035em] transition-transform duration-700 ease-[var(--ease-out)] md:group-hover:translate-x-3">
                    {d.title}
                  </span>
                  <span className="col-span-2 col-start-2 mt-3 max-w-[42ch] text-[0.95rem] text-ash md:col-span-1 md:col-start-3 md:mt-0 md:text-base">{d.text}</span>
                  <span
                    className="col-start-3 row-start-1 grid size-10 place-items-center rounded-full border hairline transition-colors duration-500 group-hover:border-transparent md:col-start-4 md:size-11"
                    style={{ background: active === i ? d.accent : 'transparent' }}
                  >
                    <ArrowUpRight className="size-4" aria-hidden strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
