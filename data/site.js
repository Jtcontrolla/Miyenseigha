// Personal profile, navigation, socials and contact details.
// Facts below come from the supplied social-profile screenshots.
// Anything marked TODO still needs to be supplied — it is hidden on the site until it is.

export const profile = {
  brand: 'MIYENSEIGHA',
  name: 'Timothy Miyenseigha',
  alias: 'Jtcontrolla',
  location: 'Lagos, Nigeria',
  roles: ['Founder', 'Product Designer', 'Software Engineer', 'Creative Technologist', 'Tech Educator', 'Mentor', 'Content Creator'],
  headline: 'Designing. Engineering. Building what’s next.',
  intro:
    'I’m a multidisciplinary creative and technology professional. I design and build digital products, start companies, and teach people to do the same.',
  // CV (PDF) — currently the one linked from the previous portfolio. Replace with a newer file anytime.
  cvUrl: 'https://jtcontrolla.github.io/Portfolio/images/Timothy-Jacob%20Miyenseigha%20CV.pdf',
  // Taken from the published bios: “Building Technology, Transforming Minds”.
  motto: 'Building technology. Transforming minds.',
  bio: [
    'I work where design, engineering and business meet. On a given week that means shaping a product interface, writing the code behind it, thinking through how it makes money, and recording what I learned for the people coming up behind me.',
    'I founded Flux Creative Technologies to build digital products for businesses, started Flux Campus to train the next set of builders, and co-founded Lumo, a campus marketplace built for students, by students.',
  ],
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Founder', href: '/founder' },
  { label: 'My Courses', href: '/courses' },
];

export const hireLink = { label: 'Hire Me', href: '/hire' };

// url: null hides the link until it is filled in.
export const socials = [
  { id: 'instagram', label: 'Instagram', handle: '@miyenseigha', url: 'https://www.instagram.com/miyenseigha' },
  { id: 'tiktok', label: 'TikTok', handle: '@miyenseigha', url: 'https://www.tiktok.com/@miyenseigha' },
  { id: 'x', label: 'X', handle: '@miyenseigha', url: 'https://x.com/miyenseigha' },
  // From the previous portfolio (jtcontrolla.github.io/Portfolio)
  { id: 'linkedin', label: 'LinkedIn', handle: '', url: 'https://www.linkedin.com/in/miyenseigha-timothy-jacob-634620215' },
  { id: 'facebook', label: 'Facebook', handle: 'Timothy Miyenseigha', url: 'https://www.facebook.com/share/68YVZmGRkZPXmR96/' },
  { id: 'github', label: 'GitHub', handle: 'Jtcontrolla', url: 'https://github.com/Jtcontrolla' },
  { id: 'behance', label: 'Behance', handle: 'timothymarvell2', url: 'https://www.behance.net/timothymarvell2' },
  { id: 'dribbble', label: 'Dribbble', handle: 'jtcoontrolla', url: 'https://dribbble.com/jtcoontrolla' },
];

export const contact = {
  email: 'miyenseighatimothyjacob@gmail.com', // confirmed on the previous portfolio
  // Phone listed on the previous portfolio — used for WhatsApp. Change if WhatsApp is on another number.
  whatsapp: '2348160336224',
};

export const activeSocials = socials.filter((s) => s.url);

export const whatsappLink = (text = '') =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}` : null;
