import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Portfolio API functions
export const portfolioAPI = {
  // Create a new portfolio
  createPortfolio: async (portfolioData) => {
    try {
      const response = await api.post('/portfolios', portfolioData);
      return response.data;
    } catch (error) {
      console.error('Error creating portfolio:', error);
      throw error;
    }
  },

  // Get all portfolios
  getAllPortfolios: async () => {
    try {
      const response = await api.get('/portfolios');
      return response.data;
    } catch (error) {
      console.error('Error fetching portfolios:', error);
      // Return mock data if API is not available
      return mockPortfolios;
    }
  },

  // Get portfolio by ID
  getPortfolioById: async (id) => {
    try {
      const response = await api.get(`/portfolios/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      // Return mock data if API is not available
      return mockPortfolios.find(p => p.id === id) || mockPortfolios[0];
    }
  },

  // Update portfolio
  updatePortfolio: async (id, portfolioData) => {
    try {
      const response = await api.put(`/portfolios/${id}`, portfolioData);
      return response.data;
    } catch (error) {
      console.error('Error updating portfolio:', error);
      throw error;
    }
  },

  // Delete portfolio
  deletePortfolio: async (id) => {
    try {
      const response = await api.delete(`/portfolios/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting portfolio:', error);
      throw error;
    }
  },

  // Filter portfolios by skills or role
  filterPortfolios: async (filters) => {
    try {
      const response = await api.get('/portfolios/filter', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error filtering portfolios:', error);
      throw error;
    }
  }
};

// Mock data for demonstration
const mockPortfolios = [
  {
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
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export default api;
