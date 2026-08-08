import { useReveal } from '../hooks/useReveal';
import { projects } from '../data/content';

function ProjectCard({ project }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`project-card${project.featured ? ' project-featured' : ''} reveal`}>
      {project.featured && <div className="featured-badge">Featured</div>}
      <div className="project-top">
        <div className="project-name">{project.name}</div>
        <a
          className="project-link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.linkLabel}
        </a>
      </div>
      <p className="project-desc">{project.desc}</p>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-label">03 / Projects</div>
        <h2 className="section-title">
          Shipping code in response to operational requirements.
        </h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
