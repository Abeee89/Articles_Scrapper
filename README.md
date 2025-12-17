# Detik News Scraper - Real-time Web Application

Web aplikasi modern untuk scraping artikel berita dari Detik.com dengan fitur real-time menggunakan React JS dan Flask.

> 📚 **[Lihat INDEX.md untuk panduan lengkap dokumentasi](INDEX.md)**

## 🚀 Fitur

- ✨ **UI Modern & Variatif** - Desain glassmorphism dengan animasi smooth
- 🔄 **Real-time Scraping** - Melihat artikel muncul secara live menggunakan WebSocket
- 📊 **Dashboard Statistik** - Melihat total artikel, kategori, dan update terbaru
- 🔍 **Search & Filter** - Cari dan filter artikel berdasarkan kategori
- 📱 **Responsive Design** - Tampil sempurna di desktop, tablet, dan mobile
- 🎨 **Multiple Categories** - Support berbagai kategori (News, Finance, Sport, Tech, Lifestyle)

## 🛠️ Tech Stack

### Backend
- Flask (Python web framework)
- Flask-SocketIO (Real-time communication)
- BeautifulSoup4 (Web scraping)
- Requests (HTTP library)

### Frontend
- React JS
- Socket.IO Client
- Lucide React (Icons)
- CSS3 dengan Glassmorphism effect

## 📋 Prerequisites

- Python 3.8+
- Node.js 14+
- npm atau yarn

## 🔧 Installation

### 1. Clone Repository
```bash
cd c:\portofolio\LearnML_4Weeks\Week2\Scrapping_Articles
```

### 2. Setup Backend

```bash
# Masuk ke folder backend
cd backend

# Install dependencies
pip install -r requirements.txt

# Jalankan server
python app.py
```

Server akan berjalan di `http://localhost:5000`

### 3. Setup Frontend

Buka terminal baru:

```bash
# Masuk ke folder frontend
cd frontend

# Install dependencies
npm install

# Jalankan aplikasi
npm start
```

Aplikasi akan terbuka di `http://localhost:3000`

## 🎯 Cara Menggunakan

1. **Pilih Kategori** - Pilih kategori artikel yang ingin di-scrape (News, Finance, Sport, dll)
2. **Klik "Mulai Scraping"** - Proses scraping akan dimulai secara real-time
3. **Lihat Progress** - Artikel akan muncul secara live saat di-scrape
4. **Search & Filter** - Gunakan search box dan filter untuk mencari artikel tertentu
5. **Baca Artikel** - Klik "Baca Artikel" untuk membuka artikel di tab baru

## 📁 Struktur Project

```
Scrapping_Articles/
├── backend/
│   ├── app.py                 # Flask API dengan WebSocket
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js          # Header component
│   │   │   ├── Header.css
│   │   │   ├── ControlPanel.js    # Control panel untuk kategori & scraping
│   │   │   ├── ControlPanel.css
│   │   │   ├── StatusBar.js       # Status bar real-time
│   │   │   ├── StatusBar.css
│   │   │   ├── Statistics.js      # Dashboard statistik
│   │   │   ├── Statistics.css
│   │   │   ├── ArticleGrid.js     # Grid layout artikel
│   │   │   ├── ArticleGrid.css
│   │   │   ├── ArticleCard.js     # Card individual artikel
│   │   │   └── ArticleCard.css
│   │   ├── App.js                 # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── test.ipynb                     # Jupyter notebook (referensi)
├── detik_articles.json            # Data hasil scraping
└── README.md
```

## 🎨 Fitur UI

### Glassmorphism Design
- Background gradient purple
- Frosted glass effect
- Smooth animations
- Hover effects

### Real-time Updates
- WebSocket connection
- Live article streaming
- Status notifications
- Progress indicators

### Responsive Layout
- Mobile-first design
- Flexible grid system
- Touch-friendly controls

## 🔌 API Endpoints

### REST API
- `GET /api/health` - Health check
- `GET /api/articles` - Get all articles
- `POST /api/scrape` - Trigger scraping

### WebSocket Events
- `connect` - Connection established
- `start_scraping` - Start scraping process
- `article_scraped` - New article scraped
- `scraping_status` - Status updates
- `scraping_complete` - Scraping finished
- `scraping_error` - Error occurred

## 📝 Notes

- Backend harus berjalan terlebih dahulu sebelum frontend
- Pastikan port 5000 dan 3000 tidak digunakan aplikasi lain
- Data akan disimpan ke `detik_articles.json`
- Scraping menggunakan rate limiting untuk menghormati server target

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows - Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### CORS Error
- Pastikan backend sudah berjalan
- Check Flask-CORS configuration

### WebSocket Connection Failed
- Verify backend is running
- Check firewall settings
- Try refreshing the browser

## 📜 License

This project is for educational purposes only.

## 👨‍💻 Author

Dibuat sebagai project pembelajaran Web Scraping & Full Stack Development

## 🙏 Acknowledgments

- Detik.com untuk sumber artikel
- React & Flask community
- BeautifulSoup4 library
