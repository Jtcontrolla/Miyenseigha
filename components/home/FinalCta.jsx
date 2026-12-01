'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap';
import { assets } from '@/data/assets';
import { contact, activeSocials } from '@/data/site';
import Button from '@/components/ui/Button';

// Closing scene: the late-night studio photo opens from a narrow window to full bleed
// as you arrive, then the page settles into the footer.
export default function FinalCta() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        root.current.querySelector('[data-window]'),
        { clipPath: 'inset(22% 30% 22% 30% round 8px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 10%', scrub: true } }
      );
      gsap.fromTo(root.current.querySelector('[data-img]'), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    },
    { scope: root }
  );

  const connect = contact.email ? `mailto:${contact.email}` : activeSocials[0]?.url;

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden" aria-labelledby="cta-title">
      <div data-window className="absolute inset-0">
        <div data-img className="absolute inset-0">
          <Image src={assets.personal.workspaceNight.src} alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" />
      </div>
      <div className="shell relative flex min-h-[100svh] flex-col justify-center py-32">
        <h2 id="cta-title" className="t-display max-w-[16ch]">
          Have an idea? Let’s build something meaningful.
        </h2>
        <p className="t-lead mt-8 text-bone/75">
          Whether you’re building a product, growing a business, looking for creative direction, or seeking someone to collaborate with — let’s make it happen.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/hire">Hire me</Button>
          {connect && (
            <Button href={connect} variant="line">
              Let’s connect
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
