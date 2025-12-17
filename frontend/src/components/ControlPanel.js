import React from 'react';
import './ControlPanel.css';
import { Play, Search, Filter } from 'lucide-react';

function ControlPanel({ 
  selectedCategories, 
  onCategoryToggle, 
  onStartScraping, 
  isScraing,
  filter,
  onFilterChange,
  searchTerm,
  onSearchChange
}) {
  const categories = [
    { id: 'news', label: 'News', color: '#ef4444' },
    { id: 'finance', label: 'Finance', color: '#10b981' },
    { id: 'sport', label: 'Sport', color: '#3b82f6' },
    { id: 'tech', label: 'Tech', color: '#8b5cf6' },
    { id: 'lifestyle', label: 'Lifestyle', color: '#f59e0b' }
  ];

  const filters = [
    { id: 'all', label: 'Semua' },
    { id: 'news', label: 'News' },
    { id: 'finance', label: 'Finance' },
    { id: 'sport', label: 'Sport' }
  ];

  return (
    <div className="control-panel">
      <div className="control-section">
        <h3 className="section-title">
          <Filter size={20} />
          Pilih Kategori
        </h3>
        <div className="category-grid">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${selectedCategories.includes(cat.id) ? 'active' : ''}`}
              onClick={() => onCategoryToggle(cat.id)}
              style={{
                '--category-color': cat.color
              }}
              disabled={isScraing}
            >
              <span className="category-indicator"></span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-section">
        <h3 className="section-title">
          <Search size={20} />
          Cari & Filter
        </h3>
        <div className="search-filter-container">
          <div className="search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Cari artikel..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-buttons">
            {filters.map(f => (
              <button
                key={f.id}
                className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                onClick={() => onFilterChange(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        className={`scrape-button ${isScraing ? 'scraping' : ''}`}
        onClick={onStartScraping}
        disabled={isScraing || selectedCategories.length === 0}
      >
        <Play size={20} className={isScraing ? 'spinning' : ''} />
        {isScraing ? 'Scraping...' : 'Mulai Scraping'}
      </button>
    </div>
  );
}

export default ControlPanel;
