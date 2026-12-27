import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Board, LAYERS, type Plugged } from "../lib/board";
import { WIRE_START } from "./Wire";

const ALL: Plugged = [true, true, true];

/** Tells the visitor what they just broke, in the terms a developer would use. */
function explain([frontend, backend, database]: Plugged) {
  if (!frontend) return "No frontend. The server may be fine, but the page is blank.";
  if (!backend) return "No backend. The page loads, then every request fails with a 502.";
  if (!database) return "No database. Everything runs, but there is nothing to show.";
  return "All three layers are connected. Pull out a wire to see what breaks.";
}

/**
 * The hero: a breadboard whose LEDs spell a name while all three wires are in.
 * Each wire end is a real button, so it can be dragged, tapped or used from the keyboard.
 */
export function Breadboard() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const port = useRef<HTMLSpanElement>(null);
  const chips = useRef<HTMLSpanElement[]>([]);
  const plugs = useRef<HTMLButtonElement[]>([]);
  const board = useRef<Board | null>(null);
  const press = useRef({ x: 0, y: 0, dragged: false });

  const [plugged, setPlugged] = useState<Plugged>(ALL);
  const current = useRef<Plugged>(ALL);
  const [height, setHeight] = useState<number>();

  function change(i: number, on: boolean) {
    const next = [...current.current] as Plugged;
    next[i] = on;
    current.current = next;
    setPlugged(next);
    board.current?.setPlugged(i, on);
  }

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const b = new Board(canvas.current!, plugs.current, chips.current, still);
    board.current = b;

    let width = 0;
    const place = (state: Plugged) => {
      width = box.current!.clientWidth;
      const margin = caption.current!.getBoundingClientRect().left;
      setHeight(b.layout(width, window.innerHeight, margin, state));
      Object.assign(port.current!.style, { left: `${b.port.x}px`, top: `${b.port.y}px` });
    };

    // Intro: the three wires plug themselves in, then the name lights up
    const timers: number[] = [];
    if (still) place(ALL);
    else {
      place([false, false, false]);
      LAYERS.forEach((_, i) => {
        timers.push(
          window.setTimeout(() => {
            if (current.current[i]) b.setPlugged(i, true, i < LAYERS.length - 1);
          }, 350 + i * 260),
        );
      });
    }

    // Only a width change matters: phones change height whenever the address bar hides
    const observer = new ResizeObserver(() => {
      if (box.current!.clientWidth === width) return;
      timers.forEach(clearTimeout);
      place(current.current);
    });
    observer.observe(box.current!);

    let lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (canvas.current!.getBoundingClientRect().bottom > 0) b.sway(dy);
    };
    if (!still) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      b.destroy();
    };
  }, []);

  const at = (e: PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  const broken = plugged.includes(false);

  return (
    <div>
      <div ref={box} className="relative w-full" style={{ height: height ?? "54svh" }}>
        <span ref={port} id={WIRE_START} className="absolute" />
        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 block w-full" />
        <div className="absolute inset-x-0 top-0 z-30" style={{ height: 0 }}>
          {LAYERS.map((layer, i) => (
            <span key={layer.id} ref={(el) => void (chips.current[i] = el!)} className="board-chip" aria-hidden="true">
              {layer.label}
            </span>
          ))}
          {LAYERS.map((layer, i) => (
            <button
              key={layer.id}
              ref={(el) => void (plugs.current[i] = el!)}
              type="button"
              className="board-plug"
              aria-label={`${layer.label} wire`}
              aria-pressed={plugged[i]}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                press.current = { x: e.clientX, y: e.clientY, dragged: false };
              }}
              onPointerMove={(e) => {
                if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                const p = press.current;
                if (!p.dragged && Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6) return;
                p.dragged = true;
                board.current!.drag(i, ...at(e));
                const near = board.current!.nearSocket(i);
                if (current.current[i] && !near) {
                  change(i, false);
                  board.current!.drag(i, ...at(e));
                }
              }}
              onPointerUp={() => {
                if (!press.current.dragged) return;
                const near = board.current!.nearSocket(i);
                board.current!.release(i);
                if (near && !current.current[i]) change(i, true);
              }}
              onPointerCancel={() => board.current!.release(i)}
              onClick={() => {
                // A drag also ends in a click; only a real tap or key press should toggle
                if (press.current.dragged) press.current.dragged = false;
                else change(i, !current.current[i]);
              }}
            />
          ))}
        </div>
      </div>

      <div ref={caption} className="wrap z-20 flex flex-wrap content-start items-center gap-x-6 pt-11 max-md:min-h-[9.5rem] md:min-h-[6.75rem] md:pt-16">
        <p aria-live="polite" className="relative z-20 max-w-[38rem] text-white">
          {explain(plugged)}
        </p>
        {broken && (
          <button type="button" className="link relative z-20 min-h-11 cursor-pointer text-white" onClick={() => plugged.forEach((on, i) => !on && change(i, true))}>
            Plug everything back in
          </button>
        )}
      </div>
    </div>
  );
}
