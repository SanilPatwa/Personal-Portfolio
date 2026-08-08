import { useReveal } from '../hooks/useReveal';
import { experience } from '../data/content';

function LogEntry({ entry }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="log-entry reveal">
      <div className="log-date">{entry.date}</div>
      <div>
        <div className="log-role">{entry.role}</div>
        <div className="log-org">{entry.org}</div>
        <ul className="log-points">
          {entry.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="section-label">02 / Engineering Log</div>
        <h2 className="section-title">
          Operations-first development, validated in production.
        </h2>
        <div className="log">
          {experience.map((entry) => (
            <LogEntry key={entry.org} entry={entry} />
          ))}
        </div>
      </div>
    </section>
  );
}
