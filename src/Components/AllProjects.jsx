import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/projects";

function AllProjects() {
  return (
    <main className="section-shell all-projects-page">
      <header className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h1>
          Projects<span className="text-accent">.</span>
        </h1>
        <p className="section-description">
          A closer look at the applications and engineering problems I’ve been
          working on.
        </p>
      </header>
      <div className="projects-grid">
        {projects.map((project) => (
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
            <div className="project-card-content">
              <p className="project-subtitle">{project.subtitle}</p>
              <h2>{project.title}</h2>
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
    </main>
  );
}

export default AllProjects;
