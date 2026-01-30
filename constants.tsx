
import React from 'react';
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern E-Commerce Engine',
    description: 'A robust full-stack marketplace built using the MERN stack with complex state management.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Redux', 'Stripe API'],
    challenges: 'Implemented real-time inventory tracking and secure payment gateway integration while maintaining sub-second page loads.',
    outcome: 'Resulted in a scalable platform capable of handling 500+ concurrent users with a conversion-optimized checkout flow.',
    imageUrl: 'https://picsum.photos/seed/shop/800/500',
    githubUrl: 'https://github.com/haaruun/ecommerce-engine',
    demoUrl: 'https://demo-shop.haaruun.dev'
  },
  {
    id: '2',
    title: 'Legacy Hospital Portal',
    description: 'A revitalized administrative dashboard using the LAMP stack for high-security healthcare data.',
    tech: ['PHP', 'MySQL', 'Apache', 'Linux', 'Bootstrap', 'jQuery'],
    challenges: 'Modernizing a legacy SQL structure and securing patient data against common web vulnerabilities (XSS, SQLi).',
    outcome: 'Successfully migrated 10k+ records to a newer, normalized database schema with role-based access control.',
    imageUrl: 'https://picsum.photos/seed/med/800/500',
    githubUrl: 'https://github.com/haaruun/hospital-portal'
  },
  {
    id: '3',
    title: 'Task Management CLI',
    description: 'A developer-first CLI tool for managing local git workflows and sprint tasks.',
    tech: ['Node.js', 'Commander.js', 'Inquirer', 'Git API'],
    challenges: 'Optimizing recursive directory searches and handling conflicting git state prompts gracefully.',
    outcome: 'Reduced team onboard time for new repositories by roughly 30% through automated standardizing of branch naming.',
    imageUrl: 'https://picsum.photos/seed/cli/800/500',
    githubUrl: 'https://github.com/haaruun/task-cli'
  }
];

export const MERN_STACK = [
  { name: 'MongoDB', color: 'text-green-500' },
  { name: 'Express.js', color: 'text-gray-400' },
  { name: 'React', color: 'text-blue-400' },
  { name: 'Node.js', color: 'text-green-600' }
];

export const LAMP_STACK = [
  { name: 'Linux', color: 'text-yellow-500' },
  { name: 'Apache', color: 'text-red-500' },
  { name: 'MySQL', color: 'text-blue-600' },
  { name: 'PHP', color: 'text-indigo-400' }
];

export const TOOLS = [
  'Git', 'REST APIs', 'Postman', 'Docker', 'JWT', 'Firebase', 'Netlify', 'AWS Basics', 'Vite', 'Tailwind CSS'
];
