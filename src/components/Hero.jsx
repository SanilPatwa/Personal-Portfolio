import { useReveal } from '../hooks/useReveal';
import { statusItems } from '../data/content';

export default function Hero() {
  const textRef = useReveal();
  const photoRef = useReveal();
  const panelRef = useReveal();

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-top grid-2">
          <div ref={textRef} className="reveal">
            <div className="eyebrow">Available for immediate work</div>
            <h1 className="headline">
              Building systems that <span className="serif-alt">operate</span> reliably.
            </h1>
            <p className="sub">
              I'm Sanil — a Full-Stack developer based in Indore. From operating client production
              systems to engineering them from the ground up: React, Node, WhatsApp API automation,
              and scalable databases.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn-primary">Explore My Work</a>
              <a href="#contact" className="btn-secondary">Let's Connect</a>
            </div>
          </div>

          <div ref={photoRef} className="photo-frame reveal">
            <img src="/sanil.jpg" alt="Sanil DW, Full-Stack Developer" />
          </div>
        </div>

        <div ref={panelRef} className="status-panel reveal">
          <div className="status-head">
            <span>Operational Systems — Client Production</span>
            <div className="status-head-decor">
              ——<span style={{ color: 'var(--gold)' }}>★</span>——
            </div>
          </div>
          <div className="status-rows">
            {statusItems.map((item) => (
              <div key={item.name} className="status-row">
                <div>
                  <div className="status-name">{item.name}</div>
                  <div className="status-desc">{item.desc}</div>
                </div>
                <div className="status-indicator">
                  <span className="led" />
                  {item.status}
                </div>
                <div className="status-metric">{item.metric}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
