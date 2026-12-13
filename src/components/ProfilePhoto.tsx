import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";

/**
 * Hero photo:
 *  - circular mask with an animated conic-gradient ring around it (.ring-spin)
 *  - soft violet glow behind, so the photo blends into the dark page
 *  - gentle 3D tilt that follows the mouse
 */
export function ProfilePhoto({ src, alt, badge }: { src: string; alt: string; badge: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // -0.5 → 0.5 across the photo
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 15 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 15 });

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-[26rem]"
      style={{ perspective: 900 }}
    >
      {/* Glow behind the photo (radial gradient, no blur filter → cheap) */}
      <div
        aria-hidden="true"
        className="absolute -inset-[10%] opacity-80"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.45), rgba(139,92,246,0.08) 45%, transparent 68%)" }}
      />

      <motion.div style={{ rotateX, rotateY }} className="relative h-full w-full">
        {/* Ring: conic gradient whose angle animates (see .ring-spin in index.css) */}
        <div aria-hidden="true" className="ring-spin absolute inset-0 rounded-full" />
        {/* The photo itself, inset 5px so the ring shows around it */}
        <div className="absolute inset-[5px] overflow-hidden rounded-full bg-surface">
          <img
            src={src}
            alt={alt}
            width={960}
            height={960}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_25%]"
          />
          {/* Vignette darkens the busy office edges so the face stays the focus and the
              photo sits in the dark theme; a faint violet wash ties it to the accent */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 32%, transparent 38%, rgba(8,8,12,0.5) 72%, rgba(8,8,12,0.85) 100%), linear-gradient(160deg, rgba(139,92,246,0.18), transparent 55%)",
            }}
          />
        </div>

        {/* Floating status chip */}
        <div
          className="absolute -bottom-3 left-1/2 flex items-center gap-2 rounded-full border border-line bg-bg/90 px-4 py-2 text-xs font-medium whitespace-nowrap sm:text-sm"
          style={{ transform: "translateX(-50%)" }}
        >
          <span className="relative flex h-2.5 w-2.5">
            {/* Pulse is a box-shadow animation (.status-dot in index.css) */}
            <span className="status-dot relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          {badge}
        </div>
      </motion.div>
    </div>
  );
}
