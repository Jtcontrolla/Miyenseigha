import { assets } from './assets';

// “What I do” — homepage capability index. `category` links to the matching /portfolio filter.
export const disciplines = [
  {
    id: 'engineering',
    title: 'Software Engineering',
    text: 'Websites, web applications and custom software, built to be fast, maintainable and ready for real users.',
    category: 'software',
    image: assets.personal.workspaceFocus,
    accent: '#3b6cff',
  },
  {
    id: 'product',
    title: 'Product Design',
    text: 'UI/UX, design systems and brand identity — the thinking that decides what gets built and how it feels to use.',
    category: 'design',
    image: assets.personal.workspaceDesign,
    accent: '#7b5cff',
  },
  {
    id: 'creative-tech',
    title: 'Creative Technology',
    text: 'Interactive, 3D and AI-assisted experiences that sit between design and engineering.',
    category: 'experiments',
    image: assets.personal.workspaceMagenta,
    accent: '#d946c3',
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    text: 'Founder of Flux Creative Technologies and Flux Campus, co-founder of Lumo.',
    category: null,
    href: '/founder',
    image: assets.personal.workspaceNotes,
    accent: '#e0603f',
  },
  {
    id: 'education',
    title: 'Tech Education & Mentorship',
    text: 'Practical training in software development, product design and AI for people starting out in tech.',
    category: 'mentorship',
    image: assets.personal.workspaceGreen,
    accent: '#2fbf71',
  },
  {
    id: 'content',
    title: 'Content Creation',
    text: 'Short-form videos on design, development, AI and the reality of building a company.',
    category: 'content',
    image: assets.personal.creatorMic,
    accent: '#f0b429',
  },
];

// Hire Me — the four service tracks. `value` is what the form submits.
export const hireServices = [
  {
    value: 'design-product',
    title: 'Design & Product Development',
    text: 'Product strategy, UI/UX, design systems and brand identity — from first sketch to a tested prototype.',
  },
  {
    value: 'engineering',
    title: 'Website & Custom Software',
    text: 'Marketing sites, web apps, dashboards and internal tools, engineered and shipped.',
  },
  {
    value: 'content',
    title: 'Content & Creative Collaboration',
    text: 'Brand partnerships, educational content and creative direction for tech audiences.',
  },
  {
    value: 'mentorship',
    title: 'Mentorship, Training & Speaking',
    text: 'Workshops, cohort training, one-to-one mentorship and talks on design, engineering and AI.',
  },
];

export const budgets = ['Not sure yet', 'Under ₦500k', '₦500k – ₦2m', '₦2m – ₦5m', 'Above ₦5m', 'International (USD)'];
export const contactMethods = ['Email', 'WhatsApp', 'Phone call'];
