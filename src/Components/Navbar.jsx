import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';
import Logo from "../assets/Logo.png"

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('/');
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);


  useEffect(() => {
    setActiveLink(location.pathname);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
        setServicesDropdown(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown') && !event.target.closest('.mobile-menu-toggle')) {
        setServicesDropdown(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    setActiveLink(path);
    setServicesDropdown(false);
    setMobileMenuOpen(false);
    navigate(path);
  };

  const handleContactClick = () => {
    navigate('/contact');
    setMobileMenuOpen(false);
  };

  const services = [
    { name: 'AI Services', path: '/services/ai' },
    { name: 'Software Development', path: '/services/software-development' },
    { name: 'Website Maintenance', path: '/services/website-maintenance' },
    { name: 'SEO', path: '/services/seo' },
    { name: 'Marketing', path: '/services/marketing' },
    { name: 'Cloud Solutions', path: '/services/cloud-solutions' },
    { name: 'Mobile App Development', path: '/services/mobile-app-development' },
    // { name: 'Social Media Marketing', path: '/services/social-media-marketing' },
    { name: 'BPO Services', path: '/services/BPO' }
  ];

  const isServiceActive = (servicePath) => {
    return location.pathname === servicePath;
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar">
        <div className="logo" onClick={() => handleNavigation('/')} style={{ cursor: 'pointer' }}>
          <img src={Logo} alt="Microbane Logo" className='logo-img'/>
        </div>
        
        {isMobile && (
          <button 
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="hamburger"></span>
          </button>
        )}
        
        <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <ul className="nav-links">
            <li>
              <a 
                href="/" 
                className={activeLink === '/' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation('/');
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="/about" 
                className={activeLink === '/about' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation('/about');
                }}
              >
                About
              </a>
            </li>
            <li 
              className={`dropdown ${servicesDropdown ? 'active' : ''}`}
              onMouseEnter={() => !isMobile && setServicesDropdown(true)}
              onMouseLeave={() => !isMobile && setServicesDropdown(false)}
            >
              <a 
                href="/services" 
                className={activeLink.includes('/services') ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  if (isMobile) {
                    setServicesDropdown(!servicesDropdown);
                  } else {
                    handleNavigation('/services');
                  }
                }}
              >
                Services 
                <span className={`dropdown-arrow ${servicesDropdown ? 'open' : ''}`}>▼</span>
              </a>
              
              {servicesDropdown && (
                <div className="dropdown-menu">
                  <div className="dropdown-grid">
                    {services.map((service, index) => (
                      <a 
                        key={index}
                        href={service.path}
                        className={`dropdown-item ${isServiceActive(service.path) ? 'active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigation(service.path);
                        }}
                      >
                        <span className="dropdown-text">{service.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
            <li>
              <a 
                href="/team" 
                className={activeLink === '/team' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation('/team');
                }}
              >
                Our Team
              </a>
            </li>
            <li>
              <a 
                href="/blog" 
                className={activeLink === '/blog' ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation('/blog');
                }}
              >
                Blog
              </a>
            </li>
            <li className="mobile-only">
              <button className="nav-cta mobile-cta" onClick={handleContactClick}>
                Contact Us
              </button>
            </li>
          </ul>
        </div>
        
        <button className="nav-cta desktop-only" onClick={handleContactClick}>
          Contact Us
        </button>
      </nav>
    </header>
  );
};

export default Navbar;