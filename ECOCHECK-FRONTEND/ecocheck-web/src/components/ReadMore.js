import React from 'react';
import './ReadMore.css';
import { Link } from 'react-router-dom';

const infographicData = [
  {
    title: 'Recycle Paper & Cardboard',
    description: 'Save trees and reduce landfill waste by learning what paper and cardboard items are recyclable. Always keep them clean and dry.',
    icon: '📄',
    color: '#43a047'
  },
  {
    title: 'Sort Plastics Correctly',
    description: 'Not all plastics are the same. Check the resin codes (1-7) to know which items are recyclable in your area and which ones should be avoided.',
    icon: '♻️',
    color: '#1e88e5'
  },
  {
    title: 'Compost Your Organics',
    description: 'Transform food scraps, yard trimmings, and other organic waste into nutrient-rich soil. This significantly reduces methane emissions from landfills.',
    icon: '🍎',
    color: '#fbc02d'
  },
  {
    title: 'Handle E-Waste Safely',
    description: 'Electronic waste like batteries, phones, and computers contain hazardous materials. Never throw them in the regular trash; find a proper e-waste disposal site.',
    icon: '📱',
    color: '#ef5350'
  },
];

const ReadMore = () => {
  return (
    <div className="readmore-container">
      <header className="readmore-header">
        <Link to="/home" className="back-button">←</Link>
        <h1 className="readmore-title">Waste Segregation Infographics</h1>
      </header>
      <main className="readmore-content">
        <p className="intro-text">
          Proper waste segregation is a key step towards a cleaner and healthier environment. Follow this simple guide to learn how to sort your waste correctly.
        </p>

        <div className="infographic-grid">
          {infographicData.map((item, index) => (
            <div 
              className="infographic-card-readmore" 
              key={index}
              style={{ '--card-color': item.color }}
            >
              <div className="icon-wrapper">
                <span className="infographic-icon">{item.icon}</span>
              </div>
              <h2 className="infographic-heading">{item.title}</h2>
              <p className="infographic-description">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="call-to-action">
          <p>Ready to make a difference? Start reporting waste in your community today.</p>
          <Link to="/report" className="report-now-button">
            Report Waste Now
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ReadMore;