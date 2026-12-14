import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "Services", link: "#services" },
    { name: "Projects", link: "#projects" },
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

      {/* COMPANY LOGO */}
<a href="#home" className="navbar-logo" onClick={closeMenu}>
  <img
    src="\logo.jpeg"
    alt="Pioneer Consultants Logo"
    className="navbar-logo-image"
  />
</a>

        {/* DESKTOP NAVIGATION */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={closeMenu}
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            className="navbar-mobile-quote"
            onClick={closeMenu}
          >
            Get a Quote <ArrowUpRight size={17} />
          </a>
        </nav>

        {/* DESKTOP QUOTE BUTTON */}
        <a href="#contact" className="navbar-quote">
          Get a Quote <ArrowUpRight size={17} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;