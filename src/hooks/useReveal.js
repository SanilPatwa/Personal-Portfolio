import { useEffect, useRef } from 'react';

/**
 * useReveal — attaches an IntersectionObserver to the returned ref.
 * When the element enters the viewport, adds the 'in' class for the
 * fade-up animation defined in index.css (.reveal.in).
 */
export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => {
            el.classList.add('in');
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
