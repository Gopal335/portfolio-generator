import React from 'react';
import './Services.css';

const Services = ({ portfolio }) => {
  if (!portfolio || !portfolio.services) return null;

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">My Services</h2>
        <p className="section-subtitle">
          {portfolio.bio || 'Specialized services tailored to meet your needs'}
        </p>
        <div className="services-grid">
          {portfolio.services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {getServiceIcon(index)}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              {service.features && (
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const getServiceIcon = (index) => {
  const icons = ['🚁', '✈️', '📚', '🎯', '💻', '🔧'];
  return icons[index % icons.length];
};

export default Services;
