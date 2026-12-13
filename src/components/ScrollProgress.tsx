import { motion, useScroll, useSpring } from "framer-motion";

/** Thin bar at the very top that fills as you scroll down the page */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent-strong via-accent to-fuchsia-400"
      style={{ scaleX }}
    />
  );
}
