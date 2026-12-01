'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { nav, hireLink } from '@/data/site';
import { ScrollTrigger } from '@/lib/gsap';

// Route transition: a dark curtain carrying the destination's name lifts away as the
// new page settles in. Enter-only, so browser history and back/forward are untouched.
// Client-only flag: false during SSR and the initial hydration (so markup matches),
// true for every client-side navigation after that.
let hydrated = false;

export default function Template({ children }) {
  const pathname = usePathname();
  const [show] = useState(() => typeof window !== 'undefined' && hydrated);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    hydrated = true;
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const label = [...nav, hireLink].find((n) => (n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)))?.label ?? '';

  return (
    <>
      {show && !reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-carbon"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
        >
          <motion.span
            className="t-h2 text-bone"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: [0, 1, 1], y: [24, 0, -24] }}
            transition={{ duration: 1, times: [0, 0.4, 1], ease: [0.22, 1, 0.36, 1] }}
          >
            {label}
          </motion.span>
        </motion.div>
      )}
      <motion.div
        initial={show && !reduced ? { opacity: 0, y: 40 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
        onAnimationComplete={() => ScrollTrigger.refresh()}
      >
        {children}
      </motion.div>
    </>
  );
}
