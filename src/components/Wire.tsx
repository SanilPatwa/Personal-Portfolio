import { useEffect, useRef } from "react";
import { moments, PIECES, pointAt, route, schedule, type Layout, type Spot } from "../lib/route";

/** The hero board and the contact sign each place an element with one of these ids on a hole. */
export const WIRE_START = "wire-start";
export const WIRE_END = "wire-end";

const ROOM = 12; // space around each piece for its thickness and shadow
const LEAD = 18; // the wire is cut this far behind the tip, where the plug hides it

const shift = (x: number, y: number) => `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;

/**
 * One long jumper wire that follows the visitor down the page. It starts in the hero board,
 * and when its tip reaches the contact sign it plugs in and `onPlug` switches the sign on.
 *
 * Each piece is drawn once, inside a window that hides it. Scrolling slides the window open
 * and the drawing the other way by the same amount, so the wire stays put while more of it
 * shows. The browser runs all of this straight from the scroll position without redrawing
 * anything, which is what keeps it smooth on phones.
 */
export function Wire({ onPlug }: { onPlug: (plugged: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const report = useRef(onPlug);
  report.current = onPlug;

  useEffect(() => {
    const root = box.current!;
    const main = root.parentElement!;
    const windows = [...root.querySelectorAll<HTMLElement>("[data-window]")];
    const drawings = windows.map((w) => w.firstElementChild as SVGSVGElement);
    const [base, tip] = root.querySelectorAll<SVGSVGElement>("[data-plug]");
    const pin = tip.querySelector<SVGElement>("[data-pin]")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Without scroll timelines (Firefox, older Safari) the scroll event moves the animations instead
    const timeline = !still && "ScrollTimeline" in window ? new ScrollTimeline({ source: document.documentElement }) : null;

    let animations: Animation[] = [];
    let measured = "";
    let screen = 0;
    let max = 1; // furthest scroll position
    let plugsInAt = 0; // scroll position where the tip reaches the sign
    let plugged = false;

    const follow = () => {
      if (!timeline) for (const a of animations) a.currentTime = still ? 1000 : Math.min(1, window.scrollY / max) * 1000;
      const now = still || window.scrollY >= plugsInAt - 1;
      if (now === plugged) return;
      plugged = now;
      pin.style.opacity = now ? "0" : "1"; // the pin is inside the board once it's plugged in
      report.current(now);
    };

    /** Reads where everything is and lays the wire again. Runs whenever the page changes size. */
    const measure = () => {
      const page = main.getBoundingClientRect();
      const element = (id: string) => document.getElementById(id)!;
      const spot = (id: string): Spot => {
        const r = element(id).getBoundingClientRect();
        return { x: r.left - page.left, y: r.top - page.top };
      };
      const margin = element("projects").querySelector(".wrap")!.getBoundingClientRect().left - page.left;
      const edge = Math.min(margin / 2, 34);
      const layout: Layout = {
        start: spot(WIRE_START),
        end: spot(WIRE_END),
        left: edge,
        right: page.width - edge,
        timeline: spot("timeline").y,
        skills: spot("skills").y,
        contact: spot("contact").y,
        gap: parseFloat(getComputedStyle(element("timeline")).paddingTop),
        slack: edge * 0.45,
      };
      screen = window.innerHeight;
      max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const now = JSON.stringify([layout, screen, max]);
      if (now === measured) return;
      measured = now;

      const scale = page.width < 700 ? 0.68 : 1;
      const room = ROOM * scale;
      root.style.setProperty("--wire", `${8.5 * scale}px`);
      const pieces = route(layout);
      const stops = schedule(layout, pieces, { top: page.top + window.scrollY, screen, max });
      const lead = LEAD * scale;
      const frames = moments(pieces, stops, max, [lead - 2 * room, lead]);
      plugsInAt = stops[stops.length - 1][0];

      const along = (length: number): Spot => {
        let i = 0;
        while (i < pieces.length - 1 && length > pieces[i].length) length -= pieces[i++].length;
        return pointAt(pieces[i], length);
      };
      const plugAt = (length: number, towards: number) => {
        const a = along(length);
        const b = along(towards);
        const turn = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;
        return `${shift(a.x, a.y)} rotate(${turn.toFixed(4)}rad) scale(${scale})`;
      };

      const next: Animation[] = [];
      const animate = (target: Element, keyframes: Keyframe[]) => {
        const animation = target.animate(keyframes, timeline ? { timeline, fill: "both" } : { duration: 1000, fill: "both" });
        if (!timeline) animation.pause();
        next.push(animation);
      };

      let before = 0;
      pieces.forEach((piece, i) => {
        const { d, box, heads, length } = piece;
        const x = Math.floor(box.left - room);
        const y = Math.floor(box.top - room);
        const width = Math.ceil(box.right + room) - x;
        const height = Math.ceil(box.bottom + room) - y;
        Object.assign(windows[i].style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
        drawings[i].setAttribute("viewBox", `${x} ${y} ${width} ${height}`);
        for (const path of drawings[i].children) path.setAttribute("d", d);

        // How far the window has to slide so that it ends just behind the tip
        const slides = frames.map((frame) => {
          const out = Math.max(-2 * room, Math.min(length, frame.length - lead - before));
          const cut = pointAt(piece, out);
          return { x: heads ? cut.x - (heads < 0 ? box.left : box.right) : 0, y: cut.y - box.bottom + Math.min(0, out) };
        });
        before += length;

        // Leave out the long waits before and after this window moves
        const moves = (k: number) => !!slides[k - 1] && !!slides[k] && (slides[k].x !== slides[k - 1].x || slides[k].y !== slides[k - 1].y);
        const useful = frames
          .map(({ offset }, k) => ({ offset, ...slides[k] }))
          .filter((_, k) => k === 0 || k === frames.length - 1 || moves(k) || moves(k + 1));
        animate(windows[i], useful.map((s) => ({ offset: s.offset, transform: shift(s.x, s.y) })));
        animate(drawings[i], useful.map((s) => ({ offset: s.offset, transform: shift(-s.x, -s.y) })));
      });

      animate(tip, frames.map(({ offset, length }) => ({ offset, transform: plugAt(length, length - 12) })));
      base.style.transform = plugAt(0, 12);

      if (!animations.length) {
        root.style.visibility = "visible";
        // After the hero's own three wires have plugged in, this one drops out of the board
        const hang = stops[0][1] - 52 * scale;
        const drop = (target: Element, x: number, y: number) =>
          still ||
          target.animate({ translate: [`${x}px ${y}px`, "0px 0px"] }, { duration: 750, delay: 1100, easing: "cubic-bezier(0.3, 1.5, 0.5, 1)", fill: "backwards" });
        drop(windows[0], 0, -hang);
        drop(drawings[0], 0, hang);
        drop(tip, layout.start.x - along(stops[0][1]).x, -hang);
      }
      for (const a of animations) a.cancel();
      animations = next;
      follow();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(main);
    // Phones change height a little whenever the address bar hides, which doesn't matter here
    const resized = () => Math.abs(window.innerHeight - screen) > 120 && measure();
    window.addEventListener("resize", resized);
    window.addEventListener("scroll", follow, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resized);
      window.removeEventListener("scroll", follow);
      for (const a of animations) a.cancel();
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="page-wire">
      {Array.from({ length: PIECES }, (_, i) => (
        <div key={i} data-window className="page-wire-window">
          <svg className="page-wire-drawing">
            <path className="page-wire-shadow" />
            <path className="page-wire-edge" />
            <path className="page-wire-core" />
          </svg>
        </div>
      ))}
      <Plug />
      <Plug pin />
    </div>
  );
}

/** The black plastic end of the wire, drawn pointing down with its hole at 0,0. */
function Plug({ pin = false }: { pin?: boolean }) {
  return (
    <svg data-plug viewBox="-9 -28 18 44" className="page-wire-plug">
      {pin && <rect data-pin x="-1.75" y="0" width="3.5" height="14" fill="#d9b45b" />}
      <rect x="-7" y="-26" width="14" height="29" rx="2" fill="#171b20" />
      <rect x="-3" y="-19" width="6" height="11" fill="#3d454e" />
    </svg>
  );
}
