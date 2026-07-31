import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from '../UI/Logo';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="dark" size="medium" />
            <p>Your one-stop destination for all home and commercial services. Quality guaranteed, satisfaction delivered.</p>
            <div className="social-links">
              <a href="#">FB</a>
              <a href="#">TW</a>
              <a href="#">IG</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Housekeeping</a></li>
              <li><a href="#">Appliance Repair</a></li>
              <li><a href="#">Events</a></li>
              <li><a href="#">Packers & Movers</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <Phone size={18} />
              <span>+91 7989208455</span>
            </div>
            <div className="contact-item">
              <Mail size={18} />
              <span>onecallservices@gmail.com</span>
            </div>
            <div className="contact-item">
              <MapPin size={18} />
              <span>Balaji Nagar , Kurnool , Andhra Pradesh</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} One Call Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
