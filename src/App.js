import { Routes, Route } from "react-router-dom";
import { Main, Login, Register } from "./components";
import Navbar from "./components/navbar/navbar";

const App = () => {
  return (
    <div className="container">
      <Navbar />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
};

export default App;
