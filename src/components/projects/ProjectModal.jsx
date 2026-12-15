import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import projects from "./projects";
import "./projects.css";
import { closeModal } from "../../redux/projectsSlice";

const ProjectModal = () => {
  const dispatch = useDispatch();

  // Получаем данные из Redux
  const { selectedProjectId, isModalOpen } = useSelector((state) => state.projects);

  // Находим проект по ID
  const selectedProject = projects.find((project) => project.id === selectedProjectId);

  // Закрываем модальное окно
  const handleClose = () => {
    dispatch(closeModal());
  };

  // Escape + блокировка прокрутки
  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  // Если окно закрыто, ничего не показываем
  if (!isModalOpen || !selectedProject) {
    return null;
  }

  return (
    <div className="project-modal-overlay" onClick={handleClose}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="project-modal-close" onClick={handleClose} aria-label="Close modal">
          &times;
        </button>

        <div className="project-modal-image">
          <img src={selectedProject.img} alt={selectedProject.title} />
        </div>

        <div className="project-modal-content">
          <span className="project-category">{selectedProject.category}</span>

          <h2 id="project-modal-title">{selectedProject.title}</h2>

          <span className="project-meta">{selectedProject.year}</span>

          <p>{selectedProject.fullDescription}</p>

          <div className="project-modal-features">
            <h3>Key Features</h3>

            <ul>
              {selectedProject.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="project-technologies">
            {selectedProject.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <div className="project-modal-actions">
            {selectedProject.github && (
              <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            )}

            {selectedProject.demo && (
              <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
