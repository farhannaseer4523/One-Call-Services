import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';

  return (
    <div className="layout">
      {!isAuthPage && <Navbar />}
      <main className={`content ${!isAuthPage ? 'layout-has-navbar' : ''}`}>
        {children}
      </main>
      {!isAuthPage && <BottomNav />}
    </div>
  );
};

export default Layout;
