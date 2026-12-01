'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { companies } from '@/data/companies';
import { assets } from '@/data/assets';
import CompanyMark from '@/components/ui/CompanyMark';
import RevealText from '@/components/ui/RevealText';

// Three companies as three panels of coloured light. On desktop the hovered/focused panel
// widens to reveal its preview; on mobile they stack, fully open.
const PREVIEW = {
  'flux-creative': assets.fluxCreative.founder,
  'flux-campus': assets.fluxCampus.cohort,
  lumo: assets.lumo.appHome,
};

export default function FounderPreview() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative border-t hairline py-[var(--section)]" aria-labelledby="founder-title">
      <div className="shell">
        <div className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <RevealText text="Three companies, one direction." id="founder-title" className="t-display md:col-span-8" />
          <p className="t-lead md:col-span-4">One builds products, one builds people, one builds a community of students. All started from the same idea.</p>
        </div>

        <div className="flex flex-col gap-3 lg:h-[620px] lg:flex-row">
          {companies.map((c, i) => {
            const isOpen = open === i;
            const img = PREVIEW[c.id];
            return (
              <Link
                key={c.id}
                href={`/founder#${c.id}`}
                onPointerEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                className="group relative flex min-h-[460px] flex-col overflow-hidden rounded-[6px] border hairline p-6 transition-[flex-grow] duration-[900ms] ease-[var(--ease-out)] md:p-8 lg:min-h-0"
                style={{ flexGrow: isOpen ? 2.4 : 1, flexBasis: 0, background: `radial-gradient(120% 90% at 0% 100%, ${c.theme.glow}, transparent 60%), ${c.theme.base}` }}
              >
                {img && (
                  <div className={`absolute inset-y-0 right-0 w-full transition-opacity duration-700 lg:w-[55%] ${isOpen ? 'opacity-100' : 'lg:opacity-0'} opacity-30`}>
                    <Image src={img.src} alt="" aria-hidden fill sizes="(max-width: 1024px) 100vw, 35vw" className={img.h > img.w * 1.3 ? 'object-contain p-10' : 'object-cover'} />
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--b)] via-[var(--b)]/40 to-transparent" style={{ '--b': c.theme.base }} />
                  </div>
                )}

                <div className="relative flex items-start justify-between">
                  <CompanyMark company={c} />
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-bone/85">{c.role}</span>
                </div>

                <div className="relative mt-auto max-w-[34ch]">
                  <h3 className="t-h2">{c.name}</h3>
                  <p className="mt-3 text-bone/70">{c.tagline}</p>
                  <p className={`mt-4 text-sm text-bone/60 transition-opacity duration-700 ${isOpen ? 'lg:opacity-100' : 'lg:opacity-0'}`}>{c.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-bone">
                    Read the story <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
