import { useState } from "react";
import { useDispatch } from "react-redux";

import projects from "../../components/projects/projects";
import ProjectCard from "../../components/projects/ProjectCard";

import { openModal } from "../../redux/projectsSlice";

import "../../components/projects/projects.css";

const categories = ["All", "React / JS", "WordPress", "UI / Web Apps", "Vue JS"];

const ProjectPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const dispatch = useDispatch();

  // Фильтруем проекты по выбранной категории
  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.categories?.includes(activeCategory));

  // Открываем модальное окно
  const handleOpenProject = (id) => {
    dispatch(openModal(id));
  };

  return (
    <main className="project-page">
      <div className="projects-container">
        {/* Page Header */}
        <div className="project-page-header">
          <span className="section-label">MY WORK</span>

          <h1>
            All Projects<span>.</span>
          </h1>

          <p>A collection of projects, experiments and digital experiences I've built.</p>
        </div>

        {/* Category Tabs */}
        <div className="project-tabs">
          {categories.map((category) => {
            const count =
              category === "All"
                ? projects.length
                : projects.filter((project) => project.categories?.includes(category)).length;

            return (
              <button
                key={category}
                type="button"
                className={`project-tab ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}

                <span className="tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={handleOpenProject} />
            ))
          ) : (
            <div className="projects-empty">
              <h3>No projects found</h3>

              <p>There are no projects in this category yet.</p>
            </div>
          )}
        </div>

        {/* Results Counter */}
        <div className="projects-results">
          Showing {filteredProjects.length} of {projects.length} projects
        </div>
      </div>
    </main>
  );
};

export default ProjectPage;
