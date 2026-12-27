import { drawHole, LedField, makeLedSprite } from "./led";
import { Rope } from "./rope";

/** The three wires on the hero board, left to right. */
export const LAYERS = [
  { id: "frontend", label: "Frontend", color: "#ffc21a", shade: "#c98a00" },
  { id: "backend", label: "Backend", color: "#17a860", shade: "#0b6e3d" },
  { id: "database", label: "Database", color: "#ff7a1f", shade: "#bf4c00" },
] as const;

export type Plugged = [boolean, boolean, boolean];
export const OVERHANG = 80; // px below the board where loose wires can hang

type Wire = { rope: Rope; socket: { x: number; y: number }; plugged: boolean; drag: { x: number; y: number } | null; travel: { from: { x: number; y: number }; t: number } | null };

/** What the LEDs say for a given set of connected wires. */
function message([frontend, backend, database]: Plugged, narrow: boolean): string[] {
  if (!frontend) return [];
  if (!backend) return narrow ? ["ERROR", "502"] : ["ERROR 502"];
  if (!database) return narrow ? ["NO", "DATA"] : ["NO DATA"];
  return narrow ? ["SANIL", "PATWA"] : ["SANIL PATWA"];
}

/**
 * Draws the hero breadboard and runs its wires.
 * The animation loop only runs while something is moving, then stops itself.
 */
