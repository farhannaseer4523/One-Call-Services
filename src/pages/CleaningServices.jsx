import React from 'react';
import './CleaningServices.css';
import { Phone, Mail, CheckCircle, Info, ShieldAlert, Truck, Droplets, Home } from 'lucide-react';

const CleaningServices = () => {
  return (
    <div className="cleaning-service-detail">
      {/* Hero Section */}
      <section className="service-hero-dark">
        <div className="container">
          <h1>CLEANING SERVICE</h1>
          <div className="accent-line"></div>
        </div>
      </section>

      {/* Contact Banner */}
      <div className="contact-banner-blue">
        <div className="container">
          <p>For more details & to get services call:- <span>+91 7989208455</span></p>
        </div>
      </div>

      {/* Policies Section */}
      <section className="policies-section">
        <div className="container">
          <div className="policy-item">
            <Info size={20} className="icon-blue" />
            <p><strong>What is N/A:</strong> N/A means for some work/spare parts deciding of charges is not possible. So, in some cases, our servicemen will decide the final charges/prices.</p>
          </div>
          <div className="policy-item">
            <ShieldAlert size={20} className="icon-red" />
            <p><strong>Cancellation:</strong> Cancellation of service after visit of the servicemen and keeping the work in pending after giving quotation. Minimum charge will be charged Rs. 199/-</p>
          </div>
          <div className="policy-item">
            <Info size={20} className="icon-gold" />
            <p><strong>Our servicemens:</strong> Our servicemen will not move any type of products or luggage in your home, that is your responsibility.</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="service-description">
        <div className="container">
          <h2>BATHROOM & HOME DEEP CLEANING SERVICES</h2>
          <p>In Todays busy life we do not find time to clean our home, do not worry "AtoZ service" is always willing to help you beyond your satisfaction. Just with a single buzz/click on AtoZ service. We provide you service from trustworthy and experienced servicemen at your doorstep. Our well-trained experts will serve you within slot-time. We offer service every nook and corner of your house by using eco-friendly chemicals. You can see the quality of our service with the right tools and best-fit products to clean the floor, bathroom, water tank etc. Our utmost aim is to simplify your everyday life with a range of top-notch home services with not only affordable price but also save your time & energy. Our experts will be in time as per your convenience & serve you beyond your expectation on all home services.</p>
          
          <div className="services-offered">
            <h3>Types of services we offer are:-</h3>
            
            <div className="offered-grid">
              <div className="offered-card">
                <Truck className="card-icon" />
                <h4>1) Septic tank cleaning:-</h4>
                <p>We provide professional septic cleaners come with tank truck that hookup to your septic system and remove the sludge blocked inside efficiently & cleanly.</p>
              </div>
              
              <div className="offered-card">
                <Droplets className="card-icon" />
                <h4>2) Water tank cleaning:-</h4>
                <p>Cleaning specialists provide the best service to clean all the dust particles and algae from the tank. We provide service to all types of concrete, plastic, steel, fiberglass & iron water tanks.</p>
              </div>
              
              <div className="offered-card">
                <Home className="card-icon" />
                <h4>3) Home deep cleaning:-</h4>
                <p>Well-experienced serviceman provides you spotless cleaning service to the entire home. Our best clean service will bring your rooms(kitchen, bedroom, bathrooms etc...) to sparkle. We clean every corner of your home & also provide sofa cleaning cost effective & safely.</p>
              </div>
            </div>
          </div>

          <div className="why-us">
            <h3>Why only AtoZ service:-</h3>
            <ul>
              <li><CheckCircle size={18} /> We offer door step service within slot time.</li>
              <li><CheckCircle size={18} /> We provide service in residential, commercial, industrial spaces.</li>
              <li><CheckCircle size={18} /> We use eco friendly products to clean the home.</li>
              <li><CheckCircle size={18} /> We provide well trained & experienced experts to serve you.</li>
            </ul>
          </div>

          <div className="how-it-works">
            <h3>How we work uniquely:-</h3>
            <p>Immediately after booking your registration we assign it with an available professional who is nearby you. He will serve you within slot time. We offer our service to meet your fulfillment with a warranty at an affordable cost.</p>
          </div>

          <div className="highlight-boxes">
            <div className="highlight-box">
              <h4>REASONABLE PRICE:</h4>
              <p>Our cleaning servicemen do the best job at a reasonable cost and sincere at work and they will not negate the work.</p>
            </div>
            <div className="highlight-box">
              <h4>Verified professionals:</h4>
              <p>Our cleaning service professionals are verified and experienced well at work.</p>
            </div>
          </div>

          <p className="disclaimer">
            * THE DETAILS ARE GIVEN ABOVE AS PER THE INFORMATION FOUND IN THE INTERNET. IF THE INFORMATION BELOW IS INCORRECT, PLEASE EMAIL THE CORRECT DETAILS TO <strong>onecallservices@gmail.com</strong> (OR) SMS TO <strong>+91 7989208455</strong>. WE WILL CORRECT IT.
          </p>
        </div>
      </section>
    </div>
  );
};

export default CleaningServices;
