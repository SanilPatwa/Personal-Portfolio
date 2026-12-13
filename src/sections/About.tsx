import { about, profile } from "../data";
import { Reveal, RevealItem } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

/**
 * About: short bio + quick stats, next to the "at the desk" photo.
 * The photo is blended into the dark page with a CSS mask that fades its edges,
 * plus a soft violet tint layered on top.
 */
const FADE =
  "linear-gradient(to right, transparent, black 14%, black 88%, transparent), linear-gradient(to bottom, transparent, black 10%, black 78%, transparent)";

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

        <Reveal>
          {/* The mask fades every edge into the page background, so the photo has no
              hard frame. Tint and image share the mask because it is on the wrapper. */}
          <div
            className="relative"
            style={{
              // Two crossing fades (left/right and top/bottom), intersected → a soft-edged rectangle
              maskImage: FADE,
              WebkitMaskImage: FADE,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <img
              src={profile.workPhoto}
              alt={profile.workPhotoAlt}
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[45%_30%]"
            />
            {/* Cool violet wash + darker right side (bright window) to match the theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(120deg, rgba(139,92,246,0.16), transparent 45%), linear-gradient(to left, rgba(8,8,12,0.45), transparent 40%)",
              }}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
