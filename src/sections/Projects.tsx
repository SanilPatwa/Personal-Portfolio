import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data";
import { Reveal, RevealItem } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { TiltCard } from "../components/TiltCard";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="03" label="Projects" title="Things I've built." />

      <Reveal stagger className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          // The first (featured) project spans the full width on larger screens
          <RevealItem key={p.title} className={i === 0 ? "md:col-span-2" : ""}>
            <TiltCard className="h-full" maxTilt={i === 0 ? 4 : 7}>
              <article className="flex h-full flex-col p-7 md:p-9">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-2 font-mono text-xs tracking-widest text-accent uppercase">
                      {i === 0 ? "Featured project" : `Project 0${i + 1}`}
                    </p>
                    <h3 className="font-display text-2xl font-bold md:text-3xl">{p.title}</h3>
                  </div>
                </div>

                <p className="text-muted md:text-lg">{p.summary}</p>

                <ul className={`mt-5 grid gap-2 text-sm text-ink/85 ${i === 0 ? "sm:grid-cols-2" : ""}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>

                {/* Buttons only show when a link is filled in data.ts */}
                <div className="mt-auto flex flex-wrap gap-3 pt-8">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-transform hover:scale-[1.04]"
                    >
                      Live demo <FiArrowUpRight aria-hidden="true" />
                      <span className="sr-only">of {p.title} (opens in new tab)</span>
                    </a>
                  )}
                  {p.code && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/60"
                    >
                      <FiGithub aria-hidden="true" /> Code
                      <span className="sr-only">for {p.title} (opens in new tab)</span>
                    </a>
                  )}
                </div>
              </article>
            </TiltCard>
          </RevealItem>
        ))}
      </Reveal>
    </section>
  );
}
