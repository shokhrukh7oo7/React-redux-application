import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import useTheme from "../../hooks/useTheme";
import "./navbar.css";

import logo from "../../images/R.png";
import sunIcon from "../../images/sun.svg";
import moonIcon from "../../images/moon.svg";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const burgerRef = useRef(null);

  const handleMenuToggle = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      const clickedOutsideMenu = !menuRef.current?.contains(e.target);
      const clickedOutsideBurger = !burgerRef.current?.contains(e.target);

      if (clickedOutsideMenu && clickedOutsideBurger) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.addEventListener("pointerdown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <div className="navbar-wrapper">
      <div className="logo-wrapper">
        <Link to={"/"}>
          <img src={logo} alt="logo" />
          <span className="logo-text">endora</span>
        </Link>
      </div>

      <nav
        id="main-navigation"
        ref={menuRef}
        className={`navbar-menu-wrapper ${menuOpen ? "is-open" : ""}`}
        aria-label="Основная навигация"
      >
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
            <label className="switch">
              <input
                type="checkbox"
                role="switch"
                checked={theme === "dark-mode"}
                onChange={toggleTheme}
                aria-label="Переключить темную тему"
              />
              <span className="switch-track">
                <span className="switch-thumb"></span>
              </span>
            </label>
            <img src={moonIcon} alt="moon" className="theme-icon moon-icon" />
          </div>
        </div>

        <button
          ref={burgerRef}
          className={`burger-btn ${menuOpen ? "is-active" : ""}`}
          onClick={handleMenuToggle}
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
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
