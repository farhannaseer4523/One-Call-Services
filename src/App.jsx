import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import CleaningServices from './pages/CleaningServices';
import HousekeepingServices from './pages/HousekeepingServices';
import Events from './pages/Events';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import './index.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/services" element={<Services />} />
          <Route path="/cleaning-services" element={<CleaningServices />} />
          <Route path="/housekeeping" element={<HousekeepingServices />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
