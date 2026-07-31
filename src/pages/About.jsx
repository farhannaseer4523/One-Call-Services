import React from 'react';
import { CheckCircle, Clock, MapPin, Phone, Mail } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page app-style">
      <header className="app-header">
        <div className="container">
          <div className="header-top">
            <p style={{ marginTop: '10px', fontSize: '1.2rem', fontWeight: '500', opacity: 0.9 }}>About Our Company & Mission</p>
          </div>
        </div>
      </header>

      <div className="container main-content-about">
        <section className="about-intro glass-card">
          <h2>Who We Are</h2>
          <p>
            In today's fast-paced life, we offer professional home services directly to your door-step. 
            <strong>One Call Services</strong> provides loyal and trust-worthy assistance for all your home needs.
          </p>
          <p>
            Our professionals are well-trained experts available near your location, ready to serve residential, commercial, and industrial spaces with guaranteed quality.
          </p>
        </section>

        <section className="benefits-app">
          <h3>Why Choose Us?</h3>
          <div className="benefits-grid-app">
            {[
              { title: 'Simple & Quick', desc: 'Booking is just a click away.' },
              { title: 'Expert Team', desc: 'Qualified professionals for every job.' },
              { title: 'Door-Step Service', desc: 'We bring expertise to your home.' },
              { title: 'Affordable', desc: 'Reasonable pricing with no hidden costs.' }
            ].map((benefit, i) => (
              <div key={i} className="benefit-item glass-card">
                <CheckCircle size={18} className="icon-gold" />
                <div>
                  <h4>{benefit.title}</h4>
                  <p>{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-details-app">
          <h3>Contact Information</h3>
          <div className="contact-list">
            <div className="contact-item-app glass-card">
              <MapPin size={20} />
              <div>
                <h4>Location</h4>
                <p>Balaji Nagar , Kurnool , Andhra Pradesh</p>
              </div>
            </div>
            <div className="contact-item-app glass-card">
              <Phone size={20} />
              <div>
                <h4>Phone</h4>
                <p>+91 7989208455</p>
              </div>
            </div>
            <div className="contact-item-app glass-card">
              <Mail size={20} />
              <div>
                <h4>Email</h4>
                <p>onecallservices@gmail.com</p>
              </div>
            </div>
            <div className="contact-item-app glass-card">
              <Clock size={20} />
              <div>
                <h4>Hours</h4>
                <p>09:00 AM to 6:30 PM (Mon - Sat)</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
