import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { portfolioAPI } from '../services/api';
import './ProfessionalsList.css';

const ProfessionalsList = () => {
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState([]);
  const [filteredPortfolios, setFilteredPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfession, setSelectedProfession] = useState('All Professions');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [sortBy, setSortBy] = useState('Sort by Name');

  useEffect(() => {
    fetchPortfolios();
  }, []);

  useEffect(() => {
    filterPortfolios();
  }, [portfolios, searchTerm, selectedProfession, selectedLocation, sortBy]);

  const fetchPortfolios = async () => {
    try {
      const data = await portfolioAPI.getAllPortfolios();
      setPortfolios(data);
    } catch (error) {
      console.error('Error fetching portfolios:', error);
      // For demo purposes, use mock data
      setPortfolios(mockPortfolios);
    } finally {
      setLoading(false);
    }
  };

  const filterPortfolios = () => {
    let filtered = [...portfolios];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(portfolio =>
        portfolio.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
        portfolio.skills.some(skill => 
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Profession filter
    if (selectedProfession !== 'All Professions') {
      filtered = filtered.filter(portfolio =>
        portfolio.title.toLowerCase().includes(selectedProfession.toLowerCase())
      );
    }

    // Location filter
    if (selectedLocation !== 'All Locations') {
      filtered = filtered.filter(portfolio =>
        portfolio.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'Sort by Name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'Sort by Experience':
        filtered.sort((a, b) => (b.experience || 0) - (a.experience || 0));
        break;
      case 'Sort by Rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        break;
    }

    setFilteredPortfolios(filtered);
  };

  const handleViewPortfolio = (portfolioId) => {
    navigate(`/portfolio/${portfolioId}`);
  };

  const handleEditProfile = (portfolioId) => {
    // Navigate to edit form
    navigate(`/edit/${portfolioId}`);
  };

  const getUniqueProfessions = () => {
    const professions = portfolios.map(p => p.title).filter(Boolean);
    return ['All Professions', ...new Set(professions)];
  };

  const getUniqueLocations = () => {
    const locations = portfolios.map(p => p.location).filter(Boolean);
    return ['All Locations', ...new Set(locations)];
  };

  if (loading) {
    return (
      <div className="professionals-list">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading professionals...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="professionals-list">
      <div className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Meet Our Professionals</h1>
              <p>Meet the experts shaping the future of drone tech</p>
              <div className="hero-divider"></div>
            </div>
            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/')}
              >
                List your Profile
              </button>
            </div>
          </div>
          
          <div className="search-filters">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search professionals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="filters">
              <select
                value={selectedProfession}
                onChange={(e) => setSelectedProfession(e.target.value)}
                className="filter-select"
              >
                {getUniqueProfessions().map(profession => (
                  <option key={profession} value={profession}>
                    {profession}
                  </option>
                ))}
              </select>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                {getUniqueLocations().map(location => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="Sort by Name">Sort by Name</option>
                <option value="Sort by Experience">Sort by Experience</option>
                <option value="Sort by Rating">Sort by Rating</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="professionals-grid">
        <div className="container">
          {filteredPortfolios.length === 0 ? (
            <div className="no-results">
              <h3>No professionals found</h3>
              <p>Try adjusting your search criteria or add a new profile.</p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/')}
              >
                Create New Profile
              </button>
            </div>
          ) : (
            <div className="grid grid-4">
              {filteredPortfolios.map((portfolio) => (
                <div key={portfolio.id} className="profile-card">
                  <div className="card-image">
                    <img 
                      src={portfolio.profileImage || '/default-avatar.png'} 
                      alt={portfolio.name}
                      onError={(e) => {
                        e.target.src = '/default-avatar.png';
                      }}
                    />
                  </div>
                  <div className="card-content">
                    <h3 className="card-name">{portfolio.name}</h3>
                    <p className="card-age">{portfolio.age || 'N/A'} years old</p>
                    <div className="card-role">{portfolio.title}</div>
                    <p className="card-location">{portfolio.location}</p>
                    
                    <div className="card-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <span 
                            key={i} 
                            className={`star ${i < (portfolio.rating || 4.5) ? 'filled' : ''}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="rating-number">{portfolio.rating || 4.5}</span>
                    </div>
                    
                    <p className="card-description">{portfolio.bio}</p>
                    
                    <div className="card-stats">
                      <div className="stat">
                        <span className="stat-number">{portfolio.experience || 5}</span>
                        <span className="stat-label">years Experience</span>
                      </div>
                      <div className="stat">
                        <span className="stat-number">{portfolio.projects?.length || 0}</span>
                        <span className="stat-label">Projects</span>
                      </div>
                    </div>
                    
                    <div className="card-skills">
                      {portfolio.skills?.slice(0, 3).map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="card-actions">
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleViewPortfolio(portfolio.id)}
                      >
                        View Portfolio
                      </button>
                      <button 
                        className="btn btn-outline"
                        onClick={() => handleEditProfile(portfolio.id)}
                      >
                        Edit Profile
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Mock data for demonstration
const mockPortfolios = [
  {
    id: '1',
    name: 'Emma Foster',
    title: 'Flight Instructor',
    age: 26,
    location: 'Miami, FL',
    bio: 'Certified flight instructor providing comprehensive drone pilot training.',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
    rating: 4.8,
    experience: 4,
    projects: Array(95).fill({}),
    skills: ['Pilot Training', 'Safety Protocols', 'Aviation', 'Teaching']
  },
  {
    id: '2',
    name: 'Jennifer Park',
    title: 'Software Engineer',
    age: 28,
    location: 'Denver, CO',
    bio: 'Full-stack developer creating innovative drone control and automation systems.',
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
    rating: 4.6,
    experience: 5,
    projects: Array(120).fill({}),
    skills: ['Web Development', 'Mobile Apps', 'JavaScript', 'React']
  },
  {
    id: '3',
    name: 'Kevin Brown',
    title: 'Software Engineer',
    age: 34,
    location: 'Seattle, WA',
    bio: 'Backend engineer building scalable drone fleet management and analytics platforms.',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    rating: 4.7,
    experience: 8,
    projects: Array(140).fill({}),
    skills: ['Backend Development', 'Cloud Architecture', 'Python', 'AWS']
  },
  {
    id: '4',
    name: 'Lisa Wang',
    title: 'AI Specialist',
    age: 30,
    location: 'San Francisco, CA',
    bio: 'AI engineer developing autonomous navigation systems for commercial drone applications.',
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
    rating: 4.8,
    experience: 7,
    projects: Array(110).fill({}),
    skills: ['Autonomous Systems', 'Path Planning', 'Machine Learning', 'Computer Vision']
  }
];

export default ProfessionalsList;

