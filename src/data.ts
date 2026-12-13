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

  resume: "/Sanil_Patwa_Resume.pdf", // TODO: put the PDF in /public with this exact name

  email: "you@example.com", // TODO: your email
  phone: "", // optional, leave "" to hide
  github: "https://github.com/SanilPatwa", // TODO: check this is your GitHub URL
  linkedin: "https://www.linkedin.com/in/your-handle", // TODO: your LinkedIn URL
};

export const about = {
  paragraphs: [
    "I'm a full-stack developer who builds web apps with React, TypeScript, Node.js and databases like PostgreSQL and MongoDB.",
    "I come from an Electronics & Communication background and switched to software by building real projects. I enjoy turning messy manual workflows into clean, usable tools.",
  ],
  // Quick facts shown as small stat cards
  highlights: [
    { value: "50+", label: "Customer websites built in React" },
    { value: "500+", label: "Customers supported and trained" },
    { value: "ECE → Dev", label: "Switched to software by building real projects" },
  ],
};

/** Skill names must match a key in src/lib/icons.ts to show a logo (otherwise a dot is shown). */
export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "shadcn/ui", "Radix UI", "Vite"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT auth", "bcrypt"] },
  { group: "Databases", items: ["PostgreSQL", "Prisma", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel", "Render", "Railway"] },
  { group: "Other", items: ["C++ (DSA practice)", "React Native basics (Expo)"] },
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
    summary: "A CRM for field sales teams that replaces a manual Google Sheets workflow for managing leads.",
    features: [
      "Role-based auth (admin / sales rep)",
      "Leads CRUD with a status pipeline",
      "Lead assignment and follow-up notes",
      "Status dashboard",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL"],
    live: "https://abja-skin-care.vercel.app",
    code: "", // TODO: GitHub link
  },
  {
    title: "Imagify AI",
    summary: "AI text-to-image generator with user accounts.",
    features: ["User accounts with JWT + bcrypt auth", "Text-to-image generation via Pollinations.ai"],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "MongoDB", "JWT"],
    live: "", // TODO
    code: "", // TODO
  },
  {
    title: "Trello Clone",
    summary: "Kanban-style task board with an auth UI (frontend).",
    features: ["Kanban-style task board", "Auth UI"],
    stack: ["React", "TypeScript", "Vite", "shadcn/ui", "Radix UI"],
    live: "", // TODO
    code: "", // TODO
  },
];

export const experience = [
  {
    role: "System Support Engineer",
    company: "MBG CARD",
    period: "Oct 2025 – Dec 2026",
    points: [
      "Built React websites for 50+ customers",
      "Provided support and training for 500+ customers",
      "Managed client WhatsApp Business API dashboards",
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
    period: "1 month",
    points: ["Built modules for a gym management system"],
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
