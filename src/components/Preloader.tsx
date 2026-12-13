import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Intro screen: the initials draw themselves, then the panel slides up.
 *
 * Rules it follows so it never blocks content:
 *  - the page is already rendered underneath (this is just an overlay)
 *  - it lasts ~1.1s max
 *  - it is skipped for reduced-motion users and on repeat visits in the same tab
 */
export function Preloader({ initials, onDone }: { initials: string; onDone: () => void }) {
  const [visible, setVisible] = useState(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("intro-seen") === "1";
    return !reduce && !seen;
  });

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }
    sessionStorage.setItem("intro-seen", "1");
    const t = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(t);
  }, [visible, onDone]);

  // onExitComplete fires after the slide-up finishes → start the hero animation
  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] grid place-items-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <svg viewBox="0 0 200 120" className="w-48 md:w-64">
            <motion.text
              x="50%"
              y="54%"
              dominantBaseline="middle"
              textAnchor="middle"
              className="font-display"
              fontSize="96"
              fontWeight="800"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeDasharray="420"
              initial={{ strokeDashoffset: 420, fill: "rgba(167,139,250,0)" }}
              animate={{ strokeDashoffset: 0, fill: "rgba(167,139,250,1)" }}
              transition={{
                strokeDashoffset: { duration: 0.8, ease: "easeInOut" },
                fill: { duration: 0.3, delay: 0.7 },
              }}
            >
              {initials}
            </motion.text>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