export class Board {
  private ctx: CanvasRenderingContext2D;
  private base = document.createElement("canvas");
  private lit = document.createElement("canvas"); // the board with its LEDs, once they stop changing
  private litReady = false;
  private sprite!: HTMLCanvasElement;
  private leds!: LedField;
  private wires: Wire[] = [];
  private cell = 20;
  private x0 = 0;
  private displayTop = 0;
  private narrow = false;
  /** The hole where the page-long wire starts, near the right margin. */
  port = { x: 0, y: 0 };
  private width = 0;
  private height = 0;
  private dpr = 1;
  private frame = 0;
  private last = 0;
  private quiet = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private plugs: HTMLElement[],
    private chips: HTMLElement[],
    private still: boolean, // reduced motion: jump straight to the final state
  ) {
    this.ctx = canvas.getContext("2d")!;
  }

  /** Measures, lays everything out and redraws the static board. Returns the board's height. */
  layout(width: number, viewportHeight: number, margin: number, plugged: Plugged): number {
    this.width = width;
    this.narrow = width < 700;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    const displayRows = this.narrow ? 17 : 9;
    const lowerRows = this.narrow ? 9 : 7;
    const totalRows = displayRows + lowerRows + 6;
    const cell = this.narrow ? width / 32 : Math.min(width / 70, 25, Math.max(10, (viewportHeight * 0.54) / totalRows));
    this.cell = cell;
    const cols = Math.ceil(width / cell) + 1;
    // Keep the column count odd so centred text lands exactly on the holes
    const evenCols = cols % 2 ? cols : cols + 1;
    this.x0 = width / 2 - ((evenCols - 1) / 2) * cell;
    this.displayTop = 4 * cell;
    const lowerTop = this.displayTop + (displayRows + 0.9) * cell;
    this.height = totalRows * cell;

    const cssHeight = this.height + OVERHANG;
    for (const c of [this.canvas, this.base, this.lit]) {
      c.width = Math.round(width * this.dpr);
      c.height = Math.round(cssHeight * this.dpr);
    }
    this.canvas.style.height = `${cssHeight}px`;

    this.sprite = makeLedSprite(cell, this.dpr);
    this.leds = new LedField(evenCols, displayRows);
    this.drawBase(evenCols, displayRows, lowerRows, lowerTop);

    // Chips and wires. Everything snaps to holes.
    const snapX = (x: number) => this.x0 + Math.round((x - this.x0) / cell) * cell;
    this.port = { x: snapX(width - margin / 2), y: lowerTop + (lowerRows - 1) * cell };
    const content = Math.min(width - (this.narrow ? 24 : 80), 1240);
    const left = (width - content) / 2;
    const chipW = (this.narrow ? 7 : 9) * cell;
    this.wires = LAYERS.map((_, i) => {
      const chipX = snapX(left + (content / 3) * i) - cell / 2;
      const chipRow = this.narrow ? 4 : 2; // the row a wire leaves from
      const chipY = lowerTop + (chipRow - 0.5) * cell;
      Object.assign(this.chips[i].style, {
        transform: `translate(${chipX}px, ${chipY}px)`,
        width: `${chipW}px`,
        height: `${3 * cell}px`,
      });
      const anchor = { x: chipX + chipW + cell / 2, y: lowerTop + chipRow * cell };
      const socket = { x: anchor.x + (this.narrow ? 1 : 5) * cell, y: this.displayTop + (displayRows - 1) * cell };
      const reach = Math.hypot(socket.x - anchor.x, socket.y - anchor.y);
      const rope = new Rope(anchor, reach * (this.narrow ? 1.1 : 1.22));
      if (plugged[i]) for (let k = 0; k < 160; k++) rope.step(cell * 0.03, socket);
      return { rope, socket, plugged: plugged[i], drag: null, travel: null };
    });
    this.show(true);
    this.wake();
    return this.height;
  }

  private get state(): Plugged {
    return this.wires.map((w) => w.plugged) as Plugged;
  }

  private show(instant = false) {
    const lines = message(this.state, this.narrow);
    const top = this.narrow && lines.length === 1 ? 5 : 1;
    this.leds.show(lines, top, instant || this.still);
    this.litReady = false;
  }

  /** `quietly` keeps the LEDs dark, used while the intro is still plugging wires in. */
  setPlugged(i: number, plugged: boolean, quietly = false) {
    const wire = this.wires[i];
    if (!wire || wire.plugged === plugged) return;
    wire.plugged = plugged;
    wire.drag = null;
    if (plugged) {
      if (!this.still) wire.travel = { from: { x: wire.rope.end.x, y: wire.rope.end.y }, t: 0 };
    } else {
      wire.travel = null;
      wire.rope.end.px = wire.rope.end.x - this.cell * 0.35; // a small kick as it comes out
      wire.rope.end.py = wire.rope.end.y + this.cell * 0.4;
    }
    if (this.still) for (let k = 0; k < 400; k++) wire.rope.step(this.cell * 0.03, plugged ? wire.socket : null);
    if (!quietly) this.show();
    this.wake();
  }

  /** The page scrolled by `dy`. Loose loops of wire lag behind the board, so they swing. */
  sway(dy: number) {
    const push = Math.max(-1, Math.min(1, dy / 40)) * this.cell * 0.045;
    for (const w of this.wires) {
      if (w.drag || w.travel) continue;
      for (const p of w.rope.points) {
        p.px -= push;
        p.py -= Math.abs(push) * 0.5;
      }
    }
    this.wake();
  }

  /** Follows the pointer. Coordinates are relative to the canvas. */
  drag(i: number, x: number, y: number) {
    const { rope } = this.wires[i];
    const dx = x - rope.anchor.x;
    const dy = y - rope.anchor.y;
    const reach = Math.min(1, (rope.length * 1.02) / (Math.hypot(dx, dy) || 1));
    this.wires[i].travel = null;
    this.wires[i].drag = { x: rope.anchor.x + dx * reach, y: rope.anchor.y + dy * reach };
    this.wake();
  }

  /** Is the held end close enough to its socket to count as plugged in? */
  nearSocket(i: number): boolean {
    const { drag, socket } = this.wires[i];
    return !!drag && Math.hypot(drag.x - socket.x, drag.y - socket.y) < Math.max(this.cell * 1.8, 26);
  }

  release(i: number) {
    this.wires[i].drag = null;
    this.wake();
  }

  private wake() {
    this.quiet = 0;
    if (!this.frame) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private tick = (now: number) => {
    const ms = Math.min(40, now - this.last);
    this.last = now;
    const fading = this.leds.step(ms);
    let moving = fading;
    // Fixed-size steps keep the wires behaving the same on 60 Hz and 144 Hz screens
    this.carry += ms;
    while (this.carry >= 8) {
      this.carry -= 8;
      for (const w of this.wires) {
        let held = w.drag ?? (w.plugged ? w.socket : null);
        if (w.travel && !w.drag) {
          w.travel.t = Math.min(1, w.travel.t + 8 / 320);
          const e = 1 - (1 - w.travel.t) ** 3;
          held = { x: w.travel.from.x + (w.socket.x - w.travel.from.x) * e, y: w.travel.from.y + (w.socket.y - w.travel.from.y) * e };
          if (w.travel.t === 1) w.travel = null;
          moving = true;
        }
        if (w.rope.step(this.cell * 0.03, held) > 0.12) moving = true;
      }
    }
    this.draw(fading);
    this.quiet = moving ? 0 : this.quiet + 1;
    this.frame = this.quiet < 30 ? requestAnimationFrame(this.tick) : 0;
  };
  private carry = 0;

  destroy() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private drawBase(cols: number, displayRows: number, lowerRows: number, lowerTop: number) {
    const ctx = this.base.getContext("2d")!;
    const { cell, width, height, x0 } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, width, height + OVERHANG);

    // Cast shadow, board edge, then the plastic top
    const shadow = ctx.createLinearGradient(0, height, 0, height + 26);
    shadow.addColorStop(0, "rgba(6, 24, 52, 0.42)");
    shadow.addColorStop(1, "rgba(6, 24, 52, 0)");
    ctx.fillStyle = shadow;
    ctx.fillRect(0, height, width, 26);
    ctx.fillStyle = "#c3cacd";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#eef1f1";
    ctx.fillRect(0, 0, width, height - 7);

    // Power rails
    const row = (y: number, skip = false) => {
      for (let c = 0; c < cols; c++) {
        if (skip && c % 6 === 5) continue;
        drawHole(ctx, x0 + c * cell, y, cell);
      }
    };
    row(1.2 * cell, true);
    row(2.2 * cell, true);
    ctx.fillStyle = "#e23427";
    ctx.fillRect(0, 0.45 * cell, width, 2);
    ctx.fillStyle = "#1f5fa8";
    ctx.fillRect(0, 2.95 * cell, width, 2);

    for (let r = 0; r < displayRows; r++) row(this.displayTop + r * cell);

    // The channel down the middle
    const channel = this.displayTop + (displayRows - 0.35) * cell;
    ctx.fillStyle = "#cfd6d8";
    ctx.fillRect(0, channel, width, cell * 0.65);
    ctx.fillStyle = "#b3bcc0";
    ctx.fillRect(0, channel, width, 2);

    for (let r = 0; r < lowerRows; r++) row(lowerTop + r * cell);
  }

  /** Copies the board and its LEDs onto a canvas. */
  private drawBoard(ctx: CanvasRenderingContext2D) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.drawImage(this.base, 0, 0);
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.leds.draw(ctx, this.sprite, this.x0, this.displayTop, this.cell);
  }

  private draw(fading: boolean) {
    const { ctx, cell } = this;
    if (fading) this.drawBoard(ctx);
    else {
      if (!this.litReady) {
        this.drawBoard(this.lit.getContext("2d")!);
        this.litReady = true;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.drawImage(this.lit, 0, 0);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const thick = Math.max(6, cell * 0.42);

    this.wires.forEach((w, i) => {
      const { color, shade } = LAYERS[i];
      ctx.save();
      ctx.translate(cell * 0.18, cell * 0.36);
      w.rope.trace(ctx);
      ctx.strokeStyle = "rgba(16, 36, 61, 0.2)";
      ctx.lineWidth = thick;
      ctx.stroke();
      ctx.restore();

      // An empty socket is ringed in its wire's colour, so people know where it goes
      if (!w.plugged) {
        ctx.beginPath();
        ctx.arc(w.socket.x, w.socket.y, cell * 0.62, 0, Math.PI * 2);
        ctx.strokeStyle = shade;
        ctx.lineWidth = Math.max(2, cell * 0.16);
        ctx.stroke();
      }

      w.rope.trace(ctx);
      ctx.strokeStyle = shade;
      ctx.lineWidth = thick;
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = thick * 0.72;
      ctx.stroke();

      this.drawPlug(w.rope.points[0], w.rope.points[2], false);
      this.drawPlug(w.rope.end, w.rope.points[w.rope.points.length - 3], !w.plugged || !!w.drag);
      this.plugs[i].style.transform = `translate(${w.rope.end.x}px, ${w.rope.end.y}px) translate(-50%, -50%)`;
    });
  }

  /** The black plastic end of a jumper wire, with its metal pin when it's out of the board. */
  private drawPlug(at: { x: number; y: number }, towards: { x: number; y: number }, pin: boolean) {
    const { ctx, cell } = this;
    const w = Math.max(9, cell * 0.68);
    const h = Math.max(16, cell * 1.3);
    ctx.save();
    ctx.translate(at.x, at.y);
    ctx.rotate(Math.atan2(towards.y - at.y, towards.x - at.x) + Math.PI / 2);
    if (pin) {
      ctx.fillStyle = "#d9b45b";
      ctx.fillRect(-w * 0.12, 0, w * 0.24, h * 0.55);
    }
    ctx.fillStyle = "#171b20";
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h, w, h * 1.12, w * 0.16);
    ctx.fill();
    ctx.fillStyle = "#3d454e";
    ctx.fillRect(-w * 0.22, -h * 0.72, w * 0.44, h * 0.42);
    ctx.restore();
  }
}
