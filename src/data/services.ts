export type ServiceIconKey =
  | 'code'
  | 'layout'
  | 'layers'
  | 'workflow'
  | 'server'
  | 'smartphone';

export interface ServiceItem {
  id: string;
  title: string;
  contactOption: string;
  description: string;
  icon: ServiceIconKey;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'full-stack-development',
    title: 'Full Stack Web Development',
    contactOption: 'Web Development',
    description:
      'Custom websites and web applications built with modern frontend and backend technologies.',
    icon: 'code',
  },
  {
    id: 'custom-website-design',
    title: 'Custom Website Design',
    contactOption: 'UI/UX Design',
    description:
      'Modern, responsive and visually engaging websites and landing pages designed to make a strong impression.',
    icon: 'layout',
  },
  {
    id: 'web-application-development',
    title: 'Web Application Development',
    contactOption: 'Web Development',
    description:
      'Scalable and feature-rich web applications with secure backend functionality and smooth user experiences.',
    icon: 'layers',
  },
  {
    id: 'business-workflow-automation',
    title: 'Business & Workflow Automation',
    contactOption: 'AI Agent Automation',
    description:
      'Smart automation systems that simplify repetitive business processes and improve operational efficiency.',
    icon: 'workflow',
  },
  {
    id: 'api-backend-integration',
    title: 'API & Backend Integration',
    contactOption: 'n8n Automation',
    description:
      'Reliable backend development, REST API integration, database management and third-party service connections.',
    icon: 'server',
  },
  {
    id: 'responsive-ui-ux',
    title: 'Responsive UI/UX Implementation',
    contactOption: 'UI/UX Design',
    description:
      'Clean, user-friendly interfaces optimized for mobile, tablet and desktop devices.',
    icon: 'smartphone',
  },
];
