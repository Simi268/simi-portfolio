import { featuredProjects } from "../data/portfolio";

export default function FeaturedProjects() {
  return (
    <section className="section projects-section projects-vertical" id="projects">
      <div className="section-container">
        <header className="projects-vertical-heading">
          <div className="projects-vertical-index">
            <span>03</span>
            <p>SELECTED WORK<br />BUILT SYSTEMS</p>
          </div>

          <div className="projects-vertical-title">
            <p className="projects-vertical-eyebrow">FROM IDEA TO WORKING SYSTEM</p>
            <h2>Projects<span>.</span></h2>
            <p className="projects-vertical-intro">
              Products, intelligent workflows, and engineering systems shaped
              through experimentation, implementation, and iteration.
            </p>
          </div>

          <a className="projects-vertical-github" href="https://github.com/Simi268" target="_blank" rel="noreferrer">
            Explore GitHub <span>↗</span>
          </a>
        </header>

        <div className="projects-vertical-list">
          {featuredProjects.map((project, index) => (
            <article className={`project-story project-story-${project.accent}`} key={project.title}>
              <div className="project-story-visual">
                <div className="project-story-visual-meta">
                  <span>CASE STUDY / {project.number}</span>
                  <span>PRODUCT INTERFACE</span>
                </div>

                <a
                  className="project-story-image-link"
                  href={project.live || project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title}`}
                >
                  {project.image ? (
                    <img
                      className="project-story-image"
                      src={project.image}
                      alt={`${project.title} application screenshot`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-story-image-fallback" aria-hidden="true">
                      <span className="story-orbit story-orbit-one" />
                      <span className="story-orbit story-orbit-two" />
                      <span className="story-fallback-core">AI</span>
                      <i className="story-node story-node-one" />
                      <i className="story-node story-node-two" />
                      <i className="story-node story-node-three" />
                    </div>
                  )}
                  <span className="project-story-image-cta">OPEN PROJECT <b>↗</b></span>
                </a>

                <div className="project-story-visual-caption">
                  <span>FIG. {project.number}</span>
                  <span>{project.category}</span>
                </div>
              </div>

              <div className="project-story-copy">
                <div className="project-story-topline">
                  <span>{project.number} / 03 — FEATURED BUILD</span>
                  <span className="project-story-status"><i /> COMPLETED</span>
                </div>

                <p className="project-story-kicker">{project.category}</p>
                <h3>{project.title}<span>.</span></h3>
                <p className="project-story-description">{project.description}</p>

                <div className="project-story-build">
                  <div className="project-story-label"><span>01</span><b>WHAT I ENGINEERED</b></div>
                  <ul>
                    {project.built.map((item, itemIndex) => (
                      <li key={item}>
                        <span>{String(itemIndex + 1).padStart(2, "0")}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.stack.length > 0 && (
                  <div className="project-story-tech">
                    <span className="project-story-label-text">TECHNOLOGY</span>
                    <div className="project-story-tags">
                      {project.stack.map((tech) => <span key={tech}>{tech}</span>)}
                    </div>
                  </div>
                )}

                <div className="project-story-links">
                  <a href={project.github} target="_blank" rel="noreferrer">Source code <span>↗</span></a>
                  {project.live && (
                    <a className="project-story-live" href={project.live} target="_blank" rel="noreferrer">
                      Live project <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <footer className="projects-vertical-footer">
          <span>DESIGNED · ENGINEERED · ITERATED</span>
          <span>THREE SYSTEMS / CONTINUOUS INQUIRY</span>
        </footer>
      </div>
    </section>
  );
}
