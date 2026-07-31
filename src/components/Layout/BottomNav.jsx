import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, Search, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="bottom-nav">
      <Link to="/home" className={`nav-item ${path === '/home' ? 'active' : ''}`}>
        <Home size={24} />
        <span>Home</span>
      </Link>
      <Link to="/services" className={`nav-item ${path === '/services' ? 'active' : ''}`}>
        <Search size={24} />
        <span>Search</span>
      </Link>
      <Link to="/about" className={`nav-item ${path === '/about' ? 'active' : ''}`}>
        <Grid size={24} />
        <span>About</span>
      </Link>
      <Link to="/profile" className={`nav-item ${path === '/profile' ? 'active' : ''}`}>
        <User size={24} />
        <span>Profile</span>
      </Link>
    </div>
  );
};

export default BottomNav;
