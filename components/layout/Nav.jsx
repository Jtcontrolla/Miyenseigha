'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, hireLink, activeSocials } from '@/data/site';
import { useLenis } from '@/components/providers/SmoothScroll';
import Wordmark from './Wordmark';
import Magnetic from '@/components/ui/Magnetic';

const isActive = (pathname, href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export default function Nav() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.documentElement.style.overflow = '';
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lenis]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
        <div className="shell">
          <nav
            aria-label="Main"
            className={`flex h-14 items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,border-color,backdrop-filter] duration-700 ${
              scrolled || open ? 'glass' : 'border border-transparent'
            }`}
          >
            <Link href="/" className="text-[1.05rem]" aria-label="MIYENSEIGHA — home">
              <Wordmark />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`relative z-10 block rounded-full px-4 py-2 text-[0.9rem] transition-colors duration-300 ${active ? 'text-bone' : 'text-ash hover:text-bone'}`}
                    >
                      {item.label}
                    </Link>
                    {active && (
                      <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <div className="hidden lg:block"><Magnetic strength={0.2}>
                <Link href={hireLink.href} className={`btn h-10 px-5 text-[0.9rem] ${pathname.startsWith('/hire') ? 'btn-line' : 'btn-solid'}`}>
                  {hireLink.label}
                </Link>
              </Magnetic></div>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="relative grid size-11 place-items-center rounded-full lg:hidden"
              >
                <span className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
                <span className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-[var(--gutter)] pb-10 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-1">
              {[...nav, hireLink].map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                      className={`flex items-baseline justify-between border-b hairline py-4 text-[2.4rem] font-medium tracking-[-0.04em] ${isActive(pathname, item.href) ? 'text-bone' : 'text-ash'}`}
                    >
                      {item.label}
                      {isActive(pathname, item.href) && <span className="size-2 rounded-full bg-violet" aria-hidden />}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 text-ash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              {activeSocials.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-bone">
                  {s.label}
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
