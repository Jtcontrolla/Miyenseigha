'use client';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { nav, hireLink, socials, contact, profile } from '@/data/site';
import { useLenis } from '@/components/providers/SmoothScroll';
import Wordmark from './Wordmark';

export default function Footer() {
  const lenis = useLenis();
  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: 'smooth' }));
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t hairline bg-ink pt-20">
      {/* Ambient light leaking up from below, like the desk LEDs */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(60%_80%_at_50%_100%,rgba(123,92,255,0.18),transparent_70%)]" />
      <div className="shell relative">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <p className="t-h3 max-w-[22ch] text-bone">{profile.motto}</p>
            <p className="t-small mt-4 max-w-[40ch]">
              {profile.name} — founder, designer, engineer and educator based in {profile.location}.
            </p>
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="link-u mt-8 inline-block break-all text-bone">
                {contact.email}
              </a>
            )}
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="t-small mb-4">Pages</p>
            <ul className="space-y-2">
              {[...nav, hireLink].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-u text-bone/90 hover:text-bone">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 md:col-start-11">
            <p className="t-small mb-4">Elsewhere</p>
            <ul className="space-y-2">
              {socials.map((s) =>
                s.url ? (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-u text-bone/90 hover:text-bone">
                      {s.label}
                    </a>
                  </li>
                ) : null
              )}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex items-end justify-between gap-6">
          <Wordmark className="block text-[clamp(2.6rem,12.4vw,13rem)] leading-[0.8] text-bone/95" />
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 border-t hairline py-6 sm:flex-row sm:items-center">
          <p className="t-small">© {year} {profile.name}. All rights reserved.</p>
          <button type="button" onClick={toTop} className="group inline-flex items-center gap-2 text-sm text-ash hover:text-bone">
            Back to top
            <span className="grid size-9 place-items-center rounded-full border hairline transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp className="size-4" strokeWidth={1.5} aria-hidden />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
