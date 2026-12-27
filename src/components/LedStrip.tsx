import { useEffect, useRef } from "react";
import { canShow, drawHole, LedField, makeLedSprite, textCols } from "../lib/led";

/** A single-line LED strip that shows whatever text it's given. */
export function LedStrip({ text }: { text: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const show = useRef<(text: string) => void>(() => {});
  const latest = useRef(text);
  latest.current = text;

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;

    const setup = () => {
      width = el.parentElement!.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cell = Math.max(width / 71, Math.min(width / 49, 12)); // at least 8 letters on a phone
      const cols = Math.ceil(width / cell / 2) * 2 + 1;
      const rows = 11;
      const x0 = width / 2 - ((cols - 1) / 2) * cell;
      const y0 = cell;
      const height = (rows + 1) * cell;
      el.style.height = `${height}px`;
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      const sprite = makeLedSprite(cell, dpr);
      const leds = new LedField(cols, rows);

      let last = 0;
      const tick = (now: number) => {
        const moving = leds.step(Math.min(40, now - last));
        last = now;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = "#eef1f1";
        ctx.fillRect(0, 0, width, height);
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) drawHole(ctx, x0 + c * cell, y0 + r * cell, cell);
        leds.draw(ctx, sprite, x0, y0, cell);
        frame = moving ? requestAnimationFrame(tick) : 0;
      };
      show.current = (value) => {
        let line = [...value.toUpperCase()].filter(canShow).join("");
        while (textCols(line) > cols - 2) line = line.slice(0, -1);
        leds.show([line.trimEnd()], 2, still);
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      };
      show.current(latest.current);
    };

    setup();
    const observer = new ResizeObserver(() => {
      if (el.parentElement!.clientWidth === width) return;
      cancelAnimationFrame(frame);
      frame = 0;
      setup();
    });
    observer.observe(el.parentElement!);
    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
    };
  }, []);

  useEffect(() => show.current(text), [text]);

  return <canvas ref={canvas} aria-hidden="true" className="block w-full" />;
}
