'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

// Official Instagram embeds for the latest reels. The embed script only loads once the row
// scrolls near the viewport, so it costs nothing on first paint. If the script is blocked,
// each card stays a styled link to the reel.
const SCRIPT = 'https://www.instagram.com/embed.js';

export default function InstagramReels({ reels }) {
  const root = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '600px' });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const process = () => window.instgrm?.Embeds?.process();
    if (window.instgrm) return process();
    let s = document.querySelector(`script[src="${SCRIPT}"]`);
    if (!s) {
      s = document.createElement('script');
      s.src = SCRIPT;
      s.async = true;
      document.body.appendChild(s);
    }
    s.addEventListener('load', process);
    return () => s.removeEventListener('load', process);
  }, [near]);

  return (
    <ul ref={root} className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-6" data-lenis-prevent-wheel>
      {reels.map((r, i) => (
        <li key={r.code} className="w-[min(82vw,340px)] shrink-0 snap-start">
          <div className="overflow-hidden rounded-2xl border hairline bg-carbon">
            {near ? (
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={`${r.url}?utm_source=ig_embed`}
                data-instgrm-version="14"
                style={{ margin: 0, minWidth: 0, maxWidth: '100%', width: '100%', border: 0, borderRadius: 0, background: '#0d0d11' }}
              >
                <ReelLink r={r} i={i} />
              </blockquote>
            ) : (
              <ReelLink r={r} i={i} />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function ReelLink({ r, i }) {
  return (
    <a href={r.url} target="_blank" rel="noopener noreferrer" className="group flex aspect-[9/14] flex-col justify-between bg-[radial-gradient(80%_60%_at_50%_30%,rgba(123,92,255,0.25),transparent_70%)] p-5">
      <span className="text-xs tabular-nums text-ash">Reel {String(i + 1).padStart(2, '0')}</span>
      <span className="grid size-14 place-items-center self-center rounded-full border border-white/20 transition-transform duration-500 group-hover:scale-110">
        <Play className="size-5 fill-bone text-bone" aria-hidden />
      </span>
      <span className="inline-flex items-center gap-1 text-sm text-bone">
        Watch on Instagram <ArrowUpRight className="size-4" aria-hidden />
      </span>
    </a>
  );
}
