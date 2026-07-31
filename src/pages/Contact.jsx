import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="contact-page app-style">
      <header className="app-header">
        <div className="container">
          <div className="header-top">
            <p style={{ marginTop: '10px', fontSize: '1.2rem', fontWeight: '500', opacity: 0.9 }}>Get In Touch With Us</p>
          </div>
        </div>
      </header>

      <div className="container main-content-contact">
        <div className="contact-grid">
          {/* Contact Info Card */}
          <div className="contact-info-card glass-card">
            <h3>Contact Information</h3>
            <p className="subtitle">Have questions? We are here to help you 24/7.</p>
            
            <div className="info-list">
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4>Our Office</h4>
                  <p>Balaji Nagar , Kurnool , Andhra Pradesh</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <Phone size={22} />
                </div>
                <div>
                  <h4>Phone Number</h4>
                  <p>+91 7989208455</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <Mail size={22} />
                </div>
                <div>
                  <h4>Email Address</h4>
                  <p>onecallservices@gmail.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <Clock size={22} />
                </div>
                <div>
                  <h4>Business Hours</h4>
                  <p>09:00 AM to 6:30 PM (Mon - Sat)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="contact-form-card glass-card">
            <h3>Send us a Message</h3>
            {submitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h4>Message Sent!</h4>
                <p>Thank you for reaching out. We will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="How can we help you?"
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    rows="5" 
                    required 
                    placeholder="Write your query here..."
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-gold submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
