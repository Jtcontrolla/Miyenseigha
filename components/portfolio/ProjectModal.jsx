'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { categories, linkLabel } from '@/data/projects';
import { useLenis } from '@/components/providers/SmoothScroll';
import ProjectVisual, { coverAspect } from '@/components/ui/ProjectVisual';

// Case-study view as an accessible dialog: Esc closes, focus is trapped and restored,
// background scrolling stops. The URL holds ?project=slug, so it can be shared.
export default function ProjectModal({ project, onClose }) {
  const lenis = useLenis();
  const panel = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const open = !!project;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => panel.current?.querySelector('[data-close]')?.focus(), 50);
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll('a[href], button:not([disabled])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      lenis?.start();
      document.documentElement.style.overflow = '';
      prev?.focus?.();
    };
  }, [open, lenis]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div key="overlay" className="fixed inset-0 z-[65] flex items-end justify-center md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close project" className="absolute inset-0 bg-ink/80 backdrop-blur-md" onClick={onClose} tabIndex={-1} />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            data-lenis-prevent
            className="relative max-h-[92svh] w-full max-w-6xl overflow-y-auto overscroll-contain rounded-t-2xl border hairline bg-carbon md:rounded-2xl"
            initial={{ y: 80, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <button data-close type="button" onClick={onClose} aria-label="Close" className="glass sticky left-full top-4 z-10 mr-4 mt-4 grid size-11 place-items-center rounded-full">
              <X className="size-5" aria-hidden />
            </button>

            <div className="-mt-[3.75rem] p-5 md:p-10">
              <ProjectVisual project={project} className={`${coverAspect(project, 'aspect-[16/9]')} w-full rounded-lg`} sizes="(max-width: 1200px) 100vw, 1100px" />

              <div className="mt-10 grid gap-10 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="text-sm text-ash">{categories.find((c) => c.id === project.category)?.label}</p>
                  <h2 id="project-title" className="t-h2 mt-2">{project.title}</h2>
                  <p className="mt-6 max-w-[60ch] text-lg text-bone/80">{project.description}</p>
                  {project.placeholder && (
                    <p className="mt-6 rounded-lg border border-dashed border-white/15 p-4 text-sm text-ash">
                      This is a sample entry that holds the layout until a real case study is added in <code className="text-bone/80">data/projects.js</code>.
                    </p>
                  )}
                </div>
                <dl className="space-y-6 text-sm md:col-span-4 md:col-start-9">
                  <div>
                    <dt className="text-ash">Type</dt>
                    <dd className="mt-1 text-bone">{project.type}</dd>
                  </div>
                  {project.contribution && (
                    <div>
                      <dt className="text-ash">My contribution</dt>
                      <dd className="mt-1 text-bone">{project.contribution}</dd>
                    </div>
                  )}
                  {project.stack?.length > 0 && (
                    <div>
                      <dt className="text-ash">Built with</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {project.stack.map((s) => (
                          <span key={s} className="rounded-full border hairline px-3 py-1 text-bone/85">{s}</span>
                        ))}
                      </dd>
                    </div>
                  )}
                  {project.url && (
                    project.url.startsWith('http') ? (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                        {linkLabel(project)} <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    ) : (
                      <Link href={project.url} className="btn btn-solid">Open</Link>
                    )
                  )}
                </dl>
              </div>

              {project.gallery?.length > 0 && (
                <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.gallery.map((g) => (
                    <div key={g.src} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-graphite">
                      <Image src={g.src} alt={g.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover object-top" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
