import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import './App.css';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import ArticleGrid from './components/ArticleGrid';
import StatusBar from './components/StatusBar';
import Statistics from './components/Statistics';

const SOCKET_URL = 'http://localhost:5000';

function App() {
  const [socket, setSocket] = useState(null);
  const [articles, setArticles] = useState([]);
  const [isScraing, setIsScraping] = useState(false);
  const [status, setStatus] = useState({ message: 'Siap untuk scraping', type: 'idle' });
  const [selectedCategories, setSelectedCategories] = useState(['news', 'finance', 'sport']);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize socket connection
  useEffect(() => {
    const newSocket = io(SOCKET_URL, {
      transports: ['websocket', 'polling']
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      setStatus({ message: 'Terhubung ke server', type: 'success' });
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setStatus({ message: 'Terputus dari server', type: 'error' });
    });

    newSocket.on('connection_status', (data) => {
      console.log('Connection status:', data);
    });

    newSocket.on('scraping_status', (data) => {
      setStatus({ message: data.message, type: 'info' });
    });

    newSocket.on('article_scraped', (article) => {
      setArticles(prev => [article, ...prev]);
    });

    newSocket.on('scraping_complete', (data) => {
      setStatus({ message: data.message, type: 'success' });
      setArticles(data.articles);
      setIsScraping(false);
    });

    newSocket.on('scraping_error', (data) => {
      setStatus({ message: data.message || 'Terjadi kesalahan', type: 'error' });
      setIsScraping(false);
    });

    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  // Load existing articles on mount
  useEffect(() => {
    fetch('http://localhost:5000/api/articles')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setArticles(data);
        }
      })
      .catch(err => console.error('Error loading articles:', err));
  }, []);

  const handleStartScraping = () => {
    if (!socket || isScraing) return;
    
    setIsScraping(true);
    setArticles([]);
    setStatus({ message: 'Memulai scraping...', type: 'info' });
    
    socket.emit('start_scraping', {
      categories: selectedCategories
    });
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        return prev.filter(c => c !== category);
      } else {
        return [...prev, category];
      }
    });
  };

  // Filter articles
  const filteredArticles = articles.filter(article => {
    const matchesFilter = filter === 'all' || article.category.toLowerCase().includes(filter.toLowerCase());
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <ControlPanel
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          onStartScraping={handleStartScraping}
          isScraing={isScraing}
          filter={filter}
          onFilterChange={setFilter}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <StatusBar status={status} isScraing={isScraing} />

        <Statistics articles={articles} />

        <ArticleGrid articles={filteredArticles} isLoading={isScraing && articles.length === 0} />
      </main>
    </div>
  );
}

export default App;
