'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { siFigma, siReact, siNextdotjs, siClaude } from 'simple-icons';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { assets } from '@/data/assets';
import { profile } from '@/data/site';
import { useIntroDone } from './Intro';

// Hero “stage”: a framed card built from real depth layers (back glow → giant word → portrait →
// floating tool chips → copy). The card tilts toward the pointer so the layers separate in 3D,
// and scrolling tips the whole stage back and away. Three slides, swipeable.

const SLIDES = [
  {
    id: 'design',
    word: 'DESIGNER',
    role: ['Product &', 'UI/UX Designer'],
    meta: ['Interfaces & design systems', 'Brand identity'],
    text: 'Interfaces, design systems and brand identities — designed around what people actually need, then tested until they feel effortless.',
    link: { label: 'See design work', href: '/portfolio?category=design' },
    accent: '#7b5cff',
    deep: '#2a1470',
  },
  {
    id: 'engineer',
    word: 'ENGINEER',
    role: ['Software &', 'AI Engineer'],
    meta: ['Web apps & custom software', 'AI integration'],
    text: 'Websites, web applications and AI-powered products — engineered to ship, built to scale, and clean enough to keep growing.',
    link: { label: 'See software work', href: '/portfolio?category=software' },
    accent: '#3b6cff',
    deep: '#0f2366',
  },
  {
    id: 'founder',
    word: 'FOUNDER',
    role: ['Founder &', 'Tech Educator'],
    meta: ['Flux Creative · Flux Campus', 'Co-founder, Lumo'],
    text: 'Building Flux Creative Technologies, Flux Campus and Lumo — and training the next generation of builders along the way.',
    link: { label: 'Read the founder story', href: '/founder' },
    accent: '#c04ee0',
    deep: '#4a1060',
  },
];

const CHIPS = [
  // Desktop/tablet (pos): kept just outside the portrait, clear of the copy columns.
  // Phones (mobilePos): two either side of the head, two either side of the shoulders.
  { icon: siFigma, name: 'Figma', pos: 'md:left-[30%] md:right-auto md:top-[28%]', mobilePos: 'left-[4%] top-[46%]', z: 120, d: '6s', delay: '0s' },
  { icon: siReact, name: 'React', pos: 'md:right-[30%] md:left-auto md:top-[24%]', mobilePos: 'right-[4%] top-[42%]', z: 150, d: '7s', delay: '-2s' },
  { icon: siNextdotjs, name: 'Next.js', pos: 'md:left-[27%] md:right-auto md:top-[60%]', mobilePos: 'left-[2%] top-[66%]', z: 90, d: '5.5s', delay: '-1s' },
  { icon: siClaude, name: 'Claude', pos: 'md:right-[27%] md:left-auto md:top-[56%]', mobilePos: 'right-[2%] top-[62%]', z: 110, d: '6.5s', delay: '-3s' },
];

const AUTOPLAY_MS = 6500;

