/**
 * Dot-matrix lettering for the breadboards.
 * Each glyph is 5 dots wide and 7 tall; every number is one row, read as 5 bits.
 */
const GLYPHS: Record<string, number[]> = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14],
  D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17], I: [14, 4, 4, 4, 4, 4, 14],
  J: [7, 2, 2, 2, 2, 18, 12], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17], N: [17, 17, 25, 21, 19, 17, 17], O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4], U: [17, 17, 17, 17, 17, 17, 14],
  V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 17, 10, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
  "0": [14, 17, 19, 21, 25, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 2, 4, 8, 31],
  "3": [31, 2, 4, 2, 1, 17, 14], "4": [2, 6, 10, 18, 31, 2, 2], "5": [31, 16, 30, 1, 1, 17, 14],
  "6": [6, 8, 16, 30, 17, 17, 14], "7": [31, 1, 2, 4, 8, 8, 8], "8": [14, 17, 17, 14, 17, 17, 14],
  "9": [14, 17, 17, 15, 1, 2, 12], "-": [0, 0, 0, 31, 0, 0, 0], " ": [0, 0, 0, 0, 0, 0, 0],
};

export const GLYPH_ROWS = 7;
export const textCols = (text: string) => Math.max(0, text.length * 6 - 1);
export const canShow = (char: string) => char in GLYPHS;

/** Lists the [col, row] of every lit dot for a line of text. */
export function textDots(text: string): [number, number][] {
  const dots: [number, number][] = [];
  [...text.toUpperCase()].forEach((char, i) => {
    GLYPHS[char]?.forEach((bits, row) => {
      for (let col = 0; col < 5; col++) if (bits & (16 >> col)) dots.push([i * 6 + col, row]);
    });
  });
  return dots;
}

/** Draws one empty socket in the board. */
export function drawHole(ctx: CanvasRenderingContext2D, x: number, y: number, cell: number) {
  const s = cell * 0.34;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(x - s / 2 - 0.5, y - s / 2 + 0.5, s + 1, s + 1, s * 0.25);
  ctx.fill();
  ctx.fillStyle = "#59636d";
  ctx.beginPath();
  ctx.roundRect(x - s / 2, y - s / 2, s, s, s * 0.2);
  ctx.fill();
}

/** Pre-renders a lit LED, so drawing hundreds of them each frame stays cheap. */
export function makeLedSprite(cell: number, dpr: number): HTMLCanvasElement {
  const size = cell * 2;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = Math.ceil(size * dpr);
  const ctx = sprite.getContext("2d")!;
  ctx.scale(sprite.width / size, sprite.width / size);
  const c = size / 2;

  const glow = ctx.createRadialGradient(c, c, cell * 0.3, c, c, cell);
  glow.addColorStop(0, "rgba(255, 50, 30, 0.38)");
  glow.addColorStop(1, "rgba(255, 50, 30, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  const r = cell * 0.46;
  const body = ctx.createRadialGradient(c - r * 0.3, c - r * 0.35, r * 0.05, c, c, r);
  body.addColorStop(0, "#ff9a83");
  body.addColorStop(0.35, "#ff3b26");
  body.addColorStop(1, "#d4150a");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.fill();
  return sprite;
}

/** Fades a set of LEDs between messages, each dot on its own small random delay. */
export class LedField {
  private value: Float32Array;
  private target: Float32Array;
  private wait: Float32Array;

  constructor(readonly cols: number, readonly rows: number) {
    this.value = new Float32Array(cols * rows);
    this.target = new Float32Array(cols * rows);
    this.wait = new Float32Array(cols * rows);
  }

  /** Shows lines of text, centred. `instant` skips the fade. */
  show(lines: string[], top: number, instant = false) {
    const next = new Float32Array(this.target.length);
    lines.forEach((line, i) => {
      const left = Math.floor((this.cols - textCols(line)) / 2);
      for (const [c, r] of textDots(line)) {
        const col = left + c;
        const row = top + i * (GLYPH_ROWS + 1) + r;
        if (col >= 0 && col < this.cols && row < this.rows) next[row * this.cols + col] = 1;
      }
    });
    for (let i = 0; i < next.length; i++) {
      if (next[i] !== this.target[i]) this.wait[i] = Math.random() * (next[i] ? 420 : 140);
    }
    this.target = next;
    if (instant) this.value.set(next);
  }

  /** Advances the fade. Returns true while anything is still changing. */
  step(ms: number): boolean {
    let moving = false;
    for (let i = 0; i < this.value.length; i++) {
      if (this.value[i] === this.target[i]) continue;
      moving = true;
      if ((this.wait[i] -= ms) > 0) continue;
      const step = ms / 130;
      this.value[i] = this.target[i] ? Math.min(1, this.value[i] + step) : Math.max(0, this.value[i] - step);
    }
    return moving;
  }

  draw(ctx: CanvasRenderingContext2D, sprite: HTMLCanvasElement, x0: number, y0: number, cell: number) {
    for (let i = 0; i < this.value.length; i++) {
      if (!this.value[i]) continue;
      ctx.globalAlpha = this.value[i];
      ctx.drawImage(sprite, x0 + ((i % this.cols) - 1) * cell, y0 + (Math.floor(i / this.cols) - 1) * cell, cell * 2, cell * 2);
    }
    ctx.globalAlpha = 1;
  }
}
