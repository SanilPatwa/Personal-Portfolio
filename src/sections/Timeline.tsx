import { StretchHeading } from "../components/StretchHeading";
import { certifications, education, experience } from "../data";

/**
 * Work and study drawn as a digital timing diagram: each line goes high while
 * that job or degree was active, all against one shared time axis. Scrolling sweeps each
 * line from 2021 to now, the way a logic analyser draws it (see .wave in index.css).
 */
const FIRST_YEAR = 2021;
const LAST_YEAR = 2026;
const MONTHS = (LAST_YEAR - FIRST_YEAR + 1) * 12;
const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);

/** "2025-10" → position on the axis, 0 to 100 */
const position = (date: string, endOfMonth = false) => {
  const [y, m] = date.split("-").map(Number);
  return (((y - FIRST_YEAR) * 12 + m - (endOfMonth ? 0 : 1)) / MONTHS) * 100;
};

const signals = [
  ...experience.map((e) => ({ title: e.role, place: e.company, period: e.period, start: e.start, end: e.end, points: e.points, color: "#ffc21a" })),
  ...education.map((e) => ({ title: e.degree, place: e.school, period: e.period, start: e.start, end: e.end, points: [] as string[], color: "#4fd693" })),
];

export function Timeline() {
  return (
    <section id="timeline" className="bg-ink py-20 text-white md:py-32">
      <div className="wrap">
        <StretchHeading lines={["Work", "and study"]} />
        <p className="mt-5 max-w-[36rem] text-lg text-[#c6d3e2]">Drawn as a timing diagram. A line goes high while I was there.</p>

        <div className="relative mt-14">
          <Axis />
          <ol>
            {signals.map((s) => (
              <li key={s.title + s.place} className="grid gap-x-10 gap-y-4 border-t border-white/20 py-8 lg:grid-cols-[19rem_1fr]">
                <div>
                  <h3 className="text-xl leading-snug font-bold">{s.title}</h3>
                  <p className="mt-1">{s.place}</p>
                  <p className="text-[#c6d3e2]">{s.period}</p>
                </div>
                <div>
                  <Waveform from={position(s.start)} to={position(s.end, true)} color={s.color} />
                  {s.points.length > 0 && (
                    <ul className="mt-5 max-w-[42rem] list-disc space-y-1 pl-5">
                      {s.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-x-10 gap-y-3 border-t border-white/20 pt-8 lg:grid-cols-[19rem_1fr]">
          <h3 className="text-xl font-bold">Certificates</h3>
          <ul className="space-y-1">
            {certifications.map((c) => (
              <li key={c.name + c.issuer}>
                {c.name}, {c.issuer}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Waveform({ from, to, color }: { from: number; to: number; color: string }) {
  return (
    <div aria-hidden="true" className="wave relative h-14">
      <YearLines />
      <div className="wave-window">
        <div className="wave-drawing py-1.5">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full overflow-visible">
            <rect x={from} y={4} width={to - from} height={32} fill={color} opacity={0.2} />
            <path d={`M0 36H${from}V4H${to}V36H100`} fill="none" stroke={color} strokeWidth={3} vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="wave-beam" />
      </div>
    </div>
  );
}

function Axis() {
  return (
    <div aria-hidden="true" className="grid gap-x-10 pb-3 lg:grid-cols-[19rem_1fr]">
      <div className="hidden lg:block" />
      <div className="grid grid-cols-6 text-[#c6d3e2]">
        {years.map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
    </div>
  );
}

function YearLines() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid grid-cols-6">
      {years.map((y) => (
        <span key={y} className="border-l border-white/20" />
      ))}
    </div>
  );
}
