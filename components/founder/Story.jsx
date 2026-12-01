'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { story } from '@/data/story';

// Chronological narrative. Desktop: the photograph is pinned on the left and crossfades as each
// chapter crosses the middle of the screen; a progress line fills alongside. Mobile: each chapter
// carries its own image inline.
export default function Story() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const chapters = root.current.querySelectorAll('[data-chapter]');
      chapters.forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) });
      });
      gsap.fromTo(root.current.querySelector('[data-progress]'), { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: root.current.querySelector('[data-chapters]'), start: 'top 55%', end: 'bottom 55%', scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative border-t hairline py-[var(--section)]" aria-labelledby="story-title">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[4px] bg-graphite">
            {story.map((c, i) => (
              <div key={c.id} className="absolute inset-0 transition-[opacity,transform] duration-[1.2s] ease-[var(--ease-out)]" style={{ opacity: i === active ? 1 : 0, transform: `scale(${i === active ? 1 : 1.08})` }}>
                <Image src={c.image.src} alt={c.image.alt} fill sizes="40vw" className="object-cover" />
              </div>
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-6">
              <p className="text-sm tabular-nums text-bone/80">
                {String(active + 1).padStart(2, '0')} / {String(story.length).padStart(2, '0')}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="story-title" className="t-editorial max-w-[18ch] text-bone">The building, in chapters.</h2>
          <div data-chapters className="relative mt-20 pl-8 md:pl-12">
            <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-white/10" />
            <span data-progress aria-hidden className="absolute left-0 top-0 h-full w-px origin-top bg-violet" />
            <ol>
              {story.map((c, i) => (
                <li key={c.id} data-chapter className="relative pb-28 last:pb-0">
                  <span aria-hidden className={`absolute -left-8 top-3 size-2 -translate-x-1/2 rounded-full transition-colors duration-500 md:-left-12 ${i <= active ? 'bg-violet' : 'bg-white/20'}`} />
                  <p className="text-sm tabular-nums text-ash">
                    {c.year ?? `Chapter ${String(i + 1).padStart(2, '0')}`}
                  </p>
                  <h3 className={`t-h2 mt-3 transition-colors duration-700 ${i === active ? 'text-bone' : 'text-bone/40'}`}>{c.title}</h3>
                  <p className="mt-6 max-w-[48ch] text-lg text-bone/75">{c.text}</p>
                  {c.detail && <p className="mt-4 max-w-[48ch] text-ash">{c.detail}</p>}
                  <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[4px] lg:hidden">
                    <Image src={c.image.src} alt={c.image.alt} fill sizes="100vw" className="object-cover" />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
