import React from 'react';
import './HeroSection.css';

const HeroSection = ({ portfolio }) => {
  if (!portfolio) return null;

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-image">
            <img 
              src={portfolio.profileImage || '/default-avatar.png'} 
              alt={portfolio.name}
              onError={(e) => {
                e.target.src = '/default-avatar.png';
              }}
            />
            <div className="experience-badge">
              {portfolio.experience || 11}+ Years Experience
            </div>
          </div>
          
          <div className="hero-text">
            <h1 className="hero-name">{portfolio.name}</h1>
            <h2 className="hero-title">{portfolio.title}</h2>
            <p className="hero-tagline">{portfolio.tagline}</p>
            
            <div className="hero-contact">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span className="contact-text">{portfolio.email}</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span className="contact-text">{portfolio.phone}</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span className="contact-text">{portfolio.location}</span>
              </div>
            </div>
            
            <div className="hero-socials">
              {portfolio.socials?.linkedin && (
                <a href={portfolio.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                  LinkedIn
                </a>
              )}
              {portfolio.socials?.twitter && (
                <a href={portfolio.socials.twitter} target="_blank" rel="noopener noreferrer" className="social-link">
                  Twitter
                </a>
              )}
              {portfolio.socials?.github && (
                <a href={portfolio.socials.github} target="_blank" rel="noopener noreferrer" className="social-link">
                  GitHub
                </a>
              )}
              {portfolio.socials?.website && (
                <a href={portfolio.socials.website} target="_blank" rel="noopener noreferrer" className="social-link">
                  Website
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
