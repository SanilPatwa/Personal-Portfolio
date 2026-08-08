import { useReveal } from '../hooks/useReveal';
import { contact } from '../data/content';

export default function Contact() {
  const ctaRef = useReveal();
  const linksRef = useReveal();

  return (
    <section id="contact">
      <div className="wrap">
        <div className="section-label">05 / Get in Touch</div>
        <div className="contact-block">
          <div ref={ctaRef} className="contact-cta reveal">
            Ready to add an operations-focused full-stack developer to your engineering team?{' '}
            <span className="accent">Let's build.</span>
          </div>
          <div ref={linksRef} className="contact-links reveal">
            <a className="btn-primary" href={contact.email}>Mail Me</a>
            <a className="btn-secondary" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a className="btn-secondary" href={contact.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
