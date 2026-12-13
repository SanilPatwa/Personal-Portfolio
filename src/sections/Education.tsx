import { FiAward, FiBookOpen } from "react-icons/fi";
import { certifications, education } from "../data";
import { Reveal, RevealItem } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="05" label="Education" title="Learning & certifications." />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal stagger className="space-y-4">
          {education.map((e) => (
            <RevealItem key={e.degree} className="rounded-3xl border border-line bg-surface/50 p-7">
              <FiBookOpen className="mb-4 text-3xl text-accent" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold md:text-2xl">{e.degree}</h3>
              <p className="mt-2 text-muted">{e.school}</p>
              <p className="mt-4 inline-block rounded-full border border-line px-3 py-1 font-mono text-sm">{e.year}</p>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal stagger className="space-y-3">
          {certifications.map((c) => (
            <RevealItem key={c.name + c.issuer} className="flex items-center gap-4 rounded-2xl border border-line bg-surface/50 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-xl text-accent">
                <FiAward aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-sm text-muted">{c.issuer}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
