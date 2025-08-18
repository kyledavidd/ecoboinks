import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './HomePage.css';
import { useAuth } from './AuthContext';

const HomePage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <button className="menu-icon">☰</button>
        <h1 className="header-logo">EcoCheck</h1>
        <button className="logout-link" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="home-content">
        {/* Info Section */}
        <section className="info-section">
          <h2 className="section-title">Learn About Waste Segregation</h2>
          <div className="infographics-grid">
            <div className="infographic-card">
              <h3>Recycle Paper & Cardboard</h3>
              <p>
                Learn how to properly sort paper, newspapers, magazines, and cardboard
                for recycling to save trees and energy.
              </p>
              <Link to="/readmore" className="read-more">Read More</Link>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta-buttons">
          <Link to="/report" className="cta-button report-button">
            <span role="img" aria-label="report">📷</span> Report Waste
          </Link>
        </section>

        {/* Impact Section */}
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

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <Link to="/map" className={`nav-item ${location.pathname === '/map' ? 'active' : ''}`}>
          <span className="nav-icon">📍</span>
          <span className="nav-label">Map</span>
        </Link>

        <Link to="/reports" className={`nav-item ${location.pathname === '/reports' ? 'active' : ''}`}>
          <span className="nav-icon">✅</span>
          <span className="badge">9</span>
          <span className="nav-label">My Reports</span>
        </Link>

        <Link to="/profile" className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`}>
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default HomePage;
