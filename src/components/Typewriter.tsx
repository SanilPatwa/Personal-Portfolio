import { useEffect, useState } from "react";

/**
 * Types each phrase, waits, deletes it, then moves to the next one.
 * Screen readers get the first phrase as plain text (the moving letters are aria-hidden).
 * Reduced-motion users just see the first phrase, no typing.
 */
export function Typewriter({ phrases, start = true }: { phrases: string[]; start?: boolean }) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!start || reduce) return;
    const full = phrases[index % phrases.length];

    let delay = deleting ? 35 : 70; // deleting is faster than typing
    if (!deleting && text === full) delay = 1800; // pause on the full word
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, phrases, start, reduce]);

  return (
    <span>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden="true">
        {reduce ? phrases[0] : text}
        <span className="caret ml-0.5 inline-block w-[2px] bg-accent align-middle" style={{ height: "1em" }} />
      </span>
    </span>
  );
}
