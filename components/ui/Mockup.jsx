// Original, CSS-only interface previews for SAMPLE portfolio entries — so placeholder
// software projects look like software, without borrowing anyone's screenshots.
// They read as wireframe-grade renders and are replaced the moment a real image is set.

const Bar = ({ w = '60%', o = 0.18, h = 6, className = '' }) => (
  <div className={`rounded-full ${className}`} style={{ width: w, height: h, background: `rgba(237,235,230,${o})` }} />
);

const Frame = ({ children, accent }) => (
  <div className="absolute inset-0 overflow-hidden" style={{ background: `radial-gradient(80% 70% at 80% 0%, ${accent}33, transparent 60%), #0d0d11` }}>
    <div className="absolute inset-[7%] overflow-hidden rounded-[10px] border border-white/10 bg-[#121218] shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
      <div className="flex h-6 items-center gap-1.5 border-b border-white/10 px-3">
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/20" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-6">{children}</div>
    </div>
  </div>
);

function Dashboard({ accent }) {
  const bars = [40, 62, 48, 80, 56, 90, 70, 84, 66, 95, 74, 88];
  return (
    <Frame accent={accent}>
      <div className="flex h-full">
        <div className="hidden w-[18%] flex-col gap-3 border-r border-white/10 p-3 sm:flex">
          {[70, 55, 62, 48, 58].map((w, i) => <Bar key={i} w={`${w}%`} o={i === 1 ? 0.5 : 0.15} />)}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-3">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md border border-white/10 p-2">
                <Bar w="40%" o={0.15} h={4} />
                <div className="mt-2 h-3 w-1/2 rounded-sm" style={{ background: i === 0 ? accent : 'rgba(237,235,230,.4)' }} />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-[3%] rounded-md border border-white/10 p-3">
            {bars.map((h, i) => <div key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${h}%`, background: i === 9 ? accent : 'rgba(237,235,230,.14)' }} />)}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function Ecommerce({ accent }) {
  return (
    <Frame accent={accent}>
      <div className="flex h-full flex-col p-3">
        <div className="flex items-center justify-between"><Bar w="18%" o={0.5} /><Bar w="30%" o={0.12} /></div>
        <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <div className="flex-1 rounded-md" style={{ background: i === 1 ? `${accent}55` : 'rgba(237,235,230,.07)' }} />
              <Bar w="70%" o={0.2} h={4} />
              <Bar w="35%" o={0.4} h={4} />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function Saas({ accent }) {
  return (
    <Frame accent={accent}>
      <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
        <Bar w="22%" o={0.2} h={5} />
        <div className="h-4 w-3/5 rounded-sm bg-white/60" />
        <div className="h-4 w-2/5 rounded-sm bg-white/60" />
        <Bar w="45%" o={0.15} h={4} />
        <div className="mt-2 h-6 w-24 rounded-full" style={{ background: accent }} />
        <div className="mt-3 grid w-4/5 grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-md border border-white/10" />)}
        </div>
      </div>
    </Frame>
  );
}

function Tool({ accent }) {
  return (
    <Frame accent={accent}>
      <div className="flex h-full flex-col gap-1.5 p-3">
        <div className="mb-1 flex gap-2"><Bar w="25%" o={0.4} /><Bar w="12%" o={0.12} /></div>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex items-center gap-3 rounded border border-white/5 px-2 py-1.5">
            <span className="size-2 rounded-full" style={{ background: i % 3 === 0 ? accent : 'rgba(237,235,230,.2)' }} />
            <Bar w="30%" o={0.2} h={4} /><Bar w="18%" o={0.1} h={4} /><Bar w="12%" o={0.1} h={4} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Mobile({ accent }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[5%]" style={{ background: `radial-gradient(70% 60% at 50% 40%, ${accent}33, transparent 70%), #0d0d11` }}>
      {[0, 1].map((k) => (
        <div key={k} className={`relative aspect-[9/19] h-[78%] rounded-[18px] border border-white/15 bg-[#121218] p-2 ${k ? 'translate-y-[8%]' : '-translate-y-[4%]'}`}>
          <div className="mx-auto mb-3 h-1.5 w-1/3 rounded-full bg-white/15" />
          <div className="h-1/3 rounded-xl" style={{ background: k ? 'rgba(237,235,230,.07)' : `${accent}66` }} />
          <div className="mt-3 space-y-2">{[70, 50, 60].map((w, i) => <Bar key={i} w={`${w}%`} o={0.18} h={4} />)}</div>
          <div className="absolute inset-x-2 bottom-3 h-5 rounded-full" style={{ background: k ? 'rgba(237,235,230,.12)' : accent }} />
        </div>
      ))}
    </div>
  );
}

function Brand({ accent }) {
  return (
    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-[2px] bg-ink">
      <div className="grid place-items-center" style={{ background: accent }}>
        <div className="size-[34%] rounded-full border-[6px] border-white/90" />
      </div>
      <div className="flex flex-col justify-end bg-[#edebe6] p-4 text-[#050506]"><span className="text-3xl font-semibold tracking-tight">Aa</span><Bar w="60%" o={0.3} h={4} className="!bg-black/30" /></div>
      <div className="flex items-end gap-1 bg-[#17171d] p-4">{[accent, '#edebe6', '#5b5a63', '#050506'].map((c) => <span key={c} className="h-1/2 flex-1 rounded-sm border border-white/10" style={{ background: c }} />)}</div>
      <div className="grid place-items-center bg-[#0d0d11]"><div className="size-[30%] rotate-45 rounded-md" style={{ background: accent }} /></div>
    </div>
  );
}

function Ai({ accent }) {
  return (
    <Frame accent={accent}>
      <div className="flex h-full flex-col justify-end gap-2 p-3">
        <div className="max-w-[70%] self-end rounded-xl rounded-br-sm bg-white/10 p-2"><Bar w="90%" o={0.3} h={4} /><Bar w="60%" o={0.3} h={4} className="mt-1.5" /></div>
        <div className="max-w-[80%] rounded-xl rounded-bl-sm border border-white/10 p-2">
          <Bar w="95%" o={0.2} h={4} /><Bar w="80%" o={0.2} h={4} className="mt-1.5" /><Bar w="40%" o={0.2} h={4} className="mt-1.5" />
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-full border border-white/10 p-1.5 pl-3"><Bar w="60%" o={0.12} h={4} /><span className="ml-auto size-5 rounded-full" style={{ background: accent }} /></div>
      </div>
    </Frame>
  );
}

const MAP = { dashboard: Dashboard, ecommerce: Ecommerce, saas: Saas, tool: Tool, mobile: Mobile, brand: Brand, ai: Ai };
const ACCENTS = { dashboard: '#3b6cff', ecommerce: '#d946c3', saas: '#7b5cff', tool: '#2fbf71', mobile: '#7b5cff', brand: '#e0603f', ai: '#d946c3' };

export default function Mockup({ kind }) {
  const C = MAP[kind] ?? Saas;
  return <C accent={ACCENTS[kind] ?? '#7b5cff'} />;
}
