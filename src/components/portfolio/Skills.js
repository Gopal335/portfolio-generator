import React from 'react';
import './Skills.css';

const Skills = ({ portfolio }) => {
  if (!portfolio || !portfolio.skills) return null;

  return (
    <section className="skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {portfolio.skills.map((skill, index) => (
            <div key={index} className="skill-category">
              <div className="skill-content">
                <h3 className="skill-name">{skill.name}</h3>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.percentage || 90}%` }}
                  ></div>
                </div>
                <span className="skill-percentage">{skill.percentage || 90}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
