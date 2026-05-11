import React from 'react';
import './IT.css';

const IT = () => {
  const services = [
    {
      id: 1,
      title: "IT Consulting",
      description: "Strategic IT guidance to align technology with business goals.",
      icon: "lightbulb",
      features: ["Technology Assessment", "Digital Transformation", "IT Strategy", "Roadmap Planning"]
    },
    {
      id: 2,
      title: "Infrastructure Management",
      description: "Comprehensive management of your IT infrastructure.",
      icon: "business_center",
      features: ["Network Management", "Server Administration", "Database Management", "System Monitoring"]
    },
    {
      id: 3,
      title: "Cybersecurity",
      description: "Protect your business from evolving cyber threats.",
      icon: "security",
      features: ["Threat Detection", "Security Audits", "Data Protection", "Incident Response"]
    },
    {
      id: 4,
      title: "Help Desk Support",
      description: "24/7 technical support for your employees and systems.",
      icon: "headset_mic",
      features: ["Remote Support", "On-site Assistance", "Ticket Management", "SLA Compliance"]
    },
    {
      id: 5,
      title: "Software Development",
      description: "Custom software solutions tailored to your needs.",
      icon: "code",
      features: ["Web Applications", "Mobile Apps", "Enterprise Software", "API Development"]
    },
    {
      id: 6,
      title: "IT Asset Management",
      description: "Optimize your IT assets lifecycle and costs.",
      icon: "inventory",
      features: ["Asset Tracking", "License Management", "Procurement", "Lifecycle Management"]
    }
  ];

  const solutions = [
    {
      id: 1,
      title: "Network Solutions",
      description: "Design, implement, and manage secure network infrastructures",
      icon: "wifi"
    },
    {
      id: 2,
      title: "Data Backup & Recovery",
      description: "Comprehensive backup solutions with rapid recovery capabilities",
      icon: "backup"
    },
    {
      id: 3,
      title: "Cloud Integration",
      description: "Seamless integration of cloud services with existing systems",
      icon: "cloud"
    },
    {
      id: 4,
      title: "IT Automation",
      description: "Automate repetitive tasks to improve efficiency",
      icon: "settings"
    },
    {
      id: 5,
      title: "Business Intelligence",
      description: "Data-driven insights for better decision making",
      icon: "insights"
    },
    {
      id: 6,
      title: "Compliance Management",
      description: "Ensure compliance with industry regulations and standards",
      icon: "verified"
    }
  ];


  const benefits = [
    {
      id: 1,
      title: "Increased Efficiency",
      description: "Streamline operations with optimized IT systems",
      percentage: "45%",
      metric: "Productivity Increase",
      icon: "trending_up"
    },
    {
      id: 2,
      title: "Cost Reduction",
      description: "Lower operational costs through smart IT management",
      percentage: "30%",
      metric: "Cost Savings",
      icon: "savings"
    },
    {
      id: 3,
      title: "Reduced Downtime",
      description: "Minimize system outages with proactive monitoring",
      percentage: "99.9%",
      metric: "Uptime Guarantee",
      icon: "monitor_heart"
    },
    {
      id: 4,
      title: "Faster Response",
      description: "Quick resolution of IT issues and support tickets",
      percentage: "60%",
      metric: "Faster Resolution",
      icon: "speed"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO, TechCorp",
      content: "Their IT services have transformed our operations. The team is responsive, knowledgeable, and truly cares about our success.",
      rating: 5,
      avatar: "SJ"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "IT Director, InnovateInc",
      content: "Exceptional service and support. They've helped us modernize our infrastructure and improve security posture significantly.",
      rating: 5,
      avatar: "MC"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "CEO, StartUpHub",
      content: "The best IT partner we've ever worked with. Their proactive approach and technical expertise are unmatched.",
      rating: 5,
      avatar: "ER"
    }
  ];

  return (
    <div className="it-page-container">
      <section className="it-hero-section">
        <div className="it-hero-content">
          <h1 className="it-hero-title">
            IT
            <span className="it-hero-gradient"> Services</span>
          </h1>
          <p className="it-hero-description">
            Empowering businesses with cutting-edge IT solutions. 
            From infrastructure to cybersecurity, we deliver excellence in every aspect of IT.
          </p>
          <button className="it-cta-button">Get IT Support</button>
        </div>
        <div className="it-hero-shapes">
          <div className="it-shape it-shape-1"></div>
          <div className="it-shape it-shape-2"></div>
          <div className="it-shape it-shape-3"></div>
        </div>
      </section>

      <section className="it-services-section">
        <div className="it-section-header">
          <span className="it-section-tag">What We Offer</span>
          <h2 className="it-section-title">Our IT Services</h2>
          <p className="it-section-subtitle">
            Comprehensive technology solutions for modern businesses
          </p>
        </div>

        <div className="it-services-grid">
          {services.map((service) => (
            <div key={service.id} className="it-service-card">
              <div className="it-service-icon">
                <span className="material-icons-round">{service.icon}</span>
              </div>
              <h3 className="it-service-title">{service.title}</h3>
              <p className="it-service-description">{service.description}</p>
              <ul className="it-service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="it-feature-item">
                    <span className="material-icons-round it-feature-check">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="it-learn-more-btn">
                Learn More
                <span className="material-icons-round">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="it-solutions-section">
        <div className="it-section-header">
          <span className="it-section-tag">Our Solutions</span>
          <h2 className="it-section-title">IT Solutions</h2>
          <p className="it-section-subtitle">
            Specialized solutions to address your unique challenges
          </p>
        </div>

        <div className="it-solutions-grid">
          {solutions.map((solution) => (
            <div key={solution.id} className="it-solution-card">
              <div className="it-solution-icon">
                <span className="material-icons-round">{solution.icon}</span>
              </div>
              <h3 className="it-solution-title">{solution.title}</h3>
              <p className="it-solution-description">{solution.description}</p>
            </div>
          ))}
        </div>
      </section>



      <section className="it-benefits-section">
        <div className="it-section-header">
          <span className="it-section-tag">Why Choose Us</span>
          <h2 className="it-section-title">Why Choose Our IT Services?</h2>
          <p className="it-section-subtitle">
            Proven results that drive business success
          </p>
        </div>

        <div className="it-benefits-grid">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="it-benefit-card">
              <div className="it-benefit-icon">
                <span className="material-icons-round">{benefit.icon}</span>
              </div>
              <h3 className="it-benefit-title">{benefit.title}</h3>
              <div className="it-benefit-percentage">
                <span className="it-percentage-value">{benefit.percentage}</span>
                <div className="it-percentage-bar">
                  <div className="it-percentage-fill" style={{ width: benefit.percentage === "99.9%" ? "99%" : benefit.percentage }}></div>
                </div>
                <span className="it-percentage-label">{benefit.metric}</span>
              </div>
              <p className="it-benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="it-testimonials-section">
        <div className="it-section-header">
          <span className="it-section-tag">Testimonials</span>
          <h2 className="it-section-title">What Our Clients Say</h2>
          <p className="it-section-subtitle">
            Trusted by businesses worldwide
          </p>
        </div>

        <div className="it-testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="it-testimonial-card">
              <div className="it-testimonial-avatar">
                {testimonial.avatar}
              </div>
              <div className="it-testimonial-rating">
                {"★".repeat(testimonial.rating)}
              </div>
              <p className="it-testimonial-content">"{testimonial.content}"</p>
              <h4 className="it-testimonial-name">{testimonial.name}</h4>
              <p className="it-testimonial-position">{testimonial.position}</p>
            </div>
          ))}
        </div>
      </section>



   
    </div>
  );
};

export default IT;