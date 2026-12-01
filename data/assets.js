// Central asset map. Every image used on the site is referenced from here,
// so swapping a photo means changing one path. Optimized copies live in
// /public/assets and are generated from the untouched originals in /assets
// by `npm run assets` (see scripts/optimize-assets.mjs and docs/ASSET-MAP.md).

export const assets = {
  personal: {
    cutout: { src: '/assets/personal/portrait-cutout.webp', w: 1400, h: 1168, alt: 'Timothy Miyenseigha smiling, studio portrait' },
    studio: { src: '/assets/personal/portrait-studio.webp', w: 1600, h: 1600, alt: 'Timothy Miyenseigha, studio portrait on a warm background' },
    seaside: { src: '/assets/personal/portrait-seaside.webp', w: 1400, h: 1120, alt: 'Timothy Miyenseigha smiling by the sea' },
    outdoor: { src: '/assets/personal/portrait-outdoor.webp', w: 1100, h: 1956, alt: 'Timothy Miyenseigha outdoors in a cap and tinted glasses' },
    workspaceGreen: { src: '/assets/personal/workspace-green.webp', w: 1086, h: 1290, alt: 'Timothy at his desk holding a Rubik’s cube under green light' },
    workspaceFocus: { src: '/assets/personal/workspace-focus.webp', w: 1086, h: 1281, alt: 'Timothy working at his desk, two screens and studio headphones' },
    workspaceReach: { src: '/assets/personal/workspace-reach.webp', w: 944, h: 1667, alt: 'Timothy reaching for his monitor under pink light' },
    workspaceNotes: { src: '/assets/personal/workspace-notes.webp', w: 1052, h: 1494, alt: 'Timothy reviewing notes at his desk under red light' },
    workspaceNight: { src: '/assets/personal/workspace-night.webp', w: 1100, h: 1956, alt: 'Timothy working late in a dim studio' },
    workspaceDesign: { src: '/assets/personal/workspace-design.webp', w: 1082, h: 1453, alt: 'Timothy studying a design inspiration site on his monitor' },
    workspaceMagenta: { src: '/assets/personal/workspace-magenta.webp', w: 1200, h: 1318, alt: 'Timothy at his workstation under magenta light' },
    creatorThinking: { src: '/assets/personal/creator-thinking.webp', w: 1200, h: 1495, alt: 'Timothy thinking on camera in his studio' },
    creatorCamo: { src: '/assets/personal/creator-camo.webp', w: 1200, h: 1528, alt: 'Timothy in a camo cap filming in his studio' },
    creatorMic: { src: '/assets/personal/creator-mic.webp', w: 1084, h: 1451, alt: 'Timothy setting up a microphone for recording' },
  },
  fluxCampus: {
    logo: { src: '/assets/flux-campus/logo.webp', w: 1024, h: 1024, alt: 'Flux Campus logo' },
    // From fluxcampus.org
    mark: { src: '/assets/flux-campus/logo-mark.webp', w: 575, h: 440, alt: 'Flux Campus logo mark' },
    cohort: { src: '/assets/flux-campus/cohort.webp', w: 1536, h: 1024, alt: 'Flux Campus students learning together' },
    banner: { src: '/assets/flux-campus/banner.webp', w: 1774, h: 887, alt: 'Flux Campus learners in a group session' },
    student: { src: '/assets/flux-campus/student.webp', w: 1218, h: 1024, alt: 'Flux Campus student studying on a laptop' },
  },
  fluxCreative: {
    // From fluxcreativetech.com
    logo: { src: '/assets/flux-creative/logo.webp', w: 252, h: 283, alt: 'Flux Creative Technologies logo' },
    founder: { src: '/assets/flux-creative/founder.webp', w: 1144, h: 1167, alt: 'Timothy Miyenseigha, founder and CEO of Flux Creative Technologies' },
    images: [
      { src: '/assets/flux-creative/work-nairo.webp', w: 1600, h: 1153, alt: 'Nairo dashboard — built by Flux Creative' },
      { src: '/assets/flux-creative/work-urbankey.webp', w: 1600, h: 1153, alt: 'UrbanKey real-estate platform — built by Flux Creative' },
      { src: '/assets/flux-creative/work-homy.webp', w: 1600, h: 1304, alt: 'HOMY hotel management SaaS — built by Flux Creative' },
      { src: '/assets/flux-creative/work-travelpride.webp', w: 1600, h: 1167, alt: 'TravelPride website and app — built by Flux Creative' },
    ],
  },
  lumo: {
    logo: { src: '/assets/lumo/logo.webp', w: 600, h: 600, alt: 'Lumo logo' },
    appHome: { src: '/assets/lumo/app-home.webp', w: 499, h: 1080, alt: 'Lumo app home screen' },
    appMarketplace: { src: '/assets/lumo/app-marketplace.webp', w: 499, h: 1080, alt: 'Lumo marketplace screen' },
    threeThings: { src: '/assets/lumo/promo-three-things.webp', w: 864, h: 1821, alt: 'Lumo — three things you can do with Lumo' },
    shopSell: { src: '/assets/lumo/promo-shop-sell.webp', w: 864, h: 1821, alt: 'Lumo — shop and sell within campus' },
    webApp: { src: '/assets/lumo/promo-web-app.webp', w: 941, h: 1672, alt: 'Lumo — explore the Lumo web app' },
    marketplace: { src: '/assets/lumo/promo-marketplace.webp', w: 864, h: 1821, alt: 'Lumo — more than just a marketplace' },
  },
};
