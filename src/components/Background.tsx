import { useEffect, useState } from "react";

/**
 * Animated gradient blobs behind the HERO.
 *
 * Performance notes (measured with Lighthouse):
 *  - Big animated layers under the content made the first paint very slow
 *    (performance score ~57 instead of ~90).
 *  - So the blobs are only added once the browser is idle after loading,
 *    then fade in. The content is readable first; the decoration comes second.
 *  - They only run on desktop-width screens. Phones (weaker GPUs) get the static
 *    glow painted on <body> instead (see index.css), which costs nothing.
 *
 * Place it inside a `relative isolate` parent.
 */
export function Background() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Phones and reduced-motion users: skip the moving blobs entirely
    const wide = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches;
    if (!wide) return;

    const start = () => setShow(true);
    // Wait for page load, then for an idle moment (fallback: 2.5s timer)
    const whenIdle = () =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 2500);
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => window.removeEventListener("load", whenIdle);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {show && (
        <div className="animate-[fade-in_1.5s_ease_forwards] opacity-0">
          <div
            className="blob -top-[15%] -left-[15%] h-[60vh] w-[60vh]"
            style={{ background: "radial-gradient(circle, rgba(139,92,246,0.26), transparent 65%)" }}
          />
          <div
            className="blob top-[25%] -right-[10%] h-[65vh] w-[65vh]"
            style={{ background: "radial-gradient(circle, rgba(59,130,246,0.16), transparent 65%)", animationDelay: "-9s" }}
          />
          <div
            className="blob -bottom-[25%] left-[25%] h-[55vh] w-[55vh]"
            style={{ background: "radial-gradient(circle, rgba(217,70,239,0.14), transparent 65%)", animationDelay: "-17s" }}
          />
        </div>
      )}
      {/* Faint grid that fades out toward the edges (static, cheap) */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}
