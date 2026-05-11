import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../src/Pages/HomePage';
import AboutPage from '../src/Pages/AboutPage';
import ServicePage from './Pages/ServicePage';
import TeamPage from '../src/Pages/TeamPage';
import BlogPage from '../src/Pages/BlogPage';
import ContactPage from '../src/Pages/ContactPage';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer'; 
import './App.css';
import AIServicesPage from './Services/AIServicesPage';
import SoftwareDevelopmentPage from './Services/IT';
import WebsiteMaintenancePage from './Services/Websitemaintanace';
import BPOPage from './Services/BPO';
import SEOPage from './Services/SEO';
import MarketingPage from './Services/Marketing';
import CloudSolutionsPage from './Services/Cloud';
import MobileAppDevelopmentPage from './Services/MobileApp';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services/ai" element={<AIServicesPage />} />
          <Route path="/services/software-development" element={<SoftwareDevelopmentPage />} />
          <Route path="/services/website-maintenance" element={<WebsiteMaintenancePage />} />
          <Route path="/services/seo" element={<SEOPage />} />
          <Route path="/services/marketing" element={<MarketingPage />} />
          <Route path="/services/BPO" element={<BPOPage />} />
          <Route path="/services/cloud-solutions" element={<CloudSolutionsPage />} />
          <Route path="/services/mobile-app-development" element={<MobileAppDevelopmentPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;