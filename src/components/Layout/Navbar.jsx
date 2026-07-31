import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, Search, ChevronDown } from 'lucide-react';
import { services } from '../../data/services';
import Logo from '../UI/Logo';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  // Get unique categories
  const categories = [...new Set(services.map(s => s.category))];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        
        {/* Mobile Hamburger Toggle (Left on Mobile) */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Left Side Links (Desktop Only) */}
        <div className="nav-links desktop left-links">
          <Link to="/about">About</Link>
          <Link to="/home">Home</Link>
        </div>

        {/* Logo in the Center */}
        <Link to="/home" className="logo-link centered-logo">
          <Logo variant="light" size="large" />
        </Link>

        {/* Right Section (Desktop Links + Actions) */}
        <div className="nav-right-section">
          <div className="nav-links desktop right-links">
            <div 
              className="dropdown"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link to="/services" className="dropdown-toggle">
                Services <ChevronDown size={14} />
              </Link>
              {dropdownOpen && (
                <div className="dropdown-menu glass-card">
                  {categories.map(cat => {
                    let path = `/services?category=${cat}`;
                    if (cat.toLowerCase().includes('housekeeping')) path = '/housekeeping';
                    if (cat.toLowerCase() === 'cleaning service') path = '/cleaning-services';
                    if (cat.toLowerCase() === 'events') path = '/events';
                    
                    return (
                      <Link 
                        key={cat} 
                        to={path}
                        onClick={() => setDropdownOpen(false)}
                      >
                        {cat}
                      </Link>
                    );
                  })}
                  <div className="dropdown-divider"></div>
                  <Link to="/services" onClick={() => setDropdownOpen(false)}>
                    All Services
                  </Link>
                </div>
              )}
            </div>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="nav-actions">
            <Link to="/login" className="btn btn-gold btn-sm login-btn">
              <User size={18} />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
        <Link to="/home" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/services" onClick={() => setIsOpen(false)}>Services</Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        <Link to="/login" className="btn btn-gold" onClick={() => setIsOpen(false)}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
