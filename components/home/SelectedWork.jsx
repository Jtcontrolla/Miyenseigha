'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { featuredProjects, linkLabel } from '@/data/projects';
import ProjectVisual, { coverAspect } from '@/components/ui/ProjectVisual';
import RevealText from '@/components/ui/RevealText';

// Desktop: the section pins and the reel travels horizontally with scroll; each card's image
// counter-drifts for depth. Mobile/tablet and reduced motion: a plain vertical list.
export default function SelectedWork() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current.querySelector('[data-pin]'),
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        el.querySelectorAll('[data-drift]').forEach((img) => {
          gsap.fromTo(img, { xPercent: 8, scale: 1.12 }, {
            xPercent: -8,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          });
        });
        return () => ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative border-t hairline" aria-labelledby="work-title">
      <div className="shell pt-[var(--section)]">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <RevealText text="Selected work" id="work-title" className="t-display md:col-span-7" />
          <p className="t-lead md:col-span-4 md:col-start-9">
            A few things I’ve built and designed — products, case studies and websites. The full portfolio has everything.
          </p>
        </div>
      </div>

      <div data-pin className="overflow-hidden lg:flex lg:h-[100svh] lg:items-center">
        <div ref={track} className="shell flex flex-col gap-16 py-16 lg:w-max lg:max-w-none lg:flex-row lg:gap-[4vw] lg:py-0">
          {featuredProjects.map((p, i) => (
            <article key={p.slug} className="group lg:w-[min(58vw,860px)] lg:shrink-0">
              <Link href={`/portfolio?project=${p.slug}`} className="block" aria-label={`${p.title} — view project`}>
                <div className={`relative ${coverAspect(p, 'aspect-[16/10]')} overflow-hidden rounded-[4px]`}>
                  <div data-drift className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.03]">
                    <ProjectVisual project={p} className="h-full w-full" sizes="(max-width: 1024px) 100vw, 58vw" />
                  </div>
                </div>
              </Link>
              <div className="mt-6 grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-8">
                <span className="text-sm tabular-nums text-ash">{String(i + 1).padStart(2, '0')}/{String(featuredProjects.length).padStart(2, '0')}</span>
                <div>
                  <h3 className="t-h3">{p.title}</h3>
                  <p className="mt-1 text-sm text-ash">{p.type}</p>
                  <p className="mt-4 max-w-[52ch] text-bone/75">{p.description}</p>
                  {p.stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-full border hairline px-3 py-1 text-xs text-ash">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                {p.url && p.url.startsWith('http') && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 self-start text-sm text-bone">
                    {linkLabel(p)} <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                )}
              </div>
            </article>
          ))}

          <div className="flex items-center lg:w-[34vw] lg:shrink-0 lg:justify-center">
            <Link href="/portfolio" className="group flex flex-col gap-6">
              <span className="t-display transition-transform duration-700 group-hover:translate-x-3">View the full portfolio</span>
              <span className="grid size-16 place-items-center rounded-full bg-bone text-ink transition-transform duration-700 group-hover:rotate-45">
                <ArrowUpRight className="size-6" aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
