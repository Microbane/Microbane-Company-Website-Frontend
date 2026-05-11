import React from 'react';
import './Footer.css';
import Logo from "../assets/Logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const services = [
    { name: 'Website Maintenance', path: '/services/website-maintenance' },
    { name: 'Mobile App Development', path: '/services/mobile-app-development' },
    { name: 'Cloud Solutions', path: '/services/cloud-solutions' },
    { name: 'Marketing', path: '/services/marketing' },
    { name: 'SEO', path: '/services/seo' },
    { name: 'BPO Services', path: '/services/BPO' }
  ];

  // const socialLinks = [
  //   { 
  //     name: 'LinkedIn', 
  //     icon: 'fab fa-linkedin-in', 
  //     url: 'https://www.linkedin.com/in/microbane-private-limited', 
  //     color: '#0077b5' 
  //   },
  //   { 
  //     name: 'Facebook', 
  //     icon: 'fab fa-facebook-f', 
  //     url: 'https://www.facebook.com/profile.php?id=61579578036189', 
  //     color: '#1877f2' 
  //   },
  //   { 
  //     name: 'Instagram', 
  //     icon: 'fab fa-instagram', 
  //     url: 'https://instagram.com/microbane', 
  //     color: '#e4405f' 
  //   },

  // ];

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section left-section">
          <div className="footer-logo">
            <img src={Logo} alt="Microbane Logo" className="footer-logo-img" />
            <h3>Microbane</h3>
          </div>
          <p className="company-tagline">
            Innovative Technology Solutions for Modern Businesses
          </p>
        </div>


        <div className="footer-section center-section">
          <div className="footer-links-grid">
            <div className="links-column">
              <h4 className="footer-title">
                <i className="fas fa-link footer-title-icon"></i>
                Quick Links
              </h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.path} className="footer-link">
                      <i className="fas fa-chevron-right link-icon"></i>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="links-column">
              <h4 className="footer-title">
                <i className="fas fa-cog footer-title-icon"></i>
                Our Services
              </h4>
              <ul className="footer-links">
                {services.map((service, index) => (
                  <li key={index}>
                    <a href={service.path} className="footer-link">
                      <i className="fas fa-chevron-right link-icon"></i>
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>


        <div className="footer-section right-section">
          <div className="contact-info">
            <h4 className="footer-title">
              <i className="fas fa-address-card footer-title-icon"></i>
              Get in Touch
            </h4>
            <div className="address-block">
              <div className="address-item">
                <i className="fas fa-map-marker-alt address-icon"></i>
                <div className="address-text">
                  <p> Flat No.402 at 76 & 77 </p>
                  <p>Sri Sai Nagar</p>
                  <p>Kukatpally, Hyderabad - 500072</p>
                </div>
              </div>
              
              <div className="address-item">
                <i className="fas fa-phone-alt address-icon"></i>
                <div className="address-text">
                  <p>+91 9966755571</p>
                </div>
              </div>
              
              <div className="address-item">
                <i className="fas fa-envelope address-icon"></i>
                <div className="address-text">
                  <p>info@microbane.com</p>
                </div>
              </div>

              <div className="address-item">
                <i className="fas fa-clock address-icon"></i>
                <div className="address-text">
                  <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p>Sat: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="social-section">
            <h4 className="footer-title">
              <i className="fas fa-share-alt footer-title-icon"></i>
              Follow Us
            </h4>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  style={{ '--social-color': social.color }}
                  aria-label={social.name}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div> */}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="bottom-container">
          <p className="copyright">
            <i className="far fa-copyright copyright-icon"></i>
            {currentYear} Microbane. All rights reserved.
          </p>
          <div className="legal-links">
            <a href="/privacy" className="legal-link">
              <i className="fas fa-shield-alt legal-icon"></i>
              Privacy Policy
            </a>
            <span className="separator">|</span>
            <a href="/terms" className="legal-link">
              <i className="fas fa-file-contract legal-icon"></i>
              Terms of Service
            </a>
            <span className="separator">|</span>
            <a href="/sitemap" className="legal-link">
              <i className="fas fa-sitemap legal-icon"></i>
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;