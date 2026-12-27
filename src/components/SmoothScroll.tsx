import Lenis from "lenis";
import { useEffect } from "react";

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/**
 * Smooths mouse-wheel scrolling and glides to a section when a menu link is clicked.
 * Phones and tablets already scroll smoothly by themselves, so there it stays out of the
 * way (index.css handles their menu links). Off for people who ask for less motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { duration: 1.4, easing: easeInOut },
      allowNestedScroll: true, // a long message can still be scrolled inside its text box
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
