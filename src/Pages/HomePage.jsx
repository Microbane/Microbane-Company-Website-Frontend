import React from 'react';
import Video from '../assets/download3.mp4';
import './HomePage.css';

const HomePage = () => {
  const services = [
    {
      icon: "rocket_launch",
      title: "Digital Transformation",
      description: "End-to-end digital solutions that modernize your business operations"
    },
    {
      icon: "shield",
      title: "Cybersecurity Suite",
      description: "Advanced protection against evolving cyber threats and data breaches"
    },
    {
      icon: "analytics",
      title: "Data Analytics",
      description: "Actionable insights from your data to drive strategic decisions"
    }
  ];

  const features = [
    {
      icon: "bolt",
      title: "Lightning Fast",
      description: "Rapid deployment and instant results"
    },
    {
      icon: "verified",
      title: "Secure by Design",
      description: "Built with security at every layer"
    },
    {
      icon: "trending_up",
      title: "Scalable Growth",
      description: "Solutions that grow with your business"
    },
    {
      icon: "headset_mic",
      title: "Dedicated Support",
      description: "24/7 expert assistance when you need it"
    }
  ];

  const stats = [
    { value: "500+", label: "Projects Delivered", icon: "check_circle" },
    { value: "98%", label: "Client Retention", icon: "favorite" },
    { value: "50+", label: "Expert Team", icon: "group" },
    { value: "24/7", label: "Support Available", icon: "schedule" }
  ];

  return (
    <div className="homepage-container">
      <main>
        <section className="home-hero-section">
          <div className="home-video-container">
            <video className="home-hero-video" autoPlay loop muted playsInline>
              <source src={Video} type="video/mp4" />
            </video>
            <div className="home-video-overlay"></div>
          </div>

          <div className="home-hero-content">
            <div className="home-trust-badge">
              <span className="home-stars-icon material-icons-round">stars</span>
              <span className="home-trust-text">Trusted by Industry Leaders</span>
            </div>

            <h1 className="home-hero-title">
              Transform Your Business With<br />
              Next-Gen Technology
            </h1>

            <p className="home-hero-description">
              Unlock unprecedented growth with our innovative solutions.
              We combine cutting-edge technology with expert guidance to help
              you stay ahead in the digital era.
            </p>

            <div className="home-hero-buttons">
              <button className="home-btn home-btn-primary">
                Start Your Journey
                <span className="home-btn-icon material-icons-round">arrow_forward</span>
              </button>
              <button className="home-btn home-btn-secondary">
                Watch Demo
                <span className="home-btn-icon material-icons-round">play_circle</span>
              </button>
            </div>

            <div className="home-hero-stats">
              {stats.slice(0, 3).map((stat, index) => (
                <div className="home-stat-item" key={index}>
                  <span className="home-stat-icon material-icons-round">{stat.icon}</span>
                  <div className="home-stat-info">
                    <div className="home-stat-value">{stat.value}</div>
                    <div className="home-stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="home-hero-floating-elements">
            <div className="home-floating-card">
              <div className="home-floating-icons">
                <div className="home-icon-wrapper">
                  <span className="material-icons-round">rocket_launch</span>
                </div>
                <div className="home-icon-wrapper">
                  <span className="material-icons-round">bolt</span>
                </div>
                <div className="home-icon-wrapper">
                  <span className="material-icons-round">cloud</span>
                </div>
              </div>

              <div className="home-floating-stats">
                <div className="home-floating-stat">
                  <span className="home-stat-num">99.9%</span>
                  <span className="home-stat-text">Uptime</span>
                </div>
                <div className="home-floating-stat">
                  <span className="home-stat-num">2x</span>
                  <span className="home-stat-text">Faster</span>
                </div>
                <div className="home-floating-stat">
                  <span className="home-stat-num">100+</span>
                  <span className="home-stat-text">Clients</span>
                </div>
              </div>

              <div className="home-floating-message">
                <p>Your success is our priority</p>
                <span className="material-icons-round">trending_up</span>
              </div>
            </div>
          </div>
        </section>

        <section className="home-services-section">
          <div className="home-container">
            <div className="home-section-header">
              <span className="home-section-tag">What We Offer</span>
              <h2 className="home-section-title">
                Comprehensive Solutions For<br />
                Modern Challenges
              </h2>
              <p className="home-section-description">
                We deliver tailored solutions that address your unique business needs
              </p>
            </div>

            <div className="home-services-grid">
              {services.map((service, index) => (
                <div className="home-service-card" key={index}>
                  <div className="home-service-icon">
                    <span className="material-icons-round">{service.icon}</span>
                  </div>
                  <h3 className="home-service-title">{service.title}</h3>
                  <p className="home-service-description">{service.description}</p>
                  <button className="home-service-btn">
                    Discover More
                    <span className="home-btn-icon material-icons-round">arrow_forward</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-features-section">
          <div className="home-container">
            <div className="home-section-header">
              <span className="home-section-tag">Why Partner With Us</span>
              <h2 className="home-section-title">
                Built For Excellence,<br />
                Driven By Innovation
              </h2>
              <p className="home-section-description">
                Discover what makes us the preferred technology partner
              </p>
            </div>

            <div className="home-features-grid">
              {features.map((feature, index) => (
                <div className="home-feature-card" key={index}>
                  <div className="home-feature-icon">
                    <span className="material-icons-round">{feature.icon}</span>
                  </div>
                  <h3 className="home-feature-title">{feature.title}</h3>
                  <p className="home-feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-stats-section">
          <div className="home-container">
            <div className="home-stats-grid">
              {stats.map((stat, index) => (
                <div className="home-stat-card" key={index}>
                  <div className="home-stat-card-icon">
                    <span className="material-icons-round">{stat.icon}</span>
                  </div>
                  <div className="home-stat-card-value">{stat.value}</div>
                  <div className="home-stat-card-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-testimonial-section">
          <div className="home-container">
            <div className="home-testimonial-container">
              <div className="home-testimonial-main">
                <span className="home-quote-icon material-icons-round">format_quote</span>
                <h3 className="home-testimonial-title">
                  The best decision we made for our digital transformation
                </h3>
                <p className="home-testimonial-text">
                  Their team's expertise and dedication transformed our operations.
                  We've seen remarkable growth and efficiency improvements.
                </p>
                <div className="home-testimonial-author">
                  <strong>Jagadeesh Allu</strong>
                  <span>Full Stack Developer</span>
                </div>
              </div>

              <div className="home-testimonial-card">
                <div className="home-rating">
                  <span className="material-icons-round">star</span>
                  <span className="material-icons-round">star</span>
                  <span className="material-icons-round">star</span>
                  <span className="material-icons-round">star</span>
                  <span className="material-icons-round">star</span>
                </div>
                <p className="home-rating-text">"Exceptional service and outstanding results"</p>
                <span className="home-rating-source">- Gartner Peer Insights</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;