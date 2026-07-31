import React from 'react';
import { PhoneCall } from 'lucide-react';
import './Logo.css';

const Logo = ({ variant = 'light', size = 'medium', className = '' }) => {
  return (
    <div className={`logo-container logo-${variant} logo-${size} ${className}`}>
      <div className="logo-badge">
        <div className="logo-badge-inner">
          <PhoneCall size={size === 'small' ? 14 : size === 'large' ? 24 : 18} className="logo-icon" />
        </div>
        <span className="logo-glow"></span>
      </div>
      <div className="logo-text-wrapper">
        <div className="logo-brand-name">
          <span className="logo-word-one">One</span>
          <span className="logo-word-two">Call</span>
        </div>
        <span className="logo-tagline">Services</span>
      </div>
    </div>
  );
};

export default Logo;
