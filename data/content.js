// Content creation — thumbnails cropped from the supplied TikTok / Instagram profile
// screenshots, with the on-screen text transcribed as titles.
// TODO: add direct post URLs (`url`) to link each video individually.

// Latest posts — the homepage “Notes from the desk”, newest first. Covers are captured from the
// TikTok profile (@miyenseigha) and saved in /public/assets/content.
// To add one: drop a portrait cover in /public/assets/content and add an entry at the top.
// `platform` can be any network (TikTok, Instagram, X, LinkedIn…); it's shown on the card.
export const profiles = [
  { label: 'TikTok', url: 'https://www.tiktok.com/@miyenseigha' },
  { label: 'Instagram', url: 'https://www.instagram.com/miyenseigha/' },
];

const tiktok = (id, caption) => ({
  id,
  platform: 'TikTok',
  url: `https://www.tiktok.com/@miyenseigha/video/${id}`,
  cover: `/assets/content/tiktok-${id}.webp`,
  caption,
});

export const latestPosts = [
  tiktok('7715237470413081863', 'Built this for a client. $2,300 well spent? Drop your business website ideas in the comments.'),
  tiktok('7715004920792894728', 'Using AI to build software doesn’t mean skipping the fundamentals — five documents that make vibe-coding projects structured and professional.'),
  tiktok('7714864262816075015', 'We don’t fold. We build.'),
  tiktok('7714630111311449362', 'Relying solely on traditional graphic design is becoming a major career risk. My advice to fellow designers.'),
  tiktok('7714473668906372359', 'Designed and built with Claude Opus 5.5, Higgsfield and GetLayer — a premium, interactive web experience.'),
  tiktok('7714238664095878407', 'Technology keeps evolving, and so do the threats. Cybersecurity is one field worth paying attention to.'),
];

export const contentPieces = [
  { id: 'sites-pt1', title: '5 Cool Sites for UI/UX Designers & Vibe Coders — Part 1', kind: 'Design & development', src: '/assets/content/sites-pt1.webp', url: null },
  { id: 'ai-accelerates', title: 'AI can accelerate design and development. It can also accelerate bad decisions.', kind: 'Technology commentary', src: '/assets/content/ai-accelerates.webp', url: null },
  { id: 'entrepreneur', title: 'The person you have to become is harder to build than the business itself.', kind: 'Founder content', src: '/assets/content/entrepreneur-becoming.webp', url: null },
  { id: 'idea-action', title: 'The greatest skill you can develop is decreasing the time between idea and action.', kind: 'Personal insight', src: '/assets/content/idea-to-action.webp', url: null },
  { id: 'libraries', title: 'Design libraries worth bookmarking', kind: 'Design & development', src: '/assets/content/design-libraries.webp', url: null },
  { id: 'sites-pt2', title: '5 Cool Sites for UI/UX Designers & Vibe Coders — Part 2', kind: 'Design & development', src: '/assets/content/sites-pt2.webp', url: null },
];
