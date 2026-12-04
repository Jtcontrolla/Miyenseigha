'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { assets } from '@/data/assets';
import { profile } from '@/data/site';
import Photo from '@/components/ui/Photo';
import RevealText from '@/components/ui/RevealText';

const STATEMENT =
  'I don’t pick between design and engineering, or between building companies and teaching. The work is better when one informs the other.';

export default function PersonalIntro() {
  const root = useRef(null);

  // The statement “reads itself” — words brighten as the section scrolls past.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = root.current.querySelectorAll('[data-sw]');
      gsap.fromTo(words, { opacity: 0.16 }, {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: root.current.querySelector('[data-statement]'), start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="intro" ref={root} className="relative py-[var(--section)]" aria-labelledby="intro-title">
      <div className="shell grid gap-y-16 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-12">
          <RevealText as="h2" id="intro-title" text="More than one discipline. One creative mind." className="t-display max-w-[14ch]" />
        </div>

        <div className="md:col-span-5">
          <Photo img={assets.personal.workspaceGreen} className="aspect-[4/5] w-full max-w-[560px] rounded-[4px]" parallax={6} sizes="(max-width: 768px) 100vw, 40vw" />
        </div>

        <div className="flex flex-col md:col-span-6 md:col-start-7">
          <p data-statement className="t-editorial text-bone" aria-label={STATEMENT}>
            {STATEMENT.split(' ').map((w, i) => (
              <span key={i} data-sw aria-hidden>
                {w}{' '}
              </span>
            ))}
          </p>
          <div className="mt-12 grid gap-6 text-ash sm:grid-cols-2">
            {profile.bio.map((p, i) => (
              <p key={i} className="max-w-[40ch]">
                {p}
              </p>
            ))}
          </div>

          <ul className="mt-14 flex flex-wrap gap-2" aria-label="Disciplines">
            {profile.roles.map((r) => (
              <li key={r} className="rounded-full border hairline px-4 py-2 text-sm text-bone/85">
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/founder" className="link-u text-lg text-bone">
              Read the founder story
            </Link>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download="Timothy-Miyenseigha-CV.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-line h-10 px-4 text-sm">
                <Download className="size-4" strokeWidth={1.75} aria-hidden />
                Grab my CV
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
