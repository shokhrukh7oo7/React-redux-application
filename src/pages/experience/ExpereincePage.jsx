import { Link } from "react-router-dom";
import { experienceMetrics, experienceData } from "./experienceData";
import "./ExperiencePage.css";

const ExperiencePage = () => {
  return (
    <section className="experience-page">
      <div className="experience-intro">
        <span className="experience-eyebrow">Experience & Track Record</span>
        <h1 className="experience-title">Building reliable web products from layout to launch.</h1>
        <p className="experience-subtitle">
          Over the past several years I have focused on responsive frontend engineering and custom WordPress
          delivery—turning designs and business requirements into fast, maintainable interfaces.
        </p>
      </div>

      <div className="experience-metrics">
        {experienceMetrics.map((metric) => (
          <div key={metric.label} className="metric-card">
            <span className="metric-value">{metric.value}</span>
            <span className="metric-label">{metric.label}</span>
          </div>
        ))}
      </div>

      <div className="experience-timeline-wrapper">
        <span className="experience-section-label">Work History</span>

        <div className="experience-timeline">
          {experienceData.map((item) => (
            <article key={item.id} className="timeline-item" style={{ "--accent": item.accentColor }}>
              <span className="timeline-dot" aria-hidden="true" />

              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <ul className="timeline-highlights">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="timeline-stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="stack-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencePage;
