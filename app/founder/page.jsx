import FounderHero from '@/components/founder/FounderHero';
import Story from '@/components/founder/Story';
import Company from '@/components/founder/Company';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import { companies } from '@/data/companies';
import { assets } from '@/data/assets';

export const metadata = {
  title: 'Founder',
  description: 'The entrepreneurial story of Timothy Miyenseigha — founder of Flux Creative Technologies and Flux Campus, co-founder of Lumo.',
};

export default function FounderPage() {
  return (
    <>
      <FounderHero />
      <Story />
      {companies.map((c, i) => (
        <Company key={c.id} company={c} index={i} />
      ))}

      <section className="relative overflow-hidden py-[var(--section)]" aria-labelledby="closing-title">
        <div className="shell grid items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 id="closing-title" className="t-display max-w-[13ch]">
              Still building. Still learning. Just getting started.
            </h2>
            <p className="t-lead mt-8">There’s more to build — and more people to build it with.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/portfolio">See the work</Button>
              <Button href="/hire" variant="line">
                Work with me
              </Button>
            </div>
          </div>
          <Photo img={assets.personal.seaside} className="aspect-[5/4] rounded-[4px] md:col-span-5" parallax={8} sizes="(max-width: 768px) 100vw, 40vw" />
        </div>
      </section>
    </>
  );
}
