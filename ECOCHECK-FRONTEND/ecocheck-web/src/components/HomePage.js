import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './HomePage.css';
import { useAuth } from './AuthContext';

const HomePage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // clear auth state
    navigate('/login'); // redirect after logout
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <button className="menu-icon">☰</button>
        <h1 className="header-logo">EcoCheck</h1>
        <button className="logout-link" onClick={handleLogout}>
          Logout
        </button>
      </header>
      
      <main className="home-content">
        <section className="info-section">
          <h2 className="section-title">Learn About Waste Segregation</h2>
          <div className="infographics-grid">
            <div className="infographic-card">
              <h3>Recycle Paper & Cardboard</h3>
              <p>
                Learn how to properly sort paper, newspapers, magazines, and cardboard 
                for recycling to save trees and energy.
              </p>
              <a href="#" className="read-more">Read More</a>
            </div>
          </div>
        </section>

        <section className="cta-buttons">
          <Link to="/report" className="cta-button report-button">
            <span role="img" aria-label="report">📷</span> Report Waste
          </Link>
        </section>
        
        <section className="impact-section">
          <h2 className="section-title">Your Community Impact</h2>
          <div className="impact-card">
            <div className="impact-header">
              <span className="total-reports">
                <span className="reports-number">1,200</span>
                <br />
                Total Reports Submitted
              </span>
              <span className="star-icon">✨</span>
            </div>
            <div className="chart-placeholder">
              <div className="line-graph-placeholder"></div>
            </div>
            <a href="#" className="view-details-link">
              View Details →
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
