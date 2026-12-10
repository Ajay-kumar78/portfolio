export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TechItem {
  name: string;
  category: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Ajay Kumar',
  brand: 'Ajay Kumar',
  title: 'Full Stack Developer',
  role: 'Premium Digital Agency',
  email: 'akswami9521@gmail.com',
  phone: '+91 9216594325',
  phoneHref: 'tel:+919216594325',
  whatsappHref: 'https://wa.me/919216594325',
  location: 'Rawatsar, Rajasthan, India',
  introduction: [
    "I'm Ajay Kumar, a freelance Full Stack Developer passionate about building modern websites, web applications, custom web pages, and automation solutions.",
    'I focus on creating responsive, user-friendly, and scalable digital experiences that help businesses bring their ideas to life.',
  ],
  footerBio:
    'Building modern websites, powerful applications and smart digital solutions that help businesses grow.',
  socials: {
    github: {
      username: 'ajay-kumar78',
      url: 'https://github.com/ajay-kumar78',
    },
    instagram: {
      username: 'lurevo.tech',
      url: 'https://instagram.com/lurevo.tech',
    },
    linkedin: {
      // Configure your LinkedIn profile URL here when ready (e.g., 'https://linkedin.com/in/your-handle')
      url: '',
    },
  },
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'testimonials', label: 'Testimonials', href: '#testimonials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TECH_STACK: readonly TechItem[] = [
  { name: 'JavaScript', category: 'Language' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'Node.js', category: 'Runtime' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'MySQL', category: 'Database' },
  { name: 'HTML5', category: 'Markup' },
  { name: 'CSS3', category: 'Styling' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Git', category: 'Version Control' },
  { name: 'GitHub', category: 'Collaboration' },
];

export const ABOUT_HIGHLIGHTS: readonly {
  title: string;
  summary: string;
}[] = [
  {
    title: 'Full Stack Web Development',
    summary:
      'End-to-end architecture pairing clean frontend interfaces with resilient server-side APIs and databases.',
  },
  {
    title: 'Custom Website Design',
    summary:
      'Tailored layouts and clear visual hierarchy crafted to communicate credibility and drive visitor action.',
  },
  {
    title: 'Web Application Development',
    summary:
      'Interactive dashboards, customer portals, and business tools engineered for speed and long-term maintainability.',
  },
  {
    title: 'Business & Workflow Automation',
    summary:
      'Streamlined integrations and automated pipelines that eliminate repetitive manual tasks across your tools.',
  },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'Understanding your requirements, goals, audience and project vision.',
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'Planning the right technology, functionality and development approach.',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Creating modern, user-friendly and visually appealing interfaces.',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Building scalable, responsive and high-performance digital solutions.',
  },
  {
    number: '05',
    title: 'Testing',
    description:
      'Checking functionality, responsiveness, performance and overall quality.',
  },
  {
    number: '06',
    title: 'Launch',
    description: 'Deploying the final product and helping you get started.',
  },
];

export const CONTACT_SERVICES: readonly string[] = [
  'Web Development',
  'AI Agent Automation',
  'n8n Automation',
  'UI/UX Design',
  'E-Commerce',
  'Mobile Apps',
];
