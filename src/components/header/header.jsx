import React, { useState, useEffect } from "react";
import "./header.css";

const Header = () => {
  // Header Scroll Background Change
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Menu Open Close
  const [isMenuOpen, setisMenuOpen] = useState(false);

  const toggleMenu = () => {
    setisMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setisMenuOpen(false);
  };

  return (
    <div>
      <div className={`header ${hasScrolled ? "shadow" : ""}`}>
        <div className="nav container">
          <a href="#" className="logo">
            LeChair
          </a>
          <div className={`navbar ${isMenuOpen ? "open-menu" : ""}`}>
            <a href="#chair" className="nav-link" onClick={closeMenu}>
              Furniture
            </a>
            <a href="#" className="nav-link" onClick={closeMenu}>
              Projects
            </a>
            <a href="#chair" className="nav-link" onClick={closeMenu}>
              Products
            </a>
            <a href="#about" className="nav-link" onClick={closeMenu}>
              About Us
            </a>
            <a href="#" className="register-btn btn" onClick={closeMenu}>
              Register
            </a>
          </div>
          <div
            className={`menu-icon ${isMenuOpen ? "move" : ""}`}
            onClick={toggleMenu}
          >
            <div className="line1"></div>
            <div className="line2"></div>
            <div className="line3"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
