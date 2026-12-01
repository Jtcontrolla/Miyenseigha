# MIYENSEIGHA

Personal brand site for Timothy Miyenseigha — Next.js (App Router, JavaScript/JSX), Tailwind CSS v4,
React Three Fiber + Drei, GSAP + ScrollTrigger, Framer Motion, Lenis.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run assets     # re-generate /public/assets from the originals in /assets
```

## Pages
`/` home · `/portfolio` (filters + case-study modal, URL-driven) · `/founder` · `/courses` · `/hire`

## Editing content — everything lives in `/data`
| File | What it holds |
|---|---|
| `site.js` | name, bio, nav, socials, email, WhatsApp |
| `assets.js` | every image path (swap a photo here) |
| `projects.js` | portfolio entries — `placeholder: true` shows a “Sample project” tag |
| `skills.js` / `tools.js` | skills (no ratings; optional `tier`) and tools (Simple Icons) — kept separate |
| `companies.js` | Flux Creative, Flux Campus, Lumo |
| `story.js` | founder chapters (`detail` / `year` hidden until set) |
| `courses.js` | courses — buy button only appears when `checkoutUrl` is set |
| `content.js` | video thumbnails + optional post URLs |
| `services.js` | “What I do”, Hire Me services, budgets |

## Still needed from you
- **Confirm WhatsApp**: `data/site.js` uses +234 816 033 6224 (the phone on your previous portfolio) for WhatsApp
- **Story**: personal details/dates per chapter in `data/story.js`
- **Courses**: prices or direct checkout links, if you want “Buy course” instead of “View course”
- **Lumo**: your specific contribution and stack in `data/projects.js`
- **Form delivery** (optional): set `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. Formspree) in `.env.local`. Without it, the form validates and opens the visitor’s email app — it never fakes a successful send.
- Production domain in `app/layout.jsx` (`metadataBase`)

## Notes
- Cursor: a liquid-glass lens (`components/ui/CursorLens.jsx`) — true refraction in Chrome/Edge, frosted glass elsewhere; off on touch and reduced motion.
- 3D runs only on hardware-accelerated WebGL; software renderers and no-WebGL get CSS fallbacks. Append `?gl=force` to test the scene anyway.
- Reduced motion: no loader, no smooth scroll, no scroll choreography; all content visible.
- Asset sourcing: see `docs/ASSET-MAP.md`.
