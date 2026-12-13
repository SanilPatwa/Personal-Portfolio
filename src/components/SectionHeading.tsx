import { Reveal } from "./Reveal";

/** Section title with a small numbered label above it, e.g. "01 — About" */
export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">
        {index} <span className="text-muted">— {label}</span>
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
    </Reveal>
  );
}
