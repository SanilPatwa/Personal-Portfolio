import { useReveal } from '../hooks/useReveal';
import { facts } from '../data/content';

export default function About() {
  const textRef = useReveal();
  const factsRef = useReveal();

  return (
    <section id="about">
      <div className="wrap">
        <div className="section-label">01 / Profile</div>
        <h2 className="section-title">
          The operational mindset brought to full-stack engineering.
        </h2>

        <div className="about-grid grid-2">
          <div ref={textRef} className="about-text reveal">
            <p>
              I graduated in 2025 with a B.Tech in Electronics and Communication. My trajectory
              shifted towards full-stack development not by chance, but necessity. I spent my time
              operating live, client-facing systems — WhatsApp API dashboards and intricate
              automation workflows — for small businesses handling real-world operations.
            </p>
            <p>
              This experience provided a crucial perspective missing in many junior developers: an
              intrinsic understanding of <strong>what breaks in production</strong>. I know how
              critical it is for a lead tracking sheet not to fail during peak hours.
            </p>
            <p>
              Now, I translate that focus on reliability into code. My flagship project, a Field
              Sales CRM for ABJA, was built specifically because I watched their previous Google
              Sheets workflow struggle and knew exactly what required automation.
            </p>
          </div>

          <div ref={factsRef} className="facts reveal">
            {facts.map((fact) => (
              <div key={fact.label} className="fact">
                <div className="fact-label">{fact.label}</div>
                <div className="fact-value">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