function Controls({ index, go, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full border border-white/25 text-bone transition-colors duration-300 hover:border-white hover:bg-white/10">
        <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next slide" className="grid size-11 place-items-center rounded-full border border-white/25 text-bone transition-colors duration-300 hover:border-white hover:bg-white/10">
        <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
      </button>
      <span className="ml-1 text-sm tabular-nums text-bone/70">
        {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
      </span>
    </div>
  );
}

// The giant slide word, cut off by the bottom of the stage. Rendered twice with identical
// size, position and motion: solid behind the portrait, and `outline` (stroke only) in front of it.
function BigWord({ word, letters, dir, outline = false }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" data-z style={{ '--z': '0px' }}>
      <div
        aria-hidden
        className={`font-poster absolute inset-x-0 -bottom-[3.5cqw] flex justify-center overflow-hidden whitespace-nowrap text-[24cqw] leading-[0.9] md:text-[19.5cqw] ${
          outline ? 'text-transparent [-webkit-text-stroke:max(1.5px,0.17cqw)_rgba(237,235,230,1)]' : 'text-bone'
        }`}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.span key={word} className="flex">
            {letters.map((c, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: '105%' }}
                animate={{ y: 0, transition: { delay: 0.1 + i * 0.035, duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ y: '-105%', transition: { delay: i * 0.02, duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
              >
                {c}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Progress bars that double as slide tabs; the active one fills over the autoplay interval.
function SlideTabs({ index, goTo, running }) {
  return (
    <div role="tablist" aria-label="Choose a slide" className="flex gap-1.5 sm:gap-2">
      {SLIDES.map((s, i) => (
        <button key={s.id} type="button" role="tab" aria-selected={i === index} aria-label={`${s.word.toLowerCase()} slide`} onClick={() => goTo(i)} className="relative h-11 w-9 sm:w-20">
          <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15">
            <span
              key={`${i}-${index}-${running}`}
              className="absolute inset-y-0 left-0 rounded-full bg-bone"
              style={{
                width: i < index ? '100%' : i === index ? (running ? '0%' : '100%') : '0%',
                animation: i === index && running ? `hero-progress ${AUTOPLAY_MS}ms linear forwards` : 'none',
              }}
            />
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Hero() {
  const root = useRef(null);
  const card = useRef(null);
  const ready = useIntroDone();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const drag = useRef(null);
  const slide = SLIDES[index];

  useEffect(() => setReduced(prefersReducedMotion()), []);

  const go = useCallback((step) => {
    setDir(step);
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);
  }, []);
  const goTo = (i) => {
    setDir(i > index ? 1 : -1);
    setIndex(i);
  };

  // Autoplay — pauses on hover/focus, when the tab is hidden, and for reduced motion.
  useEffect(() => {
    if (reduced || paused || !ready) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, reduced, ready, go]);

  // Keyboard arrows when the stage has focus.
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  // Swipe / drag
  const onDown = (e) => {
    if (e.target.closest('a, button')) return;
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    drag.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (prefersReducedMotion()) {
        gsap.set(q('[data-hide]'), { autoAlpha: 1 });
        return;
      }
      // Pointer tilt — the layers inside separate in depth.
      const fine = window.matchMedia('(pointer: fine)').matches;
      let cleanupTilt = () => {};
      if (fine) {
        const rx = gsap.quickTo(card.current, 'rotationX', { duration: 0.9, ease: 'power3.out' });
        const ry = gsap.quickTo(card.current, 'rotationY', { duration: 0.9, ease: 'power3.out' });
        const move = (e) => {
          const r = root.current.getBoundingClientRect();
          rx(-((e.clientY - r.top) / r.height - 0.5) * 9);
          ry(((e.clientX - r.left) / r.width - 0.5) * 12);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        root.current.addEventListener('pointermove', move);
        root.current.addEventListener('pointerleave', leave);
        cleanupTilt = () => {
          root.current?.removeEventListener('pointermove', move);
          root.current?.removeEventListener('pointerleave', leave);
        };
      }
      if (!ready) return cleanupTilt;

      // Intro: the stage swings up into place, the portrait rises, chips pop in.
      gsap.set(q('[data-hide]'), { autoAlpha: 1 });
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(q('[data-intro]'), { rotationX: 24, y: 80, scale: 0.9, autoAlpha: 0 }, { rotationX: 0, y: 0, scale: 1, autoAlpha: 1, duration: 1.8 }, 0)
        .fromTo(q('[data-rise]'), { yPercent: 18, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.6 }, 0.35)
        .fromTo(q('[data-chip]'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: 0.08, duration: 1.1, ease: 'back.out(2)' }, 0.8)
        .fromTo(q('[data-copy]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 1.2 }, 0.7);

      // Scroll: the whole stage tips back and recedes into the dark.
      gsap.to(q('[data-scroll]'), {
        rotationX: 18,
        scale: 0.84,
        yPercent: 6,
        autoAlpha: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      return cleanupTilt;
    },
    { scope: root, dependencies: [ready] }
  );

  const letters = slide.word.split('');

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-ink pb-8 pt-24 md:pb-10 md:pt-28"
      aria-roledescription="carousel"
      aria-labelledby="hero-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <h1 id="hero-title" className="sr-only">
        {profile.name} — {profile.headline}
      </h1>

      {/* Ambient light around the stage, recoloured per slide */}
      {SLIDES.map((s, i) => (
        <div key={s.id} aria-hidden className="pointer-events-none absolute inset-0 transition-opacity duration-1000" style={{ opacity: i === index ? 1 : 0, background: `radial-gradient(55% 60% at 50% 55%, ${s.accent}40, transparent 70%)` }} />
      ))}

      <div className="shell relative">
        <div className="[perspective:1600px]">
          <div data-scroll className="preserve-3d origin-[50%_100%]">
            <div data-intro data-hide className="invisible preserve-3d">
              <div
                ref={card}
                tabIndex={0}
                onKeyDown={onKey}
                onPointerDown={onDown}
                onPointerUp={onUp}
                onPointerCancel={() => (drag.current = null)}
                aria-label="Hero slides — use arrow keys or swipe to change"
                className="@container preserve-3d relative h-[clamp(480px,calc(100svh-15rem),620px)] touch-pan-y select-none rounded-[24px] outline-none md:h-[calc(100svh-9rem)] md:min-h-[560px] md:max-h-[880px] md:rounded-[36px]"
              >
                {/* Layer 0 — stage background (per-slide colour, crossfaded) */}
                <div className="absolute inset-0 overflow-hidden rounded-[inherit] border border-white/10 shadow-[0_60px_120px_-40px_rgba(0,0,0,.8)]">
                  {SLIDES.map((s, i) => (
                    <div key={s.id} className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: i === index ? 1 : 0, background: `radial-gradient(70% 70% at 50% 42%, ${s.accent}, ${s.deep} 55%, #0a0618 100%)` }} />
                  ))}
                  <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_40%,rgba(5,5,6,.55))]" />
                </div>

                {/* Layer 1 — giant word, solid, behind the portrait */}
                <BigWord word={slide.word} letters={letters} dir={dir} />

                {/* Soft floor shadow under the portrait */}
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[30%] w-[70%] rounded-[50%] bg-[radial-gradient(50%_50%_at_50%_100%,rgba(0,0,0,.55),transparent)]" data-z style={{ '--z': '0px' }} />

                {/* Layer 2 — portrait, standing in front of the word. Word, shadow and portrait share the
                    card plane so the portrait stays flush with the word at any tilt. */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-[74%] sm:w-[62%] md:w-[46%] lg:w-[44%]" data-z style={{ '--z': '0px' }}>
                  <div data-rise data-hide className="invisible">
                    <Image
                      src={assets.personal.cutout.src}
                      alt={assets.personal.cutout.alt}
                      width={assets.personal.cutout.w}
                      height={assets.personal.cutout.h}
                      priority
                      sizes="(max-width: 768px) 96vw, 46vw"
                      className="h-auto w-full"
                    />
                  </div>
                </div>

                {/* The same word again, outline only, in front of the portrait: off the body it sits on
                    top of the solid letters; across the body only the outline shows. */}
                <BigWord word={slide.word} letters={letters} dir={dir} outline />

                {/* Spaced name over the word, in front of the portrait (as in a poster credit) */}
                <div className="pointer-events-none absolute inset-x-0 bottom-[calc(20cqw)] text-center md:bottom-[calc(16.5cqw)]" data-z style={{ '--z': '90px' }}>
                  <p data-copy data-hide className="invisible text-[3cqw] font-medium tracking-[0.8em] text-bone [text-shadow:0_2px_12px_rgba(0,0,0,.6)] md:text-[1.15cqw]" aria-hidden>
                    MIYENSEIGHA
                  </p>
                </div>

                {/* Layer 3 — floating tool chips */}
                {CHIPS.map((c) => (
                  <div key={c.name} className={`pointer-events-none absolute ${c.mobilePos ?? 'hidden'} ${c.pos}`} data-z style={{ '--z': `${c.z}px` }}>
                    <div data-chip data-hide className="invisible">
                      <div className="chip-float grid size-11 place-items-center rounded-2xl border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,.22),rgba(255,255,255,.06))] shadow-[0_16px_30px_-10px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.3)] md:size-14" style={{ '--d': c.d, '--delay': c.delay }} title={c.name}>
                        <svg viewBox="0 0 24 24" className="size-5 fill-bone md:size-6" aria-hidden>
                          <path d={c.icon.path} />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Layer 4 — copy */}
                <div className="pointer-events-none absolute inset-0 p-5 sm:p-7 md:p-10" data-z style={{ '--z': '45px' }}>
                  <div className="flex items-start justify-between gap-4">
                    {/* Left: role + meta + links */}
                    <div data-copy data-hide className="invisible pointer-events-auto w-full md:w-auto md:max-w-[26%]" aria-live="polite">
                      <p className="text-xs text-bone/70 md:text-sm">{profile.name}</p>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={slide.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                          <p className="mt-2 text-[clamp(1.75rem,8vw,2.3rem)] font-medium md:mt-3 md:text-[clamp(1.3rem,2.4vw,2.1rem)] leading-[1.02] tracking-[-0.03em] text-bone">
                            {slide.role[0]}
                            <br />
                            {slide.role[1]}
                          </p>
                          <ul className="mt-3 space-y-0.5 text-[0.8rem] text-bone/75 md:mt-4 md:space-y-1 md:text-sm">
                            {slide.meta.map((m) => (
                              <li key={m}>{m}</li>
                            ))}
                          </ul>
                          <Link href={slide.link.href} className="mt-3 inline-flex items-center gap-1 text-[0.8rem] font-medium md:mt-4 text-bone underline-offset-4 hover:underline md:text-sm">
                            {slide.link.label} <ArrowUpRight className="size-3.5" aria-hidden />
                          </Link>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Right: description + controls (desktop) / controls only (mobile) */}
                    <div data-copy data-hide className="invisible pointer-events-auto hidden md:flex md:max-w-[24%] md:flex-col md:items-start">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p key={slide.id} className="text-sm leading-relaxed text-bone/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                          {slide.text}
                        </motion.p>
                      </AnimatePresence>
                      <Controls index={index} go={go} className="mt-6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Below the stage — phones: description, controls, then CTAs */}
        <div data-copy data-hide className="invisible mt-5 md:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={slide.id} className="text-[0.95rem] leading-relaxed text-bone/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              {slide.text}
            </motion.p>
          </AnimatePresence>
          <div className="mt-5 flex items-center justify-between gap-3">
            <Controls index={index} go={go} />
            <SlideTabs index={index} goTo={goTo} running={ready && !reduced && !paused} />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link href="/portfolio" className="btn btn-solid justify-center px-3 text-[0.85rem]">
              Explore my work
            </Link>
            <Link href="/hire" className="btn btn-line justify-center px-3 text-[0.85rem]">
              Let’s work together
            </Link>
          </div>
        </div>

        {/* Below the stage — tablet & desktop: CTAs + slide tabs */}
        <div data-copy data-hide className="invisible mt-6 hidden items-center justify-between md:flex">
          <div className="flex flex-wrap gap-3">
            <Link href="/portfolio" className="btn btn-solid">
              Explore my work
            </Link>
            <Link href="/hire" className="btn btn-line">
              Let’s work together
            </Link>
          </div>
          <SlideTabs index={index} goTo={goTo} running={ready && !reduced && !paused} />
        </div>
      </div>
    </section>
  );
}
