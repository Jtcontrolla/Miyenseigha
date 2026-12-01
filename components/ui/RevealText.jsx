'use client';
import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

// Headline reveal: words rise out of a mask when the heading enters the viewport.
// Used only on section headlines so it stays a single, recognisable gesture.
export default function RevealText({ as: Tag = 'h2', text, className = '', delay = 0, immediate = false, stagger = 0.06, ...rest }) {
  const ref = useRef(null);
  const words = text.split(' ');

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const targets = ref.current.querySelectorAll('[data-w]');
      // fromTo with y pinned to 0: a separate set() + revert under StrictMode can leave a cached
      // pixel `y` behind that the tween would never clear.
      gsap.fromTo(targets, { yPercent: 110, y: 0 }, {
        yPercent: 0,
        y: 0,
        clearProps: 'transform',
        duration: 1.3,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 88%', once: true },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className} aria-label={text} {...rest}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-top">
          <span data-w className="inline-block will-change-transform">
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
