import { useReveal } from '../hooks/useReveal';
import { skills } from '../data/content';

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills">
      <div className="wrap">
        <div className="section-label">04 / Core Stack</div>
        <h2 className="section-title">
          Engineering modern applications, managing modern ops.
        </h2>
        <div ref={ref} className="skills-container reveal">
          {skills.map((group) => (
            <div key={group.group} className="skills-row">
              <div className="skill-group-name">{group.group}</div>
              <div className="skill-list">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
