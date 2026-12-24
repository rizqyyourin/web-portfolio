// Content for the single-page portfolio. Everything here comes from the owner's CV, LinkedIn,
// Fastwork listing and Threads profile; keep it in sync with those sources.

export const RESUME_URL = '/cv/CV ATS_Ahmad Rizqy Yourin_EN.pdf';
export const GITHUB_URL = 'https://github.com/rizqyyourin';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/rizqyyourin';
export const INSTAGRAM_URL = 'https://www.instagram.com/rizqyyourin';
export const THREADS_URL = 'https://www.threads.net/@rizqyyourin';
export const EMAIL_URL = 'mailto:rizqyyourin6@gmail.com';

export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

export type ExperienceItem = { company: string; role: string; detail: string; period: string; href: string };

// Newest first.
export const experience: ExperienceItem[] = [
  { company: 'Outlier', role: 'AI Training Writer', detail: 'Freelance · Remote', period: 'Nov 2026 – Dec 2026', href: LINKEDIN_URL },
  { company: 'Mercor', role: 'AI Training Writer', detail: 'Freelance · Remote', period: 'Oct 2026 – Nov 2026', href: LINKEDIN_URL },
  { company: 'Freelance', role: 'Fullstack & AI Chatbot Developer', detail: 'Fastwork · business clients', period: 'Aug 2026 – Present', href: '#services' },
  { company: 'Solutif', role: 'Fullstack Developer Intern', detail: 'PT. Solusi Tiga Selaras · MagangHub', period: 'Dec 2025 – Jun 2026', href: RESUME_URL },
  { company: 'Bintang Pelajar', role: 'Fullstack Developer Intern', detail: 'PT. Bintang Pelajar', period: 'Jan 2024 – Feb 2024', href: RESUME_URL },
];

export const internshipCount = experience.filter(item => item.role.includes('Intern')).length;

export type WorkItem = { title: string; kind: string; description: string; url: string; image: string; imageAlt: string; tags: string[] };

// Selected work, in display order. The landings live in the showroom repo, one per subdomain;
// the screenshots are copied from its public/previews.
export const work: WorkItem[] = [
  {
    title: 'Northwind Studio',
    kind: 'Landing page',
    description: 'A friendly landing page for a creative studio in Jakarta, with an interactive brief picker, case studies and live counters.',
    url: 'https://northwind.yourin.my.id',
    image: '/images/work-northwind.webp',
    imageAlt: 'Northwind Studio landing page hero: a wooden table in a bright studio under the headline "Every big idea starts at an empty table."',
    tags: ['Next.js', 'Tailwind', 'Motion'],
  },
  {
    title: 'Halcyon Capital',
    kind: 'Landing page',
    description: 'A quiet, dashboard-first page for a long-term private equity firm: performance chart, portfolio, track record and letters.',
    url: 'https://halcyon.yourin.my.id',
    image: '/images/work-halcyon.webp',
    imageAlt: 'Halcyon Capital landing page hero: a dark green ribbon of light behind the headline "Patient capital, compounded quietly."',
    tags: ['Next.js', 'Tailwind', 'Motion'],
  },
];

export const service = {
  name: 'AI chatbot for your business website.',
  description: "Answers customer questions right on your site, captures leads, and hands the chat over to WhatsApp when it isn't sure.",
  image: '/images/chatbot.webp',
  imageAlt: 'AI chatbot demo answering customer questions on a cafe website',
  video: '9uiaC-mX_tA',
  url: 'https://fastwork.id/user/yourin/chatbot-30934056',
  price: 'Rp850.000',
  originalPrice: 'Rp899.000',
  features: ['Answers 24/7', 'Leads to WhatsApp', '3 revisions', 'Ready in 2–4 days'],
};

// The Threads card cycles through these posts. Threads has no public API without a token, so
// the quotes are kept here and updated by hand when a new post should be featured.
export const threadQuotes = [
  { text: 'Baru explore React Three Fiber, dan ternyata lumayan menarik.', date: 'Sep 12, 2026', url: 'https://www.threads.com/@rizqyyourin/post/DdMA4ZCkx53' },
  { text: 'Gokil GPT-6 Astra.', date: 'Sep 7, 2026', url: 'https://www.threads.com/@rizqyyourin/post/DdAoaSTHR0r' },
  { text: 'Opencode dan Openrouter lagi ada model gratisan unlimited Ox Alpha.', date: 'Aug 22, 2026', url: 'https://www.threads.com/@rizqyyourin/post/DcVVIGpE8QE' },
];

export const marqueeRows = [
  ['Next.js', 'Laravel', 'Go', 'Nuxt.js', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'TypeScript', 'WebSocket', 'React.js', 'Vue.js'],
  ['Node.js', 'CodeIgniter 3', 'MySQL', 'REST API', 'CI/CD', 'Git', 'PHP', 'JavaScript', 'Postman', 'HTML5', 'CSS3', 'Cursor'],
];

export const stackGroups = [
  { title: 'Frontend', items: ['Next.js', 'React', 'Nuxt', 'Vue', 'TypeScript'] },
  { title: 'Backend', items: ['Go', 'Laravel', 'Node.js', 'PHP'] },
  { title: 'Data & DevOps', items: ['PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Kubernetes'] },
];
