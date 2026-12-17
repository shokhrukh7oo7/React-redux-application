import { Routes, Route } from "react-router-dom";
import { Main } from "./components";
import ProjectPage from "./pages/projects/ProjectPage";
import Navbar from "./components/navbar/navbar";
import ProjectModal from "./components/projects/ProjectModal";
import AboutPage from "./pages/about/AboutPage";
import ExperiencePage from "./pages/experience/ExpereincePage";

const App = () => {
  return (
    <div className="container">
      <Navbar />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectPage />} />
      </Routes>
      <ProjectModal />
      <div className="overlay"></div>
    </div>
  );
};

export default App;
