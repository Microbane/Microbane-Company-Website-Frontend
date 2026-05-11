import React from 'react';
import './AboutPage.css';
import StoryImage from '../assets/About.jpeg';
import MissionImage from '../assets/About2.jpeg';
import ValuesImage from '../assets/About3.jpg';

const AboutPage = () => {
  const stats = [
    { number: '100+', label: 'Projects Delivered' },
    { number: '50+', label: 'Happy Clients' },
    { number: '10+', label: 'Years Experience' },
    { number: '30+', label: 'Team Experts' }
  ];

  return (
    <div className="about-page-container">
      <main>
        <div className="about-page-header">
          <div className="about-header-content">
            <h1 className="about-animate-text">About Microbane</h1>
            <p className="about-services-intro about-animate-text-delay">Innovating Tomorrow, Today</p>
            <div className="about-header-stats">
              {stats.map((stat, index) => (
                <div key={index} className="about-stat-badge">
                  <span className="about-stat-number">{stat.number}</span>
                  <span className="about-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-header-shapes">
            <div className="about-shape about-shape-1"></div>
            <div className="about-shape about-shape-2"></div>
            <div className="about-shape about-shape-3"></div>
          </div>
        </div>

        <div className="about-content-wrapper">
          <section className="about-section about-image-right">
            <div className="about-section-content">
              <div className="about-text-content">
                <span className="about-section-tag">Our Journey</span>
                <h2>The Microbane Story</h2>
                <p className="about-lead-text">From a bold vision to a global technology partner</p>
                <p>Microbane was founded in 2026 with a vision to transform businesses through innovative technology solutions. What started as a small team of passionate developers has grown into a comprehensive technology partner for companies worldwide.</p>
                <p>With years of industry experience, we've helped numerous companies achieve their digital transformation goals, overcoming challenges and creating solutions that drive real business value.</p>
              </div>
              <div className="about-image-content">
                <div className="about-image-wrapper">
                  <img src={StoryImage} alt="Our Story" />
                  <div className="about-image-overlay"></div>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section about-image-left">
            <div className="about-section-content">
              <div className="about-image-content">
                <div className="about-image-wrapper">
                  <img src={MissionImage} alt="Our Mission" />
                  <div className="about-image-overlay"></div>
                  <div className="about-image-card">
                    <h4>Our Promise</h4>
                    <p>To deliver excellence in every line of code</p>
                  </div>
                </div>
              </div>
              <div className="about-text-content">
                <span className="about-section-tag">Our Purpose</span>
                <h2>Mission & Vision</h2>
                <div className="about-mission-cards">
                  <div className="about-mission-card">
                    <div className="about-card-icon">
                      <span className="material-icons-round">rocket_launch</span>
                    </div>
                    <h3>Our Mission</h3>
                    <p>To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and success in the digital age.</p>
                  </div>
                  <div className="about-mission-card">
                    <div className="about-card-icon">
                      <span className="material-icons-round">visibility</span>
                    </div>
                    <h3>Our Vision</h3>
                    <p>To be the global leader in digital transformation, setting new standards for innovation and excellence in technology.</p>
                  </div>
                </div>
                <div className="about-stats-mini">
                  <div className="about-stat-mini-item">
                    <span className="about-stat-mini-value">98%</span>
                    <span className="about-stat-mini-label">Client Satisfaction</span>
                  </div>
                  <div className="about-stat-mini-item">
                    <span className="about-stat-mini-value">24/7</span>
                    <span className="about-stat-mini-label">Support Available</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section about-image-right">
            <div className="about-section-content">
              <div className="about-text-content">
                <span className="about-section-tag">What Drives Us</span>
                <h2>Core Values</h2>
                <p className="about-lead-text">The principles that guide everything we do</p>
                
                <div className="about-values-grid">
                  <div className="about-value-item">
                    <div className="about-value-icon">
                      <span className="material-icons-round">lightbulb</span>
                    </div>
                    <div className="about-value-content">
                      <h3>Innovation</h3>
                      <p>Pushing boundaries and embracing new technologies</p>
                    </div>
                  </div>
                  
                  <div className="about-value-item">
                    <div className="about-value-icon">
                      <span className="material-icons-round">handshake</span>
                    </div>
                    <div className="about-value-content">
                      <h3>Integrity</h3>
                      <p>Honest, transparent, and ethical in all we do</p>
                    </div>
                  </div>
                  
                  <div className="about-value-item">
                    <div className="about-value-icon">
                      <span className="material-icons-round">workspace_premium</span>
                    </div>
                    <div className="about-value-content">
                      <h3>Excellence</h3>
                      <p>Delivering nothing but the best quality</p>
                    </div>
                  </div>
                  
                  <div className="about-value-item">
                    <div className="about-value-icon">
                      <span className="material-icons-round">favorite</span>
                    </div>
                    <div className="about-value-content">
                      <h3>Customer Focus</h3>
                      <p>Your success is our success</p>
                    </div>
                  </div>
                </div>

                <div className="about-value-quote">
                  <blockquote>
                    "Our values aren't just words on a wall – they're the DNA of our company culture."
                  </blockquote>
                  <cite>- Microbane Leadership Team</cite>
                </div>
              </div>
              
              <div className="about-image-content">
                <div className="about-image-wrapper">
                  <img src={ValuesImage} alt="Our Values" />
                  <div className="about-image-overlay"></div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AboutPage;