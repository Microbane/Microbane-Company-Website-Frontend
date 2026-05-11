import React, { useState } from 'react';
import './TeamPage.css';
import Mohammed from '../assets/CEO.jpeg';
import Khaja from '../assets/HR.jpeg';
import Sowmya from '../assets/Sowmya.jpeg';
import Jagadeesh from '../assets/Jagadeesh.jpeg';

const TeamPage = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const departmentHeads = [
    {
      id: 1,
      name: 'Mohammed Muzaffar Rahman',
      position: 'CEO & Founder',
      email: 'muzaffar@microbane.com',
      phone: '+91 9966755571',
      bio: 'Visionary leader with 15+ years in tech innovation. Founded Microbane to transform businesses through cutting-edge solutions.',
      image: Mohammed,
      social: {
        linkedin: 'https://www.linkedin.com/in/microbane-private-limited/',
        twitter: 'https://twitter.com/mohammedrahman',
      }
    },
    {
      id: 2,
      name: 'Sowmya Yerra',
      position: 'Director of Operations',
      email: 'sowmya@microbane.com',
      phone: '+91 7842595928',
      bio: 'Experienced operations leader ensuring seamless project delivery and client satisfaction through strategic planning and execution.',
      image: Sowmya,
      social: {
        linkedin: 'https://www.linkedin.com/in/sowmya-yerra-390736298/',
      }
    },
    {
      id: 3,
      name: 'Khaja Ur Rahman',
      position: 'Administrator',
      email: 'khaja.rahman@microbane.com',
      phone: '+91 7842731826  ',
      bio: 'Dedicated administrator focused on maintaining efficient operations and supporting the growth of our organization.',
      image: Khaja,
      social: {
        linkedin: 'https://www.linkedin.com/in/microbane-private-limited/',
        twitter: 'https://twitter.com/khajarahman',
      }
    },
  ];

  const cultureImages = [Mohammed, Sowmya, Khaja, Jagadeesh];

  return (
    <div className="team-page-container">
      <main>
        <section className="team-hero-section">
          <div className="team-hero-content">
            <h1 className="team-hero-title">Meet Our <span className="team-gradient-text">Leadership</span></h1>
            <p className="team-hero-subtitle">
              Visionary leaders dedicated to transforming your ideas into reality
            </p>
            <div className="team-hero-stats">
              <div className="team-hero-stat">
                <span className="team-hero-stat-value">3+</span>
                <span className="team-hero-stat-label">Leadership Team</span>
              </div>
              <div className="team-hero-stat">
                <span className="team-hero-stat-value">5</span>
                <span className="team-hero-stat-label">Departments</span>
              </div>
              <div className="team-hero-stat">
                <span className="team-hero-stat-value">10+</span>
                <span className="team-hero-stat-label">Years Combined Exp</span>
              </div>
            </div>
          </div>
          <div className="team-hero-shapes">
            <div className="team-shape team-shape-1"></div>
            <div className="team-shape team-shape-2"></div>
            <div className="team-shape team-shape-3"></div>
          </div>
        </section>

        <section className="team-department-section">
          <div className="team-section-header">
            <span className="team-section-tag">Leadership</span>
            <h2>Department Heads</h2>
            <p>Meet the visionary leaders driving our success</p>
          </div>
          <div className="team-department-grid">
            {departmentHeads.map((member) => (
              <div key={member.id} className="team-department-card">
                <div className="team-card-image-wrapper">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="team-card-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/300x300?text=Team+Member';
                    }}
                  />
                  <div className="team-card-overlay">
                    <button 
                      className="team-view-profile-btn"
                      onClick={() => setSelectedMember(member)}
                    >
                      <i className="fas fa-user"></i> View Profile
                    </button>
                  </div>
                </div>
                <div className="team-card-content">
                  <h3 className="team-member-name">{member.name}</h3>
                  <p className="team-member-position">{member.position}</p>
                  <div className="team-member-contact">
                    <a href={`mailto:${member.email}`} className="team-contact-icon" title={member.email}>
                      <i className="fas fa-envelope"></i>
                    </a>
                    <a href={`tel:${member.phone}`} className="team-contact-icon" title={member.phone}>
                      <i className="fas fa-phone-alt"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="team-culture-section">
          <div className="team-culture-container">
            <div className="team-culture-content">
              <span className="team-culture-tag">Our Culture</span>
              <h2>More Than Just <span className="team-gradient-text2">Colleagues</span></h2>
              <p>
                We're a family of innovators, creators, and problem-solvers. Our diverse leadership team brings 
                unique perspectives and expertise to every project, ensuring we deliver the best 
                solutions for our clients.
              </p>
              <div className="team-culture-stats">
                <div className="team-culture-stat">
                  <i className="fas fa-globe-asia team-culture-stat-icon"></i>
                  <span className="team-culture-stat-value">3+</span>
                  <span className="team-culture-stat-label">Countries</span>
                </div>
                <div className="team-culture-stat">
                  <i className="fas fa-language team-culture-stat-icon"></i>
                  <span className="team-culture-stat-value">5+</span>
                  <span className="team-culture-stat-label">Languages</span>
                </div>
                <div className="team-culture-stat">
                  <i className="fas fa-award team-culture-stat-icon"></i>
                  <span className="team-culture-stat-value">10+</span>
                  <span className="team-culture-stat-label">Awards</span>
                </div>
              </div>
            </div>
            <div className="team-culture-image">
              <div className="team-culture-image-grid">
                {cultureImages.map((img, index) => (
                  <div key={index} className="team-grid-item">
                    <img src={img} alt={`Leadership member ${index + 1}`} className="team-culture-img" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="team-join-cta">
          <div className="team-join-cta-container">
            <h2>Join Our Amazing Team</h2>
            <p>We're always looking for talented individuals to join our growing family</p>
            <button className="team-join-cta-button">
              <i className="fas fa-paper-plane"></i>
              View Open Positions
            </button>
          </div>
        </section>
      </main>

      {selectedMember && (
        <div className="team-member-modal" onClick={() => setSelectedMember(null)}>
          <div className="team-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="team-modal-close" onClick={() => setSelectedMember(null)}>
              <i className="fas fa-times"></i>
            </button>
            
            <div className="team-modal-grid">
              <div className="team-modal-image">
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/400x400?text=Team+Member';
                  }}
                />
              </div>
              
              <div className="team-modal-details">
                <h2 className="team-modal-name">{selectedMember.name}</h2>
                <p className="team-modal-position">{selectedMember.position}</p>
                
                <div className="team-modal-bio">
                  <h4>
                    <i className="fas fa-user-circle"></i>
                    About
                  </h4>
                  <p>{selectedMember.bio}</p>
                </div>
                
                <div className="team-modal-info-grid">
                  <div className="team-modal-info-item">
                    <i className="fas fa-envelope"></i>
                    <div>
                      <strong>Email</strong>
                      <a href={`mailto:${selectedMember.email}`}>{selectedMember.email}</a>
                    </div>
                  </div>
                  
                  <div className="team-modal-info-item">
                    <i className="fas fa-phone-alt"></i>
                    <div>
                      <strong>Phone</strong>
                      <a href={`tel:${selectedMember.phone}`}>{selectedMember.phone}</a>
                    </div>
                  </div>
                </div>
                
                <div className="team-modal-social">
                  <h4>
                    <i className="fas fa-share-alt"></i>
                    Connect
                  </h4>
                  <div className="team-modal-social-links">
                    {selectedMember.social.linkedin && (
                      <a 
                        href={selectedMember.social.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="team-modal-social-link team-linkedin"
                        title="LinkedIn"
                      >
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    )}
                    {selectedMember.social.twitter && (
                      <a 
                        href={selectedMember.social.twitter} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="team-modal-social-link team-twitter"
                        title="Twitter"
                      >
                        <i className="fab fa-twitter"></i>
                      </a>
                    )}
                    {selectedMember.social.github && (
                      <a 
                        href={selectedMember.social.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="team-modal-social-link team-github"
                        title="GitHub"
                      >
                        <i className="fab fa-github"></i>
                      </a>
                    )}
                    {selectedMember.social.dribbble && (
                      <a 
                        href={selectedMember.social.dribbble} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="team-modal-social-link team-dribbble"
                        title="Dribbble"
                      >
                        <i className="fab fa-dribbble"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamPage;