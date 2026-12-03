// Asset pipeline for MIYENSEIGHA.
// Reads the ORIGINAL supplied files in /assets (never modified, renamed or deleted)
// and writes optimized, descriptively named copies to /public/assets.
// Run: npm run assets
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve('assets');
const OUT = path.resolve('public/assets');

// [source (relative to /assets), output (relative to /public/assets), max width]
const MAP = [
  // Personal — portraits
  ['my photos/IMG_9420.png', 'personal/portrait-studio.webp', 1600],
  ['my photos/5D03FB6A-C529-43A9-B7F5-E4B47A1BA97C (1).jpg', 'personal/portrait-seaside.webp', 1400],
  ['my photos/83303911-4DDA-41EE-92DA-01FD7FB27538.jpg', 'personal/portrait-outdoor.webp', 1100],
  // Personal — workspace / creator
  ['my photos/A292024D-A040-41BA-ADFF-0B075BFC6971.jpg', 'personal/workspace-green.webp', 1100],
  ['my photos/5FE17941-0E31-49C4-850B-47B024550F63.jpg', 'personal/workspace-focus.webp', 1100],
  ['my photos/74EFBA7C-D79F-40E3-B4D7-E677747BA1EC.jpg', 'personal/workspace-reach.webp', 1000],
  ['my photos/BE46E9F5-CAD0-4EB8-8654-15849A744489.png', 'personal/workspace-notes.webp', 1100],
  ['my photos/BEDC6A81-483B-4250-BCC1-5693C091DC11.jpg', 'personal/workspace-night.webp', 1100],
  ['my photos/IMG_1180.jpg', 'personal/workspace-design.webp', 1100],
  ['my photos/IMG_1431.jpg', 'personal/workspace-magenta.webp', 1200],
  ['my photos/IMG_0581.jpg', 'personal/creator-thinking.webp', 1200],
  ['my photos/IMG_0582.jpg', 'personal/creator-camo.webp', 1200],
  ['my photos/IMG_1298.jpg', 'personal/creator-mic.webp', 1100],
  // Flux Campus
  ['Flux campus/IMG_8955.png', 'flux-campus/logo.webp', 1024],
  // Lumo
  ['Lumoo/720FAD09-442C-4A46-87CD-809BA42001AB.png', 'lumo/promo-three-things.webp', 864],
  ['Lumoo/9C162659-26DF-4C34-8BF2-AED6F857674C.png', 'lumo/promo-shop-sell.webp', 864],
  ['Lumoo/D00C77FF-321B-4F34-9704-64C211610461.png', 'lumo/promo-web-app.webp', 941],
  ['Lumoo/F615B172-0A64-44D4-A1F4-4BB83415CE89.png', 'lumo/promo-marketplace.webp', 864],

  // ── Downloaded from your own sites (assets/downloaded) ──
  // Previous portfolio — jtcontrolla.github.io/Portfolio
  // Screenshots of live projects (captured from the deployed sites)
  ['downloaded/portfolio/coca-cola-cinematic.png', 'projects/coca-cola.webp', 1440],
  ['downloaded/portfolio/evergrove.png', 'projects/evergrove.webp', 1440],
  ['downloaded/portfolio/clarity-firm.webp', 'projects/clarity-firm.webp', 1600],
  ['downloaded/portfolio/tomi-juice.png', 'projects/tomi-juice.webp', 1440],
  ['downloaded/portfolio/vital-decor.png', 'projects/vital-decor.webp', 1440],
  ['downloaded/portfolio/lumora-dental.png', 'projects/lumora-dental.webp', 1440],
  ['downloaded/portfolio/bulwark.png', 'projects/bulwark.webp', 1440],
  ['downloaded/portfolio/dento.png', 'projects/dento.webp', 1440],
  ['downloaded/portfolio/Italian.jpg', 'projects/restaurant-italian.webp', 1440],
  ['downloaded/portfolio/Dominos.png', 'projects/dominos.webp', 1400],
  ['downloaded/portfolio/Case Study orbit.jpeg', 'projects/orbitrides.webp', 1440],
  ['downloaded/portfolio/CoverSylo.png', 'projects/sylo.webp', 1600],
  ['downloaded/portfolio/workoo.png', 'projects/workoo.webp', 1500],
  ['downloaded/portfolio/banner.png', 'projects/leagly.webp', 1500],
  ['downloaded/portfolio/background2 1.png', 'projects/nurturehope.webp', 1430],
  ['downloaded/portfolio/SOTERIA EYE CLINIC.png', 'projects/soteria-redesign.webp', 1466],
  ['downloaded/portfolio/dash.png', 'projects/dashboard-ui.webp', 1240],
  ['downloaded/portfolio/Banner Careermap.png', 'projects/careermap.webp', 1430],
  ['downloaded/portfolio/It-Next.png', 'projects/it-next.webp', 1500],
  ['downloaded/portfolio/Chip Banner Coding.png', 'projects/chip-website.webp', 1440],
  ['downloaded/portfolio/Chip Banner UIUX.png', 'projects/chip-landing.webp', 1440],
  ['downloaded/portfolio/Ziko.png', 'projects/ziko.webp', 1500],
  ['downloaded/portfolio/Nomi.png', 'projects/nomi.webp', 1500],
  ['downloaded/portfolio/Fitclub.png', 'projects/fitclub.webp', 1500],
  ['downloaded/portfolio/Nike.png', 'projects/nike.webp', 1440],
  ['downloaded/portfolio/Case Study Banner.png', 'projects/affinity.webp', 1440],
  ['downloaded/portfolio/Banner GScon.png', 'projects/gscon.webp', 1430],
  ['downloaded/portfolio/soteria.png', 'projects/soteria-website.webp', 1600],
  ['downloaded/portfolio/Banner ViVA.png', 'projects/vivadecor.webp', 1600],
  ['downloaded/portfolio/Banner Dwello.png', 'projects/dwello.webp', 1430],
  // Flux Creative Technologies — fluxcreativetech.com
  ['downloaded/flux-creative/fluxlogo-BCmfF_Oj.png', 'flux-creative/logo.webp', 252],
  ['downloaded/flux-creative/CEO-CRwcvwxb.jpg', 'flux-creative/founder.webp', 1144],
  ['downloaded/flux-creative/Nairo-DcwIlJte.png', 'flux-creative/work-nairo.webp', 1600],
  ['downloaded/flux-creative/Urbankey-BghWXugp.png', 'flux-creative/work-urbankey.webp', 1600],
  ['downloaded/flux-creative/HOMY-JcbA2N4b.png', 'flux-creative/work-homy.webp', 1600],
  ['downloaded/flux-creative/Travel-DkY1lJ1a.webp', 'flux-creative/work-travelpride.webp', 1600],
  // Flux Campus — fluxcampus.org
  ['downloaded/flux-campus/fluxcampuslogo.png', 'flux-campus/logo-mark.webp', 575],
  ['downloaded/flux-campus/Flux2.png', 'flux-campus/cohort.webp', 1536],
  ['downloaded/flux-campus/fluxBanner.png', 'flux-campus/banner.webp', 1774],
  ['downloaded/flux-campus/Homepage3.png', 'flux-campus/student.webp', 1218],
  ['downloaded/flux-campus/web-development.jpg', 'flux-campus/course-web-development.webp', 1200],
  ['downloaded/flux-campus/ui-ux-design.jpg', 'flux-campus/course-ui-ux-design.webp', 1200],
  ['downloaded/flux-campus/ai-and-automation.jpg', 'flux-campus/course-ai-automation.webp', 1200],
  ['downloaded/flux-campus/social-media-management.jpg', 'flux-campus/course-social-media.webp', 1200],
  ['downloaded/flux-campus/cybersecurity.jpg', 'flux-campus/course-cybersecurity.webp', 1200],
  ['downloaded/flux-campus/product-design.jpg', 'flux-campus/course-product-design.webp', 1200],
  // Lumo — lumo.com.ng
  ['downloaded/lumo/lumologo.png', 'lumo/logo.webp', 600],
  ['downloaded/lumo/lumo-marketplace-screen.jpeg', 'lumo/app-marketplace.webp', 499],
  ['downloaded/lumo/lumo19.jpeg', 'lumo/app-home.webp', 499],
];

