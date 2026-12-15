const ProjectCard = ({ project, onOpen }) => {
  return (
    <div className="project-card">
      <div className="project-card-header">
        <span className="project-category">{project.category}</span>

        <span className="project-meta">
          {project.featured && "Избранное • "} {project.year}
        </span>
      </div>

      <div className="project-preview">
        <img src={project.img} alt={project.alt || project.title} loading="lazy" decoding="async" />
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      <div className="project-technologies">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-card-footer">
        {/* <Link to={project.caseUrl} className="projects-details">
          Case Details ↗
        </Link> */}

        <button type="button" className="projects-details" onClick={() => onOpen(project.id)}>
          Case Details ↗
        </button>

        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.13c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>
          )}

          {project.demo && (
            <a href={project.demo} target="_blank" rel="noonpener noreferrer" aria-label={`${project.title} Live Demo`}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 3h7v7" />
                <path d="M10 14 21 3" />
                <path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
