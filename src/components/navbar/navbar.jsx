import { Link } from "react-router-dom";
import "./navbar.css";

import logo from "../../images/logo.jpeg";

const Navbar = () => {
  return (
    <div className="navbar-wrapper">
      <div>
        <Link to={"/"}>
          <img src={logo} alt="logo" />
        </Link>
      </div>

      <div>
        
      </div>
    </div>
  );
};

export default Navbar;
