'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import CompanyMark from '@/components/ui/CompanyMark';
import Button from '@/components/ui/Button';

// One company, one world: each section takes its own base colour and light, and the
// layout adapts to the material that exists (logo, product imagery, or type alone).
export default function Company({ company: c, index }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Background light swells in as the section arrives.
      gsap.fromTo(root.current.querySelector('[data-glow]'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 20%', scrub: true } });
      // Product shots fan out.
      const shots = root.current.querySelectorAll('[data-shot]');
      if (shots.length) {
        gsap.fromTo(shots, { y: 120, rotate: (i) => (i - (shots.length - 1) / 2) * 2 }, {
          y: (i) => (i % 2 ? 40 : 0),
          rotate: (i) => (i - (shots.length - 1) / 2) * 5,
          ease: 'none',
          scrollTrigger: { trigger: root.current.querySelector('[data-shots]'), start: 'top bottom', end: 'center center', scrub: true },
        });
      }
    },
    { scope: root }
  );

  return (
    <section id={c.id} ref={root} className="relative scroll-mt-10 overflow-hidden py-[var(--section)]" style={{ background: c.theme.base }} aria-labelledby={`${c.id}-title`}>
      <div data-glow aria-hidden className="pointer-events-none absolute -top-1/4 right-[-20%] size-[80vw] max-w-[1100px] rounded-full blur-[140px]" style={{ background: c.theme.glow }} />
      <div className="shell relative">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <CompanyMark company={c} size={64} />
            <span className="text-sm text-bone/70">Company {String(index + 1).padStart(2, '0')} of 03</span>
          </div>
          <span className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-bone">My role: {c.role}</span>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id={`${c.id}-title`} className="min-w-0 text-[clamp(2.4rem,5.6vw,6.25rem)] font-medium leading-[0.92] tracking-[-0.045em] [overflow-wrap:anywhere]">
              {c.name}
            </h2>
            <p className="t-editorial mt-8 max-w-[20ch] text-bone/90">{c.tagline}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
            <p className="text-lg text-bone/80">{c.description}</p>
            {c.relation && <p className="mt-6 text-bone/60">{c.relation}</p>}
            {c.status && <p className="mt-6 text-sm text-bone/60">{c.status}</p>}
            {(c.mission || c.vision) && (
              <dl className="mt-8 space-y-4 text-sm">
                {c.mission && (<div><dt className="text-bone/50">Mission</dt><dd className="mt-1 text-bone/85">{c.mission}</dd></div>)}
                {c.vision && (<div><dt className="text-bone/50">Vision</dt><dd className="mt-1 text-bone/85">{c.vision}</dd></div>)}
              </dl>
            )}
            <div className="mt-10 flex flex-wrap gap-3">
              {c.url && <Button href={c.url} icon={ArrowUpRight}>Visit {c.urlLabel}</Button>}
              {c.instagram && <Button href={c.instagram} variant="line">Instagram</Button>}
            </div>
          </div>
        </div>

        {/* What the company does */}
        <ul className="mt-20 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.focus.map((f) => (
            <li key={f} className="border-b border-white/15 py-5 pr-6 text-bone/85 sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:pl-0 sm:[&:nth-child(even)]:pl-6 lg:border-r lg:pl-6 lg:[&:nth-child(4n+1)]:pl-0 lg:[&:nth-child(4n)]:border-r-0">
              {f}
            </li>
          ))}
        </ul>

        {/* Imagery — taken from the company's own website */}
        {c.images.length > 0 && c.imagesLabel && <p className="mt-20 text-sm text-bone/60 md:mt-24">{c.imagesLabel}</p>}
        {c.images.length > 0 && c.images[0].h > c.images[0].w ? (
          // Tall product screens: fanned like phones on a table.
          <div data-shots className="mt-8 flex justify-center gap-2 sm:gap-6">
            {c.images.map((img, i) => (
              <div key={img.src} data-shot className={`relative w-[30%] max-w-[240px] overflow-hidden rounded-[14px] shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)] sm:w-1/4 ${i > 2 ? 'hidden sm:block' : ''}`} style={{ aspectRatio: `${img.w}/${img.h}` }}>
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 30vw, 240px" className="object-cover" />
              </div>
            ))}
          </div>
        ) : c.images.length > 0 || c.feature ? (
          <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-6">
            {c.feature && (
              <div className={`relative overflow-hidden rounded-[6px] ${c.images.length ? 'aspect-[4/5] lg:col-span-5' : 'aspect-[4/5] sm:aspect-[4/3] lg:col-span-7'}`}>
                <Image src={c.feature.src} alt={c.feature.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </div>
            )}
            {c.images.length > 0 && (
              <div className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${c.feature ? 'lg:col-span-7' : 'lg:col-span-12'}`}>
                {c.images.map((img) => (
                  <div key={img.src} className={`relative overflow-hidden rounded-[6px] bg-black/20 ${c.images.length === 2 ? 'aspect-[4/5] sm:aspect-[3/4]' : 'aspect-[4/3]'}`}>
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, 30vw" className="object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out)] hover:scale-[1.04]" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
