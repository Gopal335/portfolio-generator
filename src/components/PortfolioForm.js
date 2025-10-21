import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { portfolioAPI } from '../services/api';
import './PortfolioForm.css';

const PortfolioForm = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState('basic');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    templateId: templateId,
    // Hero Section
    name: '',
    title: '',
    tagline: '',
    profileImage: '',
    // About Me
    bio: '',
    email: '',
    phone: '',
    location: '',
    socials: {
      linkedin: '',
      twitter: '',
      github: '',
      website: ''
    },
    // Skills
    skills: [],
    // Services
    services: [
      { title: '', description: '' },
      { title: '', description: '' },
      { title: '', description: '' }
    ],
    // Portfolio
    projects: [
      { title: '', image: '', description: '' },
      { title: '', image: '', description: '' },
      { title: '', image: '', description: '' }
    ],
    // Testimonials
    testimonials: [
      { name: '', quote: '', company: '' },
      { name: '', quote: '', company: '' },
      { name: '', quote: '', company: '' }
    ],
    // Blog
    blog: {
      title: '',
      summary: ''
    },
    // Contact
    contact: {
      message: '',
      email: '',
      phone: ''
    }
  });

  const sections = [
    { id: 'basic', name: 'Basic Details', icon: '👤' },
    { id: 'hero', name: 'Header & Hero', icon: '🎯' },
    { id: 'about', name: 'About Section', icon: '📝' },
    { id: 'services', name: 'Services', icon: '⚙️' },
    { id: 'products', name: 'Products', icon: '💼' },
    { id: 'clients', name: 'Clients & Testimonials', icon: '💬' },
    { id: 'contact', name: 'Contact', icon: '📞' },
    { id: 'footer', name: 'Footer', icon: '🔗' }
  ];

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleArrayInputChange = (section, index, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleSkillsChange = (skillsString) => {
    const skillsArray = skillsString.split(',').map(skill => skill.trim()).filter(skill => skill);
    setFormData(prev => ({
      ...prev,
      skills: skillsArray
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await portfolioAPI.createPortfolio(formData);
      console.log('Portfolio created:', response);
      navigate('/professionals');
    } catch (error) {
      console.error('Error creating portfolio:', error);
      alert('Error creating portfolio. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'basic':
        return (
          <div className="form-section">
            <h2>Basic Company Details</h2>
            <div className="form-group">
              <label className="form-label">Your company name (used in URL)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Your company name (used in URL)"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>
        );

      case 'hero':
        return (
          <div className="form-section">
            <h2>Header & Hero Section</h2>
            <div className="form-group">
              <label className="form-label">Professional Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Software Engineer, Designer, Consultant"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Tagline</label>
              <input
                type="text"
                className="form-input"
                placeholder="A brief, compelling description of what you do"
                value={formData.tagline}
                onChange={(e) => setFormData(prev => ({ ...prev, tagline: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Profile Image URL</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://example.com/your-photo.jpg"
                value={formData.profileImage}
                onChange={(e) => setFormData(prev => ({ ...prev, profileImage: e.target.value }))}
              />
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="form-section">
            <h2>About Section</h2>
            <div className="form-group">
              <label className="form-label">Bio</label>
              <textarea
                className="form-textarea"
                placeholder="Tell us about yourself, your experience, and what makes you unique..."
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                rows="6"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-input"
                placeholder="City, State/Country"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Skills (comma-separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="React, JavaScript, Python, Design, Marketing"
                value={formData.skills.join(', ')}
                onChange={(e) => handleSkillsChange(e.target.value)}
              />
            </div>
            <div className="social-links">
              <h3>Social Links</h3>
              <div className="form-group">
                <label className="form-label">LinkedIn</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={formData.socials.linkedin}
                  onChange={(e) => handleInputChange('socials', 'linkedin', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Twitter</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://twitter.com/yourhandle"
                  value={formData.socials.twitter}
                  onChange={(e) => handleInputChange('socials', 'twitter', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">GitHub</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://github.com/yourusername"
                  value={formData.socials.github}
                  onChange={(e) => handleInputChange('socials', 'github', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Website</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://yourwebsite.com"
                  value={formData.socials.website}
                  onChange={(e) => handleInputChange('socials', 'website', e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case 'services':
        return (
          <div className="form-section">
            <h2>Services</h2>
            {formData.services.map((service, index) => (
              <div key={index} className="service-item">
                <h3>Service {index + 1}</h3>
                <div className="form-group">
                  <label className="form-label">Service Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Web Development, Consulting, Design"
                    value={service.title}
                    onChange={(e) => handleArrayInputChange('services', index, 'title', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Service Description</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Describe what this service includes..."
                    value={service.description}
                    onChange={(e) => handleArrayInputChange('services', index, 'description', e.target.value)}
                    rows="4"
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 'products':
        return (
          <div className="form-section">
            <h2>Portfolio Projects</h2>
            {formData.projects.map((project, index) => (
              <div key={index} className="project-item">
                <h3>Project {index + 1}</h3>
                <div className="form-group">
                  <label className="form-label">Project Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., E-commerce Website, Mobile App"
                    value={project.title}
                    onChange={(e) => handleArrayInputChange('projects', index, 'title', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Project Image URL</label>
                  <input
                    type="url"
                    className="form-input"
                    placeholder="https://example.com/project-image.jpg"
                    value={project.image}
                    onChange={(e) => handleArrayInputChange('projects', index, 'image', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Project Description</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Describe the project, technologies used, and your role..."
                    value={project.description}
                    onChange={(e) => handleArrayInputChange('projects', index, 'description', e.target.value)}
                    rows="4"
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 'clients':
        return (
          <div className="form-section">
            <h2>Testimonials</h2>
            {formData.testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-item">
                <h3>Testimonial {index + 1}</h3>
                <div className="form-group">
                  <label className="form-label">Client Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Client Name"
                    value={testimonial.name}
                    onChange={(e) => handleArrayInputChange('testimonials', index, 'name', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Company Name"
                    value={testimonial.company}
                    onChange={(e) => handleArrayInputChange('testimonials', index, 'company', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Testimonial Quote</label>
                  <textarea
                    className="form-textarea"
                    placeholder="What did the client say about your work?"
                    value={testimonial.quote}
                    onChange={(e) => handleArrayInputChange('testimonials', index, 'quote', e.target.value)}
                    rows="4"
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 'contact':
        return (
          <div className="form-section">
            <h2>Contact Information</h2>
            <div className="form-group">
              <label className="form-label">Contact Message</label>
              <textarea
                className="form-textarea"
                placeholder="A brief message for potential clients..."
                value={formData.contact.message}
                onChange={(e) => handleInputChange('contact', 'message', e.target.value)}
                rows="4"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="contact@yourcompany.com"
                value={formData.contact.email}
                onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Phone</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+1 (555) 123-4567"
                value={formData.contact.phone}
                onChange={(e) => handleInputChange('contact', 'phone', e.target.value)}
              />
            </div>
          </div>
        );

      case 'footer':
        return (
          <div className="form-section">
            <h2>Blog Section (Optional)</h2>
            <div className="form-group">
              <label className="form-label">Blog Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="Latest Blog Post Title"
                value={formData.blog.title}
                onChange={(e) => handleInputChange('blog', 'title', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Blog Summary</label>
              <textarea
                className="form-textarea"
                placeholder="Brief summary of your latest blog post..."
                value={formData.blog.summary}
                onChange={(e) => handleInputChange('blog', 'summary', e.target.value)}
                rows="4"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="portfolio-form">
      <div className="container">
        <div className="form-header">
          <h1>Create Your Portfolio</h1>
          <p>Fill out the form below to generate your professional portfolio</p>
        </div>

        <div className="form-navigation">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`nav-tab ${currentSection === section.id ? 'active' : ''}`}
              onClick={() => setCurrentSection(section.id)}
            >
              <span className="tab-icon">{section.icon}</span>
              {section.name}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="form-content">
          {renderSection()}
          
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/')}
            >
              Back to Templates
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creating Portfolio...' : 'Create Portfolio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PortfolioForm;

