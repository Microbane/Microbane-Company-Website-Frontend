import React, { useState } from 'react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page-container">
      <div className="contact-hero-section">
        <div className="contact-hero-overlay">
          <h1 className="contact-hero-title">Get in Touch</h1>
          <p className="contact-hero-subtitle">We'd love to hear from you. Let us know how we can help.</p>
        </div>
        <div className="contact-hero-shapes">
          <div className="contact-shape contact-shape-1"></div>
          <div className="contact-shape contact-shape-2"></div>
          <div className="contact-shape contact-shape-3"></div>
        </div>
      </div>

      <div className="contact-main-container">
        <div className="contact-info-cards">
          <div className="contact-info-card">
            <div className="contact-info-icon">
              <span className="material-icons-round">email</span>
            </div>
            <h3>Email Us</h3>
            <p className="contact-info-detail">info@microbane.com</p>
            <p className="contact-info-note">24/7 Support</p>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <span className="material-icons-round">phone</span>
            </div>
            <h3>Call Us</h3>
            <p className="contact-info-detail">+91 99667 55571</p>
            <p className="contact-info-note">Mon-Fri 9am-6pm</p>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <span className="material-icons-round">location_on</span>
            </div>
            <h3>Visit Us</h3>
            <p className="contact-info-detail">Flat No.402 at 76 & 77</p>
            <p className="contact-info-detail">Sri Sai Nagar</p>
            <p className="contact-info-detail">Kukatpally, Hyderabad - 500072</p>
          </div>
        </div>

        <div className="contact-content-wrapper">
          <div className="contact-form-container">
            <h2 className="contact-form-title">Send us a Message</h2>
            
            {isSubmitted ? (
              <div className="contact-success-message">
                <span className="contact-success-icon">
                  <span className="material-icons-round">check_circle</span>
                </span>
                <h3>Thank You!</h3>
                <p>Your message has been sent successfully. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form-row">
                  <div className="contact-form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  
                  <div className="contact-form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <div className="contact-form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message
                  <span className="material-icons-round contact-btn-icon">arrow_forward</span>
                </button>
              </form>
            )}
          </div>

          <div className="contact-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.301779402998!2d78.3893!3d17.4948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f5c3c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sKukatpally%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              title="Microbane Location"
              allowFullScreen=""
              loading="lazy"
              className="contact-map-iframe"
            ></iframe>
          </div>
        </div>

        <div className="contact-faq-section">
          <h2 className="contact-faq-title">Frequently Asked Questions</h2>
          <div className="contact-faq-grid">
            <div className="contact-faq-item">
              <h4>What are your business hours?</h4>
              <p>Monday - Friday: 9:00 AM to 6:00 PM (IST)</p>
            </div>
            <div className="contact-faq-item">
              <h4>How quickly do you respond?</h4>
              <p>We typically respond within 24 hours during business days.</p>
            </div>
            <div className="contact-faq-item">
              <h4>Do you provide international support?</h4>
              <p>Yes, we support clients worldwide via email and video calls.</p>
            </div>
            <div className="contact-faq-item">
              <h4>How can I schedule a meeting?</h4>
              <p>Fill out the contact form and we'll arrange a call at your convenience.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;