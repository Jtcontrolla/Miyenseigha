// Skills = what I can do. (Tools live separately in data/tools.js.)
// No ratings or percentages, by design.
// Optional per-skill `tier`: 'core' | 'working' | 'exploring'. Leave unset until you decide —
// tiers are only rendered when set, so nothing over-claims by default.

export const skillGroups = [
  {
    id: 'engineering',
    title: 'Software Engineering & Development',
    summary: 'Building working software across the stack.',
    accent: '#3b6cff',
    skills: [
      'Software Engineering', 'Software Development', 'Full-Stack Development', 'Frontend Development',
      'Backend Development', 'Web Development', 'Web Application Development', 'Custom Software Development',
      'Responsive Web Design', 'API Integration', 'Database Integration', 'Software Architecture Fundamentals',
      'React Development', 'Next.js Development', 'JavaScript Programming', 'Creative Coding', 'Vibe Coding (Hybrid Coding)',
    ],
  },
  {
    id: 'product',
    title: 'Product Design & Management',
    summary: 'Deciding what to build, and making it clear to use.',
    accent: '#7b5cff',
    skills: [
      'Product Design', 'UI/UX Design', 'User Interface Design', 'User Experience Design', 'Product Thinking',
      'Design Systems', 'Wireframing', 'Prototyping', 'User Research', 'Interaction Design', 'Visual Design',
      'Graphic Design', 'Branding & Identity Design', 'Product Management', 'Product Strategy', 'Digital Product Development',
    ],
  },
  {
    id: 'security',
    title: 'Cybersecurity & Security Research',
    summary: 'Areas of knowledge and practice — not certifications.',
    accent: '#2fbf71',
    skills: [
      'Cybersecurity Analysis', 'Security Awareness', 'Ethical Hacking', 'Penetration Testing Fundamentals',
      'Web Application Security', 'Vulnerability Assessment', 'Security Research', 'Secure Software Development',
      'Security Best Practices', 'Social Engineering Awareness', 'Application Security',
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence & AI Development',
    summary: 'Using AI as a practical tool for design, development and productivity.',
    accent: '#d946c3',
    skills: [
      'AI-Assisted Software Development', 'AI-Assisted Design', 'Prompt Engineering', 'AI Tool Integration',
      'AI Application Development', 'AI Workflow Automation', 'AI Automation', 'Generative AI',
      'AI-Powered Product Development', 'LLM Integration', 'AI-Assisted Prototyping', 'AI-Driven Productivity Workflows',
      'AI Tool Evaluation', 'Human–AI Collaboration',
    ],
  },
  {
    id: 'ai-engineering',
    title: 'AI Engineering & Vibe Coding',
    summary: 'Integrating models into real products — with engineering discipline.',
    accent: '#a78bfa',
    skills: [
      'AI Engineering', 'AI-Assisted Engineering', 'AI-Powered Development', 'Vibe Coding (Hybrid Coding)',
      'AI Coding Workflows', 'Prompt-to-Product Development', 'AI API Integration', 'LLM-Powered Applications',
      'Rapid Prototyping', 'AI-Assisted Debugging',
    ],
  },
  {
    id: 'content',
    title: 'Content Creation & Digital Media',
    summary: 'Teaching and storytelling through short-form video.',
    accent: '#f0b429',
    skills: [
      'Digital Content Creation', 'Video Editing', 'Educational Content Development', 'Technology Content Creation',
      'Personal Branding', 'Social Media Content Strategy', 'Visual Storytelling', 'Creative Direction',
      'Content Planning', 'Digital Communication',
    ],
  },
  {
    id: 'education',
    title: 'Education, Mentorship & Training',
    summary: 'Helping people go from curious to capable.',
    accent: '#38bdf8',
    skills: [
      'Technical Mentorship', 'Technology Education', 'Software Development Instruction', 'Product Design Instruction',
      'Training & Facilitation', 'Knowledge Sharing', 'Curriculum Development', 'Student Mentorship',
      'Technical Guidance', 'Learning Experience Development',
    ],
  },
  {
    id: 'business',
    title: 'Business & Entrepreneurship',
    summary: 'Turning products into companies.',
    accent: '#e0603f',
    skills: [
      'Entrepreneurship', 'Startup Building', 'Business Development', 'Product Strategy', 'Creative Problem-Solving',
      'Digital Business Strategy', 'Team Collaboration', 'Project Management', 'Innovation', 'Strategic Thinking',
      'Client Communication', 'Product Thinking',
    ],
  },
  {
    id: 'professional',
    title: 'Professional & Interpersonal',
    summary: 'How the work actually gets done.',
    accent: '#edebe6',
    skills: [
      'Communication', 'Critical Thinking', 'Analytical Thinking', 'Problem-Solving', 'Leadership', 'Collaboration',
      'Adaptability', 'Research', 'Creative Thinking', 'Decision-Making', 'Time Management', 'Continuous Learning',
      'Strategic Planning',
    ],
  },
];
