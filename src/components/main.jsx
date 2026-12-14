import { Link } from "react-router-dom";
import "./main.css";

import cvPdf from "../docs/cv.pdf";
import ProjectSection from "./projects/ProjectSection";

const features = [
  "Frontend • React • Modern Web",
  "API & CMS • WordPress • Forms",
  "Pixel-clean • HTML • SCSS • Responsive",
];

const Main = () => {
  return (
    <main>
      <section>
        <div className="home-wrapper">
          <div className="hero-wrapper">
            <div className="features-wrapper">
              <ul className="features-wrapper">
                {features.map((feature) => (
                  <li className="feature" key={feature}>
                    ›_ {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="header-wrapper">
              <h1>
                Frontend developer building <br /> fast <span>React • Wordpress • Web interfaces</span>
              </h1>

              <p>
                <span>Web</span> — Building responsive interfaces on HTML, CSS, and JavaScript, as well as interactive
                applications in Vue and React with clean, maintainable code.
              </p>
              <p>
                <span>WordPress</span> — Integrating custom themes from scratch using ACF and essential plugins — fast
                loading, easy content management, and no bloated templates.
              </p>
            </div>

            <div className="btns-wrapper">
              <Link to={"/projects"} className="btn btn-primary">
                Explore Projects
              </Link>
              <a href={cvPdf} className="btn btn-secondary" download="cv.pdf">
                Download CV
              </a>
            </div>

            <div className="status-wrapper">
              <div className="status-header">
                <p>STATUS</p>
                <span>
                  <span className="circle pulse" />
                  Open
                </span>
              </div>
              <div className="status-content">
                <p>Frontend & Web Developer</p>
                <p>Available for freelance & product roles</p>
              </div>

              <hr />

              <div className="status-footer">
                <div className="core-stack">
                  <p>Core Stack</p>
                  <span>React • Js • Css</span>
                </div>
                <div className="core-stack">
                  <p>CMS</p>
                  <span>Wordpress</span>
                </div>
                <div className="core-stack">
                  <p>Base</p>
                  <span>Tashkent / Remote</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectSection />
    </main>
  );
};

export default Main;
