import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext"; // ✅ correct path

function Navbar() {
  const [navActive, setNavActive] = useState(false);
  const { user, logout } = useAuth(); // ✅ auth state + logout

  const toggleNav = () => setNavActive(!navActive);
  const closeMenu = () => setNavActive(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 500) closeMenu();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 1200) closeMenu();
  }, []);

  return (
    <nav className={`navbar ${navActive ? "active" : ""}`}>
      <div className="navbar--logo">
        <img src="./img/logo.svg" alt="Logoipsum" />
      </div>

      <a
        className={`nav__hamburger ${navActive ? "active" : ""}`}
        onClick={toggleNav}
      >
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
      </a>

      <div className={`navbar--items ${navActive ? "active" : ""}`}>
        <ul>
          <li>
            <ScrollLink to="heroSection" onClick={closeMenu} smooth duration={500}>
              Home
            </ScrollLink>
          </li>
          <li>
            <ScrollLink to="MyPortfolio" onClick={closeMenu} smooth duration={500}>
              Portfolio
            </ScrollLink>
          </li>
          <li>
            <ScrollLink to="AboutMe" onClick={closeMenu} smooth duration={500}>
              About Me
            </ScrollLink>
          </li>
          <li>
            <ScrollLink to="testimonial" onClick={closeMenu} smooth duration={500}>
              Testimonials
            </ScrollLink>
          </li>
        </ul>
      </div>

      <div className="navbar--actions">
        <ScrollLink to="Contact" onClick={closeMenu} smooth duration={500}>
          Contact Me
        </ScrollLink>

        {user ? (
          <button onClick={logout} className="btn btn-danger">
            Sign Out
          </button>
        ) : (
          <RouterLink to="/signin" className="btn btn-primary" onClick={closeMenu}>
            Sign In
          </RouterLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
