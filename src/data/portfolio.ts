import type { LucideIcon } from 'lucide-react';
import { Code, Globe, Server, Database, Palette, Terminal, Layers, Cloud } from 'lucide-react';

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'twitter' | 'email';
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: 'frontend' | 'backend' | 'tools' | 'database' | 'cloud';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
  type: 'work' | 'education';
}

export interface Stat {
  label: string;
  value: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    firstName: string;
    lastName: string;
    email: string;
    location: string;
    tagline: string;
    bio: string[];
    avatar: string;
    roles: string[];
    resumeUrl: string;
  };
  stats: Stat[];
  socials: SocialLink[];
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  navLinks: { label: string; href: string }[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Samuel FX',
    firstName: 'Samuel',
    lastName: 'FX',
    email: 'Samuel@fx.dev',
    location: 'RWANDA, KGL',
    tagline: 'I build beautiful, performant web experiences that make a difference.',
    bio: [
      "I'm a passionate full-stack developer with 2+ years of experience crafting digital experiences that live at the intersection of design and engineering. I specialize in building modern web applications with React, Next.js, and TypeScript.",
      "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge through technical writing. I believe in writing clean, maintainable code that solves real problems.",
    ],
    avatar: '',
    roles: [
      'Full-Stack Developer',
      'Trader',
      'UI/UX Designer',
    ],
    resumeUrl: '#',
  },
  stats: [
    { label: 'Years Experience', value: '2+' },
    { label: 'Projects Done', value: '50+' },
    { label: 'Happy Clients', value: '30+' },
    { label: 'Technologies', value: '20+' },
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
    { name: 'Email', url: 'mailto:samuel@fx.dev', icon: 'email' },
  ],
  navLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    { name: 'React', icon: Code, category: 'frontend' },
    { name: 'Next.js', icon: Globe, category: 'frontend' },
    { name: 'TypeScript', icon: Terminal, category: 'frontend' },
    { name: 'Tailwind CSS', icon: Palette, category: 'frontend' },
    { name: 'Vue.js', icon: Code, category: 'frontend' },
    { name: 'Node.js', icon: Server, category: 'backend' },
    { name: 'Express', icon: Server, category: 'backend' },
    { name: 'Python', icon: Terminal, category: 'backend' },
    { name: 'GraphQL', icon: Layers, category: 'backend' },
    { name: 'MongoDB', icon: Database, category: 'database' },
    { name: 'PostgreSQL', icon: Database, category: 'database' },
    { name: 'Redis', icon: Database, category: 'database' },
    { name: 'Docker', icon: Cloud, category: 'cloud' },
    { name: 'AWS', icon: Cloud, category: 'cloud' },
    { name: 'Git', icon: Terminal, category: 'tools' },
    { name: 'Figma', icon: Palette, category: 'tools' },
  ],
  projects: [
    {
      id: 'project-1',
      title: 'StreamFlow',
      description: 'A real-time collaborative streaming platform with chat, reactions, and AI-powered content moderation.',
      image: '',
      tags: ['Next.js', 'TypeScript', 'WebRTC', 'Tailwind CSS'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 'project-2',
      title: 'DevMetrics',
      description: 'Developer productivity dashboard that aggregates GitHub, Jira, and CI/CD metrics into beautiful visualizations.',
      image: '',
      tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
    },
    {
      id: 'project-3',
      title: 'CloudVault',
      description: 'End-to-end encrypted file storage with secure sharing, version history, and intelligent search.',
      image: '',
      tags: ['Next.js', 'AWS S3', 'MongoDB', 'Redis'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
    },
    {
      id: 'project-4',
      title: 'PixelForge',
      description: 'AI-powered image generation platform with custom model fine-tuning and gallery sharing.',
      image: '',
      tags: ['Python', 'React', 'Stable Diffusion', 'FastAPI'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
    },
    {
      id: 'project-5',
      title: 'CodeCollab',
      description: 'Real-time pair programming environment with syntax highlighting, video chat, and shared terminal.',
      image: '',
      tags: ['Vue.js', 'WebSockets', 'Docker', 'TypeScript'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
    },
    {
      id: 'project-6',
      title: 'EcoTrack',
      description: 'Carbon footprint tracking app with AI recommendations for sustainable lifestyle changes.',
      image: '',
      tags: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      role: 'Senior Full-Stack Developer',
      company: 'TechNova Inc.',
      location: 'Kabuga, CA',
      startDate: '2025',
      endDate: '',
      current: true,
      description: [
        'Lead a team of 5 developers building a SaaS platform serving 100k+ users',
        'Architected microservices backend with Node.js and PostgreSQL, reducing latency by 40%',
        'Implemented CI/CD pipelines and automated testing, achieving 95% code coverage',
        'Mentored junior developers and conducted code reviews',
      ],
      type: 'work',
    },
    {
      id: 'exp-2',
      role: 'Full-Stack Developer',
      company: 'WebCraft Agency',
      location: 'Remote',
      startDate: '2024',
      endDate: '2025',
      current: false,
      description: [
        'Built 20+ client projects using React, Next.js, and TypeScript',
        'Developed custom CMS solutions with headless WordPress and Strapi',
        'Improved page load performance by an average of 60% across projects',
        'Collaborated with design team to implement pixel-perfect responsive UIs',
      ],
      type: 'work',
    },
    {
      id: 'exp-3',
      role: 'Frontend Developer',
      company: 'StartupHub',
      location: 'Austin, TX',
      startDate: '2023',
      endDate: '2024',
      current: false,
      description: [
        'Built interactive dashboards and data visualizations using React and D3.js',
        'Implemented real-time features with WebSockets and GraphQL subscriptions',
        'Reduced bundle size by 35% through code splitting and tree shaking',
        'Participated in agile ceremonies and contributed to sprint planning',
      ],
      type: 'work',
    },
    {
      id: 'exp-4',
      role: 'B.S. Computer Science',
      company: 'University of Rwanda',
      location: 'Kigali, Rwanda',
      startDate: '2015',
      endDate: '2019',
      current: false,
      description: [
        'Graduated with honors (GPA: 3.8)',
        'Teaching assistant for Web Development and Data Structures courses',
        'Led the university hackathon organizing committee',
        'Published research on web performance optimization',
      ],
      type: 'education',
    },
  ],
};