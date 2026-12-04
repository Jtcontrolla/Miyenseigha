import Image from 'next/image';
import { Play } from 'lucide-react';
import { latestPosts, profiles } from '@/data/content';
import { activeSocials } from '@/data/site';
import RevealText from '@/components/ui/RevealText';
import Button from '@/components/ui/Button';

// Latest posts with real covers, each linking to the post, plus links to every platform.
// Phones: a swipeable row. Tablet: 3 columns. Desktop: 6 columns, alternately offset.
export default function ContentCreation() {
  return (
    <section className="relative border-t hairline py-[var(--section)]" aria-labelledby="content-title">
      <div className="shell">
        <div className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <RevealText text="Notes from the desk" id="content-title" className="t-display md:col-span-7" />
          <p className="t-lead md:col-span-4 md:col-start-9">
            Short videos on design, development, AI and building a company — filmed in the same studio where the work happens.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ash">Latest posts</p>
          <p className="flex gap-4 text-sm">
            {profiles.map((p) => (
              <a key={p.label} href={p.url} target="_blank" rel="noopener noreferrer" className="link-u text-bone">
                {p.label} @miyenseigha
              </a>
            ))}
          </p>
        </div>

        <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6">
          {latestPosts.map((p, i) => (
            <li key={p.id} className={`w-[64vw] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none ${i % 2 ? 'lg:translate-y-12' : ''}`}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Watch on ${p.platform}: ${p.caption}`}>
                <div className="relative aspect-[450/501] overflow-hidden rounded-[6px] bg-graphite">
                  <Image src={p.cover} alt="" fill sizes="(max-width: 768px) 64vw, (max-width: 1024px) 33vw, 16vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.06]" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/60 px-2.5 py-1 text-[0.7rem] text-bone backdrop-blur">{p.platform}</span>
                  <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-ink/60 backdrop-blur transition-transform duration-500 group-hover:scale-110">
                    <Play className="size-4 fill-bone text-bone" aria-hidden />
                  </span>
                </div>
                <p className="mt-3 line-clamp-3 text-[0.92rem] leading-snug text-bone/90">{p.caption}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-24 flex flex-wrap items-center gap-3">
          <span className="mr-2 text-ash">Follow along</span>
          {activeSocials.filter((s) => ['instagram', 'tiktok', 'x', 'linkedin', 'facebook'].includes(s.id)).map((s) => (
            <Button key={s.id} href={s.url} variant="line" magnetic={false} className="h-11">
              {s.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
