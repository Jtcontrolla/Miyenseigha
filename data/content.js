// Content creation — thumbnails cropped from the supplied TikTok / Instagram profile
// screenshots, with the on-screen text transcribed as titles.
// TODO: add direct post URLs (`url`) to link each video individually.

// Latest Instagram reels — shown on the homepage “Notes from the desk” as official Instagram
// embeds. Newest first. To update: paste the reel's short code (the part after /reel/).
export const instagramProfile = 'https://www.instagram.com/miyenseigha/';
export const reels = ['DggZmdFsnkV', 'DgexrPnuPO_', 'DgcJ4Tzo8IS', 'DgbGZEgoEPG', 'DgZeC8hIBCA', 'DgW6zBJo2E1'].map((code) => ({
  code,
  url: `https://www.instagram.com/reel/${code}/`,
}));

export const contentPieces = [
  { id: 'sites-pt1', title: '5 Cool Sites for UI/UX Designers & Vibe Coders — Part 1', kind: 'Design & development', src: '/assets/content/sites-pt1.webp', url: null },
  { id: 'ai-accelerates', title: 'AI can accelerate design and development. It can also accelerate bad decisions.', kind: 'Technology commentary', src: '/assets/content/ai-accelerates.webp', url: null },
  { id: 'entrepreneur', title: 'The person you have to become is harder to build than the business itself.', kind: 'Founder content', src: '/assets/content/entrepreneur-becoming.webp', url: null },
  { id: 'idea-action', title: 'The greatest skill you can develop is decreasing the time between idea and action.', kind: 'Personal insight', src: '/assets/content/idea-to-action.webp', url: null },
  { id: 'libraries', title: 'Design libraries worth bookmarking', kind: 'Design & development', src: '/assets/content/design-libraries.webp', url: null },
  { id: 'sites-pt2', title: '5 Cool Sites for UI/UX Designers & Vibe Coders — Part 2', kind: 'Design & development', src: '/assets/content/sites-pt2.webp', url: null },
];
