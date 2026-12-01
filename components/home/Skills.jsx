'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillGroups } from '@/data/skills';
import RevealText from '@/components/ui/RevealText';

const TIER_LABEL = { core: 'Core', working: 'Working knowledge', exploring: 'Exploring' };

// Skills ecosystem: category tabs on the left, the selected group's skills arrive on the right.
// Each category carries its own light colour, echoed in a soft ambient glow behind the tags.
export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  const onKey = (e) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const next = (active + dir + skillGroups.length) % skillGroups.length;
    setActive(next);
    document.getElementById(`skill-tab-${skillGroups[next].id}`)?.focus();
  };

  return (
    <section className="relative overflow-hidden border-t hairline py-[var(--section)]" aria-labelledby="skills-title">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20%] top-1/3 size-[70vw] max-w-[1000px] rounded-full opacity-20 blur-[120px] transition-colors duration-1000"
        style={{ background: group.accent }}
      />
      <div className="shell relative">
        <div className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <RevealText text="Skills, thinking & capabilities." id="skills-title" className="t-display md:col-span-8" />
          <p className="t-lead md:col-span-4">
            A multidisciplinary skill set across engineering, design, security, artificial intelligence, entrepreneurship and education.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div role="tablist" aria-label="Skill categories" aria-orientation="vertical" onKeyDown={onKey} className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
            {skillGroups.map((g, i) => {
              const on = i === active;
              return (
                <button
                  key={g.id}
                  id={`skill-tab-${g.id}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls="skill-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 rounded-full border px-4 py-2.5 text-left text-sm transition-colors duration-500 lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-4 lg:text-base ${
                    on ? 'border-bone/40 text-bone' : 'hairline text-ash hover:text-bone'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="hidden size-2 rounded-full transition-transform duration-500 lg:block" style={{ background: g.accent, transform: `scale(${on ? 1 : 0.4})`, opacity: on ? 1 : 0.5 }} />
                    {g.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${group.id}`} className="min-h-[340px] lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              <motion.div key={group.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
                <p className="t-h3 text-bone">{group.title}</p>
                <p className="mt-2 text-ash">{group.summary}</p>
                <ul className="mt-10 flex flex-wrap gap-2.5">
                  {group.skills.map((s, i) => {
                    const skill = typeof s === 'string' ? { name: s } : s;
                    return (
                      <motion.li
                        key={skill.name}
                        initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay: i * 0.025, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="group/tag rounded-full border hairline bg-white/[0.02] px-4 py-2.5 text-[0.95rem] text-bone/90 transition-colors duration-300 hover:border-transparent"
                        style={{ '--a': group.accent }}
                      >
                        <span className="transition-colors duration-300 group-hover/tag:text-[var(--a)]">{skill.name}</span>
                        {skill.tier && <span className="ml-2 text-xs text-ash">{TIER_LABEL[skill.tier]}</span>}
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
