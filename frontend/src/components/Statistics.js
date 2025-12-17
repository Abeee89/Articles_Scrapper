import React from 'react';
import './Statistics.css';
import { TrendingUp, FileText, Calendar, Clock } from 'lucide-react';

function Statistics({ articles }) {
  const getTodayArticles = () => {
    const today = new Date().toISOString().split('T')[0];
    return articles.filter(a => a.date === today).length;
  };

  const getCategoryCount = () => {
    const categories = new Set(articles.map(a => a.category));
    return categories.size;
  };

  const getLatestTime = () => {
    if (articles.length === 0) return '-';
    return articles[0]?.scraped_at?.split(' ')[1] || '-';
  };

  const stats = [
    {
      icon: <FileText size={24} />,
      label: 'Total Artikel',
      value: articles.length,
      color: '#3b82f6'
    },
    {
      icon: <Calendar size={24} />,
      label: 'Artikel Hari Ini',
      value: getTodayArticles(),
      color: '#10b981'
    },
    {
      icon: <TrendingUp size={24} />,
      label: 'Kategori',
      value: getCategoryCount(),
      color: '#f59e0b'
    },
    {
      icon: <Clock size={24} />,
      label: 'Terakhir Update',
      value: getLatestTime(),
      color: '#8b5cf6'
    }
  ];

  return (
    <div className="statistics-container">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="stat-card"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div 
            className="stat-icon"
            style={{ background: `${stat.color}20`, color: stat.color }}
          >
            {stat.icon}
          </div>
          <div className="stat-info">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Statistics;
