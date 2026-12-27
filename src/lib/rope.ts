/** A hanging jumper wire: a chain of points with gravity (Verlet integration). */
export type Point = { x: number; y: number; px: number; py: number };

const COUNT = 18;

export class Rope {
  points: Point[];

  constructor(public anchor: { x: number; y: number }, public length: number) {
    this.points = Array.from({ length: COUNT }, (_, i) => {
      const y = anchor.y + (length * i) / (COUNT - 1);
      return { x: anchor.x, y, px: anchor.x, py: y };
    });
  }

  get end() {
    return this.points[COUNT - 1];
  }

  /** Moves the chain one tick. `held` pins the loose end. Returns how much it moved. */
  step(gravity: number, held: { x: number; y: number } | null): number {
    let motion = 0;
    for (const p of this.points) {
      const vx = (p.x - p.px) * 0.94;
      const vy = (p.y - p.py) * 0.94;
      motion = Math.max(motion, Math.abs(vx) + Math.abs(vy));
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + gravity;
    }
    const segment = this.length / (COUNT - 1);
    const { points, anchor, end } = this;
    const pin = () => {
      points[0].x = anchor.x;
      points[0].y = anchor.y;
      if (!held) return;
      end.x = held.x;
      end.y = held.y;
    };
    // This loop runs thousands of times per frame, so it sticks to plain arithmetic
    for (let k = 0; k < 24; k++) {
      pin();
      for (let i = 1; i < COUNT; i++) {
        const a = points[i - 1];
        const b = points[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const shift = (d - segment) / d / 2;
        a.x += dx * shift;
        a.y += dy * shift;
        b.x -= dx * shift;
        b.y -= dy * shift;
      }
    }
    pin();
    return motion;
  }

  trace(ctx: CanvasRenderingContext2D) {
    const p = this.points;
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    for (let i = 1; i < COUNT - 1; i++) ctx.quadraticCurveTo(p[i].x, p[i].y, (p[i].x + p[i + 1].x) / 2, (p[i].y + p[i + 1].y) / 2);
    ctx.lineTo(this.end.x, this.end.y);
  }
}
