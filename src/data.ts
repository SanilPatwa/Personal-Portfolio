/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit text, links and lists in this file. Components read from it,
 *  so you never need to touch the JSX to update your portfolio.
 *  Anything marked TODO still needs your real value.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Sanil Patwa",
  initials: "SP",
  role: "Full Stack Developer (MERN)",
  // Short phrases the hero typewriter cycles through
  typewriter: ["Full Stack Developer (MERN)", "React + TypeScript", "Node.js · PostgreSQL · MongoDB"],
  location: "Jabalpur, India",
  workPreference: "Open to remote and relocation",
  status: "Available to join immediately",

  // Photos live in /public. Swap the files to change them.
  photo: "/profile.webp", // hero (portrait)
  photoAlt: "Sanil Patwa smiling, wearing a navy blazer in an office",
  workPhoto: "/profile-desk.webp", // about section (at the desk)
  workPhotoAlt: "Sanil Patwa working on a laptop at his desk",

  resume: "/Sanil_Patwa_Resume.pdf", // file lives in /public

  email: "sanilpatwa1703@gmail.com",
  phone: "", // optional, leave "" to hide
  github: "https://github.com/SanilPatwa",
  linkedin: "https://www.linkedin.com/in/sanil-patwa-89b874249/",
};

export const about = {
  paragraphs: [
    "I'm a full-stack developer who builds web apps with React, TypeScript, Node.js and databases like PostgreSQL and MongoDB.",
    "I come from an Electronics & Communication background and switched to software by building real projects. I enjoy turning messy manual workflows into clean, usable tools.",
  ],
  // Quick facts shown as small stat cards
  highlights: [
    { value: "50+", label: "Customer websites built" },
    { value: "500+", label: "Customers supported and trained" },
    { value: "ECE → Dev", label: "Switched to software by building real projects" },
  ],
};

/** Skill names must match a key in src/lib/icons.ts to show a logo (otherwise a dot is shown). */
export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "shadcn/ui", "Radix UI", "Vite"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT auth", "bcrypt", "EJS"] },
  { group: "Databases", items: ["PostgreSQL", "Prisma", "MongoDB", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel", "Render", "Railway"] },
  { group: "Other", items: ["Java", "C++ (DSA practice)", "React Native basics (Expo)"] },
];

export type Project = {
  title: string;
  summary: string;
  features: string[];
  stack: string[];
  live?: string; // leave "" or remove to hide the button
  code?: string;
};

export const projects: Project[] = [
  {
    title: "Field Sales CRM",
    summary:
      "Full-stack CRM for tracking field sales visits across salons, Ayurvedic stores and medical practitioners, modelled on a spreadsheet workflow I managed as a freelancer.",
    features: [
      "Hot / Warm / Cold lead classification",
      "Sample distribution logging",
      "Role-based access (admin / viewer)",
      "Deployed on Vercel + Railway",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL"],
    live: "https://abja-skin-care.vercel.app",
    code: "https://github.com/SanilPatwa/Abja-Skin-Care",
  },
  {
    title: "Imagify AI",
    summary: "AI image generation web app with user accounts; images are generated through the Pollinations.ai API.",
    features: ["Registration and login with JWT + bcrypt", "Text-to-image generation", "Deployed on Vercel + Render"],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "MongoDB", "JWT"],
    live: "https://imagify-ai-topaz.vercel.app",
    code: "https://github.com/SanilPatwa/Imagify-ai",
  },
  {
    title: "WanderLust",
    summary: "Full-stack hotel listing website where users list properties, browse accommodations and post reviews.",
    features: ["List and browse properties", "Post reviews"],
    stack: ["Node.js", "Express", "MongoDB"],
    live: "https://wanderlust-1-7qct.onrender.com/listings",
    code: "https://github.com/SanilPatwa/wanderLust",
  },
];

export const experience = [
  {
    role: "System Support Engineer",
    company: "MBG CARD",
    period: "Oct 2025 – Dec 2026",
    points: [
      "Built websites for 50+ customers using HTML, CSS and JavaScript, with AI-assisted tools",
      "Provided support and training for 500+ customers",
      "Configured and managed WhatsApp Business API accounts for client businesses",
    ],
  },
  {
    role: "Freelance",
    company: "ABJA",
    period: "Nov 2025 – Jan 2026",
    points: ["Managed the client's sales leads in Google Sheets"],
  },
  {
    role: "Web Developer Intern",
    company: "Unified Mentor",
    period: "Sep 2024 – Oct 2024",
    points: ["Built part of a gym management system using Node.js and Express.js"],
  },
];

export const education = [
  {
    degree: "B.Tech, Electronics & Communication Engineering",
    school: "Gyan Ganga Institute of Technology & Sciences",
    year: "2025",
  },
];

export const certifications = [
  { name: "Web Development", issuer: "Unified Mentor" },
  { name: "Web Development", issuer: "Apna College" },
  { name: "Cybersecurity", issuer: "Cisco" },
];

/** Navbar links: `id` must match a section's id attribute */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
