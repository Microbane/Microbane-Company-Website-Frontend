import React from 'react';
import './Marketing.css';

const Marketing = () => {
  const services = [
    {
      id: 1,
      title: "Digital Marketing",
      description: "Comprehensive digital strategies to grow your online presence.",
      icon: "smartphone",
      features: ["SEO Optimization", "PPC Advertising", "Email Marketing", "Display Advertising"]
    },
    {
      id: 2,
      title: "Social Media Marketing",
      description: "Engage and grow your audience across all social platforms.",
      icon: "campaign",
      features: ["Content Strategy", "Community Management", "Paid Social Ads", "Analytics & Reporting"]
    },
    {
      id: 3,
      title: "Content Marketing",
      description: "Create compelling content that drives engagement and conversions.",
      icon: "edit_note",
      features: ["Blog Posts", "Video Content", "Infographics", "Whitepapers & E-books"]
    },
    {
      id: 4,
      title: "SEO Services",
      description: "Improve your search engine rankings and organic traffic.",
      icon: "search",
      features: ["Keyword Research", "On-page SEO", "Link Building", "Technical SEO"]
    },
    {
      id: 5,
      title: "Brand Strategy",
      description: "Build a strong, memorable brand that resonates with your audience.",
      icon: "brush",
      features: ["Brand Identity", "Market Positioning", "Messaging Strategy", "Brand Guidelines"]
    },
    {
      id: 6,
      title: "Analytics & Insights",
      description: "Data-driven decisions to optimize your marketing ROI.",
      icon: "analytics",
      features: ["Performance Tracking", "Customer Analytics", "A/B Testing", "ROI Analysis"]
    }
  ];

  const strategies = [
    {
      id: 1,
      title: "Influencer Marketing",
      description: "Partner with industry influencers to expand your reach",
      icon: "star",
      roi: "+245%"
    },
    {
      id: 2,
      title: "Video Marketing",
      description: "Engaging video content that tells your brand story",
      icon: "videocam",
      roi: "+180%"
    },
    {
      id: 3,
      title: "Email Campaigns",
      description: "Personalized email marketing with high conversion rates",
      icon: "email",
      roi: "+320%"
    },
    {
      id: 4,
      title: "Paid Advertising",
      description: "Targeted ads that reach your ideal customers",
      icon: "paid",
      roi: "+210%"
    }
  ];


  const campaigns = [
    {
      title: "Summer Launch Campaign",
      result: "250% increase in sales",
      platform: "Instagram & TikTok",
      icon: "wb_sunny"
    },
    {
      title: "Brand Awareness Initiative",
      result: "1.2M impressions",
      platform: "Multi-channel",
      icon: "target"
    },
    {
      title: "Holiday Special Campaign",
      result: "180% ROI achieved",
      platform: "Email & Social",
      icon: "celebration"
    },
    {
      title: "Influencer Partnership",
      result: "45K new followers",
      platform: "YouTube & Instagram",
      icon: "handshake"
    }
  ];

  return (
    <div className="mkt-page-container">
      <section className="mkt-hero-section">
        <div className="mkt-hero-content">
          <h1 className="mkt-hero-title">
            Marketing
            <span className="mkt-hero-gradient"> Solutions</span>
          </h1>
          <p className="mkt-hero-description">
            Drive growth, engage customers, and build your brand with our data-driven marketing strategies. 
            From social media to SEO, we deliver results that matter.
          </p>
          <button className="mkt-cta-button">Start Growing Today</button>
        </div>
        <div className="mkt-hero-shapes">
          <div className="mkt-shape mkt-shape-1"></div>
          <div className="mkt-shape mkt-shape-2"></div>
          <div className="mkt-shape mkt-shape-3"></div>
        </div>
      </section>

      <section className="mkt-services-section">
        <div className="mkt-section-header">
          <span className="mkt-section-tag">What We Offer</span>
          <h2 className="mkt-section-title">Our Marketing Services</h2>
          <p className="mkt-section-subtitle">
            Comprehensive marketing solutions for the digital age
          </p>
        </div>

        <div className="mkt-services-grid">
          {services.map((service) => (
            <div key={service.id} className="mkt-service-card">
              <div className="mkt-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="mkt-service-title">{service.title}</h3>
              <p className="mkt-service-description">{service.description}</p>
              <ul className="mkt-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="mkt-feature-item">
                    <span className="material-icons-round mkt-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="mkt-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mkt-strategies-section">
        <div className="mkt-section-header">
          <span className="mkt-section-tag">High Impact</span>
          <h2 className="mkt-section-title">High-Impact Strategies</h2>
          <p className="mkt-section-subtitle">
            Proven approaches that deliver exceptional results
          </p>
        </div>

        <div className="mkt-strategies-grid">
          {strategies.map((strategy) => (
            <div key={strategy.id} className="mkt-strategy-card">
              <div className="mkt-strategy-icon">
                <span className="material-icons-round">{strategy.icon}</span>
              </div>
              <h3 className="mkt-strategy-title">{strategy.title}</h3>
              <p className="mkt-strategy-description">{strategy.description}</p>
              <div className="mkt-strategy-roi">
                <span className="mkt-roi-value">{strategy.roi}</span>
                <span className="mkt-roi-label">Average ROI</span>
              </div>
            </div>
          ))}
        </div>
      </section>


     

      <section className="mkt-campaigns-section">
        <div className="mkt-section-header">
          <span className="mkt-section-tag">Success Stories</span>
          <h2 className="mkt-section-title">Campaign Success Stories</h2>
          <p className="mkt-section-subtitle">
            Real results from our marketing campaigns
          </p>
        </div>

        <div className="mkt-campaigns-grid">
          {campaigns.map((campaign, index) => (
            <div key={index} className="mkt-campaign-card">
              <div className="mkt-campaign-icon">
                <span className="material-icons-round">{campaign.icon}</span>
              </div>
              <h3 className="mkt-campaign-title">{campaign.title}</h3>
              <p className="mkt-campaign-result">{campaign.result}</p>
              <div className="mkt-campaign-platform">
                <span className="mkt-platform-tag">{campaign.platform}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mkt-tools-section">
        <div className="mkt-section-header">
          <span className="mkt-section-tag">Our Stack</span>
          <h2 className="mkt-section-title">Marketing Technology Stack</h2>
          <p className="mkt-section-subtitle">
            Industry-leading tools for maximum efficiency
          </p>
        </div>

        <div className="mkt-tools-grid">
          <div className="mkt-tool-category">
            <h3>Analytics</h3>
            <ul>
              <li>Google Analytics</li>
              <li>Adobe Analytics</li>
              <li>Mixpanel</li>
              <li>Hotjar</li>
            </ul>
          </div>
          <div className="mkt-tool-category">
            <h3>Social Media</h3>
            <ul>
              <li>Hootsuite</li>
              <li>Buffer</li>
              <li>Sprout Social</li>
              <li>Later</li>
            </ul>
          </div>
          <div className="mkt-tool-category">
            <h3>SEO</h3>
            <ul>
              <li>Ahrefs</li>
              <li>SEMrush</li>
              <li>Moz Pro</li>
              <li>Screaming Frog</li>
            </ul>
          </div>
          <div className="mkt-tool-category">
            <h3>Email Marketing</h3>
            <ul>
              <li>Mailchimp</li>
              <li>Klaviyo</li>
              <li>ActiveCampaign</li>
              <li>ConvertKit</li>
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Marketing;