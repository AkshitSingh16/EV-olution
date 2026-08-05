import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="nav">

      <div className="nav-logo">
        <Link to="/" className="nav-link logo-link">
          EV-olution
        </Link>
      </div>

      <ul className="nav-menu">

        <li>
          <Link to="/" className="nav-link">
            Home
          </Link>
        </li>

        <li>
          <Link to="/features" className="nav-link">
            Explore
          </Link>
        </li>

        <li>
          <Link to="/gallery" className="nav-link">
            Gallery
          </Link>
        </li>

        <li>
          <Link to="/about" className="nav-link">
            About
          </Link>
        </li>

        <li className="nav-contact">
          <Link to="/contact" className="nav-link contact-link">
            Contact
          </Link>
        </li>

      </ul>

    </div>
  );
};

export default Navbar;