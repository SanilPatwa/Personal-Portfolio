import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Scroll-triggered reveal helpers.
 *
 *  <Reveal>          → a container that fades/slides in when it enters the screen
 *  <RevealItem>      → children inside a <Reveal stagger> appear one after another
 *
 * `viewport.once` = animate only the first time, so scrolling back up stays calm.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user"> in App.tsx
 * (transforms are skipped, only the fade runs).
 */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

type Props = { children: ReactNode; className?: string; stagger?: boolean; as?: "div" | "ul" };

export function Reveal({ children, className, stagger = false, as = "div" }: Props) {
  const Comp = as === "ul" ? motion.ul : motion.div;
  return (
    <Comp
      className={className}
      variants={stagger ? container : itemVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ children, className, as = "div" }: Omit<Props, "stagger">) {
  const Comp = as === "ul" ? motion.ul : motion.div;
  return (
    <Comp className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
}
