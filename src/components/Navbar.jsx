import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/colleges', label: 'Colleges', icon: '🎓' },
    { path: '/loans', label: 'Loans', icon: '💰' },
    { path: '/counseling', label: 'Counseling', icon: '💬' },
    { path: '/jobs', label: 'Jobs', icon: '💼' },
  ];

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">🎓</span>
          <span className="navbar__logo-text">EduConnect</span>
        </Link>

        <div className={`navbar__links ${isMobileOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
            >
              <span className="navbar__link-icon">{link.icon}</span>
              {link.label}
            </Link>
          ))}
          <div className="navbar__actions--mobile">
            <Link to="/colleges" className="btn btn--primary btn--sm">Get Started</Link>
          </div>
        </div>

        <div className="navbar__actions">
          <Link to="/colleges" className="btn btn--primary btn--sm">Get Started</Link>
        </div>

        <button
          className={`navbar__hamburger ${isMobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
