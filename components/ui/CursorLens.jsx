'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';

// Liquid-glass cursor lens.
// A glass bubble trails the pointer and magnifies/refracts whatever is beneath it.
// Chromium: a real refraction via an SVG displacement map used as a backdrop-filter.
// Other browsers: a frosted, saturated glass fallback (they can't use SVG backdrop filters).
// Off for touch devices and reduced-motion users. The native cursor stays visible.

const SIZE = 200; // the element's real size; visual size is set with scale
const INTERACTIVE = 'a, button, [role="button"], [role="tab"], input, select, textarea, label';

// Displacement map for a magnifying lens: each pixel stores (in R/G) how far toward the
// centre to sample, so the middle of the bubble shows a zoomed-in view, easing out at the rim.
function makeLensMap(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const r = size / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x - r) / r;
      const dy = (y - r) / r;
      const d = Math.min(1, Math.hypot(dx, dy));
      // magnification strongest in the centre, rolling off smoothly to 0 at the edge
      const k = d >= 1 ? 0 : Math.pow(1 - d * d, 1.4);
      const i = (y * size + x) * 4;
      img.data[i] = 128 - dx * 127 * k;
      img.data[i + 1] = 128 - dy * 127 * k;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

export default function CursorLens() {
  const lens = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [map, setMap] = useState(null);
  const [chromium, setChromium] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    const ua = navigator.userAgent;
    const isChromium = /Chrome\//.test(ua) && !/Firefox\//.test(ua);
    setChromium(isChromium);
    if (isChromium) setMap(makeLensMap(SIZE));
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = lens.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
    let state = { visible: false, hover: false, down: false };

    const apply = () => {
      const s = !state.visible ? 0 : state.down ? 0.42 : state.hover ? 0.68 : 0.46;
      gsap.to(el, { scale: s, opacity: state.visible ? 1 : 0, duration: 0.5, ease: 'expo.out', overwrite: 'auto' });
    };
    const move = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      xTo(e.clientX);
      yTo(e.clientY);
      const hover = !!e.target.closest?.(INTERACTIVE);
      if (!state.visible || hover !== state.hover) {
        if (!state.visible) gsap.set(el, { x: e.clientX, y: e.clientY });
        state = { ...state, visible: true, hover };
        apply();
      }
    };
    const leave = () => {
      state = { ...state, visible: false };
      apply();
    };
    const down = () => {
      state = { ...state, down: true };
      apply();
    };
    const up = () => {
      state = { ...state, down: false };
      apply();
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('blur', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      gsap.killTweensOf(el);
    };
  }, [enabled]);

  if (!enabled) return null;

  const backdrop = chromium && map ? 'url(#cursor-lens) saturate(1.35) brightness(1.08)' : 'blur(1.5px) saturate(1.8) brightness(1.15)';

  return (
    <>
      {chromium && map && (
        <svg aria-hidden width="0" height="0" className="pointer-events-none fixed">
          <filter id="cursor-lens" x="0" y="0" width={SIZE} height={SIZE} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feImage href={map} x="0" y="0" width={SIZE} height={SIZE} result="lensmap" preserveAspectRatio="none" />
            <feDisplacementMap in="SourceGraphic" in2="lensmap" scale={SIZE * 0.34} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      <div
        ref={lens}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full will-change-transform"
        style={{
          width: SIZE,
          height: SIZE,
          backdropFilter: backdrop,
          WebkitBackdropFilter: chromium ? undefined : backdrop,
          boxShadow:
            'inset 0 0 0 1.5px rgba(255,255,255,.22), inset 0 18px 30px -12px rgba(255,255,255,.28), inset 0 -22px 30px -14px rgba(123,92,255,.35), 0 18px 40px -12px rgba(0,0,0,.55)',
          background: 'radial-gradient(60% 45% at 32% 22%, rgba(255,255,255,.22), transparent 60%), radial-gradient(80% 80% at 70% 85%, rgba(59,108,255,.10), transparent 70%)',
        }}
      />
    </>
  );
}
