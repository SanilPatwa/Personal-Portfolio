import { useRef, useState } from "react";
import { StretchHeading } from "../components/StretchHeading";
import { projects, skills } from "../data";
import { useArrive } from "../lib/useArrive";

/** Same colours as the hero wires, so frontend is always yellow, and so on. */
const COLORS: Record<string, string> = {
  Frontend: "#ffc21a",
  Backend: "#17a860",
  Databases: "#ff7a1f",
  Tools: "#1f5fa8",
  Other: "#7b8794",
};

const pins = skills.flatMap((g) => g.items.map((name) => ({ name, group: g.group })));
const half = Math.ceil(pins.length / 2);
// Real chips number their pins down the left side, then back up the right
const left = pins.slice(0, half).map((p, i) => ({ ...p, n: i + 1 }));
const right = pins.slice(half).map((p, i) => ({ ...p, n: half + i + 1 })).reverse();

export function Skills() {
  const [project, setProject] = useState<string | null>(null);
  const chosen = projects.find((p) => p.title === project);
  const isOn = (name: string) => !chosen || [...chosen.stack, ...chosen.hosting].includes(name);

  const chip = useRef<HTMLDivElement>(null);
  useArrive(chip, ".pin");

  /** One leg of the chip and its label. The leg slides out of the body when its row scrolls into view. */
  const pin = (p: { name: string; group: string; n: number }, side: "left" | "right") => {
    const on = isOn(p.name);
    return (
      <li
        key={p.n}
        className={`pin flex min-h-11 flex-1 items-center gap-2 text-[0.95rem] leading-tight sm:gap-4 sm:text-lg ${side === "left" ? "flex-row text-right" : "flex-row-reverse text-left"}`}
      >
        <span className={`pin-name flex-1 ${on ? "font-semibold text-ink" : "text-[#66737f]"}`}>
          {p.name}
          <span className="sr-only">
            {" "}
            ({p.group}
            {chosen ? (on ? `, used in ${chosen.title}` : `, not used in ${chosen.title}`) : ""})
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`pin-leg h-4 w-4 shrink-0 sm:w-14 ${side === "left" ? "origin-right" : "origin-left"}`}
          style={{ background: on ? COLORS[p.group] : "#c3cacd" }}
        />
      </li>
    );
  };

  return (
    <section id="skills" className="bg-plastic py-20 md:py-32">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[4fr_7fr]">
        <div>
          <StretchHeading lines={["Skills,", "pin by pin"]} className="text-[clamp(min(2.1rem,9.4vw),4vw,3.6rem)]" />
          <p className="mt-6 max-w-[30rem] text-lg">
            {pins.length} pins, one per skill. Pick a project to see which ones it uses.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:items-start" role="group" aria-label="Highlight skills by project">
            {[null, ...projects.map((p) => p.title)].map((title) => (
              <button
                key={title ?? "all"}
                type="button"
                aria-pressed={project === title}
                onClick={() => setProject(title)}
                className={`btn ${project === title ? "btn-ink border-2 border-ink" : "btn-line"}`}
              >
                {title ?? "All skills"}
              </button>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {skills.map((g) => (
              <li key={g.group} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-4 w-6" style={{ background: COLORS[g.group] }} />
                {g.group}
              </li>
            ))}
          </ul>
        </div>

        <div ref={chip} className="grid grid-cols-[1fr_3.25rem_1fr] sm:grid-cols-[1fr_11rem_1fr]">
          <ul className="flex flex-col py-4">{left.map((p) => pin(p, "left"))}</ul>
          <div aria-hidden="true" className="relative flex justify-between bg-chip px-2 py-4 text-sm text-[#aeb8c1] shadow-[0_6px_0_#05070a] sm:px-3">
            <span className="absolute top-0 left-1/2 h-4 w-8 -translate-x-1/2 rounded-b-full bg-plastic sm:h-6 sm:w-12" />
            <Numbers items={left} />
            <span className="display absolute inset-0 grid place-items-center text-[1.35rem] text-white [writing-mode:vertical-rl] sm:text-[2.6rem]">
              Sanil Patwa
            </span>
            <Numbers items={right} />
          </div>
          <ul className="flex flex-col py-4">{right.map((p) => pin(p, "right"))}</ul>
        </div>
      </div>
    </section>
  );
}

function Numbers({ items }: { items: { n: number }[] }) {
  return (
    <span className="hidden flex-col sm:flex">
      {items.map((p) => (
        <span key={p.n} className="flex min-h-11 flex-1 items-center">
          {p.n}
        </span>
      ))}
    </span>
  );
}
