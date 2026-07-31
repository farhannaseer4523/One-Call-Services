import React from 'react';
import './Events.css';
import eventHero from '../assets/event_hero.png';

const Events = () => {
  return (
    <div className="events-page-detail">
      {/* Hero Section */}
      <section className="event-hero" style={{ backgroundImage: `url(${eventHero})` }}>
        <div className="hero-overlay">
          <div className="container">
            <h1>EVENTS</h1>
            <div className="accent-bar"></div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="event-content">
        <div className="container">
          <div className="event-description-box">
            <p className="main-desc">we provide a best events & decorations for marriage</p>
          </div>

          <div className="event-disclaimer">
            <p>THE DETAILS ARE GIVEN ABOVE AS PER THE INFORMATION FOUND IN THE INTERNET. IF THE INFORMATION BELOW IS INCORRECT, PLEASE EMAIL THE CORRECT DETAILS TO <strong>onecallservices@gmail.com</strong>, (OR) SMS TO <strong>+91 7989208455</strong>. WE WILL CORRECT IT.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
