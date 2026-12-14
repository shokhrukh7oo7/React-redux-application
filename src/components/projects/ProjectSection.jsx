import { Link } from "react-router-dom";
import projects from "./projects";
import ProjectCard from "./ProjectCard";
import "./projects.css";

const ProjectSection = () => {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <section className="projects-section">
      <div className="projetcs-container">
        <div className="projects-header">
          <div>
            <span className="section-label">Selected Work</span>
            <h2>Featured Projects</h2>
          </div>

          <Link to={"/projects"} className="all-projects">
            All {projects.length} projects ↗
          </Link>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
