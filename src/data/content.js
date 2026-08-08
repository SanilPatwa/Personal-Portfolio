export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const statusItems = [
  {
    name: 'MBG CARD — WhatsApp Business API',
    desc: 'Active dashboards, operational management',
    status: 'active',
    metric: 'ongoing',
  },
  {
    name: 'ABJA — Sample Workflow Automation',
    desc: 'Apps Script pipelines, data tracking',
    status: 'active',
    metric: 'ongoing',
  },
  {
    name: 'Field Sales CRM — abja-skin-care',
    desc: 'TypeScript · Node.js · PostgreSQL · Prisma',
    status: 'operational',
    metric: 'vercel + railway',
  },
];

export const facts = [
  { label: 'Education', value: 'B.Tech, ECE. GGITS, 2025' },
  { label: 'Currently', value: 'Operating MBG CARD systems · Studying full-stack via 100xDevs' },
  { label: 'Location', value: 'Indore, India' },
  { label: 'Seeking', value: 'React / Node.js roles at agile startups' },
];

export const experience = [
  {
    date: '2023 — PRES',
    role: 'WhatsApp API Operator & Developer',
    org: 'MBG CARD — Indore',
    points: [
      'Manage and maintain day-to-day client operations on the WhatsApp Business API dashboards.',
      'Engineered single-file business websites for local clients (Veerta Printers, LaundryTO).',
      'Operating directly at the intersection of technical delivery and business-critical client visibility.',
    ],
  },
  {
    date: '2023 — PRES',
    role: 'Full-Stack & Automation Developer',
    org: 'ABJA Research & Healthcare',
    points: [
      'Built extensive Google Apps Script automation for validating and tracking client data pipelines.',
      'Designed and deployed a robust Field Sales CRM (React, TypeScript, Prisma, PostgreSQL) replacing manual workflows.',
      'Engineered an Ayurvedic Dosha Assessment tool featuring a structured clinical questionnaire and automated delivery.',
    ],
  },
];

export const projects = [
  {
    name: 'Field Sales CRM',
    link: 'https://abja-skin-care.vercel.app',
    linkLabel: 'Live System ↗',
    desc: "A complete CRM system that digitized ABJA's sales tracking: visit logging, lead prioritization (Hot/Warm/Cold), and detailed sample distribution tracking across practitioners, stores, and salons.",
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Railway'],
    featured: true,
  },
  {
    name: 'Ayurvedic Quiz',
    link: '#',
    linkLabel: 'Preview ↗',
    desc: 'Clinical assessment tool built for ABJA that evaluates user inputs to determine Ayurvedic Dosha types and automates personalized recommendations.',
    tags: ['JavaScript', 'EmailJS', 'HTML/CSS'],
    featured: false,
  },
  {
    name: 'Wanderlust Listings',
    link: '#',
    linkLabel: 'MVP ↗',
    desc: 'Full CRUD platform for hotel and location listings, serving as a deep dive into server-side rendering and traditional full-stack MongoDB/Express development.',
    tags: ['Express', 'MongoDB', 'EJS'],
    featured: false,
  },
];

export const skills = [
  {
    group: 'Core Stack',
    items: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    group: 'Backend / DB',
    items: ['Express', 'Prisma', 'MongoDB', 'REST APIs'],
  },
  {
    group: 'Infrastructure',
    items: ['Railway', 'Vercel', 'Render', 'Git'],
  },
  {
    group: 'Ops & Automation',
    items: ['WhatsApp API', 'Google Apps Script', 'Client Ops'],
  },
];

export const contact = {
  email: 'mailto:sanil.dw@email.com',
  linkedin: 'https://www.linkedin.com/in/sanil-patwa-89b874249',
  github: 'https://github.com/SanilPatwa',
};
