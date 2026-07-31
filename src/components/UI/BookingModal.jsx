import React, { useState, useEffect } from 'react';
import { X, MapPin, Send, Loader2 } from 'lucide-react';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, service }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    details: ''
  });
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  if (!isOpen) return null;

  const handleGetLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setFormData({
            ...formData,
            location: `https://www.google.com/maps?q=${latitude},${longitude}`
          });
          setLocationLoading(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Could not get your location. Please enter it manually.");
          setLocationLoading(false);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
      setLocationLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const ownerPhone = "918000000000"; // Replace with real owner number
    const message = `*New Service Request*%0A%0A` +
      `*Service:* ${service.title}%0A` +
      `*Customer:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Location:* ${formData.location}%0A` +
      `*Details:* ${formData.details || 'N/A'}`;

    const whatsappUrl = `https://wa.me/${ownerPhone}?text=${message}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}><X /></button>
        
        <div className="modal-header">
          <div className="service-icon-large">{service.icon}</div>
          <h2>Book {service.title}</h2>
          <p>Fill the details below to request this service</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label>Your Name</label>
            <input 
              type="text" 
              required 
              placeholder="Enter your full name"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input 
              type="tel" 
              required 
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Location / Address</label>
            <div className="location-input-wrapper">
              <input 
                type="text" 
                required 
                placeholder="Enter address or use GPS"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
              <button 
                type="button" 
                className="location-btn" 
                onClick={handleGetLocation}
                disabled={locationLoading}
              >
                {locationLoading ? <Loader2 className="spin" size={18} /> : <MapPin size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Additional Details (Optional)</label>
            <textarea 
              placeholder="Anything else we should know?"
              value={formData.details}
              onChange={e => setFormData({...formData, details: e.target.value})}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn btn-gold" disabled={loading}>
            {loading ? <Loader2 className="spin" /> : <Send size={18} />}
            {loading ? 'Sending...' : 'Send via WhatsApp'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
