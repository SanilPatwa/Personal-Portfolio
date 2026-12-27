/**
 * A section heading whose letters widen from condensed to extended as it scrolls into place,
 * using the font's own width axis (see .stretch in index.css). Each line is kept whole, so
 * the text never re-wraps and nothing below it moves.
 */
export function StretchHeading({ lines, className = "display-lg" }: { lines: string[]; className?: string }) {
  return (
    <h2 className={`display stretch ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="block whitespace-nowrap">
          {line}
          {i < lines.length - 1 && " "}
        </span>
      ))}
    </h2>
  );
}
