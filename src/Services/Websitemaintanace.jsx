import React from 'react';
import './Websitemaintanace.css';

const Websitemaintanace = () => {
  const services = [
    {
      id: 1,
      title: "Security Updates",
      description: "Protect your website from vulnerabilities with regular security patches.",
      icon: "security",
      features: ["SSL Certificate Management", "Malware Scanning", "Firewall Configuration", "Security Audits"]
    },
    {
      id: 2,
      title: "Performance Optimization",
      description: "Keep your website running fast and smoothly for optimal user experience.",
      icon: "speed",
      features: ["Speed Optimization", "Image Compression", "Code Minification", "Cache Management"]
    },
    {
      id: 3,
      title: "Content Updates",
      description: "Regular content refreshes to keep your website current and engaging.",
      icon: "edit",
      features: ["Text Updates", "Image Changes", "Blog Posts", "Product Updates"]
    },
    {
      id: 4,
      title: "Backup Management",
      description: "Automated backups to ensure your data is always safe and recoverable.",
      icon: "backup",
      features: ["Daily Backups", "Off-site Storage", "Quick Restoration", "Backup Testing"]
    },
    {
      id: 5,
      title: "Bug Fixes",
      description: "Quick resolution of any technical issues or bugs that arise.",
      icon: "bug_report",
      features: ["Error Resolution", "Broken Links", "Form Issues", "Compatibility Fixes"]
    },
    {
      id: 6,
      title: "Uptime Monitoring",
      description: "24/7 monitoring to ensure your website is always accessible.",
      icon: "monitor_heart",
      features: ["Real-time Alerts", "Response Time Tracking", "Server Monitoring", "Downtime Prevention"]
    }
  ];

  const maintenancePlans = [
    {
      id: 1,
      name: "Basic Care",
      price: "$99",
      period: "per month",
      features: [
        "Monthly Security Updates",
        "Weekly Backups",
        "Basic Performance Monitoring",
        "Email Support (24h Response)",
        "2 Content Updates/Month"
      ],
      recommended: false,
      icon: "grass"
    },
    {
      id: 2,
      name: "Professional Care",
      price: "$249",
      period: "per month",
      features: [
        "Weekly Security Updates",
        "Daily Backups",
        "Advanced Performance Optimization",
        "Priority Support (12h Response)",
        "10 Content Updates/Month",
        "Monthly Analytics Report"
      ],
      recommended: true,
      icon: "star"
    },
    {
      id: 3,
      name: "Enterprise Care",
      price: "$499",
      period: "per month",
      features: [
        "Daily Security Updates",
        "Real-time Backups",
        "Full Performance Audit",
        "24/7 Priority Support (4h Response)",
        "Unlimited Content Updates",
        "Weekly Analytics Reports",
        "Dedicated Account Manager"
      ],
      recommended: false,
      icon: "workspace_premium"
    }
  ];

  const benefits = [
    {
      id: 1,
      title: "Peace of Mind",
      description: "Focus on your business while we handle all technical aspects",
      icon: "psychology"
    },
    {
      id: 2,
      title: "Improved Security",
      description: "Protect against hackers, malware, and security threats",
      icon: "shield"
    },
    {
      id: 3,
      title: "Better Performance",
      description: "Faster loading times and better user experience",
      icon: "rocket_launch"
    },
    {
      id: 4,
      title: "SEO Benefits",
      description: "Regular updates help maintain search engine rankings",
      icon: "trending_up"
    },
    {
      id: 5,
      title: "Cost Savings",
      description: "Prevent expensive emergency repairs and downtime",
      icon: "savings"
    },
    {
      id: 6,
      title: "Latest Technology",
      description: "Keep your site updated with the latest web technologies",
      icon: "computer"
    }
  ];

  return (
    <div className="wm-maintenance-container">
      <section className="wm-hero-section">
        <div className="wm-hero-content">
          <h1 className="wm-hero-title">
            Website
            <span className="wm-hero-gradient"> Maintenance</span>
          </h1>
          <p className="wm-hero-description">
            Keep your website secure, fast, and up-to-date with our comprehensive maintenance services. 
            Focus on growing your business while we handle the technical details.
          </p>
          <button className="wm-cta-button">Get Maintenance Quote</button>
        </div>
        <div className="wm-hero-shapes">
          <div className="wm-shape wm-shape-1"></div>
          <div className="wm-shape wm-shape-2"></div>
          <div className="wm-shape wm-shape-3"></div>
        </div>
      </section>



      <section className="wm-services-section">
        <div className="wm-section-header">
          <span className="wm-section-tag">What We Maintain</span>
          <h2 className="wm-section-title">Comprehensive Maintenance</h2>
          <p className="wm-section-subtitle">
            Complete coverage for every aspect of your website
          </p>
        </div>

        <div className="wm-services-grid">
          {services.map((service) => (
            <div key={service.id} className="wm-service-card">
              <div className="wm-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="wm-service-title">{service.title}</h3>
              <p className="wm-service-description">{service.description}</p>
              <ul className="wm-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="wm-feature-item">
                    <span className="material-icons-round wm-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="wm-plans-section">
        <div className="wm-section-header">
          <span className="wm-section-tag">Pricing Plans</span>
          <h2 className="wm-section-title">Maintenance Plans</h2>
          <p className="wm-section-subtitle">
            Choose the perfect plan for your website needs
          </p>
        </div>

        <div className="wm-plans-grid">
          {maintenancePlans.map((plan) => (
            <div key={plan.id} className={`wm-plan-card ${plan.recommended ? 'wm-recommended' : ''}`}>
              {plan.recommended && <div className="wm-recommended-badge">Most Popular</div>}
              <div className="wm-plan-icon">
                <span className="material-icons-round">{plan.icon}</span>
              </div>
              <h3 className="wm-plan-name">{plan.name}</h3>
              <div className="wm-plan-price">
                <span className="wm-price">{plan.price}</span>
                <span className="wm-period">{plan.period}</span>
              </div>
              <ul className="wm-plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="wm-plan-feature-item">
                    <span className="material-icons-round wm-plan-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`wm-plan-btn ${plan.recommended ? 'wm-primary' : 'wm-secondary'}`}>
                Select Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="wm-benefits-section">
        <div className="wm-section-header">
          <span className="wm-section-tag">Why Choose Us</span>
          <h2 className="wm-section-title">Why Regular Maintenance Matters</h2>
          <p className="wm-section-subtitle">
            Protect your investment and ensure long-term success
          </p>
        </div>

        <div className="wm-benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="wm-benefit-card">
              <div className="wm-benefit-icon">
                <span className="material-icons-round">{benefit.icon}</span>
              </div>
              <h3 className="wm-benefit-title">{benefit.title}</h3>
              <p className="wm-benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Websitemaintanace;