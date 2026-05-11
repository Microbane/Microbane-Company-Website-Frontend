import React from 'react';
import './Cloud.css';

const Cloud = () => {
  const services = [
    {
      id: 1,
      title: "Cloud Migration",
      description: "Seamless migration of your infrastructure, applications, and data to the cloud.",
      icon: "cloud_upload",
      features: ["Assessment & Planning", "Data Migration", "Application Refactoring", "Zero Downtime"]
    },
    {
      id: 2,
      title: "Cloud Infrastructure",
      description: "Scalable and secure cloud infrastructure tailored to your business needs.",
      icon: "dns",
      features: ["Virtual Machines", "Load Balancing", "Auto-scaling", "Disaster Recovery"]
    },
    {
      id: 3,
      title: "DevOps & CI/CD",
      description: "Automated deployment pipelines and continuous integration solutions.",
      icon: "settings",
      features: ["CI/CD Pipelines", "Infrastructure as Code", "Container Orchestration", "Automated Testing"]
    },
    {
      id: 4,
      title: "Cloud Security",
      description: "Enterprise-grade security solutions for your cloud environment.",
      icon: "security",
      features: ["Identity Management", "Encryption", "Threat Detection", "Compliance Monitoring"]
    },
    {
      id: 5,
      title: "Serverless Computing",
      description: "Build and run applications without managing servers.",
      icon: "rocket_launch",
      features: ["Function as a Service", "Event-driven Architecture", "Automatic Scaling", "Pay-per-execution"]
    },
    {
      id: 6,
      title: "Cloud Consulting",
      description: "Expert guidance to optimize your cloud strategy and implementation.",
      icon: "lightbulb",
      features: ["Cloud Strategy", "Cost Optimization", "Architecture Review", "Training & Support"]
    }
  ];

  const platforms = [
    {
      id: 1,
      name: "AWS",
      icon: "cloud",
      description: "Amazon Web Services"
    },
    {
      id: 2,
      name: "Microsoft Azure",
      icon: "cloud_queue",
      description: "Microsoft Cloud Platform"
    },
    {
      id: 3,
      name: "Google Cloud",
      icon: "cloud_circle",
      description: "Google Cloud Platform"
    },
    {
      id: 4,
      name: "IBM Cloud",
      icon: "data_usage",
      description: "IBM Enterprise Cloud"
    },
    {
      id: 5,
      name: "Oracle Cloud",
      icon: "storage",
      description: "Oracle Cloud Infrastructure"
    },
    {
      id: 6,
      name: "DigitalOcean",
      icon: "waves",
      description: "Developer Cloud"
    }
  ];

  const benefits = [
    {
      id: 1,
      title: "Cost Optimization",
      description: "Pay only for what you use with flexible pricing models",
      icon: "savings",
      stat: "Up to 40%",
      statLabel: "Cost Reduction"
    },
    {
      id: 2,
      title: "Scalability",
      description: "Scale resources up or down based on demand",
      icon: "trending_up",
      stat: "99.99%",
      statLabel: "Availability"
    },
    {
      id: 3,
      title: "Global Reach",
      description: "Deploy applications across worldwide data centers",
      icon: "public",
      stat: "25+",
      statLabel: "Global Regions"
    },
    {
      id: 4,
      title: "Security",
      description: "Advanced security features and compliance certifications",
      icon: "shield",
      stat: "100+",
      statLabel: "Compliance Certifications"
    }
  ];

  const useCases = [
    {
      title: "Big Data Analytics",
      description: "Process and analyze massive datasets with cloud-native tools",
      icon: "analytics"
    },
    {
      title: "AI & Machine Learning",
      description: "Leverage cloud AI services for intelligent applications",
      icon: "smart_toy"
    },
    {
      title: "Web Applications",
      description: "Host and scale web applications effortlessly",
      icon: "web"
    },
    {
      title: "Backup & Recovery",
      description: "Automated backup and disaster recovery solutions",
      icon: "backup"
    },
    {
      title: "IoT Solutions",
      description: "Connect and manage IoT devices at scale",
      icon: "devices"
    },
    {
      title: "E-commerce Platforms",
      description: "Handle traffic spikes during peak seasons",
      icon: "shopping_cart"
    }
  ];

  return (
    <div className="cld-page-container">
      <section className="cld-hero-section">
        <div className="cld-hero-content">
          <h1 className="cld-hero-title">
            Cloud
            <span className="cld-hero-gradient"> Solutions</span>
          </h1>
          <p className="cld-hero-description">
            Transform your business with our comprehensive cloud services. 
            Achieve scalability, security, and innovation with modern cloud solutions.
          </p>
          <button className="cld-cta-button">Start Cloud Journey</button>
        </div>
        <div className="cld-hero-shapes">
          <div className="cld-shape cld-shape-1"></div>
          <div className="cld-shape cld-shape-2"></div>
          <div className="cld-shape cld-shape-3"></div>
        </div>
      </section>

      <section className="cld-services-section">
        <div className="cld-section-header">
          <span className="cld-section-tag">What We Offer</span>
          <h2 className="cld-section-title">Our Cloud Services</h2>
          <p className="cld-section-subtitle">
            End-to-end cloud solutions for every business need
          </p>
        </div>

        <div className="cld-services-grid">
          {services.map((service) => (
            <div key={service.id} className="cld-service-card">
              <div className="cld-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="cld-service-title">{service.title}</h3>
              <p className="cld-service-description">{service.description}</p>
              <ul className="cld-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="cld-feature-item">
                    <span className="material-icons-round cld-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="cld-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="cld-platforms-section">
        <div className="cld-section-header">
          <span className="cld-section-tag">Platforms</span>
          <h2 className="cld-section-title">Supported Cloud Platforms</h2>
          <p className="cld-section-subtitle">
            Multi-cloud expertise across leading providers
          </p>
        </div>

        <div className="cld-platforms-grid">
          {platforms.map((platform) => (
            <div key={platform.id} className="cld-platform-card">
              <div className="cld-platform-icon">
                <span className="material-icons-round">{platform.icon}</span>
              </div>
              <h3 className="cld-platform-name">{platform.name}</h3>
              <p className="cld-platform-description">{platform.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cld-benefits-section">
        <div className="cld-section-header">
          <span className="cld-section-tag">Why Choose Cloud</span>
          <h2 className="cld-section-title">Why Choose Cloud?</h2>
          <p className="cld-section-subtitle">
            Unlock the power of cloud computing
          </p>
        </div>

        <div className="cld-benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="cld-benefit-card">
              <div className="cld-benefit-icon">
                <span className="material-icons-round">{benefit.icon}</span>
              </div>
              <h3 className="cld-benefit-title">{benefit.title}</h3>
              <div className="cld-benefit-stat">
                <span className="cld-stat-value">{benefit.stat}</span>
                <span className="cld-stat-label">{benefit.statLabel}</span>
              </div>
              <p className="cld-benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cld-usecases-section">
        <div className="cld-section-header">
          <span className="cld-section-tag">Use Cases</span>
          <h2 className="cld-section-title">Common Use Cases</h2>
          <p className="cld-section-subtitle">
            How businesses leverage cloud technology
          </p>
        </div>

        <div className="cld-usecases-grid">
          {useCases.map((useCase, index) => (
            <div key={index} className="cld-usecase-card">
              <div className="cld-usecase-icon">
                <span className="material-icons-round">{useCase.icon}</span>
              </div>
              <h3 className="cld-usecase-title">{useCase.title}</h3>
              <p className="cld-usecase-description">{useCase.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cld-comparison-section">
        <div className="cld-section-header">
          <span className="cld-section-tag">Comparison</span>
          <h2 className="cld-section-title">Cloud vs Traditional IT</h2>
          <p className="cld-section-subtitle">
            See the difference cloud computing makes
          </p>
        </div>

        <div className="cld-comparison-container">
          <div className="cld-comparison-card cld-traditional">
            <h3 className="cld-comparison-title">Traditional IT</h3>
            <ul className="cld-comparison-list">
              <li>
                <span className="material-icons-round cld-close-icon">close</span>
                High upfront costs
              </li>
              <li>
                <span className="material-icons-round cld-close-icon">close</span>
                Limited scalability
              </li>
              <li>
                <span className="material-icons-round cld-close-icon">close</span>
                Long deployment time
              </li>
              <li>
                <span className="material-icons-round cld-close-icon">close</span>
                Maintenance overhead
              </li>
              <li>
                <span className="material-icons-round cld-close-icon">close</span>
                Capacity planning challenges
              </li>
            </ul>
          </div>
          <div className="cld-comparison-card cld-cloud">
            <h3 className="cld-comparison-title">Cloud Computing</h3>
            <ul className="cld-comparison-list">
              <li>
                <span className="material-icons-round cld-check-icon">check_circle</span>
                Pay-as-you-go model
              </li>
              <li>
                <span className="material-icons-round cld-check-icon">check_circle</span>
                Elastic scalability
              </li>
              <li>
                <span className="material-icons-round cld-check-icon">check_circle</span>
                Minutes to deploy
              </li>
              <li>
                <span className="material-icons-round cld-check-icon">check_circle</span>
                Managed services
              </li>
              <li>
                <span className="material-icons-round cld-check-icon">check_circle</span>
                Automatic scaling
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cld-cta-section">
        <div className="cld-cta-content">
          <h2 className="cld-cta-title">Ready to Move to the Cloud?</h2>
          <p className="cld-cta-description">
            Get started with our cloud experts today and transform your infrastructure.
          </p>
          <div className="cld-cta-buttons">
            <button className="cld-primary-btn">Schedule Consultation</button>
            <button className="cld-secondary-btn">View Case Studies</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cloud;