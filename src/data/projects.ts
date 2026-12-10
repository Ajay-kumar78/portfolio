import type {
  ProjectCategory,
  ProjectFilterCategory,
} from '../utils/portfolio';

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  image: string;
  description: string;
  techStack: string[];
  category: ProjectCategory;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export const PROJECT_CATEGORIES: readonly ProjectFilterCategory[] = [
  'All',
  'Web Development',
  'Web Applications',
  'Automation',
  'UI/UX Design',
];

export const projects: ProjectItem[] = [
  {
    id: 'technova-commerce',
    name: 'TechNova Commerce',
    tagline: 'Modern full-stack e-commerce storefront',
    image: '/src/assets/images/project_shoppulse_ui_1796871225432.jpg',
    description:
      'High-converting electronics storefront with real-time product search, cart state persistence, and streamlined checkout architecture.',
    techStack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    category: 'Web Development',
    githubUrl: 'https://github.com/ajay-kumar78',
  },
  {
    id: 'nexus-analytics-saas',
    name: 'Nexus Analytics',
    tagline: 'Real-time SaaS revenue & metrics workspace',
    image: '/src/assets/images/project_fintrack_ui_1796871226175.jpg',
    description:
      'Full-stack revenue tracking and subscription intelligence workspace featuring interactive KPI charts, cohort tables, and role-based access.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    category: 'Web Applications',
    githubUrl: 'https://github.com/ajay-kumar78',
  },
  {
    id: 'smart-restaurant-qr',
    name: 'Smart QR Ordering',
    tagline: 'Contactless restaurant menu & live order system',
    image: '/src/assets/images/project_dineqr_ui_1796871225163.jpg',
    description:
      'Contactless table ordering web application with category filtering, live kitchen status tracking, and instant bill summary updates.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB'],
    category: 'Web Applications',
    githubUrl: 'https://github.com/ajay-kumar78',
  },
  {
    id: 'flowautomate-pipeline',
    name: 'FlowAutomate Engine',
    tagline: 'Automated lead capture & CRM workflow platform',
    image: '/src/assets/images/project_flowsync_ui_1796871226198.jpg',
    description:
      'Visual workflow automation platform connecting incoming webhooks, CRM record synchronization, and instant automated client onboarding emails.',
    techStack: ['Node.js', 'TypeScript', 'REST APIs', 'MySQL'],
    category: 'Automation',
    githubUrl: 'https://github.com/ajay-kumar78',
  },
  {
    id: 'carepoint-clinic-ui',
    name: 'CarePoint Booking',
    tagline: 'Responsive clinic scheduling & patient portal UI',
    image: '/src/assets/images/project_aurahealth_ui_1796871226320.jpg',
    description:
      'Clean responsive patient booking interface with doctor slot availability calendars, visit-type toggles, and instant booking summary confirmation.',
    techStack: ['UI/UX Design', 'React.js', 'Tailwind CSS'],
    category: 'UI/UX Design',
    githubUrl: 'https://github.com/ajay-kumar78',
  },
  {
    id: 'architech-studio-web',
    name: 'Archi.Tech Studio',
    tagline: 'Minimalist architecture & agency showcase site',
    image: '/src/assets/images/project_buildcraft_ui_1796871227514.jpg',
    description:
      'Editorial dark-mode studio showcase crafted with structured grid geometry, bold typography, and fast responsive performance across devices.',
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS'],
    category: 'Web Development',
    githubUrl: 'https://github.com/ajay-kumar78',
  },
];
