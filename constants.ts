
import { Service, NavLink } from './types';

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export const NAV_LINKS: NavLink[] = [
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Aura Intelligence',
    category: 'Visual Identity',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 2,
    title: 'Nexos Capital',
    category: 'Branding & Digital',
    imageUrl: 'https://images.unsplash.com/photo-1635776062127-d379bfcbb9c8?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 3,
    title: 'Urban Flow',
    category: 'Wayfinding',
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 4,
    title: 'Lithos Archive',
    category: 'Editorial Design',
    imageUrl: 'https://images.unsplash.com/photo-1544433480-14ef240a5301?auto=format&fit=crop&q=80&w=1200'
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Brand Identity',
    description: 'Naming, logo design, visual systems, and brand guidelines.',
    icon: ''
  },
  {
    id: 2,
    title: 'Digital Experience',
    description: 'UI/UX design, web development, and interactive installations.',
    icon: ''
  },
  {
    id: 3,
    title: 'Data & Automation',
    description: 'Custom AI workflows and business process automation.',
    icon: ''
  },
  {
    id: 4,
    title: 'Strategic Growth',
    description: 'Traffic management and performance marketing strategies.',
    icon: ''
  }
];
