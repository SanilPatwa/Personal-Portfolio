import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "../data";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/**
 * Vertical timeline. The glowing line "draws" itself as you scroll:
 * we track how far the list has moved through the screen (0 → 1)
 * and use that as the line's scaleY.
 */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"], // start drawing when the list top hits 75% of the screen
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="mx-auto max-w-4xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="04" label="Experience" title="Where I've worked." />

      <ol ref={listRef} className="relative space-y-12 pl-10 md:pl-14">
        {/* Background track + the animated line on top */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[11px] w-px bg-line md:left-[19px]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-[11px] w-px origin-top bg-gradient-to-b from-accent via-fuchsia-400 to-accent shadow-[0_0_12px_rgba(167,139,250,0.8)] md:left-[19px]"
        />

        {experience.map((job) => (
          <li key={job.role + job.company} className="relative">
            {/* Dot on the line */}
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.4, opacity: 0.4 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="absolute top-1.5 -left-10 grid h-6 w-6 place-items-center rounded-full border border-accent/60 bg-bg md:-left-14 md:h-10 md:w-10"
            >
              <span className="h-2 w-2 rounded-full bg-accent md:h-2.5 md:w-2.5" />
            </motion.span>

            <Reveal className="rounded-2xl border border-line bg-surface/50 p-6 md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-bold md:text-2xl">
                  {job.role} <span className="text-accent">· {job.company}</span>
                </h3>
                <p className="font-mono text-sm text-muted">{job.period}</p>
              </div>
              <ul className="mt-4 space-y-2 text-muted">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
