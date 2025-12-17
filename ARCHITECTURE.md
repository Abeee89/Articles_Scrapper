# 🏗️ ARCHITECTURE DOCUMENTATION

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                          │
│                   http://localhost:3000                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP/WebSocket
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      REACT FRONTEND                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Header     │  │ ControlPanel │  │  Statistics  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  StatusBar   │  │ ArticleGrid  │  │ ArticleCard  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                              │
│  Socket.IO Client ◄──► State Management                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ Socket.IO Protocol
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     FLASK BACKEND                            │
│                  http://localhost:5000                       │
│                                                              │
│  ┌────────────────────────────────────────────────┐         │
│  │            Flask-SocketIO Server                │         │
│  │  ┌──────────────────────────────────────┐      │         │
│  │  │  Event Handlers                      │      │         │
│  │  │  • connect                           │      │         │
│  │  │  • disconnect                        │      │         │
│  │  │  • start_scraping                    │      │         │
│  │  └──────────────────────────────────────┘      │         │
│  └────────────────────────────────────────────────┘         │
│                                                              │
│  ┌────────────────────────────────────────────────┐         │
│  │            DetikScraper Class                   │         │
│  │  ┌──────────────────────────────────────┐      │         │
│  │  │  Methods                             │      │         │
│  │  │  • scrape_homepage()                 │      │         │
│  │  │  • scrape_category()                 │      │         │
│  │  │  • _parse_article()                  │      │         │
│  │  └──────────────────────────────────────┘      │         │
│  └────────────────────────────────────────────────┘         │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTPS Requests
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    DETIK.COM WEBSITE                         │
│                  https://www.detik.com                       │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

### 1. Initial Connection Flow
```
Browser → React App
   ↓
Socket.IO Client Initialization
   ↓
Connect to ws://localhost:5000
   ↓
Flask-SocketIO Server
   ↓
Emit 'connection_status' → Client
   ↓
Update UI Status
```

### 2. Scraping Request Flow
```
User clicks "Mulai Scraping"
   ↓
Emit 'start_scraping' with categories
   ↓
Flask receives event
   ↓
Initialize DetikScraper
   ↓
Loop through categories:
   ├─ Fetch HTML from Detik.com
   ├─ Parse with BeautifulSoup
   ├─ Extract article data
   ├─ Emit 'article_scraped' → Client
   └─ Client adds article to state (Real-time!)
   ↓
Save to JSON file
   ↓
Emit 'scraping_complete' → Client
   ↓
Update UI with final status
```

### 3. Real-time Update Flow
```
Backend scrapes article
   ↓
Emit 'article_scraped' event
   ↓
WebSocket transmission
   ↓
Frontend receives event
   ↓
Update articles state
   ↓
React re-renders
   ↓
New ArticleCard appears (Animated!)
   ↓
Statistics dashboard updates
```

## 🔌 WebSocket Events

### Client → Server

#### `start_scraping`
```javascript
socket.emit('start_scraping', {
  categories: ['news', 'finance', 'sport']
});
```

**Purpose**: Trigger scraping process
**Parameters**:
- `categories`: Array of category strings

### Server → Client

#### `connection_status`
```javascript
{
  status: 'connected',
  message: 'Connected to scraper'
}
```

**Purpose**: Confirm connection established
**Timing**: On initial connection

#### `scraping_status`
```javascript
{
  status: 'fetching' | 'parsing',
  message: 'Human-readable status message'
}
```

**Purpose**: Progress updates during scraping
**Timing**: Various points during scraping

#### `article_scraped`
```javascript
{
  title: 'Article Title',
  link: 'https://...',
  category: 'News',
  date: '2025-12-17',
  scraped_at: '2025-12-17 16:02:21'
}
```

**Purpose**: Send individual article data
**Timing**: Each time article is scraped
**Frequency**: Every 5 articles (optimized)

#### `scraping_complete`
```javascript
{
  status: 'complete',
  message: 'Scraping selesai! Total 125 artikel',
  total: 125,
  articles: [...]
}
```

**Purpose**: Signal completion and send all articles
**Timing**: When all scraping finished

#### `scraping_error`
```javascript
{
  error: 'Error message',
  message: 'Terjadi kesalahan saat scraping'
}
```

**Purpose**: Report errors
**Timing**: When error occurs

## 🗄️ State Management

### React State Structure
```javascript
const [socket, setSocket] = useState(null);
// Socket.IO client instance

const [articles, setArticles] = useState([]);
// Array of article objects

const [isScraing, setIsScraping] = useState(false);
// Boolean for loading state

const [status, setStatus] = useState({
  message: 'Siap untuk scraping',
  type: 'idle' | 'info' | 'success' | 'error'
});
// Status object for status bar

const [selectedCategories, setSelectedCategories] = useState([...]);
// Array of selected category IDs

const [filter, setFilter] = useState('all');
// Current filter selection

const [searchTerm, setSearchTerm] = useState('');
// Current search query
```

