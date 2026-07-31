import React, { useState } from 'react';
import { User, Phone, Save, Loader2, Camera } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Farhan Shaik', // Placeholder initial data
    phone: '+91 7989208455',
    email: 'farhan@example.com'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate update
    setTimeout(() => {
      setLoading(false);
      alert("Profile updated successfully!");
    }, 1500);
  };

  return (
    <div className="profile-page app-style">
      <header className="profile-header app-header">
        <div className="container">
          <div className="profile-info-top">
            <div className="avatar-wrapper">
              <div className="avatar">
                {formData.name.charAt(0)}
              </div>
              <button className="camera-btn">
                <Camera size={16} />
              </button>
            </div>
            <h2>{formData.name}</h2>
            <p>{formData.email}</p>
          </div>
        </div>
      </header>

      <div className="container profile-content">
        <form onSubmit={handleUpdate} className="profile-form glass-card">
          <h3>Personal Details</h3>
          
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <User size={18} />
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <div className="input-wrapper">
              <Phone size={18} />
              <input 
                type="tel" 
                required 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-gold update-btn" disabled={loading}>
            {loading ? <Loader2 className="spin" /> : <Save size={18} />}
            {loading ? 'Updating...' : 'Save Changes'}
          </button>
        </form>

        <div className="profile-actions">
          <button className="btn btn-outline-danger">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
