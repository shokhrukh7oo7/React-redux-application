import { useState } from "react";
import { useDispatch } from "react-redux";

import projects from "../../components/projects/projects";
import ProjectCard from "../../components/projects/ProjectCard";

import { openModal } from "../../redux/projectsSlice";

import "./ProjectPage.css";

const categories = ["Все", "React / JS", "WordPress", "UI / Web Apps", "Vue JS"];

const ProjectPage = () => {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [visibleCount, setVisibleCount] = useState(3);

  const dispatch = useDispatch();

  // Фильтруем проекты по выбранной категории
  const filteredProjects =
    activeCategory === "Все" ? projects : projects.filter((project) => project.categories?.includes(activeCategory));

  const displayedProjects = filteredProjects.slice(0, visibleCount);

  // Открываем модальное окно
  const handleOpenProject = (id) => {
    dispatch(openModal(id));
  };

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + 3);
  };

  return (
    <main className="project-page">
      <div className="projects-container">
        {/* Page Header */}
        <div className="project-page-header">
          <span className="section-label">Мои проекты</span>

          <h1>Избранные проекты: React Js, Vue Js, WordPress, UI, Flutter.</h1>

          <p>Подборка проектов, экспериментов и цифровых продуктов, которые я создал.</p>
        </div>

        {/* Category Tabs */}
        <div className="project-tabs">
          {categories.map((category) => {
            const count =
              category === "Все"
                ? projects.length
                : projects.filter((project) => project.categories?.includes(category)).length;

            return (
              <button
                key={category}
                type="button"
                className={`project-tab ${activeCategory === category ? "active" : ""}`}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(6);
                }}
              >
                {category}

                <span className="tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {displayedProjects.length > 0 ? (
            displayedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={handleOpenProject} />
            ))
          ) : (
            <div className="projects-empty">
              <h3>Проекты не найдены</h3>

              <p>В этой категории пока нет проектов.</p>
            </div>
          )}
        </div>

        {visibleCount < filteredProjects.length && (
          <div className="projects-load-more">
            <button type="button" onClick={handleLoadMore} className="load-more-btn">
              Загрузить еще
              <span>↓</span>
            </button>
          </div>
        )}

        {/* Results Counter */}
        <div className="projects-results">
          Showing {displayedProjects.length} of {projects.length} projects
        </div>
      </div>
    </main>
  );
};

export default ProjectPage;
