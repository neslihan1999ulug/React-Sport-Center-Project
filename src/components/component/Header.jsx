import React from 'react'
import { useState, useEffect } from 'react';

function Header() {
    const [isMenuActive, setIsMenuActive] = useState(false);
  // Header scroll state
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Scroll event listener
    const handleScroll = () => {
      if (window.scrollY >= 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Add event listener
    window.addEventListener('scroll', handleScroll);

    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Hamburger menu toggle function
  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };

  // Link click function
  const handleLinkClick = () => {
    setIsMenuActive(false);
  };

  return (
    <header className={isScrolled ? "scroll-header" : ""}>
            <div className="header-container">
                <div className="logo">
                    <img className="logo-img" src="/images/logo.png" alt="Powerfull Gym Logo" />
                </div>

                {/* hamburger menu */}
                <div className={`hamburger ${isMenuActive ? "active" : ""}`} onClick={toggleMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>

                {/* menu  */}
                <nav className={`nav-menu ${isMenuActive ? "active" : ""}`}>
                    <ul>
                        <li><a href="#home" onClick={handleLinkClick}>Home</a></li>
                        <li><a href="#classes" onClick={handleLinkClick}>Classes</a></li>
                        <li><a href="#trainers" onClick={handleLinkClick}>Trainer</a></li>
                        <li><a href="#reviews" onClick={handleLinkClick}>Review</a></li>
                        <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
                        <li><button className="join-btn">JOIN US</button></li>
                    </ul>
                </nav>
            </div>
    </header>
  )
}

export default Header