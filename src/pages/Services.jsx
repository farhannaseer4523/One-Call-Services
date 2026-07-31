import React, { useState } from 'react';
import { services } from '../data/services';
import { Search, Filter } from 'lucide-react';
import BookingModal from '../components/UI/BookingModal';
import './Services.css';

const Services = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['All', ...new Set(services.map(s => s.category))];

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookNow = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <div className="services-page app-style">
      <section className="services-hero-app">
        <div className="container">
          <div className="header-top">
            <h1>All <span>Services</span></h1>
            <p>Find the perfect professional for your needs</p>
          </div>
          
          <div className="search-filter-container-app glass-card">
            <div className="search-box">
              <Search size={20} />
              <input 
                type="text" 
                placeholder="Search For A Service..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="category-filter-app">
              <Filter size={18} />
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="services-list-app">
        <div className="container">
          {filteredServices.length > 0 ? (
            <div className="mobile-app-grid">
              {filteredServices.map((service) => (
                <div 
                  key={service.id} 
                  className="service-app-card glass-card"
                  onClick={() => handleBookNow(service)}
                >
                  <div className="service-icon">{service.icon}</div>
                  <h4>{service.title}</h4>
                  <div className="service-category">{service.category}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No services found.</h3>
              <p>Try searching for something else.</p>
            </div>
          )}
        </div>
      </section>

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

export default Services;
