import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { portfolioAPI } from '../services/api';
import HeroSection from './portfolio/HeroSection';
import AboutMe from './portfolio/AboutMe';
import Skills from './portfolio/Skills';
import Services from './portfolio/Services';
import Portfolio from './portfolio/Portfolio';
import Testimonials from './portfolio/Testimonials';
import Blog from './portfolio/Blog';
import Contact from './portfolio/Contact';
import Footer from './portfolio/Footer';
import './PortfolioPage.css';

const PortfolioPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPortfolio();
  }, [id]);

  const fetchPortfolio = async () => {
    try {
      const data = await portfolioAPI.getPortfolioById(id);
      setPortfolio(data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      // For demo purposes, use mock data
      setPortfolio(mockPortfolio);
    } finally {
      setLoading(false);
    }
  };

  const renderTemplate = () => {
    if (!portfolio) return null;

    const templateId = portfolio.templateId || 'template1';

    switch (templateId) {
      case 'template1':
        return (
          <div className="template template1">
            <HeroSection portfolio={portfolio} />
            <AboutMe portfolio={portfolio} />
            <Skills portfolio={portfolio} />
            <Services portfolio={portfolio} />
            <Portfolio portfolio={portfolio} />
            <Testimonials portfolio={portfolio} />
            <Blog portfolio={portfolio} />
            <Contact portfolio={portfolio} />
            <Footer portfolio={portfolio} />
          </div>
        );
      
      case 'template2':
        return (
          <div className="template template2">
            <HeroSection portfolio={portfolio} />
            <AboutMe portfolio={portfolio} />
            <Skills portfolio={portfolio} />
            <Services portfolio={portfolio} />
            <Portfolio portfolio={portfolio} />
            <Testimonials portfolio={portfolio} />
            <Blog portfolio={portfolio} />
            <Contact portfolio={portfolio} />
            <Footer portfolio={portfolio} />
          </div>
        );
      
      default:
        return (
          <div className="template template1">
            <HeroSection portfolio={portfolio} />
            <AboutMe portfolio={portfolio} />
            <Skills portfolio={portfolio} />
            <Services portfolio={portfolio} />
            <Portfolio portfolio={portfolio} />
            <Testimonials portfolio={portfolio} />
            <Blog portfolio={portfolio} />
            <Contact portfolio={portfolio} />
            <Footer portfolio={portfolio} />
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="portfolio-page">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="portfolio-page">
        <div className="error">
          <h2>Portfolio not found</h2>
          <p>The portfolio you're looking for doesn't exist.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/professionals')}
          >
            Back to Professionals
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-page">
      {renderTemplate()}
    </div>
  );
};

// Mock portfolio data for demonstration
const mockPortfolio = {
  id: '1',
  templateId: 'template1',
  name: 'Sumit Krishnan',
  title: 'DGCA Certified RPAS Instructor',
  tagline: 'Specialized drone and aerospace training programs',
  profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  bio: 'Specialized drone and aerospace training programs tailored for individuals, institutions, and researchers led by a DGCA-Certified RPAS Instructor with over 11 years of experience in aviation education.',
  email: 'sumit@indiadroneacademy.com',
  phone: '+91-9398900999',
  location: 'Hyderabad, Telangana',
  socials: {
    linkedin: 'https://linkedin.com/in/sumitkrishnan',
    twitter: 'https://twitter.com/sumitkrishnan',
    github: 'https://github.com/sumitkrishnan',
    website: 'https://indiadroneacademy.com'
  },
  skills: [
    { name: 'RPAS Instructor (DGCA)', percentage: 98 },
    { name: 'Ground School & Simulators', percentage: 95 },
    { name: 'Practical Flying Sessions', percentage: 92 },
    { name: 'Flight Dynamics & Stability', percentage: 95 },
    { name: 'CFD & Wind Tunnel Testing', percentage: 91 },
    { name: 'Curriculum Development', percentage: 90 },
    { name: 'Technical Writing & Research', percentage: 94 },
    { name: 'Public Speaking & Presentations', percentage: 90 },
    { name: 'Conference & Event Management', percentage: 88 }
  ],
  services: [
    {
      title: 'Drone Pilot Training',
      description: 'Comprehensive RPAS training programs for aspiring drone pilots at India Drone Academy.',
      features: [
        'Ground School Modules',
        'Advanced Flight Control',
        'DGCA Certification Support',
        'Safety Protocols Training'
      ]
    },
    {
      title: 'Aerospace Education',
      description: 'Aviation-focused instruction in core aerospace disciplines from fundamentals to applied projects.',
      features: [
        'Flight Dynamics',
        'Stability & Control',
        'CAD Design Software',
        'Aerospace Engineering'
      ]
    },
    {
      title: 'Research & Technical Writing',
      description: 'Authoring support, curriculum building, and academic research consulting in aerospace and drones.',
      features: [
        'Technical Publications',
        'Grant Writing',
        'Conference Papers',
        'Academic Reviewer'
      ]
    },
    {
      title: 'Workshops & Event Management',
      description: 'End-to-end support for aerospace & drone-related events, including ICAS-style conferences.',
      features: [
        'Technical Workshops',
        'Faculty Training',
        'Event Planning',
        'Professional Speaking'
      ]
    }
  ],
  projects: [
    {
      title: 'DGCA RPAS Training Program',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
      description: 'Developed comprehensive training curriculum for DGCA RPAS certification program.',
      technologies: ['Aviation', 'Training', 'Curriculum Development']
    },
    {
      title: 'Fundamentals of Propulsion',
      image: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=300&fit=crop',
      description: 'Published research paper on propulsion systems for unmanned aerial vehicles.',
      technologies: ['Research', 'Propulsion', 'Aerospace']
    },
    {
      title: 'ICAS Conference 2019',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
      description: 'Organized international conference on aerospace structures and safety.',
      technologies: ['Event Management', 'Conference', 'Aerospace']
    }
  ],
  testimonials: [
    {
      name: 'Dr. Rajesh Kumar',
      company: 'Indian Institute of Technology',
      quote: 'Sumit\'s expertise in drone technology and his ability to explain complex concepts in simple terms makes him an exceptional instructor.',
      rating: 5
    },
    {
      name: 'Sarah Johnson',
      company: 'AeroTech Solutions',
      quote: 'The training program was comprehensive and well-structured. I highly recommend Sumit for anyone looking to get certified in drone operations.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      company: 'SkyDrones Inc.',
      quote: 'Sumit\'s knowledge of aerospace engineering and practical experience in the field is unmatched. Excellent mentor and instructor.',
      rating: 5
    }
  ],
  blog: {
    title: 'The Future of Autonomous Drones',
    summary: 'Exploring the latest developments in autonomous drone technology and their applications in various industries.',
    date: '2024-01-15',
    readTime: '5 min read'
  },
  contact: {
    message: 'Ready to start your drone training journey? Get in touch with me to discuss your requirements and how I can help you achieve your goals.',
    email: 'sumit@indiadroneacademy.com',
    phone: '+91-9398900999'
  },
  certifications: [
    {
      title: 'DGCA RPAS Instructor',
      description: 'Modern & Small Class Certified',
      year: '2020'
    },
    {
      title: 'Published Author',
      description: '"Fundamentals of Propulsion" & "AI Research Papers"',
      year: '2019'
    },
    {
      title: 'Conference Organizer',
      description: 'ICAS - 2019, AeroStructure & Safety',
      year: '2019'
    }
  ]
};

export default PortfolioPage;

