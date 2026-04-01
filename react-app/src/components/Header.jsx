import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <header className="header" style={{
        background: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)',
        boxShadow: isScrolled ? '0 2px 20px rgba(0, 0, 0, 0.1)' : '0 2px 10px rgba(0, 0, 0, 0.1)'
      }}>
        <div className="container">
          <div className="header-content">
            <a href="/#home" className="logo">
              <img src="/assets/img/logos/141.png" alt="Ramesh Trader" />
            </a>
            
            <nav className="nav-menu">
              <li><a href="/#home">Home</a></li>
              <li><a href="/#about">About</a></li>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#testimonials">Testimonials</a></li>
              <li><a href="/#contact">Contact</a></li>
            </nav>
            
            <a href="#" className="download-btn">
              <Download size={18} /> Download App
            </a>
            <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
              <Menu style={{ pointerEvents: 'none' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={closeMobileMenu}
      ></div>
      
      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <button className="mobile-menu-close" onClick={closeMobileMenu}>
          <X style={{ pointerEvents: 'none' }} />
        </button>
        <nav className="mobile-nav-menu">
          <li><a href="/#home" onClick={closeMobileMenu}>Home</a></li>
          <li><a href="/#about" onClick={closeMobileMenu}>About</a></li>
          <li><a href="/#services" onClick={closeMobileMenu}>Services</a></li>
          <li><a href="/#testimonials" onClick={closeMobileMenu}>Testimonials</a></li>
          <li><a href="/#contact" onClick={closeMobileMenu}>Contact</a></li>
        </nav>
        <a href="#" className="mobile-download-btn" onClick={closeMobileMenu}>
          Download App
        </a>
      </div>
    </>
  );
};

export default Header;
