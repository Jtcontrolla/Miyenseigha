'use client';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/projects';
import ProjectVisual, { coverAspect } from '@/components/ui/ProjectVisual';

const label = (id) => categories.find((c) => c.id === id)?.label;

export default function ProjectCard({ project: p, onOpen }) {
  return (
    <article className="group">
      <button type="button" onClick={onOpen} className="block w-full text-left" aria-label={`Open ${p.title}`}>
        <div className={`relative ${coverAspect(p)} overflow-hidden rounded-[4px]`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]">
            <ProjectVisual project={p} className="h-full w-full" sizes="(max-width: 768px) 100vw, 46vw" />
          </div>
          <span className="absolute bottom-4 right-4 grid size-12 translate-y-2 place-items-center rounded-full bg-bone text-ink opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
        <div className="mt-5 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h3 className="t-h3">{p.title}</h3>
            <p className="mt-1 text-sm text-ash">{p.type}</p>
          </div>
          <span className="order-first text-xs text-smoke sm:order-none sm:shrink-0 sm:pt-1">{label(p.category)}</span>
        </div>
        <p className="mt-3 line-clamp-2 max-w-[56ch] text-bone/70">{p.description}</p>
      </button>
    </article>
  );
}
