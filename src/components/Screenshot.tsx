import type { CSSProperties } from "react";
import type { Project } from "../data";

const FRAME = 10 / 16; // height of the frame for a width of 1

/**
 * A window onto a taller screenshot. The app inside scrolls as the visitor scrolls past
 * (see .screen in index.css), so they see more of it than one screenful.
 */
export function Screenshot({ src, alt, width, height }: NonNullable<Project["image"]>) {
  const hidden = Math.max(0, 1 - (FRAME * width) / height) * 100;
  return (
    <div className="screen mb-8 aspect-[16/10] w-full overflow-hidden border-2 border-ink">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ "--hidden": `${-hidden}%` } as CSSProperties}
        className="screen-page block h-auto w-full"
      />
    </div>
  );
}
