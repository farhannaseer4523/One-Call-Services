import React, { useState } from 'react';
import { Search } from 'lucide-react';
import BookingModal from '../components/UI/BookingModal';
import { services } from '../data/services';
import './Home.css';

const Home = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const filteredServices = services.filter(service => 
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-page app-style">
      {/* App Header */}
      <header className="app-header">
        <div className="container">
          <div className="header-top">
            <p style={{ marginTop: '10px', fontSize: '1.2rem', fontWeight: '500', opacity: 0.9 }}>what can we help you with today?</p>
          </div>
          
          <div className="search-container">
            <div className="search-input-wrapper glass-card">
              <Search size={20} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search For Services (Plumbing, Painting...)" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>
      
      <div className="container main-content">
        {/* Categories / Top Services */}
        <section className="services-section">
          <div className="section-header">
            <h3>Our Facilities</h3>
            <span className="count">{filteredServices.length} Services Available</span>
          </div>
          
          <div className="mobile-app-grid">
            {filteredServices.map((service) => (
              <div 
                key={service.id} 
                className="service-app-card glass-card"
                onClick={() => handleServiceClick(service)}
              >
                <div className="service-icon">{service.icon}</div>
                <h4>{service.title}</h4>
                <div className="service-category">{service.category}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedService && (
        <BookingModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          service={selectedService} 
        />
      )}
    </div>
  );
};

export default Home;
