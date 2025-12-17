import React from 'react';
import './ArticleCard.css';
import { ExternalLink, Calendar, Clock, Tag } from 'lucide-react';

function ArticleCard({ article, index }) {
  const getCategoryColor = (category) => {
    const colors = {
      'news': '#ef4444',
      'finance': '#10b981',
      'sport': '#3b82f6',
      'tech': '#8b5cf6',
      'lifestyle': '#f59e0b',
      'general': '#6b7280'
    };
    return colors[category.toLowerCase()] || colors['general'];
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      });
    } catch {
      return dateString;
    }
  };

  const formatTime = (datetimeString) => {
    try {
      if (datetimeString.includes(' ')) {
        return datetimeString.split(' ')[1];
      }
      return datetimeString;
    } catch {
      return datetimeString;
    }
  };

  return (
    <div 
      className="article-card"
      style={{ animationDelay: `${(index % 10) * 0.05}s` }}
    >
      <div className="article-header">
        <span 
          className="article-category"
          style={{ 
            background: `${getCategoryColor(article.category)}20`,
            color: getCategoryColor(article.category)
          }}
        >
          <Tag size={14} />
          {article.category}
        </span>
        <span className="article-date">
          <Calendar size={14} />
          {formatDate(article.date)}
        </span>
      </div>

      <h3 className="article-title">{article.title}</h3>

      <div className="article-footer">
        <div className="article-time">
          <Clock size={14} />
          <span>{formatTime(article.scraped_at)}</span>
        </div>
        
        <a 
          href={article.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="article-link"
        >
          Baca Artikel
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}

export default ArticleCard;
