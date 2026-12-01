import Image from 'next/image';
import { Play } from 'lucide-react';
import { contentPieces } from '@/data/content';
import { activeSocials, socials } from '@/data/site';
import RevealText from '@/components/ui/RevealText';
import Button from '@/components/ui/Button';

// Content gallery from real published videos. Each tile links to the post when a URL is set,
// otherwise to the TikTok profile.
export default function ContentCreation() {
  const profileUrl = socials.find((s) => s.id === 'tiktok')?.url;

  return (
    <section className="relative border-t hairline py-[var(--section)]" aria-labelledby="content-title">
      <div className="shell">
        <div className="mb-16 grid gap-6 md:grid-cols-12 md:items-end">
          <RevealText text="Notes from the desk" id="content-title" className="t-display md:col-span-7" />
          <p className="t-lead md:col-span-4 md:col-start-9">
            Short videos on design, development, AI and building a company — filmed in the same studio where the work happens.
          </p>
        </div>

        <ul className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6">
          {contentPieces.map((c, i) => (
            <li key={c.id} className={`w-[68vw] shrink-0 snap-start md:w-auto ${i % 2 ? 'lg:translate-y-12' : ''}`}>
              <a href={c.url ?? profileUrl} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="relative aspect-[412/470] overflow-hidden rounded-[4px] bg-graphite">
                  <Image src={c.src} alt="" fill sizes="(max-width: 768px) 68vw, (max-width: 1024px) 33vw, 16vw" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.06]" />
                  <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-ink/60 backdrop-blur transition-transform duration-500 group-hover:scale-110">
                    <Play className="size-4 fill-bone text-bone" aria-hidden />
                  </span>
                </div>
                <p className="mt-3 text-xs text-ash">{c.kind}</p>
                <p className="mt-1 line-clamp-3 text-[0.95rem] leading-snug text-bone/90">{c.title}</p>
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