### Backend State
```python
class DetikScraper:
    def __init__(self):
        self.base_url = "https://www.detik.com"
        self.headers = {...}
        self.articles = []  # In-memory storage
```

## 🎯 Component Hierarchy

```
App
├── Header
│   └── Logo & Status Indicator
│
├── ControlPanel
│   ├── Category Selection
│   ├── Search Input
│   ├── Filter Buttons
│   └── Scrape Button
│
├── StatusBar
│   ├── Status Icon
│   ├── Status Message
│   └── Loading Dots
│
├── Statistics
│   ├── StatCard (Total Articles)
│   ├── StatCard (Today Articles)
│   ├── StatCard (Categories)
│   └── StatCard (Last Update)
│
└── ArticleGrid
    ├── ArticleCard
    ├── ArticleCard
    └── ...
```

## 🔐 Security Considerations

### CORS Configuration
```python
CORS(app)  # Allow all origins
socketio = SocketIO(app, cors_allowed_origins="*")
```

**Note**: For production, restrict to specific origins:
```python
CORS(app, origins=['http://localhost:3000'])
```

### Rate Limiting
```python
time.sleep(1)  # 1 second delay between requests
```

**Purpose**: Respect target server, avoid being blocked

### User-Agent Spoofing
```python
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}
```

**Purpose**: Mimic real browser requests

## 📊 Performance Optimizations

### 1. Batched Emissions
```python
if emit_callback and idx % 5 == 0:
    emit_callback('article_scraped', article_data)
```

**Benefit**: Reduce WebSocket overhead

### 2. React Memoization
```javascript
const filteredArticles = useMemo(() => {
  return articles.filter(/* ... */);
}, [articles, filter, searchTerm]);
```

**Benefit**: Avoid unnecessary re-calculations

### 3. CSS Animations
```css
animation: fadeIn 0.5s ease-out;
```

**Benefit**: GPU-accelerated, smooth 60fps

### 4. Debounced Search
```javascript
// Future enhancement
const debouncedSearch = useDebounce(searchTerm, 300);
```

**Benefit**: Reduce re-renders during typing

## 🔧 Technology Stack Details

### Backend Stack
- **Flask 3.0.0**: Web framework
- **Flask-SocketIO 5.3.6**: WebSocket support
- **Flask-CORS 4.0.0**: Cross-origin requests
- **BeautifulSoup4 4.12.2**: HTML parsing
- **Requests 2.31.0**: HTTP client
- **lxml 5.1.0**: Fast XML/HTML parser

### Frontend Stack
- **React 18.2.0**: UI library
- **Socket.IO Client 4.7.2**: WebSocket client
- **Lucide React 0.298.0**: Icon library
- **CSS3**: Styling with modern features

## 🚦 Error Handling

### Backend Error Handling
```python
try:
    # Scraping logic
except requests.RequestException as e:
    logger.error(f"Error: {e}")
    emit_callback('scraping_error', {'error': str(e)})
```

### Frontend Error Handling
```javascript
socket.on('scraping_error', (data) => {
  setStatus({ message: data.message, type: 'error' });
  setIsScraping(false);
});
```

## 📈 Scalability Considerations

### Current Limitations
- Single-threaded scraping
- In-memory storage only
- No authentication
- No database

### Future Scaling Options
1. **Database Integration**: PostgreSQL, MongoDB
2. **Queue System**: Celery for background tasks
3. **Caching**: Redis for frequently accessed data
4. **Load Balancing**: Multiple backend instances
5. **CDN**: Static asset delivery

## 🧪 Testing Strategy

### Backend Testing
```python
# Unit tests
def test_parse_article():
    scraper = DetikScraper()
    # Test article parsing

# Integration tests
def test_scrape_homepage():
    # Test full scraping flow
```

### Frontend Testing
```javascript
// Component tests
test('renders article card', () => {
  render(<ArticleCard article={mockArticle} />);
  // Assert elements present
});

// Integration tests
test('scraping flow', async () => {
  // Mock socket, test complete flow
});
```

## 📝 API Documentation

### REST Endpoints

#### GET `/api/health`
**Response**:
```json
{
  "status": "healthy",
  "message": "API is running"
}
```

#### GET `/api/articles`
**Response**:
```json
[
  {
    "title": "...",
    "link": "...",
    "category": "...",
    "date": "...",
    "scraped_at": "..."
  }
]
```

#### POST `/api/scrape`
**Request**:
```json
{
  "categories": ["news", "finance"]
}
```

**Response**:
```json
{
  "status": "success",
  "message": "Successfully scraped 50 articles",
  "articles": [...]
}
```

---

**This architecture ensures scalable, maintainable, and performant application! 🚀**
