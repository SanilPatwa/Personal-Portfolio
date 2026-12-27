import { LeadSorter } from "../components/LeadSorter";
import { projects, type Project } from "../data";

const list = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

function Details({ project: p }: { project: Project }) {
  return (
    <div>
      <h3 className="display display-md">{p.title}</h3>
      <p className="mt-4 max-w-[36rem] text-lg">{p.summary}</p>
      <ul className="mt-5 list-disc space-y-1 pl-5 marker:text-mat">
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p className="mt-5 max-w-[36rem] text-soft">
        Built with {list(p.stack)}. Hosted on {list(p.hosting)}.
      </p>
      <p className="mt-6 flex flex-wrap gap-x-7">
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
            Open the live site<span className="sr-only"> for {p.title} (new tab)</span>
          </a>
        )}
        {p.code && (
          <a href={p.code} target="_blank" rel="noreferrer" className="link inline-flex min-h-11 items-center">
            Read the code<span className="sr-only"> for {p.title} (new tab)</span>
          </a>
        )}
      </p>
    </div>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" className="bg-plastic py-20 md:py-32">
      <div className="wrap">
        <h2 className="display display-lg max-w-[14ch]">Three apps, all live</h2>

        <article className="mt-14 grid items-start gap-x-14 gap-y-10 md:mt-20 lg:grid-cols-[5fr_7fr]">
          <Details project={featured} />
          <LeadSorter />
        </article>

        <div className="mt-24 grid gap-x-14 gap-y-20 md:mt-32 md:grid-cols-2">
          {rest.map((p) => (
            <article key={p.title}>
              {p.image && (
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  loading="lazy"
                  decoding="async"
                  className="mb-8 aspect-[16/10] w-full border-2 border-ink object-cover object-top"
                />
              )}
              <Details project={p} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
