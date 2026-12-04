import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { moreProjects, projects } from "../data/projects";

function ProjectGrid({ items }) {
  return (
    <div className="projects-grid">
      {items.map((project) => (
        <article
          className={`project-card project-card--${project.kind}`}
          key={project.number}
        >
          <div className="project-card-top">
            <span className="project-number">{project.number}</span>
            <a
              className="project-github"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub aria-hidden="true" />
              <span>GitHub</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          {project.image && (
            <div className="project-visual">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
              />
            </div>
          )}
          <div className="project-card-content">
            <p className="project-subtitle">{project.subtitle}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <p className="project-details">{project.details}</p>
            <div className="project-tags">
              {project.tech.map((technology) => (
                <span className="skill-tag" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function AllProjects() {
  return (
    <main className="section-shell all-projects-page">
      <header className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h1>
          Projects
        </h1>
        <p className="section-description">
          A closer look at the applications and engineering problems I’ve been
          working on.
        </p>
      </header>
      <ProjectGrid items={projects} />
      <section className="more-projects" aria-labelledby="more-projects-heading">
        <header className="section-heading more-projects-heading">
          <p className="eyebrow">MORE PROJECTS</p>
          <h2 id="more-projects-heading">
            Earlier work
          </h2>
        </header>
        <ProjectGrid items={moreProjects} />
      </section>
    </main>
  );
}

export default AllProjects;
