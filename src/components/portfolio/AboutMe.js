import React from 'react';
import './AboutMe.css';

const AboutMe = ({ portfolio }) => {
  if (!portfolio) return null;

  return (
    <section className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-bio">{portfolio.bio}</p>
          </div>
          
          {portfolio.certifications && portfolio.certifications.length > 0 && (
            <div className="certifications">
              <h3>Certifications & Achievements</h3>
              <div className="certifications-grid">
                {portfolio.certifications.map((cert, index) => (
                  <div key={index} className="certification-card">
                    <h4>{cert.title}</h4>
                    <p>{cert.description}</p>
                    {cert.year && <span className="cert-year">{cert.year}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
