// Tools = what I use to execute the work. (Skills live in data/skills.js.)
// Icons come from Simple Icons (official brand marks, CC0). Brands that Simple Icons does not
// ship (Adobe apps, Canva, ChatGPT, CapCut) render as name-only chips — to add an official
// logo, drop the SVG into /public/icons and set `iconSrc: '/icons/<file>.svg'`.
// Remove any tool you don't actually use; nothing else needs to change.
import {
  siHtml5, siCss, siJavascript, siReact, siNextdotjs, siNodedotjs, siExpress, siTailwindcss, siGit, siGithub,
  siVite, siFirebase, siSupabase, siMongodb, siPostgresql, siThreedotjs, siFigma, siFramer, siClaude,
  siGooglegemini, siCursor, siGithubcopilot, siObsstudio, siGsap, siVercel,
} from 'simple-icons';

const t = (name, icon) => ({ name, path: icon?.path ?? null, hex: icon ? `#${icon.hex}` : null });

export const toolGroups = [
  {
    id: 'engineering',
    title: 'Software development',
    tools: [
      t('HTML5', siHtml5), t('CSS', siCss), t('JavaScript', siJavascript), t('React', siReact), t('Next.js', siNextdotjs),
      t('Node.js', siNodedotjs), t('Express', siExpress), t('Tailwind CSS', siTailwindcss), t('Git', siGit), t('GitHub', siGithub),
      t('Vite', siVite), t('Firebase', siFirebase), t('Supabase', siSupabase), t('MongoDB', siMongodb),
      t('PostgreSQL', siPostgresql), t('Three.js', siThreedotjs), t('GSAP', siGsap), t('Vercel', siVercel), t('REST APIs'),
    ],
  },
  {
    id: 'design',
    title: 'Product & graphic design',
    tools: [t('Figma', siFigma), t('Framer', siFramer), t('Photoshop'), t('Illustrator'), t('After Effects'), t('Premiere Pro'), t('Canva')],
  },
  {
    id: 'ai',
    title: 'AI & creative automation',
    tools: [t('Claude', siClaude), t('Gemini', siGooglegemini), t('Cursor', siCursor), t('GitHub Copilot', siGithubcopilot), t('ChatGPT')],
  },
  {
    id: 'content',
    title: 'Content creation',
    tools: [t('CapCut'), t('Premiere Pro'), t('After Effects'), t('OBS Studio', siObsstudio)],
  },
];
