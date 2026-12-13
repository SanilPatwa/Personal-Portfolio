import type { IconType } from "react-icons";
import {
  SiReact, SiTypescript, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiShadcnui, SiRadixui, SiVite,
  SiNodedotjs, SiExpress, SiJsonwebtokens, SiPostgresql, SiPrisma, SiMongodb, SiGit, SiGithub,
  SiVercel, SiRender, SiRailway, SiCplusplus, SiExpo, SiMysql, SiEjs, SiOpenjdk,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FiLock, FiServer } from "react-icons/fi";

/**
 * Maps a skill name (from data.ts) to its logo.
 * Only the icons imported here end up in the bundle, so it stays small.
 */
export const skillIcons: Record<string, IconType> = {
  React: SiReact,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  "Tailwind CSS": SiTailwindcss,
  "shadcn/ui": SiShadcnui,
  "Radix UI": SiRadixui,
  Vite: SiVite,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  "REST APIs": FiServer,
  "JWT auth": SiJsonwebtokens,
  bcrypt: FiLock,
  EJS: SiEjs,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  "VS Code": VscVscode,
  Vercel: SiVercel,
  Render: SiRender,
  Railway: SiRailway,
  Java: SiOpenjdk,
  "C++ (DSA practice)": SiCplusplus,
  "React Native basics (Expo)": SiExpo,
};
