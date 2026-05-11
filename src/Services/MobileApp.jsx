import React from 'react';
import './MobileApp.css';

const MobileApp = () => {
  const services = [
    {
      id: 1,
      title: "iOS App Development",
      description: "Native iOS applications with Swift and SwiftUI for Apple devices.",
      icon: "apple",
      features: ["Swift & SwiftUI", "UIKit Framework", "App Store Optimization", "Apple Design Guidelines"]
    },
    {
      id: 2,
      title: "Android App Development",
      description: "Powerful Android apps using Kotlin and Java for maximum reach.",
      icon: "android",
      features: ["Kotlin & Java", "Material Design", "Google Play Integration", "Jetpack Compose"]
    },
    {
      id: 3,
      title: "Cross-Platform Development",
      description: "Build once, deploy everywhere with React Native and Flutter.",
      icon: "devices",
      features: ["React Native", "Flutter", "Code Reusability", "Faster Development"]
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that users love.",
      icon: "palette",
      features: ["User Research", "Wireframing", "Prototyping", "User Testing"]
    },
    {
      id: 5,
      title: "App Maintenance",
      description: "Continuous updates, bug fixes, and performance optimization.",
      icon: "build",
      features: ["Bug Fixes", "Performance Updates", "OS Compatibility", "Security Patches"]
    },
    {
      id: 6,
      title: "App Store Optimization",
      description: "Maximize visibility and downloads on app stores.",
      icon: "trending_up",
      features: ["Keyword Optimization", "ASO Strategy", "Review Management", "Analytics Tracking"]
    }
  ];

  const platforms = [
    { name: "iOS", icon: "apple", color: "#000000", marketShare: "27%", users: "1.4B+" },
    { name: "Android", icon: "android", color: "#3DDC84", marketShare: "71%", users: "3.2B+" },
    { name: "React Native", icon: "code", color: "#61DAFB", marketShare: "42%", users: "Popular" },
    { name: "Flutter", icon: "flutter_dash", color: "#02569B", marketShare: "39%", users: "Growing" }
  ];

  const technologies = [
    { name: "Swift", category: "iOS", level: "Expert", icon: "code" },
    { name: "Kotlin", category: "Android", level: "Expert", icon: "integration_instructions" },
    { name: "React Native", category: "Cross-Platform", level: "Expert", icon: "code" },
    { name: "Flutter", category: "Cross-Platform", level: "Advanced", icon: "widgets" },
    { name: "Java", category: "Android", level: "Expert", icon: "coffee" },
    { name: "SwiftUI", category: "iOS", level: "Advanced", icon: "brush" },

  ];

  

  const processSteps = [
    {
      number: "01",
      title: "Discovery & Planning",
      description: "Understand your vision, goals, and target audience"
    },
    {
      number: "02",
      title: "Design & Prototyping",
      description: "Create intuitive UI/UX designs and interactive prototypes"
    },
    {
      number: "03",
      title: "Development",
      description: "Build your app with clean, scalable code"
    },
    {
      number: "04",
      title: "Testing & QA",
      description: "Rigorous testing across devices and scenarios"
    },
    {
      number: "05",
      title: "Deployment",
      description: "Launch on App Store and Google Play"
    },
    {
      number: "06",
      title: "Maintenance",
      description: "Ongoing updates and performance optimization"
    }
  ];

  return (
    <div className="mob-page-container">
      <section className="mob-hero-section">
        <div className="mob-hero-content">
          <h1 className="mob-hero-title">
            Mobile App
            <span className="mob-hero-gradient"> Development</span>
          </h1>
          <p className="mob-hero-description">
            Transform your ideas into powerful mobile applications that users love. 
            We build high-performance, scalable, and engaging apps for iOS and Android.
          </p>
          <button className="mob-cta-button">Start Your App Journey</button>
        </div>
        <div className="mob-hero-shapes">
          <div className="mob-shape mob-shape-1"></div>
          <div className="mob-shape mob-shape-2"></div>
          <div className="mob-shape mob-shape-3"></div>
        </div>
      </section>

      <section className="mob-services-section">
        <div className="mob-section-header">
          <span className="mob-section-tag">What We Offer</span>
          <h2 className="mob-section-title">Our App Development Services</h2>
          <p className="mob-section-subtitle">
            End-to-end mobile app solutions for every business need
          </p>
        </div>

        <div className="mob-services-grid">
          {services.map((service) => (
            <div key={service.id} className="mob-service-card">
              <div className="mob-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="mob-service-title">{service.title}</h3>
              <p className="mob-service-description">{service.description}</p>
              <ul className="mob-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="mob-feature-item">
                    <span className="material-icons-round mob-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mob-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mob-platforms-section">
        <div className="mob-section-header">
          <span className="mob-section-tag">Platforms</span>
          <h2 className="mob-section-title">Platforms We Master</h2>
          <p className="mob-section-subtitle">
            Expertise across all major mobile platforms
          </p>
        </div>

        <div className="mob-platforms-grid">
          {platforms.map((platform, index) => (
            <div key={index} className="mob-platform-card">
              <div className="mob-platform-icon">
                <span className="material-icons-round">{platform.icon}</span>
              </div>
              <h3 className="mob-platform-name">{platform.name}</h3>
              <div className="mob-platform-stats">
                <div className="mob-stat">
                  <span className="mob-stat-value">{platform.marketShare}</span>
                  <span className="mob-stat-label">Market Share</span>
                </div>
                <div className="mob-stat">
                  <span className="mob-stat-value">{platform.users}</span>
                  <span className="mob-stat-label">Users</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mob-technologies-section">
        <div className="mob-section-header">
          <span className="mob-section-tag">Tech Stack</span>
          <h2 className="mob-section-title">Technologies We Use</h2>
          <p className="mob-section-subtitle">
            Cutting-edge tools and frameworks for modern app development
          </p>
        </div>

        <div className="mob-technologies-grid">
          {technologies.map((tech, index) => (
            <div key={index} className="mob-tech-card">
              <div className="mob-tech-icon">
                <span className="material-icons-round">{tech.icon}</span>
              </div>
              <div className="mob-tech-info">
                <h3 className="mob-tech-name">{tech.name}</h3>
                <span className="mob-tech-category">{tech.category}</span>
              </div>
              <div className="mob-tech-level">
                <span className={`mob-level-badge ${tech.level.toLowerCase()}`}>{tech.level}</span>
              </div>
            </div>
          ))}
        </div>
      </section>


      <section className="mob-process-section">
        <div className="mob-section-header">
          <span className="mob-section-tag">Our Process</span>
          <h2 className="mob-section-title">Our Development Process</h2>
          <p className="mob-section-subtitle">
            A systematic approach to building exceptional apps
          </p>
        </div>

        <div className="mob-process-grid">
          {processSteps.map((step, index) => (
            <div key={index} className="mob-process-card">
              <div className="mob-process-number">{step.number}</div>
              <h3 className="mob-process-title">{step.title}</h3>
              <p className="mob-process-description">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mob-cta-section">
        <div className="mob-cta-content">
          <h2 className="mob-cta-title">Ready to Build Your App?</h2>
          <p className="mob-cta-description">
            Let's turn your app idea into reality. Get a free consultation today!
          </p>
          <div className="mob-cta-buttons">
            <button className="mob-primary-btn">Get Free Quote</button>
            <button className="mob-secondary-btn">View Case Studies</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MobileApp;