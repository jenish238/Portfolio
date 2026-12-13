import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      // Scroll progress bar
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      // Active section detection: walk sections in DOM order and keep the
      // last one whose top has scrolled past the navbar.
      let current = 'home';
      for (const el of document.querySelectorAll('header[id], section[id]')) {
        if (el.getBoundingClientRect().top <= 120) current = el.id;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeLinkStyle = {
    color: 'var(--primary)',
    borderBottom: '2px solid var(--primary)',
    paddingBottom: '2px',
  };

  return (
    <nav className="glass" aria-label="Main Navigation" style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '15px 0'
    }}>
      {/* Scroll Progress Bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        height: '3px',
        width: `${scrollProgress}%`,
        background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
        transition: 'width 0.1s ease',
        zIndex: 1001,
        boxShadow: '0 0 8px var(--primary)',
      }} />

      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        transition: 'all 0.5s ease-in-out'
      }}>
        <a href="#home" className="logo" onClick={closeMenu} aria-label="Home page" style={{
          fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none', transition: 'var(--transition)'
        }}>
          Jenish<span style={{ color: 'var(--white)' }}>.G</span>
        </a>

        {/* Hamburger Menu */}
        <button
          type="button"
          className="hamburger"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="primary-nav"
        >
          <span aria-hidden="true" style={{ transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
          <span aria-hidden="true" style={{ opacity: isOpen ? 0 : 1 }}></span>
          <span aria-hidden="true" style={{ transform: isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
        </button>

        <ul id="primary-nav" className={`nav-links-list ${isOpen ? 'active' : ''}`}>
          {[
            ['home', 'Home'], ['projects', 'Projects'], ['experience', 'Experience'],
            ['skills', 'Skills'], ['testimonials', 'Results'], ['certifications', 'Expertise'],
            ['about', 'About']
          ].map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="nav-link"
                onClick={closeMenu}
                aria-label={`Navigate to ${label}`}
                style={activeSection === id ? activeLinkStyle : {}}
              >{label}</a>
            </li>
          ))}
          <li><a href="#contact" className="btn btn-primary" onClick={closeMenu} style={{ 
            padding: '8px 24px', 
            fontWeight: '700',
            borderRadius: '50px'
          }}>Book a Call</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
