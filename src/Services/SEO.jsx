import React from 'react';
import './SEO.css';

const SEO = () => {
  const services = [
    {
      id: 1,
      title: "On-Page SEO",
      description: "Optimize your website's content and structure for better rankings.",
      icon: "description",
      features: ["Keyword Optimization", "Meta Tags", "Header Structure", "Internal Linking"]
    },
    {
      id: 2,
      title: "Off-Page SEO",
      description: "Build authority through quality backlinks and external signals.",
      icon: "link",
      features: ["Link Building", "Guest Posting", "Social Signals", "Brand Mentions"]
    },
    {
      id: 3,
      title: "Technical SEO",
      description: "Ensure your website meets technical requirements for search engines.",
      icon: "settings",
      features: ["Site Speed Optimization", "Mobile Optimization", "XML Sitemaps", "Schema Markup"]
    },
    {
      id: 4,
      title: "Local SEO",
      description: "Dominate local search results and attract nearby customers.",
      icon: "location_on",
      features: ["Google Business Profile", "Local Citations", "Review Management", "Local Keywords"]
    },
    {
      id: 5,
      title: "E-commerce SEO",
      description: "Optimize online stores for maximum visibility and sales.",
      icon: "shopping_cart",
      features: ["Product Optimization", "Category Pages", "Rich Snippets", "Conversion Optimization"]
    },
    {
      id: 6,
      title: "SEO Analytics",
      description: "Data-driven insights to track and improve performance.",
      icon: "analytics",
      features: ["Google Analytics", "Search Console", "Rank Tracking", "Competitor Analysis"]
    }
  ];



  const tools = [
    { name: "Google Analytics", icon: "analytics", category: "Analytics", price: "Free" },
    { name: "SEMrush", icon: "search", category: "All-in-One", price: "Paid" },
    { name: "Ahrefs", icon: "link", category: "Backlink Analysis", price: "Paid" },
    { name: "Moz Pro", icon: "trending_up", category: "SEO Software", price: "Paid" },
    { name: "Google Search Console", icon: "settings_applications", category: "Monitoring", price: "Free" },
    { name: "Screaming Frog", icon: "pets", category: "Technical SEO", price: "Freemium" }
  ];

 

  const strategies = [
    {
      title: "Keyword Research",
      description: "Identify high-value keywords your audience is searching for",
      steps: ["Competitor Analysis", "Search Volume Analysis", "Intent Mapping", "Long-tail Keywords"]
    },
    {
      title: "Content Strategy",
      description: "Create content that answers user questions and ranks well",
      steps: ["Topic Clusters", "Content Calendar", "SEO Writing", "Content Updates"]
    },
    {
      title: "Link Building",
      description: "Build high-quality backlinks from authoritative sites",
      steps: ["Outreach Campaigns", "Broken Link Building", "Resource Pages", "Digital PR"]
    },
    {
      title: "Performance Tracking",
      description: "Monitor and optimize based on data-driven insights",
      steps: ["Rank Tracking", "Traffic Analysis", "Conversion Monitoring", "Regular Reporting"]
    }
  ];

  const packages = [
    {
      name: "Starter SEO",
      price: "$499",
      period: "per month",
      features: [
        "5 Keywords Tracked",
        "On-Page Optimization",
        "Monthly Report",
        "Basic Analytics Setup",
        "Email Support"
      ],
      recommended: false
    },
    {
      name: "Growth SEO",
      price: "$999",
      period: "per month",
      features: [
        "20 Keywords Tracked",
        "On-Page + Technical SEO",
        "Bi-Weekly Reports",
        "Content Strategy",
        "10 Backlinks/Month",
        "Priority Support"
      ],
      recommended: true
    },
    {
      name: "Enterprise SEO",
      price: "$2,499",
      period: "per month",
      features: [
        "50+ Keywords Tracked",
        "Full SEO Suite",
        "Weekly Reports",
        "Content Creation",
        "30+ Backlinks/Month",
        "Dedicated Account Manager",
        "24/7 Support"
      ],
      recommended: false
    }
  ];


  return (
    <div className="seo-page-container">
      <section className="seo-hero-section">
        <div className="seo-hero-content">
          <h1 className="seo-hero-title">
            SEO
            <span className="seo-hero-gradient"> Services</span>
          </h1>
          <p className="seo-hero-description">
            Dominate search engine rankings and drive organic traffic with our proven SEO strategies. 
            Get more visibility, more clicks, and more customers.
          </p>
          <button className="seo-cta-button">Get Free SEO Audit</button>
        </div>
        <div className="seo-hero-shapes">
          <div className="seo-shape seo-shape-1"></div>
          <div className="seo-shape seo-shape-2"></div>
          <div className="seo-shape seo-shape-3"></div>
        </div>
      </section>

    

      <section className="seo-services-section">
        <div className="seo-section-header">
          <span className="seo-section-tag">What We Offer</span>
          <h2 className="seo-section-title">Our SEO Services</h2>
          <p className="seo-section-subtitle">
            Comprehensive SEO solutions to boost your online presence
          </p>
        </div>

        <div className="seo-services-grid">
          {services.map((service) => (
            <div key={service.id} className="seo-service-card">
              <div className="seo-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="seo-service-title">{service.title}</h3>
              <p className="seo-service-description">{service.description}</p>
              <ul className="seo-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="seo-feature-item">
                    <span className="material-icons-round seo-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="seo-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

  

      <section className="seo-strategies-section">
        <div className="seo-section-header">
          <span className="seo-section-tag">Our Approach</span>
          <h2 className="seo-section-title">Our SEO Strategies</h2>
          <p className="seo-section-subtitle">
            Proven methodologies that deliver sustainable results
          </p>
        </div>

        <div className="seo-strategies-grid">
          {strategies.map((strategy, index) => (
            <div key={index} className="seo-strategy-card">
              <h3 className="seo-strategy-title">{strategy.title}</h3>
              <p className="seo-strategy-description">{strategy.description}</p>
              <ul className="seo-strategy-steps">
                {strategy.steps.map((step, idx) => (
                  <li key={idx}>
                    <span className="seo-step-marker">→</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="seo-tools-section">
        <div className="seo-section-header">
          <span className="seo-section-tag">Tools We Use</span>
          <h2 className="seo-section-title">Industry-Leading Tools</h2>
          <p className="seo-section-subtitle">
            Powered by the best SEO tools available
          </p>
        </div>

        <div className="seo-tools-grid">
          {tools.map((tool, index) => (
            <div key={index} className="seo-tool-card">
              <div className="seo-tool-icon">
                <span className="material-icons-round">{tool.icon}</span>
              </div>
              <div className="seo-tool-info">
                <h3 className="seo-tool-name">{tool.name}</h3>
                <span className="seo-tool-category">{tool.category}</span>
              </div>
              <div className="seo-tool-price">{tool.price}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="seo-packages-section">
        <div className="seo-section-header">
          <span className="seo-section-tag">Pricing Plans</span>
          <h2 className="seo-section-title">SEO Packages</h2>
          <p className="seo-section-subtitle">
            Flexible plans tailored to your business goals
          </p>
        </div>

        <div className="seo-packages-grid">
          {packages.map((pkg, index) => (
            <div key={index} className={`seo-package-card ${pkg.recommended ? 'seo-recommended' : ''}`}>
              {pkg.recommended && <div className="seo-recommended-badge">Most Popular</div>}
              <h3 className="seo-package-name">{pkg.name}</h3>
              <div className="seo-package-price">
                <span className="seo-price">{pkg.price}</span>
                <span className="seo-period">{pkg.period}</span>
              </div>
              <ul className="seo-package-features">
                {pkg.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="seo-package-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`seo-package-btn ${pkg.recommended ? 'seo-primary' : 'seo-secondary'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

    

 

    
    </div>
  );
};

export default SEO;