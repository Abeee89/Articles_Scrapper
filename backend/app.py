from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_socketio import SocketIO, emit
import requests
from bs4 import BeautifulSoup
from datetime import datetime
import time
import logging
import json

# Setup logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*")

class DetikScraper:
    def __init__(self):
        self.base_url = "https://www.detik.com"
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        self.articles = []
    
    def scrape_homepage(self, emit_callback=None):
        """Scrape articles from Detik homepage"""
        try:
            logger.info("Fetching Detik homepage...")
            if emit_callback:
                emit_callback('scraping_status', {'status': 'fetching', 'message': 'Mengambil data dari Detik homepage...'})
            
            response = requests.get(self.base_url, headers=self.headers, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find article containers
            articles = soup.find_all('article', class_='list-content__item')
            
            logger.info(f"Found {len(articles)} articles")
            
            if emit_callback:
                emit_callback('scraping_status', {'status': 'parsing', 'message': f'Menemukan {len(articles)} artikel, parsing data...'})
            
            for idx, article in enumerate(articles):
                article_data = self._parse_article(article)
                if article_data:
                    self.articles.append(article_data)
                    if emit_callback and idx % 5 == 0:  # Emit every 5 articles
                        emit_callback('article_scraped', article_data)
                    
            return self.articles
            
        except requests.RequestException as e:
            logger.error(f"Error fetching homepage: {e}")
            if emit_callback:
                emit_callback('scraping_error', {'error': str(e)})
            return []
    
    def scrape_category(self, category='news', emit_callback=None):
        """Scrape articles from specific category"""
        try:
            url = f"https://{category}.detik.com"
            logger.info(f"Fetching {category} category...")
            
            if emit_callback:
                emit_callback('scraping_status', {'status': 'fetching', 'message': f'Mengambil data dari kategori {category}...'})
            
            response = requests.get(url, headers=self.headers, timeout=10)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find article elements
            articles = soup.find_all('article') or soup.find_all('div', class_='media__text')
            
            logger.info(f"Found {len(articles)} articles in {category}")
            
            for idx, article in enumerate(articles[:20]):  # Limit to 20 articles
                article_data = self._parse_article(article, category)
                if article_data:
                    self.articles.append(article_data)
                    if emit_callback:
                        emit_callback('article_scraped', article_data)
                    
            return self.articles
            
        except requests.RequestException as e:
            logger.error(f"Error fetching {category}: {e}")
            if emit_callback:
                emit_callback('scraping_error', {'error': str(e)})
            return []
    
    def _parse_article(self, article, default_category='General'):
        """Parse individual article element"""
        try:
            # Try different selectors for title
            title_elem = (article.find('h2') or 
                         article.find('h3') or 
                         article.find('a', class_='media__link'))
            
            link_elem = article.find('a', href=True)
            
            if not title_elem or not link_elem:
                return None
            
            title = title_elem.get_text(strip=True)
            link = link_elem['href']
            
            # Ensure full URL
            if not link.startswith('http'):
                link = self.base_url + link
            
            # Try to get category
            category_elem = article.find('span', class_='media__subtitle')
            category = category_elem.get_text(strip=True) if category_elem else default_category
            
            # Try to get date
            date_elem = article.find('span', class_='media__date')
            date = date_elem.get_text(strip=True) if date_elem else datetime.now().strftime('%Y-%m-%d')
            
            return {
                'title': title,
                'link': link,
                'category': category,
                'date': date,
                'scraped_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            }
            
        except Exception as e:
            logger.warning(f"Error parsing article: {e}")
            return None
    
    def clear_articles(self):
        """Clear all scraped articles"""
        self.articles = []

# API Routes
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'API is running'}), 200

@app.route('/api/articles', methods=['GET'])
def get_articles():
    """Get all scraped articles"""
    try:
        with open('detik_articles.json', 'r', encoding='utf-8') as f:
            articles = json.load(f)
        return jsonify(articles), 200
    except FileNotFoundError:
        return jsonify([]), 200

@app.route('/api/scrape', methods=['POST'])
def scrape_articles():
    """Trigger scraping process"""
    data = request.get_json()
    categories = data.get('categories', ['news'])
    
    scraper = DetikScraper()
    
    # Scrape homepage
    scraper.scrape_homepage()
    time.sleep(1)
    
    # Scrape specific categories
    for category in categories:
        scraper.scrape_category(category)
        time.sleep(1)
    
    # Save results
    with open('detik_articles.json', 'w', encoding='utf-8') as f:
        json.dump(scraper.articles, f, ensure_ascii=False, indent=2)
    
    return jsonify({
        'status': 'success',
        'message': f'Successfully scraped {len(scraper.articles)} articles',
        'articles': scraper.articles
    }), 200

# WebSocket Events
@socketio.on('connect')
def handle_connect():
    """Handle client connection"""
    logger.info('Client connected')
    emit('connection_status', {'status': 'connected', 'message': 'Connected to scraper'})

@socketio.on('disconnect')
def handle_disconnect():
    """Handle client disconnection"""
    logger.info('Client disconnected')

@socketio.on('start_scraping')
def handle_scraping(data):
    """Handle real-time scraping request"""
    try:
        categories = data.get('categories', ['news', 'finance', 'sport'])
        
        scraper = DetikScraper()
        
        def emit_update(event, data):
            socketio.emit(event, data)
        
        # Clear previous articles
        scraper.clear_articles()
        
        # Scrape homepage
        emit('scraping_status', {'status': 'starting', 'message': 'Memulai scraping...'})
        scraper.scrape_homepage(emit_callback=emit_update)
        time.sleep(1)
        
        # Scrape categories
        for category in categories:
            scraper.scrape_category(category, emit_callback=emit_update)
            time.sleep(1)
        
        # Save results
        with open('detik_articles.json', 'w', encoding='utf-8') as f:
            json.dump(scraper.articles, f, ensure_ascii=False, indent=2)
        
        emit('scraping_complete', {
            'status': 'complete',
            'message': f'Scraping selesai! Total {len(scraper.articles)} artikel',
            'total': len(scraper.articles),
            'articles': scraper.articles
        })
        
    except Exception as e:
        logger.error(f"Scraping error: {e}")
        emit('scraping_error', {'error': str(e), 'message': 'Terjadi kesalahan saat scraping'})

if __name__ == '__main__':
    socketio.run(app, debug=True, port=5000, allow_unsafe_werkzeug=True)
