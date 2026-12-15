import { Routes, Route } from "react-router-dom";
import { Main, Login, Register } from "./components";
import Navbar from "./components/navbar/navbar";
import ProjectModal from "./components/projects/ProjectModal";

const App = () => {
  return (
    <div className="container">
      <Navbar />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <ProjectModal />
      <div className="overlay"></div>
    </div>
  );
};

export default App;
