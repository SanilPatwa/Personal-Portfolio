import { skills } from "../data";
import { skillIcons } from "../lib/icons";
import { Reveal, RevealItem } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/** One pill with a logo + name */
function SkillPill({ name }: { name: string }) {
  const Icon = skillIcons[name];
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-surface/70 px-5 py-3 text-base whitespace-nowrap">
      {Icon ? <Icon className="text-xl text-accent" aria-hidden="true" /> : <span className="h-2 w-2 rounded-full bg-accent" />}
      {name}
    </span>
  );
}

/**
 * Infinite marquee row. The list is rendered twice side by side and the track
 * slides left by 50%, so the loop is seamless. Hover pauses it.
 */
function Marquee({ items, reverse = false, speed = "45s" }: { items: string[]; reverse?: boolean; speed?: string }) {
  return (
    <div
      className="marquee relative overflow-hidden py-2"
      style={{ maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}
    >
      <div
        className="marquee-track flex w-max gap-4"
        style={{ ["--marquee-speed" as string]: speed, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((s, i) => (
          // The second copy is only visual, so hide it from screen readers
          <span key={i} aria-hidden={i >= items.length ? "true" : undefined}>
            <SkillPill name={s} />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const all = skills.flatMap((g) => g.items);
  const half = Math.ceil(all.length / 2);

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="02" label="Skills" title="My toolbox." />
      </div>

      {/* Decorative marquee (full width) */}
      <Reveal className="space-y-4">
        <Marquee items={all.slice(0, half)} />
        <Marquee items={all.slice(half)} reverse speed="50s" />
      </Reveal>

      {/* Grouped list: easy for recruiters to scan */}
      <Reveal stagger className="mx-auto mt-16 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-5">
        {skills.map((g) => (
          <RevealItem key={g.group} className="rounded-2xl border border-line bg-surface/50 p-5">
            <h3 className="mb-3 font-display text-lg font-semibold text-accent">{g.group}</h3>
            <ul className="space-y-1.5 text-sm text-muted">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
