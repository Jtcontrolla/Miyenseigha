import { toolGroups } from '@/data/tools';
import RevealText from '@/components/ui/RevealText';

// Tools & technologies — one slow track per discipline, alternating direction.
// Hover pauses a track; reduced motion stops the tracks (CSS) and they stay readable.
function ToolChip({ tool }) {
  return (
    <li className="group/chip flex shrink-0 items-center gap-3 rounded-full border hairline bg-carbon/60 py-3 pl-3 pr-5" title={tool.name}>
      <span className="grid size-8 place-items-center rounded-full bg-white/[0.05]">
        {tool.path ? (
          <svg viewBox="0 0 24 24" className="size-4 fill-bone/80 transition-[fill] duration-300 group-hover/chip:fill-[var(--c)]" style={{ '--c': tool.hex === '#000000' || tool.hex === '#181717' || tool.hex === '#0A0A0A' || tool.hex === '#191919' ? '#edebe6' : tool.hex }} aria-hidden>
            <path d={tool.path} />
          </svg>
        ) : (
          <span className="size-1.5 rounded-full bg-bone/40" aria-hidden />
        )}
      </span>
      <span className="whitespace-nowrap text-[0.95rem] text-bone/90">{tool.name}</span>
    </li>
  );
}

export default function Tools() {
  return (
    <section className="relative overflow-hidden border-t hairline py-[var(--section)]" aria-labelledby="tools-title">
      <div className="shell mb-16 grid gap-6 md:grid-cols-12 md:items-end">
        <RevealText text="Tools of the trade" id="tools-title" className="t-display md:col-span-7" />
        <p className="t-lead md:col-span-4 md:col-start-9">The software, frameworks and platforms I use to do the work above.</p>
      </div>

      <div className="space-y-8">
        {toolGroups.map((g, gi) => {
          const loop = g.tools.length < 8 ? [...g.tools, ...g.tools, ...g.tools] : g.tools;
          return (
            <div key={g.id} className="grid gap-4 md:grid-cols-[minmax(0,15rem)_1fr] md:items-center">
              <h3 className="px-[var(--gutter)] text-sm text-ash md:pr-0">{g.title}</h3>
              <ul className="sr-only">
                {g.tools.map((t) => (
                  <li key={t.name}>{t.name}</li>
                ))}
              </ul>
              <div aria-hidden className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
                <ul className="marquee-track flex w-max gap-3" style={{ '--dur': `${30 + loop.length * 2}s`, '--dir': gi % 2 ? 'reverse' : 'normal' }}>
                  {[...loop, ...loop].map((t, i) => (
                    <ToolChip key={`${t.name}-${i}`} tool={t} />
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
