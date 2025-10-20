import React from 'react';
import './Blog.css';

const Blog = ({ portfolio }) => {
  if (!portfolio || !portfolio.blog || !portfolio.blog.title) return null;

  return (
    <section className="blog-section">
      <div className="container">
        <h2 className="section-title">Latest Blog Post</h2>
        <div className="blog-content">
          <div className="blog-card">
            <div className="blog-header">
              <h3 className="blog-title">{portfolio.blog.title}</h3>
              <div className="blog-meta">
                {portfolio.blog.date && (
                  <span className="blog-date">{portfolio.blog.date}</span>
                )}
                {portfolio.blog.readTime && (
                  <span className="blog-read-time">{portfolio.blog.readTime}</span>
                )}
              </div>
            </div>
            <div className="blog-body">
              <p className="blog-summary">{portfolio.blog.summary}</p>
            </div>
            <div className="blog-footer">
              <button className="btn btn-primary">Read More</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
