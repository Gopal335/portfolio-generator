import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TemplateSelection.css';

const TemplateSelection = () => {
  const navigate = useNavigate();

  const templates = [
    {
      id: 'template1',
      name: 'Template 1',
      description: 'Modern and clean design with yellow hero section and professional layout',
      features: [
        'Yellow Hero Section',
        'Testimonials Carousel',
        'Grid Portfolio',
        'Contact Form'
      ],
      preview: 'template1-preview.jpg'
    },
    {
      id: 'template2',
      name: 'Template 2',
      description: 'Split-screen layout with timeline skills and masonry portfolio grid',
      features: [
        'Split Hero Layout',
        'Masonry Portfolio',
        'Timeline Skills',
        'Blog Section'
      ],
      preview: 'template2-preview.jpg'
    }
  ];

  const handleTemplateSelect = (templateId) => {
    navigate(`/form/${templateId}`);
  };

  const handlePreview = (templateId) => {
    // Open preview in new tab
    window.open(`/preview/${templateId}`, '_blank');
  };

  return (
    <div className="template-selection">
      <div className="container">
        <div className="template-header">
          <h1 className="template-title">
            Choose <span className="highlight">Your Template</span>
          </h1>
          <p className="template-subtitle">
            Select a professional template that best represents your style and customize it to your needs
          </p>
        </div>

        <div className="templates-grid">
          {templates.map((template) => (
            <div key={template.id} className="template-card">
              <div className="template-preview">
                <div className={`template-preview-image template-${template.id}`}>
                  {template.id === 'template1' ? (
                    <div className="preview-content">
                      <div className="preview-hero yellow-bg">
                        <div className="preview-title">Your Name</div>
                        <div className="preview-subtitle">Professional Title</div>
                      </div>
                      <div className="preview-sections">
                        <div className="preview-section"></div>
                        <div className="preview-section"></div>
                        <div className="preview-section"></div>
                      </div>
                    </div>
                  ) : (
                    <div className="preview-content">
                      <div className="preview-split">
                        <div className="preview-left">
                          <div className="preview-image"></div>
                        </div>
                        <div className="preview-right">
                          <div className="preview-text"></div>
                          <div className="preview-text short"></div>
                        </div>
                      </div>
                      <div className="preview-timeline">
                        <div className="timeline-item"></div>
                        <div className="timeline-item"></div>
                        <div className="timeline-item"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="template-info">
                <h3 className="template-name">{template.name}</h3>
                <p className="template-description">{template.description}</p>
                
                <div className="template-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {template.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="template-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleTemplateSelect(template.id)}
                  >
                    Customize This Template
                    <span className="arrow">→</span>
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handlePreview(template.id)}
                  >
                    <span className="eye">👁</span>
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateSelection;

