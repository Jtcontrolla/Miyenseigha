import { assets } from './assets';

// Founder story chapters. The arc follows the outline you provided; the copy is written
// without invented dates, schools, clients or numbers. Fill in `detail` (and `year` if you
// want dates shown) with your own specifics — both are hidden while null.

export const story = [
  {
    id: 'spark',
    title: 'Drawn to making things',
    text: 'It started with creativity — art, design, the pull to make something exist that didn’t before. Technology turned out to be the most powerful medium for it.',
    detail: null, // TODO: an early memory or turning point
    year: null,
    image: assets.personal.outdoor,
  },
  {
    id: 'learning',
    title: 'Learning the craft',
    text: 'Then came the academic and technical grind: learning to code, learning to design, and learning how the two shape each other.',
    detail: null, // TODO: school / course of study / how you learned
    year: null,
    image: assets.personal.workspaceDesign,
  },
  {
    id: 'freelance',
    title: 'Building independently',
    text: 'Freelancing taught the rest — working with clients, shipping under pressure, and owning the whole outcome, not just the code.',
    detail: null,
    year: null,
    image: assets.personal.workspaceFocus,
  },
  {
    id: 'realisation',
    title: 'Wanting to build more than projects',
    text: 'At some point one-off projects stopped being enough. The goal shifted from building things for people to building something that could outlast any single job.',
    detail: null,
    year: null,
    image: assets.personal.workspaceNight,
  },
  {
    id: 'flux',
    title: 'Flux',
    text: 'That idea became Flux — Flux Creative Technologies to build products, and Flux Campus to train the people who build them.',
    detail: null,
    year: null,
    image: assets.personal.workspaceNotes,
  },
  {
    id: 'founder',
    title: 'Becoming a founder',
    text: 'Entrepreneurship changed the job description: hiring, selling, deciding, teaching. And co-founding Lumo, a marketplace for students.',
    detail: null,
    year: null,
    image: assets.personal.creatorThinking,
  },
  {
    id: 'ahead',
    title: 'Creating opportunities',
    text: 'The ambition now is bigger than any one product: build technology businesses that create real opportunities for other people.',
    detail: null,
    year: null,
    image: assets.personal.seaside,
  },
];
