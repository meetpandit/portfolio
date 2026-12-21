import { projects } from "../data/projects";
import Chip from "./Chip";
import SectionHeader from "./SectionHeader";
import Gallery from "./Gallery";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeader number="02" title="Projects" />
      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`card project-card${project.wide ? " wide" : ""}`} key={project.title}>
            <div className="project-head">
              {project.logo ? (
                <img className="project-logo" src={`${import.meta.env.BASE_URL}${project.logo}`} alt="" />
              ) : (
                <span className="project-icon">&lt;/&gt;</span>
              )}
              <div>
                <h3>{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
              </div>
            </div>

            <dl className="project-meta">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              {project.status && (
                <div>
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
              )}
              {project.client && (
                <div>
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
              )}
            </dl>

            <p className="project-desc">{project.summary}</p>

            {project.images && <Gallery images={project.images} title={project.title} />}

            {project.architecture && (
              <div className="project-highlights">
                <h4>Architecture</h4>
                <ul className="arch-list">
                  {project.architecture.map((app) => (
                    <li key={app.name}>
                      <strong>{app.name}:</strong> {app.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="project-highlights">
              <h4>What I did</h4>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="chips">
              {project.tags.map((tag) => (
                <Chip key={tag} small>
                  {tag}
                </Chip>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
