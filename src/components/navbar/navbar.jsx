import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "./navbar.css";

import logo from "../../images/R.png";
import sunIcon from "../../images/sun.svg";
import moonIcon from "../../images/moon.svg";

const toggleMode = () => {
  return localStorage.getItem("darkMode") || "dark-mode";
};

const Navbar = () => {
  const [theme, setTheme] = useState(toggleMode);
  const [menuOpen, setMenuOpen] = useState(false);

  // theme toggle function
  const handleThemeToggle = () => {
    const newTheme = theme === "dark-mode" ? "light" : "dark-mode";

    setTheme(newTheme);
  };

  useEffect(() => {
    document.body.classList = "";
    document.body.classList.add(theme);
    localStorage.setItem("darkMode", theme);
  }, [theme]);

  const handleMenuToggle = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="navbar-wrapper">
      <div className="logo-wrapper">
        <Link to={"/"}>
          <img src={logo} alt="logo" />
          <span className="logo-text">endora</span>
        </Link>
      </div>

      <nav id="main-navigation" className={`navbar-menu-wrapper ${menuOpen ? "is-open" : ""}`}>
        <NavLink to="/" onClick={handleCloseMenu}>
          Home
        </NavLink>
        <NavLink to="/about" onClick={handleCloseMenu}>
          About
        </NavLink>
        <NavLink to="/experience" onClick={handleCloseMenu}>
          Experience
        </NavLink>
        <NavLink to="/projects" onClick={handleCloseMenu}>
          Projects
        </NavLink>
        <NavLink to="/contact" onClick={handleCloseMenu}>
          Contact
        </NavLink>
      </nav>

      <div className="navbar-actions">
        <div className="navbar-dark-mode">
          <div className={`dark-btn ${theme === "dark-mode" ? "is-dark" : "is-light"}`}>
            <img src={sunIcon} alt="sun" className="theme-icon sun-icon" />
            <label className="switch" onClick={(e) => e.stopPropagation()}>
              <input type="checkbox" checked={theme === "dark-mode"} onChange={handleThemeToggle} />
              <span className="switch-track">
                <span className="switch-thumb"></span>
              </span>
            </label>
            <img src={moonIcon} alt="moon" className="theme-icon moon-icon" />
          </div>
        </div>

        <button
          className={`burger-btn ${menuOpen ? "is-active" : ""}`}
          onClick={handleMenuToggle}
          aria-label={"Открыть или закрыть меню"}
          aria-expanded={menuOpen}
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
