'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { useLenis } from '@/components/providers/SmoothScroll';

// Cinematic loader + “intro done” signal for the hero.
// Shown once per browser session, never for reduced-motion users, and capped at ~2.2s.
const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

const KEY = 'miy-intro-seen';

export function IntroProvider({ children }) {
  const [state, setState] = useState('pending'); // pending | loading | done
  const lenis = useLenis();

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {}
    setState(seen || prefersReducedMotion() ? 'done' : 'loading');
  }, []);

  useEffect(() => {
    if (state === 'loading') lenis?.stop();
    if (state === 'done') lenis?.start();
  }, [state, lenis]);

  const finish = () => {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
    setState('done');
  };

  return (
    <IntroContext.Provider value={state === 'done'}>
      {state !== 'done' && <Loader onDone={finish} active={state === 'loading'} />}
      {children}
    </IntroContext.Provider>
  );
}

function Loader({ onDone, active }) {
  const root = useRef(null);
  const num = useRef(null);

  useGSAP(
    () => {
      if (!active) return;
      const counter = { v: 0 };
      const letters = root.current.querySelectorAll('[data-l]');
      const ready = Promise.race([
        Promise.all([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1100))]),
        new Promise((r) => setTimeout(r, 2200)),
      ]);

      const tl = gsap.timeline();
      tl.fromTo(letters, { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, stagger: 0.035, duration: 1, ease: 'expo.out' }, 0);
      tl.to(counter, { v: 86, duration: 1.1, ease: 'power2.out', onUpdate: () => (num.current.textContent = Math.round(counter.v)) }, 0);
      tl.to(root.current.querySelector('[data-bar]'), { scaleX: 0.86, duration: 1.1, ease: 'power2.out' }, 0);

      ready.then(() => {
        gsap
          .timeline({ onComplete: onDone })
          .to(counter, { v: 100, duration: 0.35, ease: 'power1.out', onUpdate: () => num.current && (num.current.textContent = Math.round(counter.v)) })
          .to(root.current.querySelector('[data-bar]'), { scaleX: 1, duration: 0.35 }, '<')
          .to(letters, { yPercent: -105, stagger: 0.02, duration: 0.7, ease: 'expo.in' }, '+=0.1')
          .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, '-=0.35');
      });
    },
    { scope: root, dependencies: [active] }
  );

  return (
    <div ref={root} data-loader className="fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-[var(--gutter)] pt-8" style={{ clipPath: 'inset(0% 0% 0% 0%)' }} role="status" aria-label="Loading">
      <div className="flex justify-between text-sm text-ash">
        <span>Timothy Miyenseigha</span>
        <span>Lagos</span>
      </div>
      <div>
        <div className="flex overflow-hidden text-[clamp(2.8rem,12.5vw,13rem)] font-semibold leading-[0.85] tracking-[-0.055em]" aria-hidden>
          {'MIYENSEIGHA.'.split('').map((c, i) => (
            <span key={i} data-l className={`inline-block ${c === '.' ? 'text-violet' : ''}`} style={{ transform: 'translateY(105%)' }}>
              {c}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-6">
          <div className="h-px flex-1 bg-white/10">
            <div data-bar className="h-px origin-left scale-x-0 bg-bone" />
          </div>
          <span className="w-12 text-right tabular-nums text-ash">
            <span ref={num}>0</span>
          </span>
        </div>
      </div>
    </div>
  );
}
