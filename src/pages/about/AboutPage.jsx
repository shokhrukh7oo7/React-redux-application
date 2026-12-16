import { aboutData, processSteps } from "./aboutData";
import AboutCart from "./AboutCard";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="about-page-content">
        <span>About Rendora</span>
        <h3>Crafting focused web interfaces with structure and clarity</h3>
        <p>
          I focus on building clear, responsive frontends and practical CMS-driven websites. My goal is to keep
          interfaces fast, legible, and adaptable—whether that means a React application with reusable components or a
          custom WordPress site tailored to real content.
        </p>
      </div>

      <div className="about-card-wrapper">
        <span className="about-card-header">Capabilities & stack</span>
        <div className="about-card-container">
          {aboutData.map((card) => (
            <AboutCart
              key={card.id}
              title={card.title}
              accentColor={card.accentColor}
              icon={card.icon}
              items={card.items}
            />
          ))}
        </div>
      </div>

      <div className="about-process">
        <span className="about-process-header">How I work</span>

        <div className="process-grid">
          {processSteps.map((step) => (
            <div className="process-card" key={step.number}>
              <span className="process-number">{step.number}</span>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
