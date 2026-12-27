import { useEffect, type RefObject } from "react";

/**
 * Marks each match inside `box` with data-waiting until it scrolls into view, so CSS can
 * hold it back and then let it move into place once. Several that arrive together follow
 * one after another. Does nothing for people who ask for less motion.
 */
export function useArrive(box: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...box.current!.querySelectorAll<HTMLElement>(selector)];
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).style.setProperty("--wait", `${order++ * 28}ms`);
          target.removeAttribute("data-waiting");
          observer.unobserve(target);
        }
      },
      // Anything above the screen counts as arrived, for visitors who jump past it
      { rootMargin: "99999px 0px -10% 0px" },
    );
    for (const item of items) {
      item.setAttribute("data-waiting", "");
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      for (const item of items) item.removeAttribute("data-waiting");
    };
  }, [box, selector]);
}
