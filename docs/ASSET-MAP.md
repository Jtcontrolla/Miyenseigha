# Asset map

Originals in `/assets` are never modified. `npm run assets` (scripts/optimize-assets.mjs) writes
optimized WebP copies to `/public/assets`. Every path is referenced from `data/assets.js`.

| Original (`/assets/…`) | Optimized (`/public/assets/…`) | Used in |
|---|---|---|
| my photos/IMG_9041.png | personal/portrait-cutout.webp (background removed) | Home hero |
| my photos/IMG_9420.png | personal/portrait-studio.webp | Open Graph image |
| my photos/5D03FB6A…(1).jpg | personal/portrait-seaside.webp | Home intro (inset), Founder story ch.7, Founder closing |
| my photos/83303911….jpg | personal/portrait-outdoor.webp | Founder story ch.1 |
| my photos/A292024D….jpg | personal/workspace-green.webp | Home intro (main), “What I do” preview |
| my photos/5FE17941….jpg | personal/workspace-focus.webp | “What I do” preview, Founder story ch.3 |
| my photos/74EFBA7C….jpg | personal/workspace-reach.webp | (spare) |
| my photos/BE46E9F5….png | personal/workspace-notes.webp | “What I do” preview, Founder story ch.5 |
| my photos/BEDC6A81….jpg | personal/workspace-night.webp | Final CTA background, Founder story ch.4 |
| my photos/IMG_1180.jpg | personal/workspace-design.webp | “What I do” preview, Mentorship gallery, Founder story ch.2 |
| my photos/IMG_1431.jpg | personal/workspace-magenta.webp | “What I do” preview, “This website” project |
| my photos/IMG_0581.jpg | personal/creator-thinking.webp | Founder story ch.6 |
| my photos/IMG_0582.jpg | personal/creator-camo.webp | (spare) |
| my photos/IMG_1298.jpg | personal/creator-mic.webp | “What I do” preview, Mentorship gallery |
| Flux campus/IMG_8955.png | flux-campus/logo.webp | Mentorship, Founder preview, Founder page, Flux Campus project |
| Lumoo/D00C77FF….png | lumo/promo-web-app.webp | Selected work, Portfolio, Founder preview, Founder page |
| Lumoo/720FAD09….png | lumo/promo-three-things.webp | Lumo case study, Founder page |
| Lumoo/9C162659….png | lumo/promo-shop-sell.webp | Lumo case study, Founder page |
| Lumoo/F615B172….png | lumo/promo-marketplace.webp | Lumo case study, Founder page |
| Digital Creator/IMG_1520.jpg (cropped tiles) | content/ai-accelerates, entrepreneur-becoming, sites-pt1, idea-to-action, design-libraries .webp | Content section, Mentorship, Portfolio |
| Digital Creator/IMG_1519.jpg (cropped tile) | content/sites-pt2.webp | Content section, Portfolio |
| Digital Creator/IMG_1519–1522.jpg (profiles) | — | Source of bio, handles and links in `data/site.js` |

`assets/Fluxcreativetechnologies/` is empty — Flux Creative visuals come from fluxcreativetech.com (below).

## Downloaded from your own sites (`/assets/downloaded`)
Fetched on request from your previous portfolio and company websites; processed by the same script.

| Source | Optimized (`/public/assets/…`) | Used in |
|---|---|---|
| jtcontrolla.github.io/Portfolio — 22 project images | projects/*.webp | Portfolio, Selected work |
| fluxcreativetech.com — logo, founder photo | flux-creative/logo.webp, founder.webp | Founder page, Founder preview |
| fluxcreativetech.com/work — Nairo, UrbanKey, HOMY, TravelPride | flux-creative/work-*.webp | Founder page (“Selected client work”) |
| fluxcampus.org — logo, cohort, banner, student | flux-campus/logo-mark, cohort, banner, student .webp | Mentorship, Founder page, Portfolio |
| fluxcampus.org — 6 course images | flux-campus/course-*.webp | My Courses |
| lumo.com.ng — logo, two app screens | lumo/logo, app-home, app-marketplace .webp | Founder page, Portfolio (Lumo) |
