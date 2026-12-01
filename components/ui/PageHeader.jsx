import RevealText from './RevealText';

// Inner-page opener: one oversized title, a short lead, optional aside. The ambient light colour
// is set per page so each section of the site has its own temperature.
export default function PageHeader({ title, lead, aside, glow = 'rgba(123,92,255,0.22)', children }) {
  return (
    <header className="relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-52">
      <div aria-hidden className="pointer-events-none absolute -top-1/3 left-1/2 h-[90%] w-[120%] -translate-x-1/2" style={{ background: `radial-gradient(50% 50% at 50% 50%, ${glow}, transparent 70%)` }} />
      <div className="shell relative grid gap-10 md:grid-cols-12 md:items-end">
        <RevealText as="h1" text={title} immediate delay={0.5} className="t-mega md:col-span-12" />
        {lead && <p className="t-lead text-bone/75 md:col-span-5">{lead}</p>}
        {aside && <div className="md:col-span-4 md:col-start-9">{aside}</div>}
      </div>
      {children}
    </header>
  );
}
