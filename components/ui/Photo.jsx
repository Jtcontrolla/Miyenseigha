'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';

// Image with an optional clip-path reveal and scroll parallax.
// `img` is an entry from data/assets.js: { src, w, h, alt }.
export default function Photo({ img, className = '', sizes = '(max-width: 768px) 100vw, 50vw', reveal = true, parallax = 0, priority = false, fill = true, imgClassName = '' }) {
  const wrap = useRef(null);
  const inner = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      if (reveal) {
        gsap.fromTo(
          wrap.current,
          { clipPath: 'inset(18% 10% 18% 10% round 4px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 4px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: wrap.current, start: 'top 90%', once: true } }
        );
        gsap.fromTo(inner.current, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: wrap.current, start: 'top 90%', once: true } });
      }
      if (parallax) {
        gsap.fromTo(
          inner.current,
          { yPercent: -parallax },
          { yPercent: parallax, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      }
    },
    { scope: wrap }
  );

  if (!img) return null;
  return (
    <div ref={wrap} className={`relative overflow-hidden bg-graphite ${className}`}>
      <div ref={inner} className={`absolute ${parallax ? '-inset-y-[12%] inset-x-0' : 'inset-0'} will-change-transform`}>
        {fill ? (
          <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
        ) : (
          <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes={sizes} priority={priority} className={imgClassName} />
        )}
      </div>
    </div>
  );
}
