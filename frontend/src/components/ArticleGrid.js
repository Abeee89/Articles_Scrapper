import React from 'react';
import './ArticleGrid.css';
import ArticleCard from './ArticleCard';
import { Loader, FileX } from 'lucide-react';

function ArticleGrid({ articles, isLoading }) {
  if (isLoading) {
    return (
      <div className="loading-container">
        <Loader size={50} className="loading-spinner" />
        <p>Mengambil artikel...</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <FileX size={80} />
        <h3>Belum Ada Artikel</h3>
        <p>Klik "Mulai Scraping" untuk mengambil artikel terbaru</p>
      </div>
    );
  }

  return (
    <div className="article-grid">
      {articles.map((article, index) => (
        <ArticleCard 
          key={`${article.link}-${index}`} 
          article={article}
          index={index}
        />
      ))}
    </div>
  );
}

export default ArticleGrid;
