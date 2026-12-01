'use client';
import { useMemo, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { categories, projects } from '@/data/projects';
import { ScrollTrigger } from '@/lib/gsap';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

// Filters and the open project both live in the URL (?category=…&project=…), so every view is
// linkable and the browser back button closes a project or steps back through filters.
export default function PortfolioExplorer() {
  const router = useRouter();
  const params = useSearchParams();
  const openedHere = useRef(false);
  const active = categories.some((c) => c.id === params.get('category')) ? params.get('category') : 'all';
  const openSlug = params.get('project');
  const openProject = projects.find((p) => p.slug === openSlug) ?? null;

  const setParam = (key, value, push = false) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router[push ? 'push' : 'replace'](qs ? `/portfolio?${qs}` : '/portfolio', { scroll: false });
  };

  const counts = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length])), []);

  const groups = active === 'all'
    ? categories.filter((c) => c.id !== 'all').map((c) => ({ ...c, items: projects.filter((p) => p.category === c.id) })).filter((g) => g.items.length)
    : [{ ...categories.find((c) => c.id === active), items: projects.filter((p) => p.category === active) }];

  return (
    <section className="pb-[var(--section)]" aria-label="Projects">
      {/* Filter bar */}
      <div className="relative z-30 mb-12 md:sticky md:top-24 md:mb-16">
        <div className="shell">
          <LayoutGroup id="filters">
            <div role="toolbar" aria-label="Filter projects by category" className="glass -mx-1 flex gap-1 overflow-x-auto rounded-full p-1.5 md:inline-flex">
              {categories.map((c) => {
                const on = c.id === active;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setParam('category', c.id === 'all' ? null : c.id)}
                    className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm transition-colors duration-300 ${on ? 'text-ink' : 'text-ash hover:text-bone'}`}
                  >
                    {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
                    <span className="relative">
                      {c.label} <span className={on ? 'text-ink/50' : 'text-smoke'}>{counts[c.id]}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>

      <div className="shell">
        <AnimatePresence mode="wait" onExitComplete={() => requestAnimationFrame(() => ScrollTrigger.refresh())}>
          <motion.div key={active} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            {groups.map((g) => (
              <div key={g.id} className="mb-28 last:mb-0">
                {active === 'all' && (
                  <div className="mb-10 flex items-baseline justify-between border-b hairline pb-4">
                    <h2 className="t-h3">{g.label}</h2>
                    <button type="button" onClick={() => setParam('category', g.id)} className="link-u text-sm text-ash hover:text-bone">
                      Only show {g.label.toLowerCase()}
                    </button>
                  </div>
                )}
                <ul className="grid gap-x-6 gap-y-16 md:grid-cols-2">
                  {g.items.map((p, i) => (
                    <motion.li key={p.slug} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 6) * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className={i % 2 ? 'md:mt-24' : ''}>
                      <ProjectCard
                        project={p}
                        onOpen={() => {
                          openedHere.current = true;
                          setParam('project', p.slug, true);
                        }}
                      />
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProjectModal
        project={openProject}
        onClose={() => {
          if (openedHere.current) {
            openedHere.current = false;
            router.back();
          } else setParam('project', null);
        }}
      />
    </section>
  );
}
