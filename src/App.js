import { Routes, Route } from "react-router-dom";
import { Main } from "./components";
import ProjectPage from "./pages/projects/ProjectPage";
import Navbar from "./components/navbar/navbar";
import Footer from "./components/footer/footer";
import ProjectModal from "./components/projects/ProjectModal";
import AboutPage from "./pages/about/AboutPage";
import ExperiencePage from "./pages/experience/ExpereincePage";
import ContactPage from "./pages/contact/ContactPage";

const App = () => {
  return (
    <div className="container">
      <div className="page-wrapper">
        <Navbar />

        <div className="page-main">
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
        <ProjectModal />
        <div className="overlay"></div>

        <Footer />
      </div>
    </div>
  );
};

export default App;
