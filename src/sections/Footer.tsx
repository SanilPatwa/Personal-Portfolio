import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data";

export function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 text-sm text-muted md:flex-row md:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript & Framer Motion.
        </p>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2.5 text-lg hover:text-accent">
            <FiGithub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2.5 text-lg hover:text-accent">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full p-2.5 text-lg hover:text-accent">
            <FiMail />
          </a>
          <a href="#top" className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 hover:border-accent/60 hover:text-ink">
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
