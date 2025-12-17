import React from 'react';
import './Header.css';
import { Newspaper } from 'lucide-react';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-container">
          <Newspaper className="logo-icon" size={40} />
          <div className="logo-text">
            <h1>Detik Scraper</h1>
            <p>Real-time News Article Scraper</p>
          </div>
        </div>
        
        <div className="header-stats">
          <div className="stat-badge">
            <span className="stat-label">Status</span>
            <span className="stat-value online">● Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
