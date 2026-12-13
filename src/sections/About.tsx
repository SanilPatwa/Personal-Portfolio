import { about, profile } from "../data";
import { Reveal, RevealItem } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/**
 * About: short bio + quick stats, next to the "at the desk" photo.
 * The photo is blended into the dark page with a CSS mask that fades its edges,
 * plus a soft violet tint layered on top.
 */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading index="01" label="About" title="Turning messy workflows into clean tools." />

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal stagger className="space-y-6 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <RevealItem key={p}>
              <p>{p}</p>
            </RevealItem>
          ))}

          <RevealItem className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
            {about.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl border border-line bg-surface/60 p-4">
                <p className="font-display text-2xl font-bold text-ink">{h.value}</p>
                <p className="mt-1 text-sm leading-snug">{h.label}</p>
              </div>
            ))}
          </RevealItem>
        </Reveal>

        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src={profile.workPhoto}
              alt={profile.workPhotoAlt}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[55%_30%] lg:aspect-[4/5]"
              style={{
                // Fade all four edges into the background → "blended" look
                maskImage: "radial-gradient(ellipse 75% 70% at 55% 45%, black 55%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 75% 70% at 55% 45%, black 55%, transparent 100%)",
              }}
            />
            {/* Violet colour wash so the warm office photo matches the theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-color opacity-25"
              style={{ background: "linear-gradient(135deg, #8b5cf6, #0ea5e9)" }}
            />
          </div>

          {/* Floating caption card */}
          <div className="absolute bottom-6 left-4 rounded-2xl border border-line bg-bg/80 px-5 py-4 backdrop-blur-md md:-left-6">
            <p className="text-xs tracking-widest text-muted uppercase">Currently</p>
            <p className="mt-1 font-medium">{profile.status}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
