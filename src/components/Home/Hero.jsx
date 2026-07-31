import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroImg from '../../assets/hero-banner.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Premium Home Services <br />
            <span>At Your Doorstep</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From appliance repair to complete home construction, One Call Services provides expert technicians with affordable pricing. Your satisfaction is our priority.
          </motion.p>
          
          <motion.div 
            className="hero-benefits"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="benefit">
              <CheckCircle size={18} className="icon" />
              <span>Expert Technicians</span>
            </div>
            <div className="benefit">
              <CheckCircle size={18} className="icon" />
              <span>Affordable Pricing</span>
            </div>
            <div className="benefit">
              <CheckCircle size={18} className="icon" />
              <span>24/7 Availability</span>
            </div>
          </motion.div>

          <motion.div 
            className="hero-btns"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/services" className="btn btn-primary">
              Book a Service <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="btn btn-gold">
              View Services
            </Link>
          </motion.div>
        </div>
        
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-wrapper">
            <img src={heroImg} alt="One Call Services" />
            <div className="floating-badge">
              <h4>10k+</h4>
              <p>Happy Customers</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
    </section>
  );
};

export default Hero;
