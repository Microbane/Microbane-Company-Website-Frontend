import React from 'react';
import './BPO.css';

const BPO = () => {
  const services = [
    {
      id: 1,
      title: "Customer Support",
      description: "24/7 multichannel customer service solutions for enhanced satisfaction.",
      icon: "headset_mic",
      features: ["Voice Support", "Email Management", "Live Chat", "Social Media Support"]
    },
    {
      id: 2,
      title: "Data Entry Services",
      description: "Accurate and efficient data processing for your business operations.",
      icon: "edit",
      features: ["Data Processing", "Document Digitization", "Data Cleansing", "Database Management"]
    },
    {
      id: 3,
      title: "Finance & Accounting",
      description: "Comprehensive financial management and accounting solutions.",
      icon: "account_balance",
      features: ["Accounts Payable", "Accounts Receivable", "Payroll Processing", "Financial Reporting"]
    },
    {
      id: 4,
      title: "HR Outsourcing",
      description: "End-to-end human resource management solutions.",
      icon: "people",
      features: ["Recruitment Support", "Employee Onboarding", "Payroll Management", "HR Administration"]
    },
    {
      id: 5,
      title: "IT Support Services",
      description: "Technical support and IT infrastructure management.",
      icon: "computer",
      features: ["Help Desk Support", "Network Management", "System Administration", "Technical Troubleshooting"]
    },
    {
      id: 6,
      title: "Back Office Operations",
      description: "Streamlined back-office support for operational efficiency.",
      icon: "business_center",
      features: ["Document Management", "Order Processing", "Inventory Management", "Reporting & Analytics"]
    }
  ];

  const benefits = [
    {
      id: 1,
      title: "Cost Efficiency",
      description: "Reduce operational costs by up to 60%",
      icon: "savings"
    },
    {
      id: 2,
      title: "Scalability",
      description: "Flexible resources that grow with your business",
      icon: "trending_up"
    },
    {
      id: 3,
      title: "Expert Team",
      description: "Access to skilled professionals",
      icon: "groups"
    },
    {
      id: 4,
      title: "24/7 Operations",
      description: "Round-the-clock business operations",
      icon: "schedule"
    },
    {
      id: 5,
      title: "Quality Assurance",
      description: "Rigorous quality control measures",
      icon: "verified"
    },
    {
      id: 6,
      title: "Data Security",
      description: "Enterprise-grade security protocols",
      icon: "security"
    }
  ];

  const industries = [
    "Healthcare", "Finance", "Retail", "Technology",
    "Manufacturing", "Telecommunications", "Travel & Hospitality", "Education"
  ];

  return (
    <div className="bpo-page-container">
      <section className="bpo-hero-section">
        <div className="bpo-hero-content">
          <h1 className="bpo-hero-title">
            Business Process
            <span className="bpo-hero-gradient"> Outsourcing</span>
          </h1>
          <p className="bpo-hero-description">
            Streamline your operations with our comprehensive BPO solutions. 
            Focus on what matters most while we handle your business processes efficiently.
          </p>
          <button className="bpo-cta-button">Start Optimizing</button>
        </div>
        <div className="bpo-hero-shapes">
          <div className="bpo-shape bpo-shape-1"></div>
          <div className="bpo-shape bpo-shape-2"></div>
          <div className="bpo-shape bpo-shape-3"></div>
        </div>
      </section>

      <section className="bpo-services-section">
        <div className="bpo-section-header">
          <span className="bpo-section-tag">What We Offer</span>
          <h2 className="bpo-section-title">Our BPO Services</h2>
          <p className="bpo-section-subtitle">
            Comprehensive outsourcing solutions tailored to your business needs
          </p>
        </div>

        <div className="bpo-services-grid">
          {services.map((service) => (
            <div key={service.id} className="bpo-service-card">
              <div className="bpo-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="bpo-service-title">{service.title}</h3>
              <p className="bpo-service-description">{service.description}</p>
              <ul className="bpo-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="bpo-feature-item">
                    <span className="material-icons-round bpo-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="bpo-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bpo-benefits-section">
        <div className="bpo-section-header">
          <span className="bpo-section-tag">Why Partner With Us</span>
          <h2 className="bpo-section-title">Why Partner With Us?</h2>
          <p className="bpo-section-subtitle">
            Unlock the advantages of professional BPO services
          </p>
        </div>

        <div className="bpo-benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="bpo-benefit-card">
              <div className="bpo-benefit-icon">
                <span className="material-icons-round">{benefit.icon}</span>
              </div>
              <h3 className="bpo-benefit-title">{benefit.title}</h3>
              <p className="bpo-benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bpo-industries-section">
        <div className="bpo-section-header">
          <span className="bpo-section-tag">Industries</span>
          <h2 className="bpo-section-title">Industries We Serve</h2>
          <p className="bpo-section-subtitle">
            Trusted by businesses across diverse sectors
          </p>
        </div>

        <div className="bpo-industries-grid">
          {industries.map((industry, index) => (
            <div key={index} className="bpo-industry-card">
              <span className="bpo-industry-name">{industry}</span>
            </div>
          ))}
        </div>
      </section>

      

      <section className="bpo-cta-section">
        <div className="bpo-cta-content">
          <h2 className="bpo-cta-title">Ready to Transform Your Operations?</h2>
          <p className="bpo-cta-description">
            Join thousands of businesses that have optimized their processes with our BPO services.
          </p>
          <div className="bpo-cta-buttons">
            <button className="bpo-primary-btn">Get a Free Consultation</button>
            <button className="bpo-secondary-btn">Download Brochure</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BPO;