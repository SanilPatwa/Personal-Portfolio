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
  role: "Full Stack Developer (MERN)",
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
    "At MBG CARD I built websites for more than 50 customers, and supported and trained more than 500.",
  ],
};

/** Each skill becomes one pin on the chip in the Skills section. */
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
  stack: string[]; // names that match a skill above light up that pin
  hosting: string[];
  // Screenshots taller than 16:10 scroll inside their frame as the visitor scrolls past
  image?: { src: string; alt: string; width: number; height: number };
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
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL"],
    hosting: ["Vercel", "Railway"],
    live: "https://abja-skin-care.vercel.app",
    code: "https://github.com/SanilPatwa/Abja-Skin-Care",
  },
  {
    title: "Imagify AI",
    summary: "AI image generation web app with user accounts; images are generated through the Pollinations.ai API.",
    features: ["Registration and login with JWT + bcrypt", "Text-to-image generation"],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "MongoDB", "JWT auth", "bcrypt"],
    hosting: ["Vercel", "Render"],
    image: { src: "/project-imagify.webp", alt: "Imagify AI showing the picture it made for the prompt: a red hot air balloon over green hills at sunrise", width: 1200, height: 900 },
    live: "https://imagify-ai-topaz.vercel.app",
    code: "https://github.com/SanilPatwa/Imagify-ai",
  },
  {
    title: "WanderLust",
    summary: "Full-stack hotel listing website where users list properties, browse accommodations and post reviews.",
    features: ["List and browse properties", "Post reviews"],
    stack: ["Node.js", "Express", "MongoDB"],
    hosting: ["Render"],
    image: { src: "/project-wanderlust.webp", alt: "WanderLust home page showing a grid of places to stay with nightly prices", width: 1200, height: 1143 },
    live: "https://wanderlust-1-7qct.onrender.com/listings",
    code: "https://github.com/SanilPatwa/wanderLust",
  },
];

/** `start` and `end` (year-month) place each item on the timeline drawing. */
export const experience = [
  {
    role: "Application Support Engineer",
    company: "MBG CARD",
    period: "Oct 2025 – Dec 2026",
    start: "2025-10",
    end: "2026-12",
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
    start: "2025-11",
    end: "2026-01",
    points: ["Managed the client's sales leads in Google Sheets"],
  },
  {
    role: "Web Developer Intern",
    company: "Unified Mentor",
    period: "Sep 2024 – Oct 2024",
    start: "2024-09",
    end: "2024-10",
    points: ["Built part of a gym management system using Node.js and Express.js"],
  },
];

export const education = [
  {
    degree: "B.Tech, Electronics & Communication Engineering",
    school: "Gyan Ganga Institute of Technology & Sciences",
    period: "2021 – 2025",
    start: "2021-07", // approximate month, only used for drawing
    end: "2025-06",
  },
];

export const certifications = [
  { name: "Web Development", issuer: "Unified Mentor" },
  { name: "Web Development", issuer: "Apna College" },
  { name: "Cybersecurity", issuer: "Cisco" },
];

/** Navbar links: `id` must match a section's id attribute */
export const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Timeline" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Made-up leads for the spreadsheet demo in Projects. Not real customers. */
export const sampleLeads = [
  { id: 1, name: "Salon A", type: "Salon", messy: "salon", note: "wants 2nd sample!!", heat: "Hot" },
  { id: 2, name: "Dr. B", type: "Doctor", messy: "dr clinic", note: "call after 15th", heat: "Warm" },
  { id: 3, name: "Store C", type: "Ayurvedic store", messy: "ayurvedic", note: "no reply x3", heat: "Cold" },
  { id: 4, name: "Salon D", type: "Salon", messy: "SALON", note: "asked for price list", heat: "Hot" },
  { id: 5, name: "Store E", type: "Ayurvedic store", messy: "Ayur. store", note: "maybe next month", heat: "Warm" },
  { id: 6, name: "Dr. F", type: "Doctor", messy: "doctor?", note: "not interested", heat: "Cold" },
  { id: 7, name: "Salon G", type: "Salon", messy: "salon ", note: "ready to order", heat: "Hot" },
] as const;
