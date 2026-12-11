import { Link } from "react-router-dom";
import "./navbar.css";

import logo from "../../images/logo.jpeg";

const Navbar = () => {
  return (
    <div className="navbar-wrapper">
      <div className="logo-wrapper">
        <Link to={"/"}>
          <img src={logo} alt="logo" />
        </Link>
      </div>

      <div className="navbar-menu-wrapper">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/experience"}>Experience</Link>
        <Link to={"/skills"}>Skills</Link>
        <Link to={"/projects"}>Projects</Link>
        <Link to={"/contact"}>Contact</Link>
      </div>
    </div>
  );
};

export default Navbar;
