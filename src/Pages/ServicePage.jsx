import React from "react";
import "./ServicesPage.css";

const ServicePage = () => {
  const services = [
    {
      icon: "code",
      title: "Web Development",
      description: "Custom websites and web applications built with the latest technologies",
      features: ["React.js", "Node.js", "PHP", "WordPress"]
    },
    {
      icon: "phone_android",
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android",
      features: ["React Native", "Flutter", "iOS Swift", "Android Kotlin"]
    },
    {
      icon: "cloud",
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services",
      features: ["AWS", "Azure", "Google Cloud", "DevOps"]
    },
    {
      icon: "security",
      title: "Cybersecurity",
      description: "Comprehensive security audits and protection solutions",
      features: ["Threat Detection", "Data Protection", "Security Audits", "Compliance"]
    },
    {
      icon: "analytics",
      title: "Data Analytics",
      description: "Turn your data into actionable insights with advanced analytics",
      features: ["Big Data", "Business Intelligence", "Data Visualization", "Machine Learning"]
    },
    {
      icon: "support_agent",
      title: "IT Consulting",
      description: "Expert guidance to optimize your technology infrastructure",
      features: ["Strategic Planning", "Technology Assessment", "Digital Transformation", "ROI Analysis"]
    }
  ];

  return (
    <div className="services-page-container">
      <main>
        <div className="services-page-header">
          <div className="services-header-content">
            <span className="services-header-tag">What We Deliver</span>
            <h1 className="services-header-title">Our Services</h1>
            <p className="services-header-description">
              Comprehensive technology solutions tailored to your business needs
            </p>
            <div className="services-header-stats">
              <div className="services-stat-item">
                <span className="services-stat-number">50+</span>
                <span className="services-stat-label">Expert Developers</span>
              </div>
              <div className="services-stat-item">
                <span className="services-stat-number">200+</span>
                <span className="services-stat-label">Projects Completed</span>
              </div>
              <div className="services-stat-item">
                <span className="services-stat-number">98%</span>
                <span className="services-stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
          <div className="services-header-shapes">
            <div className="services-shape services-shape-1"></div>
            <div className="services-shape services-shape-2"></div>
            <div className="services-shape services-shape-3"></div>
          </div>
        </div>

        <div className="services-content-wrapper">
          <div className="services-grid">
            {services.map((service, index) => (
              <div className="services-card" key={index}>
                <div className="services-card-icon">
                  <span className="material-icons-round">{service.icon}</span>
                </div>
                <h3 className="services-card-title">{service.title}</h3>
                <p className="services-card-description">{service.description}</p>
                <div className="services-card-features">
                  {service.features.map((feature, idx) => (
                    <span key={idx} className="services-feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
                <button className="services-card-button">
                  Learn More
                  <span className="material-icons-round">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="services-cta-section">
          <div className="services-cta-content">
            <h2 className="services-cta-title">Ready to Transform Your Business?</h2>
            <p className="services-cta-description">
              Let's discuss how our services can help you achieve your goals
            </p>
            <div className="services-cta-buttons">
              <button className="services-btn services-btn-primary">
                <span className="material-icons-round">schedule</span>
                Schedule a Consultation
              </button>
              <button className="services-btn services-btn-secondary">
                <span className="material-icons-round">download</span>
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ServicePage;