// Thumbnails cropped from the supplied social-profile screenshots (real published content).
// Coordinates are in the original screenshot pixel space.
const COL = [0, 415, 830];
const TILE_W = 412;
const CROPS = [
  ['Digital Creator/IMG_1520.jpg', 'content/ai-accelerates.webp', COL[0], 1103, 470],
  ['Digital Creator/IMG_1520.jpg', 'content/entrepreneur-becoming.webp', COL[2], 1103, 470],
  ['Digital Creator/IMG_1520.jpg', 'content/sites-pt1.webp', COL[0], 1656, 470],
  ['Digital Creator/IMG_1520.jpg', 'content/idea-to-action.webp', COL[1], 1656, 470],
  ['Digital Creator/IMG_1520.jpg', 'content/design-libraries.webp', COL[2], 1656, 470],
  ['Digital Creator/IMG_1519.jpg', 'content/sites-pt2.webp', COL[2], 1700, 520],
];

async function ensure(p) {
  await fs.mkdir(path.dirname(p), { recursive: true });
}

async function cutout() {
  // Removes the plain white studio background from the portrait using an edge flood-fill,
  // so near-white pixels inside the subject (teeth, jewellery highlights) are preserved.
  const src = path.join(SRC, 'my photos/IMG_9041.png');
  const { data, info } = await sharp(src).rotate().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const isBg = (i) => {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
    return mn > 214 && mx - mn < 28;
  };
  const bg = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || !isBg(i)) continue;
    bg[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  // Erode the subject by 2px to remove the white fringe.
  let mask = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) mask[i] = bg[i] ? 0 : 255;
  for (let pass = 0; pass < 2; pass++) {
    const next = new Uint8Array(mask);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (mask[i] && (!mask[i - 1] || !mask[i + 1] || !mask[i - w] || !mask[i + w])) next[i] = 0;
      }
    }
    mask = next;
  }
  const soft = await sharp(Buffer.from(mask), { raw: { width: w, height: h, channels: 1 } }).blur(1.1).extractChannel(0).raw().toBuffer();
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    rgba[i * 4] = data[i * 3];
    rgba[i * 4 + 1] = data[i * 3 + 1];
    rgba[i * 4 + 2] = data[i * 3 + 2];
    rgba[i * 4 + 3] = soft[i];
  }
  const out = path.join(OUT, 'personal/portrait-cutout.webp');
  await ensure(out);
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(out);
  console.log('✓ personal/portrait-cutout.webp');
}

async function run() {
  for (const [src, out, max] of MAP) {
    const dest = path.join(OUT, out);
    await ensure(dest);
    await sharp(path.join(SRC, src)).rotate().resize({ width: max, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest);
    console.log('✓', out);
  }
  for (const [src, out, left, top, height] of CROPS) {
    const dest = path.join(OUT, out);
    await ensure(dest);
    await sharp(path.join(SRC, src)).extract({ left, top, width: TILE_W, height }).webp({ quality: 82 }).toFile(dest);
    console.log('✓', out);
  }
  await cutout();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
