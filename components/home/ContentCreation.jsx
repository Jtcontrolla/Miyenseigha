import { reels, instagramProfile } from '@/data/content';
import { activeSocials } from '@/data/site';
import RevealText from '@/components/ui/RevealText';
import Button from '@/components/ui/Button';
import InstagramReels from './InstagramReels';

// Latest Instagram reels as official embeds, plus links to the other platforms.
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

        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-sm text-ash">Latest reels on Instagram</p>
          <a href={instagramProfile} target="_blank" rel="noopener noreferrer" className="link-u text-sm text-bone">
            @miyenseigha
          </a>
        </div>
        <InstagramReels reels={reels} />

        <div className="mt-20 flex flex-wrap items-center gap-3">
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
