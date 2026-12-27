/** Works out the path of the wire that runs down the page (see components/Wire.tsx). */
export type Spot = { x: number; y: number };
type Curve = [from: Spot, pull1: Spot, pull2: Spot, to: Spot];
export type Stop = [scroll: number, length: number];

export type Layout = {
  start: Spot; // hole on the hero board
  end: Spot; // hole on the contact sign
  left: number; // centre of the left page margin
  right: number; // centre of the right page margin
  timeline: number; // top of each section the wire crosses into
  skills: number;
  contact: number;
  gap: number; // empty space above and below a section's content
  slack: number; // how far the wire wanders from a straight line
};

/** One stretch of the wire. */
export type Piece = {
  d: string; // the stretch as an SVG path
  length: number;
  heads: -1 | 0 | 1; // crossings head left or right; 0 is a stretch straight down a margin
  box: { left: number; top: number; right: number; bottom: number };
  spots: Spot[]; // points along it…
  at: number[]; // …and how far along each one is
};

/** A smooth S from one point to another, leaving and arriving vertically. */
const swoop = (a: Spot, b: Spot): Curve => {
  const pull = (b.y - a.y) * 0.75;
  return [a, { x: a.x, y: a.y + pull }, { x: b.x, y: b.y - pull }, b];
};

/** A long stretch down a margin: almost straight, with gentle bends so it reads as a wire. */
const run = (x: number, from: number, to: number, slack: number): Curve[] => {
  const bends = Math.max(1, Math.round((to - from) / 360));
  const step = (to - from) / bends;
  return Array.from({ length: bends }, (_, i) => {
    const y = from + i * step;
    const side = x + (i % 2 ? -slack : slack);
    // The first and last bends start and finish vertically, so the pieces join up smoothly
    return [
      { x, y },
      { x: i ? side : x, y: y + step / 3 },
      { x: i < bends - 1 ? side : x, y: y + (step * 2) / 3 },
      { x, y: y + step },
    ];
  });
};

function piece(curves: Curve[], heads: Piece["heads"] = 0): Piece {
  const start = curves[0][0];
  // Starts 1px early, so there's no hairline gap where two pieces meet
  let d = `M${start.x} ${start.y - 1}V${start.y}`;
  const spots = [start];
  const at = [0];
  for (const [a, b, c, e] of curves) {
    d += `C${b.x} ${b.y} ${c.x} ${c.y} ${e.x} ${e.y}`;
    // Crossings bend tightly, so they get more points than the long, nearly straight stretches
    const steps = Math.ceil((Math.abs(e.x - a.x) + Math.abs(e.y - a.y)) / (Math.abs(e.x - a.x) > 20 ? 24 : 80));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      const mix = (k: "x" | "y") => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * e[k];
      const spot = { x: mix("x"), y: mix("y") };
      const last = spots[spots.length - 1];
      at.push(at[at.length - 1] + Math.hypot(spot.x - last.x, spot.y - last.y));
      spots.push(spot);
    }
  }
  const xs = spots.map((s) => s.x);
  const end = spots[spots.length - 1];
  const box = { left: Math.min(...xs), top: start.y, right: Math.max(...xs), bottom: end.y };
  return { d, length: at[at.length - 1], heads, box, spots, at };
}

/** The point this far along a piece. */
export function pointAt({ spots, at, length }: Piece, distance: number): Spot {
  if (distance <= 0) return spots[0];
  if (distance >= length) return spots[spots.length - 1];
  let low = 0;
  let high = at.length - 1;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (at[middle] > distance) high = middle;
    else low = middle;
  }
  const t = (distance - at[low]) / (at[high] - at[low]);
  return { x: spots[low].x + (spots[high].x - spots[low].x) * t, y: spots[low].y + (spots[high].y - spots[low].y) * t };
}

export const PIECES = 6;

/**
 * Down the right margin past Projects, across to the left for the Timeline, back to the
 * right for Skills and About, then into the contact sign. Crossings stay inside the empty
 * space between sections.
 */
export function route({ start, end, left, right, timeline, skills, contact, gap, slack }: Layout): Piece[] {
  const d = gap * 0.74;
  const drop = { x: right, y: start.y + 90 };
  const a = { x: right, y: timeline - d };
  const b = { x: left, y: timeline + d };
  const c = { x: left, y: skills - d };
  const e = { x: right, y: skills + d };
  const f = { x: right, y: contact - gap * 0.66 };
  return [
    piece([swoop(start, drop), ...run(right, drop.y, a.y, slack)]),
    piece([swoop(a, b)], -1),
    piece(run(left, b.y, c.y, slack)),
    piece([swoop(c, e)], 1),
    piece(run(right, e.y, f.y, slack)),
    piece([swoop(f, end)], end.x < f.x ? -1 : 1),
  ];
}

/**
 * Pairs scroll positions with wire lengths, so the tip stays on screen: it drops to about
 * 80% of the way down before each crossing, which leaves plenty of scrolling for the sweep.
 */
export function schedule(
  l: Layout,
  pieces: Piece[],
  page: { top: number; screen: number; max: number }, // where <main> starts, screen height, furthest scroll
): Stop[] {
  const d = l.gap * 0.74;
  const at = (y: number, share: number) => page.top + y - page.screen * share;
  const ends = [
    at(l.timeline - d, 0.82),
    at(l.timeline + d, 0.45),
    at(l.skills - d, 0.82),
    at(l.skills + d, 0.45),
    at(l.contact - l.gap * 0.66, 0.78),
    Math.min(at(l.end.y, 0.58), page.max - 2), // always reachable, even on tall screens
  ];
  let total = 0;
  let last = 0;
  const stops: Stop[] = [[0, Math.min(110, pieces[0].length)]];
  pieces.forEach(({ length }, i) => {
    last = Math.max(last + 1, ends[i]);
    stops.push([last, (total += length)]);
  });
  return stops;
}

/** The scroll position at which this much wire is out. */
function scrollAt(stops: Stop[], length: number): number {
  const i = Math.max(1, stops.findIndex(([, l]) => l >= length));
  const [s0, l0] = stops[i - 1];
  const [s1, l1] = stops[i];
  return s0 + ((length - l0) / (l1 - l0)) * (s1 - s0);
}

/**
 * How much wire is out at a series of scroll positions, close enough together that moving
 * in straight lines between them looks curved. Offset 0 is the top of the page, 1 the bottom.
 * `changes` are distances from the start of each piece where something starts or stops moving.
 */
export function moments(pieces: Piece[], stops: Stop[], max: number, changes: number[]): { offset: number; length: number }[] {
  const first = stops[0][1];
  const lengths = new Set([first]);
  let total = 0;
  for (const piece of pieces) {
    for (const far of [...piece.at, ...changes]) lengths.add(total + far);
    total += piece.length;
  }
  const inOrder = [...lengths].filter((length) => length >= first && length <= total).sort((a, b) => a - b);
  return [...inOrder.map((length) => ({ offset: Math.min(1, scrollAt(stops, length) / max), length })), { offset: 1, length: total }];
}
