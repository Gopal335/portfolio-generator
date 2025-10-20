import React from 'react';
import './Footer.css';

const Footer = ({ portfolio }) => {
  if (!portfolio) return null;

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3 className="footer-name">{portfolio.name}</h3>
            <p className="footer-title">{portfolio.title}</p>
            <p className="footer-description">
              {portfolio.bio?.substring(0, 150)}...
            </p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <div className="contact-details">
              <p>📧 {portfolio.email}</p>
              <p>📞 {portfolio.phone}</p>
              <p>📍 {portfolio.location}</p>
            </div>
          </div>
          
          <div className="footer-social">
            <h4>Follow Me</h4>
            <div className="social-links">
              {portfolio.socials?.linkedin && (
                <a href={portfolio.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              {portfolio.socials?.twitter && (
                <a href={portfolio.socials.twitter} target="_blank" rel="noopener noreferrer">
                  Twitter
                </a>
              )}
              {portfolio.socials?.github && (
                <a href={portfolio.socials.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {portfolio.socials?.website && (
                <a href={portfolio.socials.website} target="_blank" rel="noopener noreferrer">
                  Website
                </a>
              )}
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 {portfolio.name}. All rights reserved.</p>
          <p>Created with Portfolio Generator</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
