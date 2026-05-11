import React from 'react';
import './AIServicePage.css';

const AIServicesPage = () => {
  const services = [
    {
      id: 1,
      title: "Machine Learning",
      description: "Advanced ML models for predictive analytics and pattern recognition.",
      icon: "model_training",
      features: ["Predictive Analytics", "Pattern Recognition", "Neural Networks"]
    },
    {
      id: 2,
      title: "Natural Language Processing",
      description: "Process and analyze human language with cutting-edge NLP solutions.",
      icon: "translate",
      features: ["Sentiment Analysis", "Text Classification", "Language Translation"]
    },
    {
      id: 3,
      title: "Computer Vision",
      description: "Image and video analysis for object detection and recognition.",
      icon: "visibility",
      features: ["Object Detection", "Face Recognition", "Image Classification"]
    },
    {
      id: 4,
      title: "AI Chatbots",
      description: "Intelligent conversational agents for customer support.",
      icon: "chat",
      features: ["24/7 Support", "Multi-language", "Context Awareness"]
    },
    {
      id: 5,
      title: "Predictive Analytics",
      description: "Data-driven insights for better business decisions.",
      icon: "trending_up",
      features: ["Trend Analysis", "Risk Assessment", "Forecasting"]
    },
    {
      id: 6,
      title: "Robotic Process Automation",
      description: "Automate repetitive tasks with intelligent RPA solutions.",
      icon: "settings",
      features: ["Workflow Automation", "Data Entry", "Process Optimization"]
    }
  ];

  const features = [
    {
      icon: "trending_up",
      title: "Scalable Solutions",
      description: "Solutions that grow with your business needs"
    },
    {
      icon: "security",
      title: "Secure & Compliant",
      description: "Enterprise-grade security and compliance standards"
    },
    {
      icon: "bolt",
      title: "Fast Deployment",
      description: "Quick integration and implementation process"
    },
    {
      icon: "tune",
      title: "Custom Solutions",
      description: "Tailored AI solutions for your specific needs"
    }
  ];

  return (
    <div className="ai-services-page-container">
      <section className="ai-hero-section">
        <div className="ai-hero-content">
          <h1 className="ai-hero-title">
            AI Services
            <span className="ai-hero-gradient"> Solutions</span>
          </h1>
          <p className="ai-hero-description">
            Transform your business with cutting-edge artificial intelligence solutions.
            Leverage the power of AI to drive innovation and efficiency.
          </p>
          <button className="ai-cta-button">Get Started</button>
        </div>
        <div className="ai-hero-shapes">
          <div className="ai-shape ai-shape-1"></div>
          <div className="ai-shape ai-shape-2"></div>
          <div className="ai-shape ai-shape-3"></div>
        </div>
      </section>

      <section className="ai-services-section">
        <div className="ai-section-header">
          <span className="ai-section-tag">What We Offer</span>
          <h2 className="ai-section-title">Our AI Services</h2>
          <p className="ai-section-subtitle">
            Comprehensive AI solutions tailored to your business needs
          </p>
        </div>

        <div className="ai-services-grid">
          {services.map((service) => (
            <div key={service.id} className="ai-service-card">
              <div className="ai-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="ai-service-title">{service.title}</h3>
              <p className="ai-service-description">{service.description}</p>
              <ul className="ai-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="ai-feature-item">
                    <span className="material-icons-round ai-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="ai-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="ai-features-section">
        <div className="ai-section-header">
          <span className="ai-section-tag">Why Choose Us</span>
          <h2 className="ai-section-title">Why Choose Our AI Services?</h2>
          <p className="ai-section-subtitle">
            Experience the future of technology with our AI expertise
          </p>
        </div>

        <div className="ai-features-grid">
          {features.map((feature, index) => (
            <div key={index} className="ai-feature-card">
              <div className="ai-feature-icon">
                <span className="material-icons-round">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AIServicesPage;