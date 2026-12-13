import { motion } from "framer-motion";
import { FiArrowDown, FiDownload, FiMapPin } from "react-icons/fi";
import { profile } from "../data";
import { Background } from "../components/Background";
import { Magnetic } from "../components/Magnetic";
import { ProfilePhoto } from "../components/ProfilePhoto";
import { Typewriter } from "../components/Typewriter";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Hero: name animates in letter by letter, role types out, photo on the right.
 * `ready` becomes true when the preloader finishes, so animations start on cue.
 */
export function Hero({ ready }: { ready: boolean }) {
  const words = profile.name.split(" ");
  let letterIndex = 0; // running count so the stagger flows across both words

  return (
    <section id="top" className="relative isolate">
      <Background />

      <div className="mx-auto flex min-h-[100svh] max-w-6xl items-center px-5 pt-24 pb-16 md:px-8">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          {/* ── Left: text ── */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted"
            >
              <FiMapPin className="text-accent" aria-hidden="true" />
              {profile.location} · {profile.workPreference}
            </motion.p>

            {/* Name: each letter is its own span. aria-label keeps it readable for screen readers. */}
            <h1 aria-label={profile.name} className="font-display text-[clamp(3rem,10vw,6.5rem)] leading-[0.95] font-extrabold tracking-tight">
              {words.map((word, w) => (
                <span key={w} aria-hidden="true" className="mr-[0.25em] inline-block whitespace-nowrap last:mr-0">
                  {word.split("").map((char) => {
                    const i = letterIndex++;
                    return (
                      <motion.span
                        key={i}
                        className={`inline-block ${w === words.length - 1 ? "bg-gradient-to-br from-accent to-fuchsia-300 bg-clip-text text-transparent" : ""}`}
                        initial={{ opacity: 0, y: "0.5em", rotate: 6 }}
                        animate={ready ? { opacity: 1, y: 0, rotate: 0 } : {}}
                        transition={{ duration: 0.55, delay: i * 0.035, ease: EASE }}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-6 min-h-[1.5em] font-display text-xl text-ink/90 md:text-3xl"
            >
              <Typewriter phrases={profile.typewriter} start={ready} />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-bg shadow-[0_0_40px_-8px] shadow-accent transition-transform hover:scale-[1.03]"
                >
                  View Projects <FiArrowDown aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-7 py-3.5 font-semibold transition-colors hover:border-accent/60"
                >
                  Download Resume <FiDownload aria-hidden="true" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* ── Right: photo ── */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <ProfilePhoto src={profile.photo} alt={profile.photoAlt} badge={profile.status} />
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-widest text-muted uppercase md:flex"
      >
        Scroll
        {/* A light runs down the line (background animation, see .scroll-line in index.css) */}
        <span className="scroll-line h-10 w-px" />
      </a>
    </section>
  );
}
