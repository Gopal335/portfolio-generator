import React from 'react';
import './Portfolio.css';

const Portfolio = ({ portfolio }) => {
  if (!portfolio || !portfolio.projects) return null;

  return (
    <section className="portfolio-section">
      <div className="container">
        <h2 className="section-title">Portfolio</h2>
        <p className="section-subtitle">Check out some of my recent projects and work</p>
        <div className="portfolio-grid">
          {portfolio.projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img 
                  src={project.image || '/default-project.jpg'} 
                  alt={project.title}
                  onError={(e) => {
                    e.target.src = '/default-project.jpg';
                  }}
                />
                <div className="project-overlay">
                  <button className="btn btn-primary">View Project</button>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                {project.technologies && (
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
